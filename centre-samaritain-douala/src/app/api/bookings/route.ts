import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateAppointmentCode,
  getServiceById,
} from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { appointmentSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

const PATIENT_CATEGORY_LABELS: Record<string, string> = {
  adulte: "Adulte",
  enfant: "Enfant / Pédiatrie",
  maternite: "Maternité / Suivi Prénatal",
  entreprise: "Salarié / Entreprise",
};

export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Le service de prise de rendez-vous en ligne est momentanément indisponible (configuration Supabase manquante).",
        },
        { status: 503 }
      );
    }

    const rawBody = await request.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { ok: false, error: "Requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = appointmentSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez vérifier les informations de votre rendez-vous.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const service = getServiceById(data.service_id);
    if (!service) {
      return NextResponse.json(
        { ok: false, error: "Service médical sélectionné introuvable." },
        { status: 400 }
      );
    }

    const referenceCode = generateAppointmentCode();
    const categoryLabel =
      PATIENT_CATEGORY_LABELS[data.patient_category] ?? "Adulte";

    const summaryParts = [
      service.name,
      `${data.scheduled_date} à ${data.scheduled_time}`,
      `Patient : ${categoryLabel}`,
    ];
    if (data.insurance_provider) {
      summaryParts.push(`Assurance : ${data.insurance_provider}`);
    }
    const summary = summaryParts.join(" · ");

    const details = {
      service_id: service.id,
      service_name: service.name,
      department: service.department,
      duration_label: service.durationLabel,
      price_xaf: service.priceXaf,
      patient_category: data.patient_category,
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
      total_xaf: service.priceXaf,
      summary,
      details,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre rendez-vous pour le moment. Veuillez réessayer ou appeler nos urgences 24h/24.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Bonjour ${BUSINESS_NAME} (Logpom, Douala),`,
      `Référence RDV : ${referenceCode}`,
      `Patient : ${data.customer_name} (${categoryLabel})`,
      `Service : ${service.name}`,
      `Date souhaitée : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Tarif indicatif : ${formatXaf(service.priceXaf)}`,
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
        service_name: service.name,
        department: service.department,
        duration_label: service.durationLabel,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        total_xaf: service.priceXaf,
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
