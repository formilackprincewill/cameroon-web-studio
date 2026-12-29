import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getBookingZoneById,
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
    const zone = getBookingZoneById(data.zone_id);
    if (!zone) {
      return NextResponse.json(
        { ok: false, error: "Espace sélectionné inconnu." },
        { status: 400 }
      );
    }

    const selectedPackage = data.package_id
      ? getMenuItemById(data.package_id)
      : undefined;

    const totalXaf = selectedPackage
      ? Math.max(zone.minSpendXaf, selectedPackage.priceXaf)
      : zone.minSpendXaf;

    const referenceCode = generateReferenceCode();
    const summaryParts = [
      zone.label,
      `${data.guest_count} pers.`,
      selectedPackage ? selectedPackage.name : null,
      data.occasion ? data.occasion : null,
    ].filter(Boolean);

    const summary = summaryParts.join(" · ");

    const details = {
      zone_id: zone.id,
      zone_label: zone.label,
      guest_count: data.guest_count,
      package_id: selectedPackage?.id ?? null,
      package_name: selectedPackage?.name ?? null,
      occasion: data.occasion || null,
      notes: data.notes || null,
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: zone.recordKind,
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
            "Impossible d'enregistrer votre réservation pour le moment. Contactez-nous sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      `Espace : ${zone.label} (${data.guest_count} personnes)`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      selectedPackage ? `Formule souhaitée : ${selectedPackage.name}` : "",
      `Estimation / Minimum : ${formatXaf(totalXaf)}`,
      data.occasion ? `Occasion : ${data.occasion}` : "",
      data.notes ? `Notes : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: zone.recordKind,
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
