import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getBranchById,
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
          error: "Veuillez vérifier les informations de votre commande ou réservation.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const branchInfo = getBranchById(data.branch);
    const branchName = branchInfo ? branchInfo.name : data.branch;
    const referenceCode = generateReferenceCode();

    let totalXaf = 0;
    let summary = "";
    let recordDetails: Record<string, unknown> = {};

    if (data.record_kind === "order") {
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

      const modeLabel =
        data.fulfillment_mode === "pickup"
          ? "Retrait en boutique"
          : data.fulfillment_mode === "delivery"
            ? "Livraison Douala"
            : "Dégustation sur place";

      const itemsLabel = resolvedItems
        .map((item) => `${item.quantity}x ${item.name}`)
        .join(", ");

      summary = `[${branchName}] ${modeLabel} · ${itemsLabel}`;
      recordDetails = {
        branch: data.branch,
        branch_name: branchName,
        fulfillment_mode: data.fulfillment_mode,
        fulfillment_label: modeLabel,
        inscription: data.inscription || "",
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else {
      const seatingLabel =
        data.seating_preference === "terrasse"
          ? "Terrasse"
          : data.seating_preference === "famille"
            ? "Espace Famille"
            : "Salon Climatisé";

      totalXaf = 0;
      summary = `[${branchName}] Table ${seatingLabel} · ${data.guest_count} pers.${
        data.occasion ? ` (${data.occasion})` : ""
      }`;
      recordDetails = {
        branch: data.branch,
        branch_name: branchName,
        guest_count: data.guest_count,
        seating_preference: data.seating_preference,
        seating_label: seatingLabel,
        occasion: data.occasion || "",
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

    const whatsappLines = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Salon : ${branchName}`,
      `Client : ${data.customer_name}`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      `Détail : ${summary}`,
      totalXaf > 0 ? `Montant estimé : ${formatXaf(totalXaf)}` : "",
      data.record_kind === "order" && data.inscription
        ? `Inscription gâteau : "${data.inscription}"`
        : "",
      data.notes ? `Remarques : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        branch: branchName,
        record_kind: data.record_kind,
        status: "pending",
        total_xaf: totalXaf,
        summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        whatsapp_url: buildWhatsAppLink(whatsappLines),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
