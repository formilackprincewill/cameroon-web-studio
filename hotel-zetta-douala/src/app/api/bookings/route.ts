import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateNights,
  formatXaf,
  generateReferenceCode,
  getRoomById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez vérifier les informations de votre réservation.",
          details: parsed.error.flatten(),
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

    if (data.guests > room.maxGuests) {
      return NextResponse.json(
        {
          ok: false,
          error: `La ${room.name} accueille au maximum ${room.maxGuests} voyageur(s).`,
        },
        { status: 400 }
      );
    }

    const nights = calculateNights(data.check_in, data.check_out);
    if (nights < 1 || nights > 60) {
      return NextResponse.json(
        {
          ok: false,
          error: "La durée du séjour doit être comprise entre 1 et 60 nuits.",
        },
        { status: 400 }
      );
    }

    const totalXaf = room.priceXaf * nights;
    const referenceCode = generateReferenceCode();
    const summary = `${room.name} · ${nights} nuit${nights > 1 ? "s" : ""} (${data.check_in} → ${data.check_out}) · ${data.guests} pers.`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "room_booking",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.check_in,
      scheduled_time: data.arrival_time || "14:00",
      total_xaf: totalXaf,
      summary,
      details: {
        room_id: room.id,
        room_name: room.name,
        nightly_rate_xaf: room.priceXaf,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        guests: data.guests,
        airport_pickup: Boolean(data.airport_pickup),
        breakfast_included: room.breakfastIncluded,
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Veuillez réessayer ou contacter la réception sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME},`,
      `Référence : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      `Chambre : ${room.name}`,
      `Séjour : du ${data.check_in} au ${data.check_out} (${nights} nuit${nights > 1 ? "s" : ""})`,
      `Voyageurs : ${data.guests} · Arrivée prévue : ${data.arrival_time || "14:00"}`,
      data.airport_pickup ? "Option : Transfert Aéroport de Douala (DLA) souhaité" : "",
      `Total estimé : ${formatXaf(totalXaf)}`,
      data.notes ? `Notes : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        room_name: room.name,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        guests: data.guests,
        total_xaf: totalXaf,
        summary,
        whatsapp_url: buildWhatsAppLink(whatsappText),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
