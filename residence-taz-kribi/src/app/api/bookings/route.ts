import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateNights,
  formatXaf,
  generateBookingCode,
  getAccommodationById,
} from "@/lib/catalog";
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
      const firstIssue = parsed.error.issues[0]?.message;
      return NextResponse.json(
        {
          ok: false,
          error:
            firstIssue || "Veuillez vérifier les informations de votre séjour.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const room = getAccommodationById(data.room_id);
    if (!room) {
      return NextResponse.json(
        { ok: false, error: "Hébergement sélectionné introuvable." },
        { status: 400 }
      );
    }

    const nights = calculateNights(data.check_in, data.check_out);
    if (nights < 1 || nights > 30) {
      return NextResponse.json(
        {
          ok: false,
          error: "La durée du séjour doit être comprise entre 1 et 30 nuits.",
        },
        { status: 400 }
      );
    }

    const totalXaf = room.nightlyXaf * nights;
    const referenceCode = generateBookingCode();
    const guestLabel =
      data.children > 0
        ? `${data.adults} adulte${data.adults > 1 ? "s" : ""}, ${data.children} enfant${data.children > 1 ? "s" : ""}`
        : `${data.adults} adulte${data.adults > 1 ? "s" : ""}`;

    const summary = `${room.name} · ${nights} nuit${nights > 1 ? "s" : ""} (${data.check_in} → ${data.check_out}) · ${guestLabel}`;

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
      details: {
        room_id: room.id,
        room_name: room.name,
        nightly_xaf: room.nightlyXaf,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        adults: data.adults,
        children: data.children,
        arrival_time: data.arrival_time,
        special_requests: data.special_requests || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Contactez-nous sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} (Mpalla, Kribi) !`,
      `Référence : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      `Hébergement : ${room.name}`,
      `Séjour : du ${data.check_in} au ${data.check_out} (${nights} nuit${nights > 1 ? "s" : ""})`,
      `Voyageurs : ${guestLabel}`,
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
        nights,
        check_in: data.check_in,
        check_out: data.check_out,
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
