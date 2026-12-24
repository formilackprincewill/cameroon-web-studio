import { NextResponse } from "next/server";
import { BUSINESS_SLUG, createServerSupabaseClient } from "@/lib/supabase";
import { lookupBookingSchema, type BookingRecord } from "@/lib/validation";

function extractBooking(data: unknown): BookingRecord | null {
  if (!data) return null;

  if (Array.isArray(data)) {
    const first = data[0];
    if (first && typeof first === "object" && "booking_code" in first) {
      return first as BookingRecord;
    }
    return null;
  }

  if (typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (obj.found === false) return null;
    if (obj.booking && typeof obj.booking === "object") {
      return obj.booking as BookingRecord;
    }
    if (obj.record && typeof obj.record === "object") {
      return obj.record as BookingRecord;
    }
    if ("booking_code" in obj && typeof obj.booking_code === "string") {
      return obj as unknown as BookingRecord;
    }
  }

  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code") ?? "";

  const parsed = lookupBookingSchema.safeParse({ code: rawCode });
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.flatten().fieldErrors.code?.[0] ??
          "Invalid booking code.",
      },
      { status: 400 }
    );
  }

  const normalizedCode = parsed.data.code.toUpperCase();

  let supabase;
  try {
    supabase = createServerSupabaseClient();
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Database service unavailable.",
      },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.rpc("lookup_booking", {
    p_business: BUSINESS_SLUG,
    p_code: normalizedCode,
  });

  if (error) {
    return NextResponse.json(
      {
        error: "Unable to look up reservation right now.",
        details: error.message,
      },
      { status: 500 }
    );
  }

  const booking = extractBooking(data);
  if (!booking) {
    return NextResponse.json(
      { error: "Reservation folio not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, booking }, { status: 200 });
}
