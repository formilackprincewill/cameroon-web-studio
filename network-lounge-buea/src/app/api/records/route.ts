import { NextResponse } from "next/server";
import {
  BUSINESS_INFO,
  BUSINESS_SLUG,
  buildWhatsAppUrl,
  formatXAF,
  generateBookingCode,
} from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  computeAuthoritativeRecord,
  createRecordSchema,
} from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid submission.";
    return NextResponse.json(
      { error: firstIssue, fieldErrors },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Database connection is not configured. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
      },
      { status: 503 }
    );
  }

  const input = parsed.data;
  const computed = computeAuthoritativeRecord(input);
  const bookingCode = generateBookingCode();

  const insertPayload = {
    business_slug: BUSINESS_SLUG,
    booking_code: bookingCode,
    record_kind: computed.recordKind,
    customer_name: input.customerName,
    customer_phone: input.customerPhone,
    customer_email: input.customerEmail ?? null,
    selection_title: computed.selectionTitle,
    scheduled_date: input.scheduledDate,
    scheduled_time: input.scheduledTime,
    end_date: null,
    quantity_or_guests: computed.quantityOrGuests,
    total_xaf: computed.totalXaf,
    metadata: computed.metadata,
    notes: input.notes && input.notes.length > 0 ? input.notes : null,
    status: "pending",
  };

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase
      .from("studio_records")
      .insert(insertPayload);

    if (error) {
      console.error("[POST /api/records] Supabase insert error:", error.message);
      return NextResponse.json(
        {
          error:
            "We could not save your request right now. Please try again or reach us directly on WhatsApp.",
        },
        { status: 500 }
      );
    }

    const whatsappSummary =
      input.recordKind === "order"
        ? `Hello ${BUSINESS_INFO.name}! I just placed a ${
            input.fulfillmentMode === "delivery" ? "Molyko Delivery" : "Takeout"
          } Grill Order.\n\nBooking Code: ${bookingCode}\nItems: ${
            computed.selectionTitle
          }\nTotal: ${formatXAF(computed.totalXaf)}\nDate & Time: ${
            input.scheduledDate
          } at ${input.scheduledTime}${
            input.fulfillmentMode === "delivery"
              ? `\nDelivery: ${input.deliveryArea || "Molyko"} — ${
                  input.deliveryAddress
                }`
              : "\nPickup: Entrance of Chief Street, Opposite NFC Bank"
          }\nName: ${input.customerName}\nPhone: ${input.customerPhone}`
        : `Hello ${BUSINESS_INFO.name}! I just requested a VIP Lounge Table Reservation.\n\nBooking Code: ${bookingCode}\nTable: ${
            computed.selectionTitle
          }\nGuests: ${computed.quantityOrGuests}\nCredit / Deposit: ${formatXAF(
            computed.totalXaf
          )}\nDate & Arrival: ${input.scheduledDate} at ${
            input.scheduledTime
          }\nOccasion: ${input.occasion || "Evening Lounge & Grill"}\nName: ${
            input.customerName
          }\nPhone: ${input.customerPhone}`;

    return NextResponse.json(
      {
        ok: true,
        booking_code: bookingCode,
        record: {
          booking_code: bookingCode,
          record_kind: computed.recordKind,
          customer_name: input.customerName,
          customer_phone: input.customerPhone,
          selection_title: computed.selectionTitle,
          scheduled_date: input.scheduledDate,
          scheduled_time: input.scheduledTime,
          quantity_or_guests: computed.quantityOrGuests,
          total_xaf: computed.totalXaf,
          status: "pending",
          metadata: computed.metadata,
        },
        whatsappUrl: buildWhatsAppUrl(whatsappSummary),
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/records] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected server error while processing your request." },
      { status: 500 }
    );
  }
}
