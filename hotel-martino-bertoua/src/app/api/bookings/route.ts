import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  BUSINESS_SLUG,
  generateReferenceCode,
  getSupabaseClient,
} from "@/lib/supabase";
import {
  ADDON_PRICES,
  calculateNights,
  getRoomById,
} from "@/lib/hotel-data";

const bookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez saisir votre nom complet (minimum 2 caractères).")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez saisir un numéro de téléphone valide.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  room_id: z.enum(["standard", "superieure", "executive", "royale"]),
  check_in: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date d'arrivée invalide (AAAA-MM-JJ)."),
  check_out: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date de départ invalide (AAAA-MM-JJ)."),
  guests: z.coerce.number().int().min(1).max(6).default(1),
  include_breakfast: z.boolean().default(false),
  include_vip_meeting: z.boolean().default(false),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Corps de requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Données de réservation invalides.";
      return NextResponse.json(
        { ok: false, error: firstError, details: parsed.error.flatten() },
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

    const nights = calculateNights(data.check_in, data.check_out);
    if (nights < 1 || nights > 60) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "La date de départ doit être postérieure à la date d'arrivée (1 à 60 nuits).",
        },
        { status: 400 }
      );
    }

    const roomSubtotal = room.pricePerNight * nights;
    const breakfastTotal = data.include_breakfast
      ? ADDON_PRICES.breakfastPerNight * nights
      : 0;
    const vipMeetingTotal = data.include_vip_meeting
      ? ADDON_PRICES.vipMeetingFlat
      : 0;
    const totalXaf = roomSubtotal + breakfastTotal + vipMeetingTotal;

    const referenceCode = generateReferenceCode();
    const supabase = getSupabaseClient();

    // CRITICAL RLS RULE: anon has INSERT-only access; NEVER chain .select() after .insert()
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      record_kind: "booking",
      reference_code: referenceCode,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      service_name: room.name,
      scheduled_date: data.check_in,
      scheduled_time: "14:00",
      party_size: data.guests,
      amount_xaf: totalXaf,
      status: "pending",
      notes: data.notes || null,
      metadata: {
        room_id: room.id,
        room_name: room.name,
        nightly_rate_xaf: room.pricePerNight,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        include_breakfast: data.include_breakfast,
        breakfast_xaf: breakfastTotal,
        include_vip_meeting: data.include_vip_meeting,
        vip_meeting_xaf: vipMeetingTotal,
        room_subtotal_xaf: roomSubtotal,
        total_xaf: totalXaf,
      },
    });

    if (error) {
      console.error("[POST /api/bookings] Supabase insert error:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Veuillez réessayer ou nous contacter sur WhatsApp.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        booking: {
          reference_code: referenceCode,
          customer_name: data.customer_name,
          customer_phone: data.customer_phone,
          customer_email: data.customer_email || null,
          room_id: room.id,
          service_name: room.name,
          check_in: data.check_in,
          check_out: data.check_out,
          nights,
          guests: data.guests,
          include_breakfast: data.include_breakfast,
          breakfast_xaf: breakfastTotal,
          include_vip_meeting: data.include_vip_meeting,
          vip_meeting_xaf: vipMeetingTotal,
          room_subtotal_xaf: roomSubtotal,
          amount_xaf: totalXaf,
          status: "pending",
          notes: data.notes || null,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/bookings] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}
