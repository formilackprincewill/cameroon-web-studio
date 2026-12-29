import { NextRequest, NextResponse } from "next/server";
import {
  AIRPORT_TRANSFER_XAF,
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateNights,
  formatXaf,
  generateBookingCode,
  getRoomById,
} from "@/lib/hotel";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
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
        { ok: false, error: "Chambre ou suite introuvable." },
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
    const roomSubtotalXaf = room.priceXaf * nights;
    const complimentaryTransfer =
      room.id === "suite-prestige-affaires" && nights >= 3;
    const transferFeeXaf =
      data.airport_transfer && !complimentaryTransfer
        ? AIRPORT_TRANSFER_XAF
        : 0;
    const totalXaf = roomSubtotalXaf + transferFeeXaf;

    const referenceCode = generateBookingCode();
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
      scheduled_time: "14:00",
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
        airport_transfer: data.airport_transfer,
        complimentary_transfer: complimentaryTransfer,
        transfer_fee_xaf: transferFeeXaf,
        special_requests: data.special_requests || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Merci de réessayer ou de nous contacter sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Bonjour ${BUSINESS_NAME},`,
      `Je viens d'effectuer une réservation directe :`,
      `Référence : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      `Chambre : ${room.name}`,
      `Séjour : du ${data.check_in} au ${data.check_out} (${nights} nuit${nights > 1 ? "s" : ""})`,
      `Voyageurs : ${data.guests}`,
      data.airport_transfer
        ? complimentaryTransfer
          ? "Navette aéroport : Offerte (Suite Prestige 3+ nuits)"
          : `Navette aéroport : Oui (+${formatXaf(AIRPORT_TRANSFER_XAF)})`
        : "Navette aéroport : Non",
      `Total estimé : ${formatXaf(totalXaf)}`,
      data.special_requests ? `Demande particulière : ${data.special_requests}` : "",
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
