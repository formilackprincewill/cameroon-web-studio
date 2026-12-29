import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getServiceById,
} from "@/lib/clinic-data";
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
          error: "Please check your appointment details and try again.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const service = getServiceById(data.service_id);
    if (!service) {
      return NextResponse.json(
        {
          ok: false,
          error: `Selected clinical service (${data.service_id}) was not found.`,
        },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    const visitTypeLabel =
      data.visit_type === "urgent_fast_track"
        ? "Urgent / Fast-Track Triage"
        : data.visit_type === "corporate_billed"
          ? "Corporate / Insurance Billing"
          : "Standard In-Clinic Visit";

    const summary = `${service.name} · ${service.departmentLabel} (${visitTypeLabel})`;
    const recordDetails = {
      service_id: service.id,
      service_name: service.name,
      department: service.departmentLabel,
      visit_type: data.visit_type,
      visit_type_label: visitTypeLabel,
      insurance_provider: data.insurance_provider || "Self-Pay",
      clinical_notes: data.clinical_notes || "",
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: service.recordKind,
      status: "pending",
      customer_name: data.patient_name,
      customer_phone: data.patient_phone,
      customer_email: data.patient_email || null,
      scheduled_date: data.preferred_date,
      scheduled_time: data.preferred_time,
      total_xaf: service.feeXaf,
      summary,
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to save your appointment right now. Please call or WhatsApp +237 6 79 82 18 36.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Hello ${BUSINESS_NAME} Limbe,`,
      `Appointment Ref: ${referenceCode}`,
      `Patient: ${data.patient_name}`,
      `Service: ${service.name}`,
      `Visit Type: ${visitTypeLabel}`,
      `Preferred Date & Time: ${data.preferred_date} at ${data.preferred_time}`,
      `Estimated Fee: ${formatXaf(service.feeXaf)}`,
      data.insurance_provider
        ? `Insurance / Corporate: ${data.insurance_provider}`
        : "",
      data.clinical_notes ? `Notes: ${data.clinical_notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        record_kind: service.recordKind,
        service_name: service.name,
        department: service.departmentLabel,
        total_xaf: service.feeXaf,
        scheduled_date: data.preferred_date,
        scheduled_time: data.preferred_time,
        summary,
        whatsapp_url: buildWhatsAppLink(whatsappMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
