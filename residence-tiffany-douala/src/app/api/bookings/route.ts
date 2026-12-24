import { randomInt } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { BUSINESS } from "@/lib/i18n";
import { getSupabaseClient } from "@/lib/supabase";
import { calculateStayPricing, formatEur, formatXaf } from "@/lib/units";
import { createBookingSchema, normalizeGuestOrigin } from "@/lib/validation";

export const dynamic = "force-dynamic";

function generateBookingCode(): string {
  const year = new Date().getUTCFullYear();
  const suffix = randomInt(1000, 9999);
  return `RTF-${year}-${suffix}`;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body" },
      { status: 400 }
    );
  }

  const parsed = createBookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const pricing = calculateStayPricing(
    input.unit_type,
    input.check_in,
    input.check_out
  );

  if (!pricing) {
    return NextResponse.json(
      { error: "Invalid unit selection or stay dates" },
      { status: 400 }
    );
  }

  const bookingCode = generateBookingCode();
  const normalizedOrigin = normalizeGuestOrigin(input.guest_origin);

  const insertPayload = {
    booking_code: bookingCode,
    guest_name: input.guest_name,
    guest_phone: input.guest_phone,
    guest_email: input.guest_email ? input.guest_email : null,
    guest_origin: normalizedOrigin,
    unit_type: pricing.unit.unitType,
    nightly_rate_xaf: pricing.nightlyRateXaf,
    check_in: input.check_in,
    check_out: input.check_out,
    nights: pricing.nights,
    guests: input.guests,
    discount_pct: pricing.discountPct,
    total_xaf: pricing.totalXaf,
    airport_transfer: Boolean(input.airport_transfer),
    preferred_language: input.preferred_language,
    special_requests: input.special_requests ? input.special_requests : null,
    status: "pending" as const,
  };

  try {
    const supabase = getSupabaseClient();
    // Anon role has INSERT-only RLS; never chain .select() after .insert()
    const { error } = await supabase
      .from("residence_bookings")
      .insert(insertPayload);

    if (error) {
      console.error("[POST /api/bookings] Supabase insert error:", error.message);
      return NextResponse.json(
        { error: "Unable to save reservation right now. Please try again." },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("[POST /api/bookings] Unexpected error:", err);
    return NextResponse.json(
      { error: "Database connection unavailable." },
      { status: 503 }
    );
  }

  const lang = input.preferred_language;
  const totalFormatted = `${formatXaf(pricing.totalXaf, lang)} (~${formatEur(pricing.totalXaf, lang)})`;
  const discountNote =
    pricing.discountPct > 0
      ? lang === "fr"
        ? ` (Remise -${pricing.discountPct}% incluse)`
        : ` (${pricing.discountPct}% long-stay discount included)`
      : "";

  const message =
    lang === "fr"
      ? [
          `Bonjour Résidence Tiffany (Makepe),`,
          `Je souhaite confirmer ma réservation :`,
          `• Référence : ${bookingCode}`,
          `• Nom : ${input.guest_name}`,
          `• Unité : ${pricing.unit.nameFr}`,
          `• Dates : ${input.check_in} au ${input.check_out} (${pricing.nights} nuit${pricing.nights > 1 ? "s" : ""})`,
          `• Voyageurs : ${input.guests} · Provenance : ${normalizedOrigin}`,
          `• Total estimé : ${totalFormatted}${discountNote}`,
          input.airport_transfer
            ? `• Option : Transfert Aéroport Douala (DLA) demandé`
            : null,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Hello Résidence Tiffany (Makepe, Douala),`,
          `I would like to confirm my stay reservation:`,
          `• Booking Code: ${bookingCode}`,
          `• Guest: ${input.guest_name}`,
          `• Residence: ${pricing.unit.nameEn}`,
          `• Dates: ${input.check_in} to ${input.check_out} (${pricing.nights} night${pricing.nights > 1 ? "s" : ""})`,
          `• Guests: ${input.guests} · Origin: ${normalizedOrigin}`,
          `• Estimated Total: ${totalFormatted}${discountNote}`,
          input.airport_transfer
            ? `• Add-on: Douala International Airport (DLA) transfer requested`
            : null,
        ]
          .filter(Boolean)
          .join("\n");

  const encodedMessage = encodeURIComponent(message);
  const whatsapp_cm_url = `${BUSINESS.cmWhatsappUrl}?text=${encodedMessage}`;
  const whatsapp_fr_url = `${BUSINESS.frWhatsappUrl}?text=${encodedMessage}`;

  return NextResponse.json(
    {
      booking_code: bookingCode,
      booking: {
        ...insertPayload,
        subtotal_xaf: pricing.subtotalXaf,
        discount_xaf: pricing.discountXaf,
        total_eur: pricing.totalEur,
        created_at: new Date().toISOString(),
      },
      whatsapp_cm_url,
      whatsapp_fr_url,
    },
    { status: 201 }
  );
}
