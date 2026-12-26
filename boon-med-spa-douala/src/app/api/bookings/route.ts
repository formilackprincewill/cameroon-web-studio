import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateBookingCode,
  getTreatmentById,
} from "@/lib/catalog";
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
    const resolvedTreatments: Array<{
      id: string;
      name: string;
      duration: string;
      quantity: number;
      unit_xaf: number;
      subtotal_xaf: number;
    }> = [];

    let totalXaf = 0;

    for (const line of data.treatments) {
      const treatment = getTreatmentById(line.id);
      if (!treatment) {
        return NextResponse.json(
          {
            ok: false,
            error: `Soin introuvable dans notre carte : ${line.id}`,
          },
          { status: 400 }
        );
      }

      const subtotal = treatment.priceXaf * line.quantity;
      totalXaf += subtotal;
      resolvedTreatments.push({
        id: treatment.id,
        name: treatment.name,
        duration: treatment.duration,
        quantity: line.quantity,
        unit_xaf: treatment.priceXaf,
        subtotal_xaf: subtotal,
      });
    }

    const referenceCode = generateBookingCode();
    const recordKind =
      data.booking_kind === "consultation" ? "consultation" : "appointment";
    const summaryPrefix =
      data.booking_kind === "consultation"
        ? "Consultation Cutanée"
        : "Rendez-vous Soin";
    const treatmentSummary = resolvedTreatments
      .map((item) =>
        item.quantity > 1 ? `${item.quantity}x ${item.name}` : item.name
      )
      .join(" · ");
    const summary = `${summaryPrefix} — ${treatmentSummary}`;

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
      total_xaf: totalXaf,
      summary,
      details: {
        booking_kind: data.booking_kind,
        treatments: resolvedTreatments,
        skin_concern: data.skin_concern || "",
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre rendez-vous pour le moment. Merci de réessayer ou de nous contacter sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME},`,
      `Réf. RDV : ${referenceCode}`,
      `Client(e) : ${data.customer_name}`,
      `Date souhaitée : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Soins : ${treatmentSummary}`,
      `Estimation : ${formatXaf(totalXaf)}`,
      data.skin_concern ? `Objectif peau : ${data.skin_concern}` : "",
      data.notes ? `Notes : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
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
