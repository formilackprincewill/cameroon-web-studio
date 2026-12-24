import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  buildWhatsAppBookingUrl,
  calculateNights,
  getRoomByIdOrName,
} from "@/lib/rooms";
import { getSupabaseClient } from "@/lib/supabase";
import { bookingSchema } from "@/lib/validation";

function generateBookingCode(): string {
  const num = crypto.randomInt(1000, 9999);
  return `MPH-2026-${num}`;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstIssue = parsed.error.issues[0]?.message ?? "Validation failed.";
    return NextResponse.json(
      {
        error: firstIssue,
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const room = getRoomByIdOrName(data.room_type);
  if (!room) {
    return NextResponse.json(
      { error: "Selected room tier does not exist." },
      { status: 400 }
    );
  }

  const nights = calculateNights(data.check_in, data.check_out);
  if (nights < 1 || nights > 90) {
    return NextResponse.json(
      { error: "Stay duration must be between 1 and 90 nights." },
      { status: 400 }
    );
  }

  // Server-authoritative XAF pricing — never trust client totals
  const nightlyRateXaf = room.nightlyRateXaf;
  const totalXaf = nights * nightlyRateXaf;

  try {
    const supabase = getSupabaseClient();

    let bookingCode = generateBookingCode();
    let insertError: { code?: string; message?: string } | null = null;

    // Retry up to 3 times if a randomly generated booking_code collides
    for (let attempt = 0; attempt < 3; attempt++) {
      const payload = {
        booking_code: bookingCode,
        guest_name: data.guest_name,
        guest_phone: data.guest_phone,
        guest_email: data.guest_email ? data.guest_email : null,
        room_type: room.name,
        nightly_rate_xaf: nightlyRateXaf,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        guests: data.guests,
        total_xaf: totalXaf,
        special_requests: data.special_requests ? data.special_requests : null,
        status: "pending" as const,
      };

      // IMPORTANT: Do NOT chain .select() after .insert() — anon has INSERT-only RLS
      const { error } = await supabase.from("hotel_bookings").insert(payload);

      if (!error) {
        insertError = null;
        break;
      }

      if (error.code === "23505" && attempt < 2) {
        bookingCode = generateBookingCode();
        continue;
      }

      insertError = error;
      break;
    }

    if (insertError) {
      console.error("Supabase hotel_bookings insert error:", insertError);
      return NextResponse.json(
        {
          error:
            "We could not save your reservation right now. Please try again or reserve directly on WhatsApp.",
        },
        { status: 500 }
      );
    }

    const booking = {
      booking_code: bookingCode,
      guest_name: data.guest_name,
      guest_phone: data.guest_phone,
      guest_email: data.guest_email ? data.guest_email : null,
      room_type: room.name,
      nightly_rate_xaf: nightlyRateXaf,
      check_in: data.check_in,
      check_out: data.check_out,
      nights,
      guests: data.guests,
      total_xaf: totalXaf,
      special_requests: data.special_requests ? data.special_requests : null,
      status: "pending" as const,
      created_at: new Date().toISOString(),
    };

    const whatsappUrl = buildWhatsAppBookingUrl({
      bookingCode,
      guestName: data.guest_name,
      roomName: room.name,
      checkIn: data.check_in,
      checkOut: data.check_out,
      nights,
      guests: data.guests,
      totalXaf,
    });

    return NextResponse.json(
      {
        booking_code: bookingCode,
        booking,
        whatsapp_url: whatsappUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Booking route unexpected error:", err);
    return NextResponse.json(
      {
        error:
          "Unable to reach the reservation database right now. Please contact reception on WhatsApp.",
      },
      { status: 503 }
    );
  }
}
