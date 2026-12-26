import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getDiningZoneById,
  getEventPackageById,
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
    let totalXaf = 0;
    let summary = "";
    let recordDetails: Record<string, unknown> = {};

    if (data.record_kind === "table") {
      const zone = getDiningZoneById(data.seating_zone);
      const zoneLabel = zone ? zone.label : data.seating_zone;

      const preselectedItems = (data.preselected_item_ids || [])
        .map((id) => getMenuItemById(id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item));

      totalXaf = preselectedItems.reduce((sum, item) => sum + item.priceXaf, 0);

      const occasionPart = data.occasion ? ` · ${data.occasion}` : "";
      const dishesPart =
        preselectedItems.length > 0
          ? ` · Pré-sélection : ${preselectedItems.map((i) => i.name).join(", ")}`
          : "";

      summary = `Table ${data.guest_count} pers. · ${zoneLabel}${occasionPart}${dishesPart}`;
      recordDetails = {
        seating_zone: data.seating_zone,
        seating_zone_label: zoneLabel,
        guest_count: data.guest_count,
        occasion: data.occasion || "",
        preselected_items: preselectedItems.map((i) => ({
          id: i.id,
          name: i.name,
          price_xaf: i.priceXaf,
        })),
        notes: data.notes || "",
      };
    } else {
      const pkg = getEventPackageById(data.package_id);
      if (!pkg) {
        return NextResponse.json(
          {
            ok: false,
            error: "Formule d'événement privé introuvable.",
          },
          { status: 400 }
        );
      }

      const extraGuests = Math.max(0, data.guest_count - pkg.includedGuests);
      totalXaf = pkg.basePriceXaf + extraGuests * pkg.extraGuestXaf;
      summary = `${data.event_type} · ${pkg.name} (${data.guest_count} invités)`;
      recordDetails = {
        package_id: pkg.id,
        package_name: pkg.name,
        event_type: data.event_type,
        guest_count: data.guest_count,
        included_guests: pkg.includedGuests,
        extra_guests: extraGuests,
        base_price_xaf: pkg.basePriceXaf,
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
            "Impossible d'enregistrer votre réservation pour le moment. Veuillez réessayer ou nous écrire sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} (520 Rue Tokoto, Bonapriso) !`,
      `Référence : ${referenceCode}`,
      `Nom : ${data.customer_name}`,
      `Type : ${data.record_kind === "event" ? "Événement Privé" : "Réservation de Table"}`,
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
