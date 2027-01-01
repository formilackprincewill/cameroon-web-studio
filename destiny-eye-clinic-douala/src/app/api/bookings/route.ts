import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  VISIT_REASONS,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getServiceById,
} from "@/lib/clinic-data";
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
          error: "Veuillez vérifier les informations de votre rendez-vous.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const service = getServiceById(data.service_id);
    if (!service) {
      return NextResponse.json(
        { ok: false, error: "Prestation ophtalmologique introuvable." },
        { status: 400 }
      );
    }

    const reasonMatch = VISIT_REASONS.find((r) => r.id === data.visit_reason);
    const reasonLabel = reasonMatch?.label ?? "Consultation ophtalmologique";
    const referenceCode = generateReferenceCode();
    const totalXaf = service.priceXaf;
    const summary = `${service.name} · ${reasonLabel}`;

    const recordDetails: Record<string, unknown> = {
      service_id: service.id,
      service_name: service.name,
      category: service.categoryLabel,
      visit_reason: data.visit_reason,
      visit_reason_label: reasonLabel,
      has_prescription: data.has_prescription,
      insurance_provider: data.insurance_provider || "Paiement direct",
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
            "Impossible d'enregistrer votre rendez-vous pour le moment. Veuillez réessayer ou nous contacter sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} (Logpom) !`,
      `Référence dossier : ${referenceCode}`,
      `Patient : ${data.customer_name}`,
      `Soin / Prestation : ${service.name}`,
      `Motif : ${reasonLabel}`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Tarif indicatif : ${formatXaf(totalXaf)}`,
      data.insurance_provider
        ? `Assurance / Mutuelle : ${data.insurance_provider}`
        : "",
      data.has_prescription
        ? "Ordonnance : Déjà disponible"
        : "Ordonnance : Bilan complet souhaité sur place",
      data.notes ? `Précisions : ${data.notes}` : "",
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
