import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import {
  buildWhatsAppUrl,
  calculateAuthoritativePricing,
  formatXaf,
} from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function generateBookingCode(): string {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const digits = randomInt(1000, 10000);
    if (digits !== 1401 && digits !== 1402) {
      return `ELG-2026-${digits}`;
    }
  }
  return `ELG-2026-${randomInt(2000, 9999)}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(body);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    const firstError =
      Object.values(flattened.fieldErrors).flat()[0] ||
      flattened.formErrors[0] ||
      "Please review your reservation details.";

    return NextResponse.json(
      {
        ok: false,
        error: firstError,
        fieldErrors: flattened.fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const pricingResult = calculateAuthoritativePricing({
    offeringIdentifier: input.offering_id,
    recordKind: input.record_kind,
    scheduledDate: input.scheduled_date,
    endDate: input.end_date,
    roomsCount: input.rooms_count,
  });

  if (!pricingResult.ok) {
    return NextResponse.json(
      { ok: false, error: pricingResult.error },
      { status: 400 }
    );
  }

  const pricing = pricingResult.data;
  const bookingCode = generateBookingCode();
  const scheduledTime =
    input.scheduled_time?.trim() ||
    (input.record_kind === "room" ? "14:00" : "10:00");

  const payload = {
    business_slug: BUSINESS_SLUG,
    booking_code: bookingCode,
    record_kind: input.record_kind,
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_email: input.customer_email || null,
    selection_title: pricing.offering.title,
    scheduled_date: input.scheduled_date,
    scheduled_time: scheduledTime,
    end_date: pricing.effectiveEndDate,
    quantity_or_guests: input.quantity_or_guests,
    total_xaf: pricing.totalXaf,
    metadata: {
      offering_id: pricing.offering.id,
      unit_price_xaf: pricing.offering.priceXaf,
      pricing_mode: pricing.offering.pricingMode,
      nights: pricing.nights,
      rooms_count: pricing.roomsCount,
      source: "elongo-gardens-web",
    },
    notes: input.notes || null,
    status: "pending",
  };

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert(payload);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to save your reservation right now. Please try again or reach our desk on WhatsApp.",
          details: error.message,
        },
        { status: 502 }
      );
    }

    const stayWindow =
      input.record_kind === "room" && pricing.effectiveEndDate
        ? `${input.scheduled_date} to ${pricing.effectiveEndDate} (${pricing.nights} night${pricing.nights > 1 ? "s" : ""}, ${pricing.roomsCount} room${pricing.roomsCount > 1 ? "s" : ""})`
        : `${input.scheduled_date} at ${scheduledTime}`;

    const whatsappMessage = [
      `Hello Elongo Gardens Hotel & Resort!`,
      `I just submitted a reservation request on your website:`,
      `• Booking Code: ${bookingCode}`,
      `• Guest / Host: ${input.customer_name}`,
      `• Selection: ${pricing.offering.title}`,
      `• Dates: ${stayWindow}`,
      `• Guests: ${input.quantity_or_guests}`,
      `• Estimated Total: ${formatXaf(pricing.totalXaf)}`,
      input.notes ? `• Notes: ${input.notes}` : null,
      `Please confirm availability. Thank you!`,
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        booking_code: bookingCode,
        record: payload,
        whatsapp_url: buildWhatsAppUrl(whatsappMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      {
        ok: false,
        error:
          "Our reservation database is temporarily unreachable. Please contact our desk on WhatsApp.",
        details: message,
      },
      { status: 503 }
    );
  }
}
