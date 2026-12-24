import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import {
  buildWhatsAppLink,
  BUSINESS_INFO,
  findServiceById,
  formatTimeDisplay,
  formatXaf,
} from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function generateBanaahCode(): string {
  const digits = randomInt(1000, 10000);
  return `BBL-2026-${digits}`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstMessage =
      parsed.error.issues[0]?.message ||
      "Please check your appointment details and try again.";
    return NextResponse.json(
      {
        ok: false,
        error: firstMessage,
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Booking database is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const input = parsed.data;
  const guests = input.quantity_or_guests;
  let selectionTitle = "";
  let totalXaf = 0;
  let metadata: Record<string, unknown> = {};
  let serviceSummaryText = "";

  if (input.record_kind === "appointment") {
    const service = findServiceById(input.service_id);
    if (!service) {
      return NextResponse.json(
        { ok: false, error: "Selected beauty service does not exist." },
        { status: 400 }
      );
    }

    selectionTitle = service.name;
    totalXaf = service.priceXaf * guests;
    serviceSummaryText = `${service.name} (${formatXaf(service.priceXaf)}${
      guests > 1 ? ` × ${guests} guests` : ""
    })`;
    metadata = {
      service_id: service.id,
      category: service.category,
      unit_price_xaf: service.priceXaf,
      duration_label: service.durationLabel,
      stylist_preference: input.stylist_preference || "Any Available Specialist",
    };
  } else {
    const uniqueIds = Array.from(new Set(input.service_ids));
    const resolvedServices = uniqueIds
      .map((id) => findServiceById(id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));

    if (resolvedServices.length !== uniqueIds.length || resolvedServices.length === 0) {
      return NextResponse.json(
        { ok: false, error: "One or more selected services could not be verified." },
        { status: 400 }
      );
    }

    const perGuestSubtotal = resolvedServices.reduce((sum, s) => sum + s.priceXaf, 0);
    totalXaf = perGuestSubtotal * guests;
    selectionTitle =
      resolvedServices.length === 1
        ? resolvedServices[0].name
        : `${resolvedServices[0].shortName} + ${resolvedServices.length - 1} more service${
            resolvedServices.length - 1 > 1 ? "s" : ""
          }`;

    serviceSummaryText = resolvedServices
      .map((s) => `${s.name} (${formatXaf(s.priceXaf)})`)
      .join(", ");

    metadata = {
      service_ids: resolvedServices.map((s) => s.id),
      services: resolvedServices.map((s) => ({
        id: s.id,
        name: s.name,
        price_xaf: s.priceXaf,
      })),
      per_guest_xaf: perGuestSubtotal,
      stylist_preference: input.stylist_preference || "Any Available Specialist",
    };
  }

  let bookingCode = generateBanaahCode();
  let insertError: { code?: string; message: string } | null = null;

  const buildPayload = (code: string) => ({
    business_slug: BUSINESS_SLUG,
    booking_code: code,
    record_kind: input.record_kind,
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_email: input.customer_email?.trim() || null,
    selection_title: selectionTitle,
    scheduled_date: input.scheduled_date,
    scheduled_time: input.scheduled_time,
    end_date: null,
    quantity_or_guests: guests,
    total_xaf: totalXaf,
    metadata,
    notes: input.notes?.trim() || null,
    status: "pending" as const,
  });

  let finalPayload = buildPayload(bookingCode);

  for (let attempt = 0; attempt < 2; attempt++) {
    finalPayload = buildPayload(bookingCode);
    // Universal Supabase contract: INSERT without .select() (anon RLS is INSERT-only)
    const { error } = await supabase
      .from("studio_records")
      .insert(finalPayload);

    if (!error) {
      insertError = null;
      break;
    }

    insertError = error;
    if (error.code === "23505" && attempt === 0) {
      bookingCode = generateBanaahCode();
      continue;
    }
    break;
  }

  if (insertError) {
    console.error("[POST /api/records] Supabase insert error:", insertError);
    return NextResponse.json(
      {
        ok: false,
        error: `We could not save your appointment right now. Please WhatsApp ${BUSINESS_INFO.name} at ${BUSINESS_INFO.whatsappDisplay}.`,
      },
      { status: 502 }
    );
  }

  const whatsappMessage = [
    `Hello ${BUSINESS_INFO.name} (${BUSINESS_INFO.shortAddress}),`,
    `I just booked an appointment online:`,
    `• Booking Code: ${bookingCode}`,
    `• Guest: ${input.customer_name}`,
    `• Service: ${serviceSummaryText}`,
    `• Date & Time: ${input.scheduled_date} at ${formatTimeDisplay(input.scheduled_time)}`,
    `• Guests: ${guests}`,
    `• Estimated Total: ${formatXaf(totalXaf)}`,
    input.stylist_preference ? `• Specialist: ${input.stylist_preference}` : "",
    input.notes ? `• Notes: ${input.notes}` : "",
    `Please confirm my chair.`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = buildWhatsAppLink(whatsappMessage);

  return NextResponse.json(
    {
      ok: true,
      booking_code: bookingCode,
      record: {
        ...finalPayload,
        created_at: new Date().toISOString(),
      },
      whatsapp_url: whatsappUrl,
    },
    { status: 201 }
  );
}
