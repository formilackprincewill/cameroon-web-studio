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
    const space = getSeatingSpaceById(data.seating_space);
    if (!space) {
      return NextResponse.json(
        { ok: false, error: "Espace sélectionné invalide." },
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

    let preselectedTotalXaf = 0;

    for (const line of data.preselected_items) {
      const item = getMenuItemById(line.id);
      if (!item) {
        return NextResponse.json(
          { ok: false, error: `Article inconnu dans votre sélection : ${line.id}` },
          { status: 400 }
        );
      }
      const subtotal = item.priceXaf * line.quantity;
      preselectedTotalXaf += subtotal;
      resolvedItems.push({
        id: item.id,
        name: item.name,
        quantity: line.quantity,
        unit_xaf: item.priceXaf,
        subtotal_xaf: subtotal,
      });
    }

    // Estimated total: sum of preselected menu/packages if any, otherwise estimated table budget per guest
    const totalXaf =
      preselectedTotalXaf > 0
        ? preselectedTotalXaf
        : space.depositHintXaf * data.guest_count;

    const referenceCode = generateReferenceCode();
    const recordKind =
      data.seating_space === "cabana_lounge" || data.seating_space === "sunday_brunch"
        ? "lounge"
        : "table";

    const itemsSummary =
      resolvedItems.length > 0
        ? ` · ${resolvedItems.map((i) => `${i.quantity}x ${i.name}`).join(", ")}`
        : "";

    const summary = `${space.label} (${data.guest_count} pers.)${
      data.occasion ? ` · ${data.occasion}` : ""
    }${itemsSummary}`;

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
        seating_space: data.seating_space,
        seating_space_label: space.label,
        guest_count: data.guest_count,
        occasion: data.occasion || "",
        preselected_items: resolvedItems,
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Merci de réessayer ou de nous écrire sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Nom : ${data.customer_name}`,
      `Espace : ${space.label} (${data.guest_count} pers.)`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      data.occasion ? `Occasion : ${data.occasion}` : "",
      resolvedItems.length > 0
        ? `Pré-sélection : ${resolvedItems.map((i) => `${i.quantity}x ${i.name}`).join(", ")}`
        : "",
      `Estimation : ${formatXaf(totalXaf)}`,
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
      err instanceof Error ? err.message : "Erreur interne inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
