import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

const inquirySchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez saisir votre nom complet.")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez saisir un numéro de téléphone valide.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  organization: z.string().trim().max(120).optional().or(z.literal("")),
  inquiry_type: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner un objet.")
    .max(100),
  message: z
    .string()
    .trim()
    .min(10, "Veuillez détailler votre demande (minimum 10 caractères).")
    .max(2000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Corps de requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Formulaire incomplet ou invalide.";
      return NextResponse.json(
        { ok: false, error: firstError, details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const subject = data.organization
      ? `${data.inquiry_type} — ${data.organization}`
      : data.inquiry_type;

    const supabase = getSupabaseClient();

    // CRITICAL RLS RULE: anon has INSERT-only access; NEVER chain .select() after .insert()
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      subject,
      message: data.message,
      status: "new",
    });

    if (error) {
      console.error("[POST /api/inquiries] Supabase insert error:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'envoyer votre demande pour le moment. Merci de réessayer ou d'appeler la réception.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Votre demande a bien été transmise à la direction de l'Hôtel Martino. Notre équipe vous répondra très rapidement.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}
