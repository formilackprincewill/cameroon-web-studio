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
        { ok: false, error: "Espace sélectionné introuvable." },
        { status: 400 }
      );
    }

    const selectedPackage = data.package_id
      ? getMenuItemById(data.package_id)
      : undefined;

    const totalXaf = selectedPackage
      ? Math.max(selectedPackage.priceXaf, zone.minSpendXaf)
      : zone.minSpendXaf;

    const referenceCode = generateReferenceCode();
    const recordKind =
      data.zone_id === "salon-prive-gold" ||
      selectedPackage?.category === "salons"
        ? "vip_salon"
        : "vip_table";

    const summary = selectedPackage
      ? `${zone.name} · ${data.guest_count} pers. · ${selectedPackage.name}`
      : `${zone.name} · ${data.guest_count} pers. · ${data.occasion}`;

    const details = {
      zone_id: zone.id,
      zone_name: zone.name,
      guest_count: data.guest_count,
      occasion: data.occasion,
      package_id: selectedPackage?.id ?? null,
      package_name: selectedPackage?.name ?? null,
      package_price_xaf: selectedPackage?.priceXaf ?? null,
      min_spend_xaf: zone.minSpendXaf,
      notes: data.notes || "",
    };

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

    const whatsappMessage = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Nom : ${data.customer_name}`,
      `Espace : ${zone.name} (${data.guest_count} pers.)`,
      `Date & Heure : ${data.scheduled_date} à ${data.scheduled_time}`,
      selectedPackage ? `Pack pré-sélectionné : ${selectedPackage.name}` : "",
      `Occasion : ${data.occasion}`,
      `Budget / Min. conso estimé : ${formatXaf(totalXaf)}`,
      data.notes ? `Note : ${data.notes}` : "",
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
