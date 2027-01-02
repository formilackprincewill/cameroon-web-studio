import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import {
  buildWhatsAppUrl,
  findCatalogItemById,
  formatXaf,
  FULFILLMENT_OPTIONS,
  PHARMACY_INFO,
} from "@/lib/pharmacy-data";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createOrderSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function generateOrderCode(): string {
  const digits = randomInt(1000, 10000);
  return `CCP-2027-${digits}`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createOrderSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Please review your prescription or wellness order details.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const catalogItem = findCatalogItemById(input.item_id);
  if (!catalogItem) {
    return NextResponse.json(
      { ok: false, error: "Selected wellness pack or prescription service was not found." },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Pharmacy order service is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const totalXaf = catalogItem.priceXaf * input.quantity;
  const fulfillmentOption =
    FULFILLMENT_OPTIONS.find((opt) => opt.id === input.fulfillment_mode) ??
    FULFILLMENT_OPTIONS[0];

  const metadata = {
    item_id: catalogItem.id,
    item_name: catalogItem.name,
    category: catalogItem.category,
    unit_price_xaf: catalogItem.priceXaf,
    quantity: input.quantity,
    fulfillment_mode: input.fulfillment_mode,
    fulfillment_label: fulfillmentOption.label,
    has_prescription: input.has_prescription,
    prescription_details: input.prescription_details?.trim() || null,
  };

  const combinedNotes = [
    input.prescription_details?.trim()
      ? `Prescription / Medications: ${input.prescription_details.trim()}`
      : "",
    input.notes?.trim() ? `Patient Notes: ${input.notes.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  let bookingCode = generateOrderCode();
  let insertError: { code?: string; message: string } | null = null;

  const buildPayload = (code: string) => ({
    business_slug: BUSINESS_SLUG,
    booking_code: code,
    record_kind: "order" as const,
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_email: input.customer_email?.trim() || null,
    selection_title:
      input.quantity > 1
        ? `${catalogItem.name} × ${input.quantity}`
        : catalogItem.name,
    scheduled_date: input.scheduled_date,
    scheduled_time: input.scheduled_time,
    end_date: null,
    quantity_or_guests: input.quantity,
    total_xaf: totalXaf,
    metadata,
    notes: combinedNotes || null,
    status: "pending" as const,
  });

  let finalPayload = buildPayload(bookingCode);

  for (let attempt = 0; attempt < 2; attempt++) {
    finalPayload = buildPayload(bookingCode);
    // CRITICAL RLS RULE: INSERT-only policy for anon — NEVER chain .select() after .insert()
    const { error } = await supabase
      .from("studio_records")
      .insert(finalPayload);

    if (!error) {
      insertError = null;
      break;
    }

    insertError = error;
    if (error.code === "23505" && attempt === 0) {
      bookingCode = generateOrderCode();
      continue;
    }
    break;
  }

  if (insertError) {
    console.error("[POST /api/bookings] Supabase insert error:", insertError);
    return NextResponse.json(
      {
        ok: false,
        error: `We could not submit your pharmacy order right now. Please call or WhatsApp our dispensing desk at ${PHARMACY_INFO.phones[0].display}.`,
      },
      { status: 502 }
    );
  }

  const whatsappMessage = [
    `Hello ${PHARMACY_INFO.fullName},`,
    `I just submitted a prescription / wellness order online:`,
    `• Order Code: ${bookingCode}`,
    `• Patient / Customer: ${input.customer_name}`,
    `• Selection: ${finalPayload.selection_title}`,
    `• Fulfillment: ${fulfillmentOption.label}`,
    `• Pickup Date & Window: ${input.scheduled_date} (${input.scheduled_time})`,
    `• Estimated Total: ${formatXaf(totalXaf)}`,
    input.has_prescription ? `• Prescription: Patient has a doctor's prescription` : "",
    input.prescription_details?.trim()
      ? `• Medications Listed: ${input.prescription_details.trim()}`
      : "",
    input.notes?.trim() ? `• Notes: ${input.notes.trim()}` : "",
    `Please confirm availability and counter readiness.`,
  ]
    .filter(Boolean)
    .join("\n");

  return NextResponse.json(
    {
      ok: true,
      booking_code: bookingCode,
      record: {
        ...finalPayload,
        created_at: new Date().toISOString(),
      },
      whatsapp_url: buildWhatsAppUrl(whatsappMessage),
    },
    { status: 201 }
  );
}
