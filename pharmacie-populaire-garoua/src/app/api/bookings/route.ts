import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getCatalogItemById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

const PICKUP_MODE_LABELS: Record<string, string> = {
  retrait_express: "Retrait Express au Comptoir",
  preparation_ordonnance: "Préparation & Renouvellement d'Ordonnance",
  conseil_comptoir: "Retrait avec Conseil Pharmacien",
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
          error:
            "Veuillez vérifier les informations de votre commande ou ordonnance.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const item = getCatalogItemById(data.item_id);
    if (!item) {
      return NextResponse.json(
        { ok: false, error: "Article ou service pharmaceutique introuvable." },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    const totalXaf = item.priceXaf * data.quantity;
    const pickupLabel =
      PICKUP_MODE_LABELS[data.pickup_mode] || "Retrait Express au Comptoir";
    const summary = `${data.quantity}× ${item.name} · ${pickupLabel}`;

    const supabase = getSupabaseClient();
    // CRITICAL RLS RULE: anon has INSERT-only RLS — NEVER chain .select() after .insert()
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "order",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalXaf,
      summary,
      details: {
        item_id: item.id,
        item_name: item.name,
        category: item.category,
        unit_xaf: item.priceXaf,
        quantity: data.quantity,
        pickup_mode: data.pickup_mode,
        pickup_mode_label: pickupLabel,
        requires_rx: Boolean(item.requiresRx),
        prescription_note: data.prescription_note || "",
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre commande pour le moment. Veuillez réessayer ou nous contacter sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} (Quartier Présidentiel, Garoua) !`,
      `Réf : ${referenceCode}`,
      `Patient / Client : ${data.customer_name}`,
      `Téléphone : ${data.customer_phone}`,
      `Commande : ${data.quantity}× ${item.name}`,
      `Mode : ${pickupLabel}`,
      `Retrait souhaité : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Montant indicatif : ${formatXaf(totalXaf)}`,
      data.prescription_note
        ? `Ordonnance / Produits : ${data.prescription_note}`
        : "",
      data.notes ? `Notes : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: "order",
        status: "pending",
        item_name: item.name,
        quantity: data.quantity,
        total_xaf: totalXaf,
        summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        customer_name: data.customer_name,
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
