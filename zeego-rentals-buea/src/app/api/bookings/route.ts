import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateBookingTotal,
  calculateRentalDays,
  formatXaf,
  generateBookingCode,
  getFleetItemById,
} from "@/lib/fleet";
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
          error: "Please check your booking details and try again.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const item = getFleetItemById(data.vehicle_id);
    if (!item) {
      return NextResponse.json(
        { ok: false, error: "Selected vehicle or transfer was not found." },
        { status: 400 }
      );
    }

    const rentalDays = calculateRentalDays(data.pickup_date, data.return_date);
    const chauffeurApplied = item.chauffeurIncluded ? true : data.with_chauffeur;
    const pricing = calculateBookingTotal({
      item,
      days: rentalDays,
      withChauffeur: chauffeurApplied,
    });

    const referenceCode = generateBookingCode();
    const durationText =
      item.pricingModel === "per_day"
        ? `${pricing.days} day${pricing.days > 1 ? "s" : ""}`
        : item.rateLabel.replace("/ ", "");
    const driverText = chauffeurApplied ? "With Chauffeur" : "Self-Drive";

    const summary = `${item.name} · ${durationText} · ${driverText} · Pickup: ${data.pickup_location}`;

    const recordDetails = {
      vehicle_id: item.id,
      vehicle_name: item.name,
      category: item.category,
      pricing_model: item.pricingModel,
      pickup_date: data.pickup_date,
      return_date: data.return_date,
      rental_days: pricing.days,
      pickup_time: data.pickup_time,
      pickup_location: data.pickup_location,
      dropoff_location: data.dropoff_location || data.pickup_location,
      with_chauffeur: chauffeurApplied,
      base_total_xaf: pricing.baseTotalXaf,
      chauffeur_total_xaf: pricing.chauffeurTotalXaf,
      notes: data.notes || "",
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: item.recordKind,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.pickup_date,
      scheduled_time: data.pickup_time,
      total_xaf: pricing.totalXaf,
      summary,
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to save your reservation right now. Please try again or reach our dispatch desk on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME}!`,
      `Booking Ref: ${referenceCode}`,
      `Client: ${data.customer_name}`,
      `Vehicle / Service: ${item.name}`,
      `Dates: ${data.pickup_date} to ${data.return_date} (${durationText})`,
      `Pickup: ${data.pickup_location} at ${data.pickup_time}`,
      `Driver: ${driverText}`,
      `Estimated Total: ${formatXaf(pricing.totalXaf)}`,
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: item.recordKind,
        status: "pending",
        total_xaf: pricing.totalXaf,
        days: pricing.days,
        summary,
        scheduled_date: data.pickup_date,
        scheduled_time: data.pickup_time,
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
