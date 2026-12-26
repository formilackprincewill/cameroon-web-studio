import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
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
        });
      }

      const modeLabel =
        data.fulfillment_mode === "molyko_delivery"
          ? "Molyko Courier Dispatch"
          : "Express Counter Pickup";

      const parts: string[] = [];
      if (resolvedItems.length > 0) {
        parts.push(
          resolvedItems.map((i) => `${i.quantity}x ${i.name}`).join(", ")
        );
      }
      if (data.prescription_details.trim()) {
        parts.push(`Rx: ${data.prescription_details.trim()}`);
      }

      summary = `${modeLabel} · ${parts.join(" | ")}`;
      recordDetails = {
        fulfillment_mode: data.fulfillment_mode,
        fulfillment_mode_label: modeLabel,
        prescription_details: data.prescription_details.trim(),
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else {
      const service = getCatalogItemById(data.service_id);
      if (!service || service.recordKind !== "consultation") {
        return NextResponse.json(
          {
            ok: false,
            error: `Unknown clinical consultation service: ${data.service_id}`,
          },
          { status: 400 }
        );
      }

      totalXaf = service.priceXaf;
      summary = `${service.name} (${data.patient_age_group})`;
      recordDetails = {
        service_id: service.id,
        service_name: service.name,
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
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not record your request right now. Please try again or message our pharmacist desk on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME} (Molyko, Buea)!`,
      `Ref: ${referenceCode}`,
      `Patient / Name: ${data.customer_name}`,
      `Request: ${
        data.record_kind === "consultation"
          ? "Pharmacist Consultation & Screening"
          : "Prescription Refill / Pickup Order"
      }`,
      `Preferred Slot: ${data.scheduled_date} · ${data.scheduled_time}`,
      `Summary: ${summary}`,
      totalXaf > 0 ? `Guide Total: ${formatXaf(totalXaf)}` : "Pricing: Confirmed upon Rx verification",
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
