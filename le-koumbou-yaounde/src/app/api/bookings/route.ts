import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SHORT_ADDRESS,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getDiningZoneById,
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
          error: "Veuillez vérifier les informations de votre réservation.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();
    const zone = getDiningZoneById(data.seating_zone);
    const zoneLabel = zone ? zone.label : data.seating_zone;
    const menuItem = data.selected_item_id
      ? getMenuItemById(data.selected_item_id)
      : undefined;

    const quantity = menuItem ? data.quantity : 1;
    const totalXaf = menuItem ? menuItem.priceXaf * quantity : 0;

    const dishPart = menuItem
      ? ` · ${quantity > 1 ? `${quantity}× ` : ""}${menuItem.name}`
      : " · Réservation de table";
    const summary = `${zoneLabel} (${data.guest_count} pers.)${dishPart}`;

    const recordDetails: Record<string, unknown> = {
      seating_zone: data.seating_zone,
      seating_zone_label: zoneLabel,
      guest_count: data.guest_count,
      selected_item_id: menuItem?.id ?? null,
      selected_item_name: menuItem?.name ?? null,
      unit_price_xaf: menuItem?.priceXaf ?? 0,
      quantity,
      notes: data.notes || "",
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "reservation",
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
            "Impossible d'enregistrer votre réservation pour le moment. Veuillez réessayer ou nous contacter sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} (${BUSINESS_SHORT_ADDRESS}) !`,
      `Référence : ${referenceCode}`,
      `Nom : ${data.customer_name}`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Détails : ${summary}`,
      totalXaf > 0 ? `Estimation : ${formatXaf(totalXaf)}` : "",
      data.notes ? `Remarques : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: "reservation",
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
