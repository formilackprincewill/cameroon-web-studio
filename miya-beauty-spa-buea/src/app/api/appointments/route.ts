import { NextRequest, NextResponse } from "next/server";
import { buildWhatsAppBookingUrl } from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import {
  createAppointmentSchema,
  generateBookingCode,
  resolveCatalogService,
} from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createAppointmentSchema.safeParse(body);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    const firstError =
      Object.values(flattened.fieldErrors).flat()[0] ||
      "Please check your appointment details and try again.";
    return NextResponse.json(
      {
        error: firstError,
        fieldErrors: flattened.fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const resolvedService = resolveCatalogService({
    service_name: data.service_name,
    service_category: data.service_category,
    price_xaf: data.price_xaf,
  });

  try {
    const supabase = getSupabaseClient();

    let bookingCode = generateBookingCode();
    let payload = {
      booking_code: bookingCode,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email,
      service_category: resolvedService.service_category,
      service_name: resolvedService.service_name,
      price_xaf: resolvedService.price_xaf,
      preferred_date: data.preferred_date,
      preferred_time: data.preferred_time,
      notes: data.notes,
      status: "pending" as const,
    };

    // Note: anon has INSERT-only RLS policy on spa_appointments (no SELECT),
    // so we never chain .select() after .insert().
    let { error } = await supabase.from("spa_appointments").insert(payload);

    // Retry once on extremely rare booking_code unique constraint collision
    if (error && error.code === "23505") {
      bookingCode = generateBookingCode();
      payload = { ...payload, booking_code: bookingCode };
      const retry = await supabase.from("spa_appointments").insert(payload);
      error = retry.error;
    }

    if (error) {
      console.error("[POST /api/appointments] Supabase insert error:", error.message);
      return NextResponse.json(
        {
          error:
            "We could not save your appointment right now. Please try again or reach us directly on WhatsApp.",
        },
        { status: 500 }
      );
    }

    const whatsappUrl = buildWhatsAppBookingUrl({
      bookingCode,
      customerName: payload.customer_name,
      serviceName: payload.service_name,
      priceXaf: payload.price_xaf,
      appointmentDate: payload.preferred_date,
      appointmentTime: payload.preferred_time,
      notes: payload.notes ?? undefined,
    });

    return NextResponse.json(
      {
        booking_code: bookingCode,
        appointment: {
          ...payload,
          created_at: new Date().toISOString(),
        },
        whatsapp_url: whatsappUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/appointments] Unexpected error:", err);
    return NextResponse.json(
      {
        error:
          "Booking service is temporarily unavailable. Please contact our reception via WhatsApp.",
      },
      { status: 500 }
    );
  }
}
