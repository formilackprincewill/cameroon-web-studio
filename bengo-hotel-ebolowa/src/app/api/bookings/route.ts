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
  return `BHE-2027-${digits}`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps de requête JSON invalide." },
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
          "Veuillez vérifier les informations de votre réservation.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const room = findRoomById(input.room_id);
  if (!room) {
    return NextResponse.json(
      { ok: false, error: "La catégorie de chambre sélectionnée est introuvable." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Le service de réservation n'est pas configuré sur le serveur.",
      },
      { status: 503 }
    );
  }

  const nights = calculateNights(input.check_in, input.check_out);
  const roomSubtotal = room.priceXaf * nights;
  const breakfastSubtotal = input.include_breakfast
    ? ADDON_PRICES.fullBreakfastPerNightXaf * nights
    : 0;
  const conferenceSubtotal = input.include_conference
    ? ADDON_PRICES.conferenceRoomFlatXaf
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
    selection_title: `${room.name} (${nights} nuit${nights > 1 ? "s" : ""})`,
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
        error: `Impossible d'enregistrer votre réservation pour le moment. Appelez ou écrivez sur WhatsApp au ${HOTEL_INFO.phonePrimary}.`,
      },
      { status: 502 }
    );
  }

  const whatsappMessage = [
    `Bonjour la réception de ${HOTEL_INFO.name},`,
    `Je viens d'effectuer une réservation en direct sur le site :`,
    `• Code de réservation : ${bookingCode}`,
    `• Client : ${input.customer_name}`,
    `• Hébergement : ${room.name}`,
    `• Séjour : du ${input.check_in} au ${input.check_out} (${nights} nuit${nights > 1 ? "s" : ""})`,
    `• Occupants : ${input.guests} personne${input.guests > 1 ? "s" : ""}`,
    input.include_breakfast
      ? `• Petit-Déjeuner Complet : Inclus (${formatXaf(breakfastSubtotal)})`
      : "",
    input.include_conference
      ? `• Salle de Conférence : Incluse (${formatXaf(conferenceSubtotal)})`
      : "",
    `• Total estimé : ${formatXaf(totalXaf)}`,
    input.notes ? `• Précisions : ${input.notes}` : "",
    `Merci de bien vouloir confirmer mon dossier.`,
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
