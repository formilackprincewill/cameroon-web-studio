import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateNights,
  formatXaf,
  generateBookingCode,
  getRoomById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { bookingSchema } from "@/lib/validation";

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
        { ok: false, error: "Type de chambre introuvable." },
        { status: 400 }
      );
    }

    const nights = calculateNights(data.check_in, data.check_out);
    if (nights < 1) {
      return NextResponse.json(
        {
          ok: false,
          error: "La date de départ doit être postérieure à la date d'arrivée.",
        },
        { status: 400 }
      );
    }

    const totalXaf = room.pricePerNightXaf * nights;
    const referenceCode = generateBookingCode();
    const nightLabel = nights > 1 ? `${nights} nuits` : "1 nuit";
    const guestLabel = data.guests > 1 ? `${data.guests} pers.` : "1 pers.";
    const summary = `${room.name} · ${nightLabel} (${data.check_in} → ${data.check_out}) · ${guestLabel}`;

    const details = {
      room_id: room.id,
      room_name: room.name,
      price_per_night_xaf: room.pricePerNightXaf,
      check_in: data.check_in,
      check_out: data.check_out,
      nights,
      guests: data.guests,
      arrival_time: data.arrival_time,
      airport_transfer: data.airport_transfer,
      notes: data.notes || "",
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "booking",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.check_in,
      scheduled_time: data.arrival_time,
      total_xaf: totalXaf,
      summary,
      details,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Veuillez réessayer ou nous écrire sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      `Chambre : ${room.name}`,
      `Séjour : du ${data.check_in} au ${data.check_out} (${nightLabel})`,
      `Voyageurs : ${data.guests}`,
      `Heure d'arrivée estimée : ${data.arrival_time}`,
      data.airport_transfer ? "Option : Transfert aéroport demandé" : "",
      `Total estimé : ${formatXaf(totalXaf)}`,
      data.notes ? `Remarques : ${data.notes}` : "",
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
        total_xaf: totalXaf,
        summary,
        whatsapp_url: buildWhatsAppLink(whatsappMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
