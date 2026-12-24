import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import {
  AIRPORT_TRANSFER_XAF,
  BUSINESS_SLUG,
  buildWhatsAppBookingUrl,
  getRoomById,
  xafToEur,
} from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

function computeNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`).getTime();
  const end = new Date(`${checkOut}T00:00:00Z`).getTime();
  return Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
}

function generateReferenceCode(): string {
  const suffix = randomInt(1000, 9999);
  return `HLP-2026-${suffix}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Corps de requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsed.error.issues[0]?.message ??
            "Veuillez vérifier les champs du formulaire.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const room = getRoomById(data.room_id);
    if (!room) {
      return NextResponse.json(
        { ok: false, error: "Catégorie de chambre introuvable." },
        { status: 400 }
      );
    }

    const nights = computeNights(data.check_in, data.check_out);
    const roomSubtotalXaf = room.priceXaf * nights;
    const transferFeeXaf = data.airport_transfer ? AIRPORT_TRANSFER_XAF : 0;
    const totalXaf = roomSubtotalXaf + transferFeeXaf;
    const totalEur = xafToEur(totalXaf);
    const referenceCode = generateReferenceCode();

    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Configuration base de données indisponible. Contactez la réception sur WhatsApp.",
        },
        { status: 503 }
      );
    }

    const metadata = {
      room_id: room.id,
      room_name_fr: room.nameFr,
      room_name_en: room.nameEn,
      nightly_rate_xaf: room.priceXaf,
      check_in: data.check_in,
      check_out: data.check_out,
      nights,
      guests: data.guests,
      airport_transfer: data.airport_transfer,
      airport_transfer_fee_xaf: transferFeeXaf,
      flight_number: data.flight_number ?? null,
      preferred_currency: data.currency,
      preferred_lang: data.lang,
      amount_eur: totalEur,
    };

    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_type: "reservation",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email ?? null,
      service_name: room.nameFr,
      scheduled_date: data.check_in,
      scheduled_time: "14:00",
      amount_xaf: totalXaf,
      status: "pending",
      notes: data.special_requests ?? null,
      metadata,
    });

    if (error) {
      console.error("[POST /api/records] Supabase insert error:", error.message);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer la réservation pour le moment. Veuillez réessayer ou contacter la réception.",
        },
        { status: 500 }
      );
    }

    const whatsappUrl = buildWhatsAppBookingUrl({
      referenceCode,
      customerName: data.customer_name,
      roomName: data.lang === "en" ? room.nameEn : room.nameFr,
      checkIn: data.check_in,
      checkOut: data.check_out,
      nights,
      totalXaf,
      airportTransfer: data.airport_transfer,
      flightNumber: data.flight_number,
      lang: data.lang,
    });

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        whatsapp_url: whatsappUrl,
        booking: {
          reference_code: referenceCode,
          customer_name: data.customer_name,
          customer_phone: data.customer_phone,
          room_id: room.id,
          room_name_fr: room.nameFr,
          room_name_en: room.nameEn,
          check_in: data.check_in,
          check_out: data.check_out,
          nights,
          guests: data.guests,
          airport_transfer: data.airport_transfer,
          flight_number: data.flight_number ?? null,
          nightly_rate_xaf: room.priceXaf,
          transfer_fee_xaf: transferFeeXaf,
          amount_xaf: totalXaf,
          amount_eur: totalEur,
          status: "pending",
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/records] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors de la création de la réservation." },
      { status: 500 }
    );
  }
}
