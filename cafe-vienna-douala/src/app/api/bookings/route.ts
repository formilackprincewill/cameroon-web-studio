import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getMenuItemById,
} from "@/lib/menu";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

const SEATING_LABELS: Record<string, string> = {
  salle_viennoise: "Salle Viennoise Climatisée",
  terrasse_jardin: "Terrasse & Jardin",
  coin_cafe: "Coin Café & Pâtisserie",
};

const PICKUP_LABELS: Record<string, string> = {
  retrait_comptoir: "Retrait au comptoir (Bonamoussadi)",
  livraison_bonamoussadi: "Livraison Bonamoussadi / Akwa Nord",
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
          error: "Veuillez vérifier les informations de votre réservation ou commande.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();

    const resolvedItems: Array<{
      id: string;
      name: string;
      quantity: number;
      unit_xaf: number;
      subtotal_xaf: number;
    }> = [];

    let totalXaf = 0;

    for (const line of data.items ?? []) {
      const item = getMenuItemById(line.id);
      if (!item) {
        return NextResponse.json(
          { ok: false, error: `Article inconnu dans la carte : ${line.id}` },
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

    let summary = "";
    let details: Record<string, unknown> = {};

    if (data.record_kind === "reservation") {
      const seatingLabel =
        SEATING_LABELS[data.seating_area] || "Salle Viennoise Climatisée";
      const itemsText =
        resolvedItems.length > 0
          ? ` · Précommande : ${resolvedItems
              .map((i) => `${i.quantity}x ${i.name}`)
              .join(", ")}`
          : "";
      summary = `Table pour ${data.guest_count} pers. (${seatingLabel})${itemsText}`;
      details = {
        type: "reservation",
        guest_count: data.guest_count,
        seating_area: data.seating_area,
        seating_label: seatingLabel,
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else {
      const pickupLabel =
        PICKUP_LABELS[data.pickup_mode] || "Retrait au comptoir";
      const deliveryFee =
        data.pickup_mode === "livraison_bonamoussadi" ? 1500 : 0;
      totalXaf += deliveryFee;

      const itemsText = resolvedItems
        .map((i) => `${i.quantity}x ${i.name}`)
        .join(", ");
      summary = `${pickupLabel} · ${itemsText}`;
      details = {
        type: "takeaway",
        pickup_mode: data.pickup_mode,
        pickup_label: pickupLabel,
        delivery_fee_xaf: deliveryFee,
        items: resolvedItems,
        notes: data.notes || "",
      };
    }

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: data.record_kind,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalXaf,
      summary,
      details,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre demande pour le moment. Veuillez réessayer ou nous écrire sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      `Type : ${
        data.record_kind === "reservation"
          ? "Réservation de table"
          : "Commande Boulangerie / Bistro à emporter"
      }`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Détails : ${summary}`,
      totalXaf > 0 ? `Total estimé : ${formatXaf(totalXaf)}` : "",
      data.notes ? `Note : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: data.record_kind,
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
