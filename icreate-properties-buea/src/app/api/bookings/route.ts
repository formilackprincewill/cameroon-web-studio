import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  CHAUFFEUR_DAILY_FEE_XAF,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getCatalogItemById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check all required booking fields.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const item = getCatalogItemById(data.item_id);

    if (!item) {
      return NextResponse.json(
        { ok: false, error: `Selected listing or vehicle was not found: ${data.item_id}` },
        { status: 400 }
      );
    }

    if (item.bookingType !== data.booking_type) {
      return NextResponse.json(
        {
          ok: false,
          error:
            data.booking_type === "rental"
              ? "Please select a vehicle from our Car Rental Fleet."
              : "Please select a property listing for a viewing appointment.",
        },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    let totalXaf = 0;
    let summary = "";
    let recordDetails: Record<string, unknown> = {};

    if (data.booking_type === "rental") {
      const chauffeurRequired = item.id === "car-hiace-14-van";
      const chauffeurSelected =
        data.driver_option === "with_chauffeur" && !chauffeurRequired;
      const dailyRate =
        item.priceXaf + (chauffeurSelected ? CHAUFFEUR_DAILY_FEE_XAF : 0);
      totalXaf = dailyRate * data.rental_days;

      const driverLabel =
        data.driver_option === "with_chauffeur" || chauffeurRequired
          ? "With Professional Chauffeur"
          : "Self-Drive";

      summary = `${item.title} · ${data.rental_days} Day${data.rental_days > 1 ? "s" : ""} (${driverLabel})`;
      recordDetails = {
        item_id: item.id,
        item_title: item.title,
        category: item.category,
        rental_days: data.rental_days,
        base_daily_xaf: item.priceXaf,
        chauffeur_fee_daily_xaf: chauffeurSelected ? CHAUFFEUR_DAILY_FEE_XAF : 0,
        driver_option: driverLabel,
        pickup_location: data.pickup_location,
        notes: data.notes || "",
      };
    } else {
      // Property viewing appointment: store property listed value or 0 for free viewing?
      // Store listed property rate in details and 0 as viewing fee (guided inspection is complimentary).
      totalXaf = 0;
      const visitLabel =
        data.visit_mode === "whatsapp_video"
          ? "Live WhatsApp Video Tour"
          : "In-Person Guided Viewing";
      summary = `${visitLabel} · ${item.title} (${item.neighborhood})`;
      recordDetails = {
        item_id: item.id,
        item_title: item.title,
        neighborhood: item.neighborhood,
        category: item.category,
        listed_price_xaf: item.priceXaf,
        listed_price_unit: item.priceUnit,
        visit_mode: visitLabel,
        notes: data.notes || "",
      };
    }

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: data.booking_type,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalXaf,
      summary,
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not save your booking right now. Please try again or reach us on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME}!`,
      `Ref: ${referenceCode}`,
      `Client: ${data.customer_name}`,
      `Service: ${data.booking_type === "rental" ? "Car Rental Reservation" : "Property Viewing Appointment"}`,
      `Selection: ${summary}`,
      `Date & Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      totalXaf > 0
        ? `Estimated Rental Total: ${formatXaf(totalXaf)}`
        : `Viewing Fee: Complimentary (Listed at ${formatXaf(item.priceXaf)} ${item.priceUnit})`,
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: data.booking_type,
        status: "pending",
        total_xaf: totalXaf,
        summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        whatsapp_url: buildWhatsAppLink(whatsappText),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
