import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getCatalogItemById,
  getExperienceById,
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
          error: "Veuillez vérifier les champs de votre réservation.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const experience = getExperienceById(data.experience_id);
    if (!experience) {
      return NextResponse.json(
        { ok: false, error: "Expérience ou espace sélectionné introuvable." },
        { status: 400 }
      );
    }

    let totalXaf =
      experience.id === "visite-degustation"
        ? experience.baseDepositXaf * data.guest_count
        : experience.baseDepositXaf;

    const resolvedItems: Array<{
      id: string;
      name: string;
      quantity: number;
      unit_xaf: number;
      subtotal_xaf: number;
    }> = [];

    for (const line of data.selected_items) {
      const item = getCatalogItemById(line.id);
      if (!item) {
        return NextResponse.json(
          { ok: false, error: `Article inconnu dans la sélection : ${line.id}` },
          { status: 400 }
        );
      }
      const subtotal = item.priceXaf * line.quantity;
      totalXaf += subtotal;
      resolvedItems.push({
        id: item.id,
        name: item.name,
        quantity: line.quantity,
        unit_xaf: item.priceXaf,
        subtotal_xaf: subtotal,
      });
    }

    const referenceCode = generateReferenceCode();
    const itemSummary =
      resolvedItems.length > 0
        ? ` · Pré-sélection: ${resolvedItems
            .map((i) => `${i.quantity}x ${i.name}`)
            .join(", ")}`
        : "";

    const summary = `${experience.label} (${data.guest_count} ${
      data.guest_count > 1 ? "convives" : "convive"
    })${itemSummary}`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: experience.recordKind,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalXaf,
      summary,
      details: {
        experience_id: experience.id,
        experience_label: experience.label,
        guest_count: data.guest_count,
        items: resolvedItems,
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Contactez-nous sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Nom : ${data.customer_name}`,
      `Espace : ${experience.label}`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Convives : ${data.guest_count}`,
      totalXaf > 0 ? `Estimation : ${formatXaf(totalXaf)}` : "",
      resolvedItems.length > 0
        ? `Sélection : ${resolvedItems.map((i) => `${i.quantity}x ${i.name}`).join(", ")}`
        : "",
      data.notes ? `Notes : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        record_kind: experience.recordKind,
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
