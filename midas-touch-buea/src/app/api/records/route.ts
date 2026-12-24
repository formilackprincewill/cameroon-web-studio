import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_SLUG,
  generateBookingCode,
  getServiceByTitle,
} from "@/lib/optic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid appointment request.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const service = getServiceByTitle(data.selection_title);
  if (!service) {
    return NextResponse.json(
      { ok: false, error: "Selected optical service is not recognized." },
      { status: 400 }
    );
  }

  const booking_code = generateBookingCode();
  const total_xaf = service.feeXaf;

  const payload = {
    business_slug: BUSINESS_SLUG,
    booking_code,
    record_kind: "appointment",
    customer_name: data.customer_name,
    customer_phone: data.customer_phone,
    customer_email: data.customer_email || null,
    selection_title: service.title,
    scheduled_date: data.scheduled_date,
    scheduled_time: data.scheduled_time,
    end_date: null,
    quantity_or_guests: 1,
    total_xaf,
    metadata: {
      visit_type: data.visit_type,
      category: service.category,
    },
    notes: data.notes || null,
    status: "pending",
  };

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert(payload);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to save your appointment right now. Please try again or reach us on WhatsApp.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        booking_code,
        total_xaf,
        record: {
          booking_code,
          customer_name: payload.customer_name,
          customer_phone: payload.customer_phone,
          selection_title: payload.selection_title,
          scheduled_date: payload.scheduled_date,
          scheduled_time: payload.scheduled_time,
          total_xaf: payload.total_xaf,
          visit_type: data.visit_type,
          status: payload.status,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
