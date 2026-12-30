import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getMenuItemById,
  getZoneById,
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
          error: "Veuillez vérifier les informations de votre réservation.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const zone = getZoneById(data.zone_id);
    if (!zone) {
      return NextResponse.json(
        { ok: false, error: "Espace lounge sélectionné invalide." },
        { status: 400 }
      );
    }

    const resolvedItems: Array<{
      id: string;
      name: string;
      price_xaf: number;
    }> = [];
    let itemsTotalXaf = 0;

    for (const itemId of data.selected_item_ids) {
      const item = getMenuItemById(itemId);
      if (item) {
        itemsTotalXaf += item.priceXaf;
        resolvedItems.push({
          id: item.id,
          name: item.name,
          price_xaf: item.priceXaf,
        });
      }
    }

    // Server-authoritative total: selected packs/items or zone minimum spend if none chosen
    const totalXaf =
      itemsTotalXaf > 0 ? itemsTotalXaf : zone.minSpendXaf;

    const hasVipOrPrivate = data.selected_item_ids.some((id) => {
      const found = getMenuItemById(id);
      return found?.category === "vip" || found?.category === "prive";
    });

    const recordKind =
      data.zone_id === "carre_vip" ||
      data.zone_id === "salon_prive" ||
      hasVipOrPrivate
        ? "vip_table"
        : "lounge_table";

    const referenceCode = generateReferenceCode();
    const itemsLabel =
      resolvedItems.length > 0
        ? ` · ${resolvedItems.map((i) => i.name).join(", ")}`
        : "";
    const summary = `${zone.label} (${data.guest_count} pers.)${itemsLabel}`;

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
        zone_id: zone.id,
        zone_label: zone.label,
        guest_count: data.guest_count,
        occasion: data.occasion || "Soirée Lounge",
        selected_items: resolvedItems,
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

    const whatsappMessage = [
      `Bonsoir ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Nom : ${data.customer_name}`,
      `Espace : ${zone.label} (${data.guest_count} pers.)`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      data.occasion ? `Occasion : ${data.occasion}` : "",
      resolvedItems.length > 0
        ? `Pré-sélection : ${resolvedItems.map((i) => i.name).join(", ")}`
        : "",
      totalXaf > 0 ? `Estimation : ${formatXaf(totalXaf)}` : "",
      data.notes ? `Notes : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: recordKind,
        status: "pending",
        total_xaf: totalXaf,
        summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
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
