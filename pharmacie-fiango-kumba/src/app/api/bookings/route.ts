import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getCatalogItemById,
  getConsultationById,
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
          error: "Please check your prescription pickup or consultation details.",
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

    if (data.record_kind === "prescription") {
      const resolvedItems: Array<{
        id: string;
        name: string;
        quantity: number;
        unit_xaf: number;
        subtotal_xaf: number;
        requires_rx: boolean;
      }> = [];

      for (const line of data.items) {
        const item = getCatalogItemById(line.id);
        if (!item) {
          return NextResponse.json(
            { ok: false, error: `Unknown pharmacy catalog item: ${line.id}` },
            { status: 400 }
          );
        }
        const subtotal = item.priceXaf * line.quantity;
        totalXaf += subtotal;
        resolvedItems.push({
          id: item.id,
          name: item.name,
          quantity: line.quantity,
          unit_xaf: item.priceXaf,
          subtotal_xaf: subtotal,
          requires_rx: Boolean(item.requiresRx),
        });
      }

      const modeLabel =
        data.pickup_mode === "express_refill"
          ? "Express Refill Pickup"
          : data.pickup_mode === "clinic_dispatch"
            ? "Fiango / Kumba Local Dispatch"
            : "Bai Bikom Counter Pickup";

      const itemSummary =
        resolvedItems.length > 0
          ? resolvedItems.map((i) => `${i.quantity}x ${i.name}`).join(", ")
          : `Prescription Note: ${(data.prescription_note || "").slice(0, 90)}`;

      summary = `${modeLabel} · ${itemSummary}`;
      recordDetails = {
        pickup_mode: data.pickup_mode,
        pickup_mode_label: modeLabel,
        items: resolvedItems,
        prescription_note: data.prescription_note || "",
        has_rx_item: resolvedItems.some((i) => i.requires_rx),
        notes: data.notes || "",
      };
    } else {
      const consult = getConsultationById(data.consultation_id);
      if (!consult) {
        return NextResponse.json(
          {
            ok: false,
            error: `Unknown consultation service: ${data.consultation_id}`,
          },
          { status: 400 }
        );
      }

      totalXaf = consult.priceXaf;
      summary = `Pharmacist Consultation · ${consult.name} (${consult.duration})`;
      recordDetails = {
        consultation_id: consult.id,
        consultation_name: consult.name,
        duration: consult.duration,
        fee_xaf: consult.priceXaf,
        notes: data.notes || "",
      };
    }

    const supabase = getSupabaseClient();
    // Do NOT chain .select() after .insert()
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
            "Could not save your pharmacy request right now. Please try again or message us on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME} (Bai Bikom, Fiango)!`,
      `Ref: ${referenceCode}`,
      `Patient / Name: ${data.customer_name}`,
      `Type: ${
        data.record_kind === "consultation"
          ? "Pharmacist Consultation & Screening"
          : "Prescription Reserve / Refill Pickup"
      }`,
      `Date & Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Summary: ${summary}`,
      totalXaf > 0 ? `Guide Estimate: ${formatXaf(totalXaf)}` : "Guide Estimate: Confirmed upon pharmacist review",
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
        whatsapp_url: buildWhatsAppLink(whatsappText),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
