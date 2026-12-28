import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/fleet";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

const INQUIRY_LABELS: Record<string, string> = {
  lld_entreprise: "Location Longue Durée (LLD) Entreprise",
  flotte_mariage: "Cortège Mariage & Cérémonie Prestige",
  protocole_aeroport: "Protocole Aéroport DLA & Délégation VIP",
  autre: "Demande Conciergerie Mobilité",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Corps de requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = createInquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez renseigner tous les champs obligatoires de votre demande.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const typeLabel = INQUIRY_LABELS[data.inquiry_type] ?? "Demande";
    const orgPart = data.company_or_event
      ? ` — ${data.company_or_event}`
      : "";

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      message: `[${typeLabel}${orgPart}] ${data.message}`,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'envoyer votre demande pour le moment. Contactez-nous directement sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Merci ! Notre équipe commerciale de Bonapriso a bien reçu votre demande et vous recontacte sous 2 heures.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
