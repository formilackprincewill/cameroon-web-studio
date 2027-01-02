import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getServiceById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

const MODE_LABELS: Record<string, string> = {
  consultation_cabinet: "Consultation en clinique",
  bilan_preventif: "Bilan de santé / Prélèvement",
  suivi_assurance: "Prise en charge Assurance",
  visite_entreprise: "Visite Médicale Corporate",
};

const AGE_GROUP_LABELS: Record<string, string> = {
  adulte: "Adulte",
  enfant: "Enfant / Pédiatrie",
  senior: "Senior",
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
          error: "Veuillez vérifier les informations de votre rendez-vous médical.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const service = getServiceById(data.service_id);
    if (!service) {
      return NextResponse.json(
        { ok: false, error: "Prestation médicale sélectionnée introuvable." },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    const modeLabel = MODE_LABELS[data.consultation_mode] ?? "Consultation en clinique";
    const ageLabel = AGE_GROUP_LABELS[data.patient_age_group] ?? "Adulte";
    const totalXaf = service.priceXaf;
    const summary = `${service.name} · ${service.department}`;

    const recordDetails: Record<string, unknown> = {
      service_id: service.id,
      service_name: service.name,
      department: service.department,
      category: service.categoryLabel,
      consultation_mode: data.consultation_mode,
      consultation_mode_label: modeLabel,
      patient_age_group: ageLabel,
      insurance_provider:
        data.insurance_provider || "Paiement direct (Espèces / OM / MoMo)",
      notes: data.notes || "",
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "appointment",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalXaf,
      summary,
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre rendez-vous pour le moment. Veuillez réessayer ou contacter nos urgences sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} (Bonamoussadi) !`,
      `Référence dossier : ${referenceCode}`,
      `Patient : ${data.customer_name} (${ageLabel})`,
      `Prestation : ${service.name}`,
      `Pôle : ${service.department}`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Tarif indicatif : ${formatXaf(totalXaf)}`,
      data.insurance_provider ? `Assurance / Règlement : ${data.insurance_provider}` : "",
      data.notes ? `Motif / Précisions : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: "appointment",
        status: "pending",
        service_name: service.name,
        department: service.department,
        total_xaf: totalXaf,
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
