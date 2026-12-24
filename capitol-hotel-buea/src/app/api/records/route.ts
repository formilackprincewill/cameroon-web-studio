import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import {
  buildWhatsAppLink,
  calculateNights,
  findBanquetById,
  findRoomById,
  formatXaf,
  HOTEL_PROFILE,
} from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function generateCapitolBookingCode(): string {
  const digits = randomInt(1000, 10000);
  return `CAP-2026-${digits}`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstMessage =
      parsed.error.issues[0]?.message || "Please review the highlighted fields.";
    return NextResponse.json(
      {
        ok: false,
        error: firstMessage,
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Reservation database is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const bookingCode = generateCapitolBookingCode();
  let selectionTitle = "";
  let totalXaf = 0;
  let scheduledTime = input.scheduled_time || HOTEL_PROFILE.checkInTime;
  let endDate: string | null = null;
  let metadata: Record<string, unknown> = {};

  if (input.record_kind === "room") {
    const room = findRoomById(input.offering_id);
    if (!room) {
      return NextResponse.json(
        { ok: false, error: "Selected room category does not exist." },
        { status: 400 }
      );
    }

    const nights = calculateNights(input.scheduled_date, input.end_date);
    totalXaf = room.pricePerNightXaf * nights * input.room_count;
    selectionTitle =
      input.room_count > 1
        ? `${room.title} (${input.room_count} Rooms)`
        : room.title;
    scheduledTime = input.scheduled_time || HOTEL_PROFILE.checkInTime;
    endDate = input.end_date;
    metadata = {
      offering_id: room.id,
      nightly_rate_xaf: room.pricePerNightXaf,
      nights,
      room_count: input.room_count,
      bed_type: room.bedType,
      kitchen_request: input.kitchen_request || null,
    };
  } else {
    const pkg = findBanquetById(input.offering_id);
    if (!pkg) {
      return NextResponse.json(
        { ok: false, error: "Selected banquet package does not exist." },
        { status: 400 }
      );
    }

    totalXaf = pkg.priceXaf;
    selectionTitle = pkg.title;
    scheduledTime = input.scheduled_time || "10:00";
    endDate = input.end_date || input.scheduled_date;
    metadata = {
      offering_id: pkg.id,
      package_rate_xaf: pkg.priceXaf,
      event_type: input.event_type,
      capacity_label: pkg.capacityLabel,
      catering_preference: input.catering_preference || null,
    };
  }

  const recordPayload = {
    business_slug: BUSINESS_SLUG,
    booking_code: bookingCode,
    record_kind: input.record_kind,
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_email: input.customer_email || null,
    selection_title: selectionTitle,
    scheduled_date: input.scheduled_date,
    scheduled_time: scheduledTime,
    end_date: endDate,
    quantity_or_guests: input.quantity_or_guests,
    total_xaf: totalXaf,
    metadata,
    notes: input.notes || null,
    status: "pending" as const,
  };

  // Universal Supabase contract: INSERT without .select() (RLS blocks anon SELECT)
  const { error } = await supabase.from("studio_records").insert(recordPayload);

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not record your reservation right now. Please try again or confirm directly via WhatsApp.",
        details: error.message,
      },
      { status: 502 }
    );
  }

  const summaryLines =
    input.record_kind === "room"
      ? [
          `Hello Capitol Hotel Residence (Clerks Quarters, Buea),`,
          `I just submitted a Room Reservation:`,
          `• Booking Code: ${bookingCode}`,
          `• Guest: ${input.customer_name}`,
          `• Room: ${selectionTitle}`,
          `• Check-in: ${input.scheduled_date} (${scheduledTime})`,
          `• Check-out: ${endDate}`,
          `• Guests: ${input.quantity_or_guests}`,
          `• Total Estimate: ${formatXaf(totalXaf)}`,
          input.kitchen_request ? `• Kitchen Request: ${input.kitchen_request}` : "",
          `Please confirm availability.`,
        ]
      : [
          `Hello Capitol Hotel Residence (Clerks Quarters, Buea),`,
          `I just submitted a Banquet & Conference Hall Reservation:`,
          `• Booking Code: ${bookingCode}`,
          `• Organizer: ${input.customer_name}`,
          `• Package: ${selectionTitle}`,
          `• Event Type: ${input.event_type}`,
          `• Event Date: ${input.scheduled_date} at ${scheduledTime}`,
          `• Expected Guests: ${input.quantity_or_guests}`,
          `• Package Total: ${formatXaf(totalXaf)}`,
          input.catering_preference
            ? `• Catering / Kitchen Note: ${input.catering_preference}`
            : "",
          `Please confirm hall availability.`,
        ];

  const whatsappUrl = buildWhatsAppLink(summaryLines.filter(Boolean).join("\n"));

  return NextResponse.json(
    {
      ok: true,
      booking_code: bookingCode,
      record: recordPayload,
      whatsapp_url: whatsappUrl,
    },
    { status: 201 }
  );
}
