import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/fleet";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

const INQUIRY_LABELS: Record<string, string> = {
  compte_entreprise: "Compte Entreprise & Facturation",
  flotte_mariage: "Cortège Mariage & Cérémonie",
  delegation_vip: "Délégation Officielle & VIP",
  location_longue_duree: "Location Longue Durée / Expatriés",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = createInquirySchema.safeParse(body);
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
    const topicLabel = INQUIRY_LABELS[data.inquiry_type] ?? data.inquiry_type;
    const prefix = data.company_or_event
      ? `[${topicLabel} · ${data.company_or_event}]`
      : `[${topicLabel}]`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      message: `${prefix} ${data.message}`,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'envoyer votre demande pour le moment. Vous pouvez nous écrire directement à levelrentalcars@gmail.com.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Merci. Notre direction commerciale de Bonamoussadi a bien reçu votre demande et vous recontactera sous peu.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
