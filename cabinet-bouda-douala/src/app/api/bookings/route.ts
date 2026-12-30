import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  PRACTITIONER_NAME,
  buildWhatsAppLink,
  formatXaf,
  generateAppointmentCode,
  getTreatmentById,
} from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { appointmentSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Service de réservation momentanément indisponible (configuration Supabase manquante).",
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

    const parsed = appointmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez vérifier les informations de votre rendez-vous.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const treatment = getTreatmentById(data.treatment_id);
    if (!treatment) {
      return NextResponse.json(
        { ok: false, error: "Soin dentaire sélectionné introuvable." },
        { status: 400 }
      );
    }

    const referenceCode = generateAppointmentCode();
    const patientLabel = data.patient_type === "enfant" ? "Enfant" : "Adulte";
    const summaryParts = [
      treatment.name,
      `${data.scheduled_date} à ${data.scheduled_time}`,
      `Patient : ${patientLabel}`,
    ];
    if (data.insurance_provider) {
      summaryParts.push(`Assurance : ${data.insurance_provider}`);
    }
    const summary = summaryParts.join(" · ");

    const details = {
      treatment_id: treatment.id,
      treatment_name: treatment.name,
      category: treatment.category,
      duration_label: treatment.durationLabel,
      price_xaf: treatment.priceXaf,
      patient_type: data.patient_type,
      insurance_provider: data.insurance_provider || "",
      notes: data.notes || "",
    };

    // CRITICAL RLS RULE: anon has INSERT-only access; never chain .select()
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
      total_xaf: treatment.priceXaf,
      summary,
      details,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre rendez-vous pour le moment. Veuillez réessayer ou nous contacter sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Bonjour ${BUSINESS_NAME} (${PRACTITIONER_NAME}),`,
      `Référence RDV : ${referenceCode}`,
      `Patient : ${data.customer_name} (${patientLabel})`,
      `Soin demandé : ${treatment.name}`,
      `Date souhaitée : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Tarif indicatif : ${formatXaf(treatment.priceXaf)}`,
      data.insurance_provider
        ? `Assurance / Mutuelle : ${data.insurance_provider}`
        : "",
      data.notes ? `Précisions : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        treatment_name: treatment.name,
        duration_label: treatment.durationLabel,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        total_xaf: treatment.priceXaf,
        summary,
        whatsapp_url: buildWhatsAppLink(whatsappMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
