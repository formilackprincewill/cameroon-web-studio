import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getTreatmentById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

const PATIENT_TYPE_LABELS: Record<string, string> = {
  nouveau: "Nouveau patient",
  suivi: "Patient suivi",
  enfant: "Enfant / Pédodontie",
  urgence: "Urgence dentaire",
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

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez vérifier les informations du rendez-vous.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const treatment = getTreatmentById(data.treatment_id);
    if (!treatment) {
      return NextResponse.json(
        { ok: false, error: "Le soin sélectionné est introuvable." },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    const patientTypeLabel =
      PATIENT_TYPE_LABELS[data.patient_type] || "Patient";
    const summary = `${treatment.name} · ${patientTypeLabel}`;
    const recordKind =
      data.patient_type === "urgence" ? "emergency" : "appointment";

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: recordKind,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: treatment.priceXaf,
      summary,
      details: {
        treatment_id: treatment.id,
        treatment_name: treatment.name,
        category: treatment.category,
        duration: treatment.duration,
        patient_type: data.patient_type,
        patient_type_label: patientTypeLabel,
        insurance_provider: data.insurance_provider || "",
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre rendez-vous pour le moment. Veuillez réessayer ou nous joindre par WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME},`,
      `Je viens de réserver un rendez-vous en ligne :`,
      `Référence : ${referenceCode}`,
      `Patient : ${data.customer_name}`,
      `Profil : ${patientTypeLabel}`,
      `Soin : ${treatment.name} (Tarif indicatif : ${formatXaf(treatment.priceXaf)})`,
      `Date & heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      data.insurance_provider ? `Assurance : ${data.insurance_provider}` : "",
      data.notes ? `Remarques : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        treatment_name: treatment.name,
        total_xaf: treatment.priceXaf,
        summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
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
