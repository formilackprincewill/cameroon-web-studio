import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getMenuItemById,
  getSeatingSpaceById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Requête JSON invalide." },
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
    const space = getSeatingSpaceById(data.seating_space);
    if (!space) {
      return NextResponse.json(
        { ok: false, error: "Espace de réservation inconnu." },
        { status: 400 }
      );
    }

    const resolvedItems: Array<{
      id: string;
      name: string;
      quantity: number;
      unit_xaf: number;
      subtotal_xaf: number;
    }> = [];

    let menuTotalXaf = 0;
    for (const line of data.selected_items) {
      const item = getMenuItemById(line.id);
      if (!item) {
        return NextResponse.json(
          { ok: false, error: `Plat ou cuvée introuvable : ${line.id}` },
          { status: 400 }
        );
      }
      const subtotal = item.priceXaf * line.quantity;
      menuTotalXaf += subtotal;
      resolvedItems.push({
        id: item.id,
        name: item.name,
        quantity: line.quantity,
        unit_xaf: item.priceXaf,
        subtotal_xaf: subtotal,
      });
    }

    // Si le convive pré-sélectionne des plats/menus, le montant estimé correspond à la sélection ;
    // sinon, on indique l'estimation d'acompte table/salon selon l'espace choisi.
    const estimatedTotalXaf =
      menuTotalXaf > 0
        ? menuTotalXaf
        : space.depositPerGuestXaf * data.guest_count;

    const referenceCode = generateReferenceCode();
    const recordKind =
      data.seating_space === "salon_vip_cave" ? "vip_table" : "reservation";

    const itemsSummary =
      resolvedItems.length > 0
        ? ` · Pré-sélection : ${resolvedItems
            .map((i) => `${i.quantity}× ${i.name}`)
            .join(", ")}`
        : "";

    const summary = `${space.label} · ${data.guest_count} convive${
      data.guest_count > 1 ? "s" : ""
    } (${data.occasion})${itemsSummary}`;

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
      total_xaf: estimatedTotalXaf,
      summary,
      details: {
        seating_space: space.id,
        seating_space_label: space.label,
        guest_count: data.guest_count,
        occasion: data.occasion,
        selected_items: resolvedItems,
        notes: data.notes || "",
      },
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
      `Bonjour ${BUSINESS_NAME} (Bastos, Yaoundé),`,
      `Référence : ${referenceCode}`,
      `Nom : ${data.customer_name}`,
      `Espace : ${space.label}`,
      `Convives : ${data.guest_count}`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Occasion : ${data.occasion}`,
      resolvedItems.length > 0
        ? `Pré-sélection : ${resolvedItems
            .map((i) => `${i.quantity}x ${i.name}`)
            .join(", ")}`
        : "",
      `Estimation : ${formatXaf(estimatedTotalXaf)}`,
      data.notes ? `Notes : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        total_xaf: estimatedTotalXaf,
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
