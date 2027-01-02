import { NextRequest, NextResponse } from "next/server";
import {
  ADDONS,
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateNights,
  formatXaf,
  generateReferenceCode,
  getStayTierById,
} from "@/lib/hotel";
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
      const firstIssue =
        parsed.error.issues[0]?.message ??
        "Veuillez vérifier les informations de votre séjour.";
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue,
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const tier = getStayTierById(data.tier_id);
    if (!tier) {
      return NextResponse.json(
        { ok: false, error: "Catégorie de chambre sélectionnée introuvable." },
        { status: 400 }
      );
    }

    const nights = calculateNights(data.check_in, data.check_out);
    const roomSubtotalXaf = tier.pricePerNightXaf * nights;
    const transferXaf = data.include_airport_transfer
      ? ADDONS.airportTransfer.priceXaf
      : 0;
    const dinnerXaf = data.include_terroir_dinner
      ? ADDONS.terroirDinner.priceXaf
      : 0;
    const totalXaf = roomSubtotalXaf + transferXaf + dinnerXaf;

    const addonsList: string[] = [];
    if (data.include_airport_transfer) {
      addonsList.push(ADDONS.airportTransfer.label);
    }
    if (data.include_terroir_dinner) {
      addonsList.push(ADDONS.terroirDinner.label);
    }

    const summary = [
      `${tier.name} (${nights} nuit${nights > 1 ? "s" : ""})`,
      `${data.guests} pers.`,
      addonsList.length > 0 ? `+ ${addonsList.join(" & ")}` : "",
    ]
      .filter(Boolean)
      .join(" · ");

    const details: Record<string, unknown> = {
      tier_id: tier.id,
      tier_name: tier.name,
      price_per_night_xaf: tier.pricePerNightXaf,
      check_in: data.check_in,
      check_out: data.check_out,
      nights,
      guests: data.guests,
      include_airport_transfer: data.include_airport_transfer,
      include_terroir_dinner: data.include_terroir_dinner,
      room_subtotal_xaf: roomSubtotalXaf,
      transfer_xaf: transferXaf,
      dinner_xaf: dinnerXaf,
      organization: data.organization || "",
      notes: data.notes || "",
    };

    const supabase = getSupabaseClient();
    let referenceCode = generateReferenceCode();
    let insertError: { code?: string; message: string } | null = null;

    for (let attempt = 0; attempt < 3; attempt++) {
      // CRITICAL RLS RULE: anon has INSERT-only RLS on public.studio_records — NEVER chain .select()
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

      if (!error) {
        insertError = null;
        break;
      }

      insertError = error;
      if (error.code === "23505") {
        referenceCode = generateReferenceCode();
        continue;
      }
      break;
    }

    if (insertError) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Merci de réessayer ou de nous contacter sur WhatsApp.",
          code: insertError.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} (Domayo, Maroua) !`,
      `Référence réservation : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      data.organization ? `Organisation / ONG : ${data.organization}` : "",
      `Hébergement : ${tier.name}`,
      `Séjour : du ${data.check_in} au ${data.check_out} (${nights} nuit${nights > 1 ? "s" : ""})`,
      `Arrivée estimée : ${data.arrival_time} · ${data.guests} personne${data.guests > 1 ? "s" : ""}`,
      addonsList.length > 0 ? `Options : ${addonsList.join(", ")}` : "",
      `Total estimé : ${formatXaf(totalXaf)}`,
      data.notes ? `Remarques : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: "booking",
        status: "pending",
        tier_name: tier.name,
        check_in: data.check_in,
        check_out: data.check_out,
        arrival_time: data.arrival_time,
        nights,
        guests: data.guests,
        room_subtotal_xaf: roomSubtotalXaf,
        transfer_xaf: transferXaf,
        dinner_xaf: dinnerXaf,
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
