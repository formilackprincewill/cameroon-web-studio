import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_NAME, BUSINESS_SLUG } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { inquirySchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Service de messagerie indisponible (configuration Supabase manquante).",
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez compléter tous les champs requis.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const formattedMessage = [
      `[${data.topic}]`,
      data.insurance_name ? `Assurance : ${data.insurance_name}` : null,
      data.message,
    ]
      .filter(Boolean)
      .join(" · ");

    // CRITICAL RLS RULE: anon has INSERT-only access; never chain .select()
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      message: formattedMessage,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre demande pour le moment. Veuillez nous joindre directement par téléphone ou WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: `Merci ! Le secrétariat du ${BUSINESS_NAME} a bien reçu votre message et vous répondra dans les plus brefs délais.`,
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
