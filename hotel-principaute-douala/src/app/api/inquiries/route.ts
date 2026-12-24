import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

const INQUIRY_LABELS: Record<string, string> = {
  corporate: "Compte Corporate / Entreprise",
  group: "Réservation Groupe / Délégation",
  long_stay: "Séjour Longue Durée",
  airport: "Transfert Aéroport DLA & Conciergerie",
  general: "Demande d'Information",
};

export async function POST(request: Request) {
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
          error:
            parsed.error.issues[0]?.message ??
            "Veuillez vérifier les champs de votre demande.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { ok: false, error: "Service de messagerie temporairement indisponible." },
        { status: 503 }
      );
    }

    const subjectBase = INQUIRY_LABELS[data.inquiry_type] ?? "Demande Corporate";
    const subject = data.company_name
      ? `${subjectBase} — ${data.company_name}`
      : subjectBase;

    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      sender_name: data.sender_name,
      sender_phone: data.sender_phone,
      sender_email: data.sender_email ?? null,
      subject,
      message: data.message,
      status: "new",
    });

    if (error) {
      console.error("[POST /api/inquiries] Supabase insert error:", error.message);
      return NextResponse.json(
        {
          ok: false,
          error: "Impossible d'envoyer votre demande pour le moment.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, message: "Votre demande a bien été transmise à la direction." },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors de l'envoi de la demande." },
      { status: 500 }
    );
  }
}
