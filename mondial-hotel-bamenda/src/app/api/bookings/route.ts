import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import {
  ADDON_PRICES,
  buildWhatsAppUrl,
  calculateNights,
  findRoomById,
  formatXaf,
  HOTEL_INFO,
} from "@/lib/hotel-data";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function generateBookingCode(): string {
  const digits = randomInt(1000, 10000);
  return `MHB-2027-${digits}`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createBookingSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Please review your reservation details and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const room = findRoomById(input.room_id);
  if (!room) {
    return NextResponse.json(
      { ok: false, error: "Selected room or suite tier was not found." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Reservation service is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const nights = calculateNights(input.check_in, input.check_out);
  const roomSubtotal = room.priceXaf * nights;
  const breakfastSubtotal = input.include_breakfast
    ? ADDON_PRICES.breakfastBuffetPerNightXaf * nights
    : 0;
  const conferenceSubtotal = input.include_conference
    ? ADDON_PRICES.conferenceHallFlatXaf
    : 0;
  const totalXaf = roomSubtotal + breakfastSubtotal + conferenceSubtotal;

  const metadata = {
    room_id: room.id,
    room_name: room.name,
    nightly_rate_xaf: room.priceXaf,
    nights,
    room_subtotal_xaf: roomSubtotal,
    include_breakfast: input.include_breakfast,
    breakfast_subtotal_xaf: breakfastSubtotal,
    include_conference: input.include_conference,
    conference_subtotal_xaf: conferenceSubtotal,
  };

  let bookingCode = generateBookingCode();
  let insertError: { code?: string; message: string } | null = null;

  const buildPayload = (code: string) => ({
    business_slug: BUSINESS_SLUG,
    booking_code: code,
    record_kind: "booking" as const,
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_email: input.customer_email?.trim() || null,
    selection_title: `${room.name} (${nights} night${nights > 1 ? "s" : ""})`,
    scheduled_date: input.check_in,
    scheduled_time: HOTEL_INFO.checkInTime,
    end_date: input.check_out,
    quantity_or_guests: input.guests,
    total_xaf: totalXaf,
    metadata,
    notes: input.notes?.trim() || null,
    status: "pending" as const,
  });

  let finalPayload = buildPayload(bookingCode);

  for (let attempt = 0; attempt < 2; attempt++) {
    finalPayload = buildPayload(bookingCode);
    // CRITICAL RLS RULE: INSERT-only policy for anon — NEVER chain .select() after .insert()
    const { error } = await supabase
      .from("studio_records")
      .insert(finalPayload);

    if (!error) {
      insertError = null;
      break;
    }

    insertError = error;
    if (error.code === "23505" && attempt === 0) {
      bookingCode = generateBookingCode();
      continue;
    }
    break;
  }

  if (insertError) {
    console.error("[POST /api/bookings] Supabase insert error:", insertError);
    return NextResponse.json(
      {
        ok: false,
        error: `We could not complete your reservation right now. Please call or WhatsApp reception at ${HOTEL_INFO.phonePrimary}.`,
      },
      { status: 502 }
    );
  }

  const whatsappMessage = [
    `Hello ${HOTEL_INFO.fullName} Reception,`,
    `I just submitted a direct reservation online:`,
    `• Booking Code: ${bookingCode}`,
    `• Guest: ${input.customer_name}`,
    `• Room: ${room.name}`,
    `• Stay: ${input.check_in} to ${input.check_out} (${nights} night${nights > 1 ? "s" : ""})`,
    `• Guests: ${input.guests}`,
    input.include_breakfast
      ? `• Breakfast Buffet: Included (${formatXaf(breakfastSubtotal)})`
      : "",
    input.include_conference
      ? `• Event / Conference Hall Access: Included (${formatXaf(conferenceSubtotal)})`
      : "",
    `• Estimated Total: ${formatXaf(totalXaf)}`,
    input.notes ? `• Special Requests: ${input.notes}` : "",
    `Please confirm my reservation.`,
  ]
    .filter(Boolean)
    .join("\n");

  return NextResponse.json(
    {
      ok: true,
      booking_code: bookingCode,
      record: {
        ...finalPayload,
        created_at: new Date().toISOString(),
      },
      breakdown: {
        nights,
        room_subtotal_xaf: roomSubtotal,
        breakfast_subtotal_xaf: breakfastSubtotal,
        conference_subtotal_xaf: conferenceSubtotal,
        total_xaf: totalXaf,
      },
      whatsapp_url: buildWhatsAppUrl(whatsappMessage),
    },
    { status: 201 }
  );
}
