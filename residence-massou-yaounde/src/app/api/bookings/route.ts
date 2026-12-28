import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  computeNightsBetween,
  computeStayPricing,
  formatXaf,
  generateReferenceCode,
  getSuiteById,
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
    const suite = getSuiteById(data.suite_id);
    if (!suite) {
      return NextResponse.json(
        { ok: false, error: "Appartement ou suite introuvable." },
        { status: 400 }
      );
    }

    const nights = computeNightsBetween(data.check_in, data.check_out);
    if (nights < 1) {
      return NextResponse.json(
        {
          ok: false,
          error: "La date de départ doit être postérieure à la date d'arrivée.",
        },
        { status: 400 }
      );
    }

    const pricing = computeStayPricing(suite, nights, data.addons);
    const referenceCode = generateReferenceCode();

    const addonsText =
      pricing.addons.length > 0
        ? ` + ${pricing.addons.map((a) => a.name).join(", ")}`
        : "";

    const summary = `${suite.name} · ${nights} nuit${nights > 1 ? "s" : ""} (${data.check_in} → ${data.check_out}, ${data.guests} pers.)${addonsText}`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "stay",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.check_in,
      scheduled_time: data.arrival_time || "14:00",
      total_xaf: pricing.totalXaf,
      summary,
      details: {
        suite_id: suite.id,
        suite_name: suite.name,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        guests: data.guests,
        weekly_rate_applied: pricing.weeklyRateApplied,
        accommodation_xaf: pricing.accommodationXaf,
        savings_xaf: pricing.savingsXaf,
        addons: pricing.addons,
        addons_total_xaf: pricing.addonsTotalXaf,
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Merci de réessayer ou de contacter notre conciergerie WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME},`,
      `Référence : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      `Hébergement : ${suite.name}`,
      `Séjour : du ${data.check_in} au ${data.check_out} (${nights} nuit${nights > 1 ? "s" : ""})`,
      `Voyageurs : ${data.guests}`,
      pricing.addons.length > 0
        ? `Options Spa / VIP : ${pricing.addons.map((a) => a.name).join(", ")}`
        : "",
      `Montant total estimé : ${formatXaf(pricing.totalXaf)}`,
      data.notes ? `Notes : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        suite_name: suite.name,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        weekly_rate_applied: pricing.weeklyRateApplied,
        savings_xaf: pricing.savingsXaf,
        total_xaf: pricing.totalXaf,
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
