import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  CONSULTATION_TOPICS,
  buildWhatsAppHref,
  formatXaf,
  generateReferenceCode,
  getCatalogItemById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check your prescription or consultation details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();
    let totalXaf = 0;
    let summary = "";
    let details: Record<string, unknown> = {};

    if (data.record_kind === "prescription") {
      const catalogItem = data.item_id
        ? getCatalogItemById(data.item_id)
        : undefined;
      const unitPrice = catalogItem ? catalogItem.priceXaf : 0;
      totalXaf = unitPrice * data.quantity;

      const fulfillmentLabel =
        data.fulfillment_mode === "express_campus_pickup"
          ? "HTTTC Baduma Express Pickup"
          : data.fulfillment_mode === "clinic_courier"
            ? "Kumba Local Clinic / Home Dispatch"
            : "Pharmacy Counter Pickup";

      const displayName = catalogItem ? catalogItem.name : data.medication_name;
      summary = `${fulfillmentLabel} · ${data.quantity}x ${displayName}`;
      details = {
        item_id: catalogItem?.id ?? null,
        medication_name: displayName,
        quantity: data.quantity,
        unit_price_xaf: unitPrice,
        fulfillment_mode: data.fulfillment_mode,
        fulfillment_label: fulfillmentLabel,
        has_prescription: data.has_prescription,
        notes: data.notes || "",
      };
    } else {
      const topic = CONSULTATION_TOPICS.find(
        (t) => t.id === data.consultation_topic || t.label === data.consultation_topic
      );
      totalXaf = topic ? topic.priceXaf : 1500;
      const topicLabel = topic ? topic.label : data.consultation_topic;
      summary = `Pharmacist Consultation · ${topicLabel} (${data.patient_age_group})`;
      details = {
        consultation_topic: topicLabel,
        patient_age_group: data.patient_age_group,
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
      details,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not save your pharmacy request right now. Please call +237 2 33 35 45 82 for immediate assistance.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Hello ${BUSINESS_NAME},`,
      `Reference: ${referenceCode}`,
      `Patient/Customer: ${data.customer_name}`,
      `Request: ${summary}`,
      `Date & Window: ${data.scheduled_date} · ${data.scheduled_time}`,
      totalXaf > 0 ? `Guide Total: ${formatXaf(totalXaf)}` : "Guide Total: Confirmed by pharmacist",
      data.notes ? `Notes: ${data.notes}` : "",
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
        whatsapp_url: buildWhatsAppHref(whatsappMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
