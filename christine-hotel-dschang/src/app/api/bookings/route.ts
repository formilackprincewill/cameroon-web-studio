import { NextRequest, NextResponse } from "next/server";
import {
  BREAKFAST_PRICE_PER_NIGHT_XAF,
  BUSINESS_NAME,
  BUSINESS_SLUG,
  EXCURSION_FLAT_PRICE_XAF,
  buildWhatsAppUrl,
  calculateNights,
  calculateStayPricing,
  formatXaf,
  generateBookingCode,
  getRoomById,
} from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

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
          error:
            parsed.error.issues[0]?.message ??
            "Veuillez vérifier les informations de votre réservation.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const room = getRoomById(data.room_id);
    if (!room) {
      return NextResponse.json(
        { ok: false, error: "Catégorie de chambre sélectionnée invalide." },
        { status: 400 }
      );
    }

    const nights = calculateNights(data.check_in, data.check_out);
    const pricing = calculateStayPricing({
      pricePerNightXaf: room.pricePerNightXaf,
      nights,
      includeBreakfast: data.include_breakfast,
      includeExcursion: data.include_excursion,
    });

    const optionsList: string[] = [];
    if (data.include_breakfast) {
      optionsList.push("Petit-Déjeuner Montagnard");
    }
    if (data.include_excursion) {
      optionsList.push("Excursion Musée des Civilisations & Lac Municipal");
    }

    const summary = `${room.name} · ${nights} nuit${nights > 1 ? "s" : ""} (${data.check_in} → ${data.check_out})${
      optionsList.length > 0 ? ` · ${optionsList.join(" + ")}` : ""
    }`;

    const supabase = getSupabaseClient();
    let referenceCode = generateBookingCode();
    let insertError: { code?: string; message: string } | null = null;

    for (let attempt = 0; attempt < 3; attempt++) {
      // CRITICAL RLS RULE: anon has INSERT-only RLS on studio_records — NEVER chain .select()
      const { error } = await supabase.from("studio_records").insert({
        business_slug: BUSINESS_SLUG,
        reference_code: referenceCode,
        record_kind: "booking",
        status: "pending",
        customer_name: data.customer_name,
        customer_phone: data.customer_phone,
        customer_email: data.customer_email || null,
        scheduled_date: data.check_in,
        scheduled_time: data.arrival_time || "14:00",
        total_xaf: pricing.totalXaf,
        summary,
        details: {
          room_id: room.id,
          room_name: room.name,
          nightly_rate_xaf: room.pricePerNightXaf,
          check_in: data.check_in,
          check_out: data.check_out,
          nights,
          guest_count: data.guest_count,
          include_breakfast: data.include_breakfast,
          breakfast_rate_xaf: data.include_breakfast
            ? BREAKFAST_PRICE_PER_NIGHT_XAF
            : 0,
          breakfast_total_xaf: pricing.breakfastTotalXaf,
          include_excursion: data.include_excursion,
          excursion_total_xaf: data.include_excursion
            ? EXCURSION_FLAT_PRICE_XAF
            : 0,
          room_subtotal_xaf: pricing.roomSubtotalXaf,
          arrival_time: data.arrival_time || "14:00",
          notes: data.notes || "",
        },
      });

      if (!error) {
        insertError = null;
        break;
      }

      insertError = error;
      if (error.code === "23505") {
        referenceCode = generateBookingCode();
        continue;
      }
      break;
    }

    if (insertError) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Contactez la réception 24h/24 sur WhatsApp.",
          code: insertError.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Je souhaite confirmer ma réservation :`,
      `• Code : ${referenceCode}`,
      `• Client : ${data.customer_name}`,
      `• Hébergement : ${room.name}`,
      `• Séjour : du ${data.check_in} au ${data.check_out} (${nights} nuit${nights > 1 ? "s" : ""})`,
      `• Occupants : ${data.guest_count} personne${data.guest_count > 1 ? "s" : ""}`,
      data.include_breakfast
        ? `• Option : Petit-Déjeuner Montagnard (${formatXaf(pricing.breakfastTotalXaf)})`
        : "",
      data.include_excursion
        ? `• Option : Excursion Musée des Civilisations & Lac Municipal (${formatXaf(pricing.excursionTotalXaf)})`
        : "",
      `• Total estimé : ${formatXaf(pricing.totalXaf)}`,
      data.notes ? `• Remarques : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: "booking",
        status: "pending",
        customer_name: data.customer_name,
        customer_phone: data.customer_phone,
        room_name: room.name,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        guest_count: data.guest_count,
        include_breakfast: data.include_breakfast,
        include_excursion: data.include_excursion,
        room_subtotal_xaf: pricing.roomSubtotalXaf,
        breakfast_total_xaf: pricing.breakfastTotalXaf,
        excursion_total_xaf: pricing.excursionTotalXaf,
        total_xaf: pricing.totalXaf,
        summary,
        whatsapp_url: buildWhatsAppUrl(whatsappMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
