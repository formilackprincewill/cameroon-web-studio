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
          error: "Please check your prescription refill or consultation details.",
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

    if (data.record_kind === "refill") {
      const resolvedItems: Array<{
        id: string;
        name: string;
        quantity: number;
        unit_xaf: number;
        subtotal_xaf: number;
        rx_required: boolean;
      }> = [];

      for (const line of data.items) {
        const item = getCatalogItemById(line.id);
        if (!item) {
          return NextResponse.json(
            {
              ok: false,
              error: `Unknown pharmacy catalog item: ${line.id}`,
            },
            { status: 400 }
          );
        }
        const subtotal = item.guidePriceXaf * line.quantity;
        totalXaf += subtotal;
        resolvedItems.push({
          id: item.id,
          name: item.name,
          quantity: line.quantity,
          unit_xaf: item.guidePriceXaf,
          subtotal_xaf: subtotal,
          rx_required: item.rxRequired,
        });
      }

      const modeLabel =
        data.pickup_mode === "express_counter"
          ? "Express Counter Pickup (BP 215)"
          : data.pickup_mode === "family_pickup"
            ? "Designated Family Pickup"
            : "Local Clinic / Home Courier";

      const itemSummary = resolvedItems
        .map((i) => `${i.quantity}x ${i.name}`)
        .join(", ");

      summary = `${modeLabel} · ${itemSummary}`;
      recordDetails = {
        pickup_mode: data.pickup_mode,
        pickup_mode_label: modeLabel,
        prescription_ref: data.prescription_ref || "",
        requires_rx_verification: resolvedItems.some((i) => i.rx_required),
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else {
      const service = getConsultationById(data.service_id);
      if (!service) {
        return NextResponse.json(
          {
            ok: false,
            error: `Unknown consultation service: ${data.service_id}`,
          },
          { status: 400 }
        );
      }

      totalXaf = service.guidePriceXaf;
      summary = `Pharmacist Consultation · ${service.name} (${service.duration})`;
      recordDetails = {
        service_id: service.id,
        service_name: service.name,
        duration: service.duration,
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
            "Could not save your pharmacy request right now. Please try again or reach our pharmacist on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME} (BP 215)!`,
      `Ref: ${referenceCode}`,
      `Patient / Contact: ${data.customer_name}`,
      `Type: ${
        data.record_kind === "consultation"
          ? "Pharmacist Consultation & Screening"
          : "Prescription Refill / Reserve Pickup"
      }`,
      `Scheduled: ${data.scheduled_date} · ${data.scheduled_time}`,
      `Summary: ${summary}`,
      `Guide Total: ${formatXaf(totalXaf)}`,
      data.record_kind === "refill" && data.prescription_ref
        ? `Rx / Clinic Ref: ${data.prescription_ref}`
        : "",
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
