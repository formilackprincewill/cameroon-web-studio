import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getVehicleById,
} from "@/lib/inventory";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

const PAYMENT_LABELS: Record<string, string> = {
  cash_bank: "Cash / Bank Transfer",
  installment_plan: "Milestone / Installment Plan",
  trade_in_topup: "Trade-In + Top-Up",
  undecided: "Discuss at Showroom",
};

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
          error: "Please check your booking details and required fields.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const vehicle = getVehicleById(data.vehicle_id);
    if (!vehicle) {
      return NextResponse.json(
        {
          ok: false,
          error: `Selected vehicle or import package was not found (${data.vehicle_id}).`,
        },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    const totalXaf =
      data.record_kind === "pre_order" && data.target_budget_xaf
        ? data.target_budget_xaf
        : vehicle.priceXaf;

    const kindLabel =
      data.record_kind === "test_drive"
        ? "Showroom Test Drive"
        : data.record_kind === "pre_order"
          ? "Pre-Order & Import Sourcing"
          : "150-Point Vehicle Inspection";

    const vehicleTitle = `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`;
    const summary = `${kindLabel} · ${vehicleTitle}`;

    const details: Record<string, unknown> = {
      vehicle_id: vehicle.id,
      vehicle_title: vehicleTitle,
      category: vehicle.category,
      list_price_xaf: vehicle.priceXaf,
      payment_preference: PAYMENT_LABELS[data.payment_preference] ?? data.payment_preference,
      notes: data.notes || "",
    };

    if (data.record_kind === "pre_order") {
      details.sourcing_market = data.sourcing_market;
      details.target_budget_xaf = totalXaf;
    } else {
      details.bring_mechanic = data.bring_mechanic;
    }

    const supabase = getSupabaseClient();
    // Important: Do NOT chain .select() after .insert()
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
            "Unable to confirm your showroom booking right now. Please retry or message us on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME} Buea!`,
      `Ref: ${referenceCode}`,
      `Client: ${data.customer_name}`,
      `Request: ${kindLabel}`,
      `Vehicle: ${vehicleTitle}`,
      `Estimate / Budget: ${formatXaf(totalXaf)}`,
      `Appointment: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Payment Plan: ${PAYMENT_LABELS[data.payment_preference] ?? data.payment_preference}`,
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
