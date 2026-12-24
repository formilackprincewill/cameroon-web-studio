import { NextResponse } from "next/server";
import {
  buildWhatsAppUrl,
  formatXaf,
  generateRefCode,
  getServiceById,
} from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Veuillez vérifier les informations saisies.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const service = getServiceById(data.serviceId);
  if (!service) {
    return NextResponse.json(
      { ok: false, error: "Prestation introuvable dans le catalogue officiel." },
      { status: 400 }
    );
  }

  const refCode = generateRefCode();
  const quantity = data.quantity ?? 1;
  const amountXaf = service.priceXaf * quantity;

  const payload = {
    business_slug: BUSINESS_SLUG,
    ref_code: refCode,
    record_kind: service.recordKind,
    status: "pending",
    customer_name: data.customerName,
    customer_phone: data.customerPhone,
    customer_email: data.customerEmail || null,
    item_title: service.titleFr,
    scheduled_date: data.scheduledDate || null,
    scheduled_time: data.scheduledTime || null,
    quantity,
    amount_xaf: amountXaf,
    notes: data.notes || null,
    metadata: {
      service_id: service.id,
      client_profile: data.clientProfile,
      delivery_zone: data.deliveryZone || null,
      unit_price_xaf: service.priceXaf,
    },
  };

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert(payload);

    if (error) {
      console.error("[reine-blanche] studio_records insert error:", error.message);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre demande pour le moment. Merci de réessayer ou de nous contacter sur WhatsApp.",
        },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("[reine-blanche] unexpected insert error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors de l'enregistrement." },
      { status: 500 }
    );
  }

  const scheduleSummary = data.scheduledDate
    ? `${data.scheduledDate}${data.scheduledTime ? ` à ${data.scheduledTime}` : ""}`
    : "À convenir";
  const waText = [
    `Bonjour Reine Blanche Akwa ✨`,
    `Je viens de soumettre ma demande :`,
    `• Référence : ${refCode}`,
    `• Prestation : ${service.titleFr}`,
    `• Nom : ${data.customerName}`,
    `• Téléphone : ${data.customerPhone}`,
    `• Quantité : ${quantity}`,
    `• Date/Créneau : ${scheduleSummary}`,
    data.deliveryZone ? `• Quartier / Retrait : ${data.deliveryZone}` : null,
    `• Montant estimé : ${formatXaf(amountXaf, "fr")}`,
  ]
    .filter(Boolean)
    .join("\n");

  return NextResponse.json(
    {
      ok: true,
      refCode,
      recordKind: service.recordKind,
      itemTitle: service.titleFr,
      itemTitleEn: service.titleEn,
      quantity,
      amountXaf,
      status: "pending",
      whatsappUrl: buildWhatsAppUrl(waText),
    },
    { status: 201 }
  );
}
