import { NextRequest, NextResponse } from "next/server";
import {
  buildWhatsAppBookingUrl,
  findTreatmentByIdOrTitle,
  generateBookingCode,
} from "@/lib/catalog";
import { BUSINESS_SLUG, createSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const treatment = findTreatmentByIdOrTitle(data.treatment_id);
  if (!treatment) {
    return NextResponse.json(
      {
        ok: false,
        error: "Unknown treatment selected",
      },
      { status: 400 }
    );
  }

  const bookingCode = generateBookingCode();
  const selectionTitle = treatment.titleFr;
  const totalXaf = treatment.priceXaf;

  const insertPayload = {
    business_slug: BUSINESS_SLUG,
    booking_code: bookingCode,
    record_kind: "appointment",
    customer_name: data.customer_name,
    customer_phone: data.customer_phone,
    customer_email: data.customer_email || null,
    selection_title: selectionTitle,
    scheduled_date: data.scheduled_date,
    scheduled_time: data.scheduled_time,
    end_date: null,
    quantity_or_guests: 1,
    total_xaf: totalXaf,
    metadata: {
      urgent: data.urgent,
      preferred_language: data.preferred_language,
    },
    notes: data.notes || null,
    status: "pending",
  };

  try {
    const supabase = createSupabaseClient();
    const { error } = await supabase.from("studio_records").insert(insertPayload);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to save appointment right now",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappUrl = buildWhatsAppBookingUrl({
      bookingCode,
      customerName: data.customer_name,
      treatmentTitle:
        data.preferred_language === "en" ? treatment.titleEn : treatment.titleFr,
      scheduledDate: data.scheduled_date,
      scheduledTime: data.scheduled_time,
      totalXaf,
      urgent: data.urgent,
      locale: data.preferred_language,
    });

    return NextResponse.json(
      {
        ok: true,
        record: {
          booking_code: bookingCode,
          customer_name: data.customer_name,
          customer_phone: data.customer_phone,
          selection_title: selectionTitle,
          selection_title_en: treatment.titleEn,
          scheduled_date: data.scheduled_date,
          scheduled_time: data.scheduled_time,
          total_xaf: totalXaf,
          status: "pending",
          urgent: data.urgent,
        },
        whatsappUrl,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Database service unavailable",
      },
      { status: 503 }
    );
  }
}
