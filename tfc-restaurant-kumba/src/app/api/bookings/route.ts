import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getMenuItemById,
} from "@/lib/menu";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

const DELIVERY_FEE_XAF = 1000;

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
          error: "Please check your order or table reservation details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();

    const resolvedItems: Array<{
      id: string;
      name: string;
      quantity: number;
      unit_xaf: number;
      subtotal_xaf: number;
    }> = [];

    let itemsSubtotalXaf = 0;
    for (const line of data.items) {
      const item = getMenuItemById(line.id);
      if (!item) {
        return NextResponse.json(
          { ok: false, error: `Unknown menu item: ${line.id}` },
          { status: 400 }
        );
      }
      const subtotal = item.priceXaf * line.quantity;
      itemsSubtotalXaf += subtotal;
      resolvedItems.push({
        id: item.id,
        name: item.name,
        quantity: line.quantity,
        unit_xaf: item.priceXaf,
        subtotal_xaf: subtotal,
      });
    }

    const deliveryFeeXaf =
      data.booking_mode === "delivery" ? DELIVERY_FEE_XAF : 0;
    const totalXaf = itemsSubtotalXaf + deliveryFeeXaf;

    const recordKind = data.booking_mode === "table" ? "table" : "order";

    const itemsText = resolvedItems
      .map((item) => `${item.quantity}x ${item.name}`)
      .join(", ");

    let summary = "";
    let details: Record<string, unknown> = {};

    if (data.booking_mode === "table") {
      summary = itemsText
        ? `Table for ${data.guest_count} (${data.seating_zone}) · Pre-order: ${itemsText}`
        : `Table Reservation for ${data.guest_count} · ${data.seating_zone}`;
      details = {
        booking_mode: "table",
        guest_count: data.guest_count,
        seating_zone: data.seating_zone,
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else if (data.booking_mode === "delivery") {
      summary = `Kumba Delivery (${data.delivery_address}) · ${itemsText}`;
      details = {
        booking_mode: "delivery",
        delivery_address: data.delivery_address,
        delivery_fee_xaf: deliveryFeeXaf,
        items_subtotal_xaf: itemsSubtotalXaf,
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else {
      summary = `Takeaway Pickup · ${itemsText}`;
      details = {
        booking_mode: "takeaway",
        pickup_location: "Kosala 3, Pa Mbunda Junction",
        items: resolvedItems,
        notes: data.notes || "",
      };
    }

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: recordKind,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalXaf,
      summary,
      details,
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
      `Name: ${data.customer_name}`,
      `Phone: ${data.customer_phone}`,
      `When: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Order / Booking: ${summary}`,
      totalXaf > 0 ? `Estimated Total: ${formatXaf(totalXaf)}` : "Ordering at table",
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: recordKind,
        booking_mode: data.booking_mode,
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
