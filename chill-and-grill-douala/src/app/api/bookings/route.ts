import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  SEATING_ZONES,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getMenuItemById,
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
          error: "Veuillez vérifier les informations de votre réservation ou commande.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();
    let totalXaf = 0;
    let summary = "";
    let recordDetails: Record<string, unknown> = {};

    const resolvedItems: Array<{
      id: string;
      name: string;
      quantity: number;
      unit_xaf: number;
      subtotal_xaf: number;
    }> = [];

    for (const line of data.items) {
      const menuItem = getMenuItemById(line.id);
      if (!menuItem) {
        return NextResponse.json(
          {
            ok: false,
            error: `Article introuvable dans la carte : ${line.id}`,
          },
          { status: 400 }
        );
      }
      const subtotal = menuItem.priceXaf * line.quantity;
      totalXaf += subtotal;
      resolvedItems.push({
        id: menuItem.id,
        name: menuItem.name,
        quantity: line.quantity,
        unit_xaf: menuItem.priceXaf,
        subtotal_xaf: subtotal,
      });
    }

    if (data.record_kind === "reservation") {
      const zone = SEATING_ZONES.find((z) => z.id === data.seating_zone);
      const zoneLabel = zone ? zone.label : "Terrasse Grillades";
      const preOrderSuffix =
        resolvedItems.length > 0
          ? ` · Pré-commande : ${resolvedItems.map((i) => `${i.quantity}x ${i.name}`).join(", ")}`
          : "";

      summary = `Table ${zoneLabel} (${data.guest_count} pers.)${preOrderSuffix}`;
      recordDetails = {
        booking_type: "table_reservation",
        guest_count: data.guest_count,
        seating_zone: data.seating_zone,
        seating_zone_label: zoneLabel,
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else {
      const modeLabel =
        data.pickup_mode === "livraison_bonamoussadi"
          ? "Livraison Bonamoussadi / Douala"
          : "Retrait à Emporter (Grill)";
      const itemSummary = resolvedItems
        .map((i) => `${i.quantity}x ${i.name}`)
        .join(", ");

      summary = `${modeLabel} · ${itemSummary}`;
      recordDetails = {
        booking_type: "takeaway_order",
        pickup_mode: data.pickup_mode,
        pickup_mode_label: modeLabel,
        delivery_address: data.delivery_address || "",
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
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre demande pour le moment. Contactez-nous sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Nom : ${data.customer_name}`,
      `Type : ${data.record_kind === "reservation" ? "Réservation de Table" : "Commande Grillades à Emporter"}`,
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
