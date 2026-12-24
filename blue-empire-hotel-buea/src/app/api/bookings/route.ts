import { NextResponse } from "next/server";
import {
  buildWhatsAppBookingUrl,
  calculateNights,
  findAuthoritativeSelection,
  generateBookingCode,
} from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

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

  const parsed = createBookingSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstMessage =
      parsed.error.issues[0]?.message ?? "Please review your booking details.";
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
  const authoritative = findAuthoritativeSelection(
    input.booking_kind,
    input.selection_name
  );

  if (!authoritative) {
    return NextResponse.json(
      { ok: false, error: "Unrecognized room or rooftop table selection." },
      { status: 400 }
    );
  }

  const nights =
    input.booking_kind === "room" && input.check_out
      ? calculateNights(input.check_in, input.check_out)
      : 1;

  const checkOutValue =
    input.booking_kind === "room" ? input.check_out : null;
  const preferredTimeValue =
    input.booking_kind === "rooftop" ? input.preferred_time : null;

  const unitPriceXaf = authoritative.unitPriceXaf;
  const totalXaf =
    input.booking_kind === "room" ? unitPriceXaf * nights : unitPriceXaf;

  try {
    const supabase = getSupabaseClient();
    let bookingCode = generateBookingCode();
    let insertError: { code?: string; message: string } | null = null;

    for (let attempt = 0; attempt < 3; attempt++) {
      const payload = {
        booking_code: bookingCode,
        booking_kind: input.booking_kind,
        guest_name: input.guest_name,
        guest_phone: input.guest_phone,
        guest_email: input.guest_email,
        selection_name: authoritative.name,
        unit_price_xaf: unitPriceXaf,
        check_in: input.check_in,
        check_out: checkOutValue,
        nights,
        preferred_time: preferredTimeValue,
        guests: input.guests,
        total_xaf: totalXaf,
        special_requests: input.special_requests,
        status: "pending" as const,
      };

      // CRITICAL: anon has INSERT-only RLS on blue_empire_bookings — do NOT chain .select()
      const { error } = await supabase
        .from("blue_empire_bookings")
        .insert(payload);

      if (!error) {
        insertError = null;
        break;
      }

      insertError = error;
      if (error.code === "23505") {
        bookingCode = generateBookingCode();
        continue;
      }
      break;
    }

    if (insertError) {
      console.error("[POST /api/bookings] Supabase insert failed:", insertError);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to save your reservation right now. Please try again or reach reception on WhatsApp.",
        },
        { status: 500 }
      );
    }

    const whatsappUrl = buildWhatsAppBookingUrl({
      bookingCode,
      bookingKind: input.booking_kind,
      guestName: input.guest_name,
      selectionName: authoritative.name,
      checkIn: input.check_in,
      checkOut: checkOutValue,
      nights,
      preferredTime: preferredTimeValue,
      guests: input.guests,
      totalXaf,
    });

    return NextResponse.json(
      {
        ok: true,
        booking: {
          booking_code: bookingCode,
          booking_kind: input.booking_kind,
          guest_name: input.guest_name,
          guest_phone: input.guest_phone,
          guest_email: input.guest_email,
          selection_name: authoritative.name,
          unit_price_xaf: unitPriceXaf,
          check_in: input.check_in,
          check_out: checkOutValue,
          nights,
          preferred_time: preferredTimeValue,
          guests: input.guests,
          total_xaf: totalXaf,
          special_requests: input.special_requests,
          status: "pending",
          whatsapp_url: whatsappUrl,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/bookings] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Reservation service is temporarily unavailable.",
      },
      { status: 500 }
    );
  }
}
