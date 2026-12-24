import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getServiceById } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function generateBookingCode(): string {
  const num = crypto.randomInt(1000, 10000);
  return `PRM-2026-${num}`;
}

export async function POST(request: Request) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Corps JSON invalide / Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = createRecordSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Données du rendez-vous invalides.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const service = getServiceById(data.service_id);
    if (!service) {
      return NextResponse.json(
        { error: "Service de consultation introuvable." },
        { status: 400 }
      );
    }

    const booking_code = generateBookingCode();
    const recordPayload = {
      business_slug: BUSINESS_SLUG,
      booking_code,
      record_kind: "appointment",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      selection_title: service.titleFr,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      end_date: null,
      quantity_or_guests: 1,
      total_xaf: service.priceXaf,
      metadata: {
        department: data.department,
        insurance: data.insurance,
        urgent: data.urgent,
        preferred_language: data.preferred_language,
      },
      notes: data.notes || null,
      status: "pending",
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert(recordPayload);

    if (error) {
      return NextResponse.json(
        {
          error: "Impossible d'enregistrer le rendez-vous pour le moment.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        booking_code,
        record: {
          booking_code,
          customer_name: recordPayload.customer_name,
          customer_phone: recordPayload.customer_phone,
          customer_email: recordPayload.customer_email,
          selection_title: recordPayload.selection_title,
          scheduled_date: recordPayload.scheduled_date,
          scheduled_time: recordPayload.scheduled_time,
          total_xaf: recordPayload.total_xaf,
          metadata: recordPayload.metadata,
          notes: recordPayload.notes,
          status: recordPayload.status,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
