import crypto from "crypto";
import { NextResponse } from "next/server";
import {
  buildBookingWhatsAppUrl,
  calculateStayPricing,
} from "@/lib/apartments";
import { createSupabaseServerClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

function generateBookingCode(): string {
  return `RVE-2026-${crypto.randomInt(1000, 10000)}`;
}

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createBookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed. Please review your reservation details.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const pricing = calculateStayPricing(
    input.apartment_type,
    input.check_in,
    input.check_out
  );

  if (!pricing) {
    return NextResponse.json(
      { error: "Unable to calculate stay pricing for the selected residence and dates." },
      { status: 400 }
    );
  }

  try {
    const supabase = createSupabaseServerClient();

    let bookingCode = generateBookingCode();
    let insertError: { code?: string; message: string } | null = null;

    for (let attempt = 0; attempt < 3; attempt++) {
      const payload = {
        booking_code: bookingCode,
        guest_name: input.guest_name,
        guest_phone: input.guest_phone,
        guest_email: input.guest_email,
        guest_origin: input.guest_origin,
        apartment_type: pricing.apartment.name,
        nightly_rate_xaf: pricing.nightlyRateXaf,
        check_in: input.check_in,
        check_out: input.check_out,
        nights: pricing.nights,
        guests: input.guests,
        discount_pct: pricing.discountPct,
        total_xaf: pricing.totalXaf,
        spa_or_gym_addon: input.spa_or_gym_addon,
        preferred_language: input.preferred_language,
        special_requests: input.special_requests,
        status: "pending" as const,
      };

      // INSERT-only RLS: DO NOT chain .select() after .insert()
      const { error } = await supabase.from("rovie_bookings").insert(payload);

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
      return NextResponse.json(
        {
          error: "Could not save your reservation right now. Please try again or contact us on WhatsApp.",
          code: insertError.code,
        },
        { status: 500 }
      );
    }

    const whatsappUrl = buildBookingWhatsAppUrl({
      bookingCode,
      guestName: input.guest_name,
      apartmentType: pricing.apartment.name,
      checkIn: input.check_in,
      checkOut: input.check_out,
      nights: pricing.nights,
      guests: input.guests,
      totalXaf: pricing.totalXaf,
      discountPct: pricing.discountPct,
      spaOrGymAddon: input.spa_or_gym_addon,
      guestOrigin: input.guest_origin,
      lang: input.preferred_language,
    });

    return NextResponse.json(
      {
        ok: true,
        booking: {
          booking_code: bookingCode,
          guest_name: input.guest_name,
          guest_phone: input.guest_phone,
          guest_email: input.guest_email,
          guest_origin: input.guest_origin,
          apartment_type: pricing.apartment.name,
          nightly_rate_xaf: pricing.nightlyRateXaf,
          check_in: input.check_in,
          check_out: input.check_out,
          nights: pricing.nights,
          guests: input.guests,
          discount_pct: pricing.discountPct,
          subtotal_xaf: pricing.subtotalXaf,
          discount_amount_xaf: pricing.discountAmountXaf,
          total_xaf: pricing.totalXaf,
          total_eur: pricing.totalEur,
          spa_or_gym_addon: input.spa_or_gym_addon,
          preferred_language: input.preferred_language,
          special_requests: input.special_requests,
          status: "pending",
        },
        whatsapp_url: whatsappUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      { error: "Unable to process booking.", detail: message },
      { status: 500 }
    );
  }
}
