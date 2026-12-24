import { NextResponse } from "next/server";
import {
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateEstimateXaf,
  formatXaf,
  generateBookingCode,
  getServiceById,
} from "@/lib/business";
import { createSupabaseServerClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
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
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid booking details.";
    return NextResponse.json(
      { ok: false, error: firstIssue, fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const service = getServiceById(data.serviceId);
  if (!service) {
    return NextResponse.json(
      { ok: false, error: "Selected service could not be found." },
      { status: 400 }
    );
  }

  const estimate = calculateEstimateXaf(
    service,
    data.scheduledDate,
    data.endDate || null,
    data.quantityOrGuests
  );

  const bookingCode = generateBookingCode();

  const recordPayload = {
    business_slug: BUSINESS_SLUG,
    booking_code: bookingCode,
    record_kind: service.recordKind,
    customer_name: data.customerName,
    customer_phone: data.customerPhone,
    customer_email: data.customerEmail ? data.customerEmail : null,
    selection_title: service.title,
    scheduled_date: data.scheduledDate,
    scheduled_time: data.scheduledTime ? data.scheduledTime : null,
    end_date: data.endDate ? data.endDate : null,
    quantity_or_guests:
      service.pricingUnit === "per_day" ? estimate.multiplier : data.quantityOrGuests,
    total_xaf: estimate.totalXaf,
    metadata: { division: service.division },
    notes: data.notes ? data.notes : null,
    status: "pending",
  };

  try {
    const supabase = createSupabaseServerClient();
    // Important: INSERT without .select() per RLS anonymous insert policy
    const { error } = await supabase
      .from("studio_records")
      .insert(recordPayload);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to save your request right now. Please try again or contact us on WhatsApp.",
          details: error.message,
        },
        { status: 500 }
      );
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database connection failed.";
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to reach the booking service. Please try again shortly.",
        details: message,
      },
      { status: 500 }
    );
  }

  const whatsappSummary = [
    `Hello Green Light Enterprise (Kumba),`,
    `I just submitted a service request on your website:`,
    `• Booking Code: ${bookingCode}`,
    `• Division: ${service.division}`,
    `• Service: ${service.title}`,
    `• Preferred Date: ${data.scheduledDate}${data.scheduledTime ? ` at ${data.scheduledTime}` : ""}`,
    data.endDate ? `• End Date: ${data.endDate}` : null,
    `• Server Estimate: ${formatXaf(estimate.totalXaf)} (${estimate.multiplierLabel})`,
    `• Client: ${data.customerName} (${data.customerPhone})`,
    data.notes ? `• Notes: ${data.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return NextResponse.json(
    {
      ok: true,
      bookingCode,
      record: recordPayload,
      estimate,
      whatsappUrl: buildWhatsAppLink(whatsappSummary),
    },
    { status: 201 }
  );
}
