import { NextResponse } from "next/server";
import { BUSINESS_SLUG, createServerSupabaseClient } from "@/lib/supabase";
import {
  adminDashboardSchema,
  type BookingRecord,
  type InquiryRecord,
} from "@/lib/validation";

function isUnauthorizedMessage(msg?: string | null): boolean {
  if (!msg) return false;
  const lower = msg.toLowerCase();
  return (
    lower.includes("invalid pin") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("wrong pin") ||
    lower.includes("access denied")
  );
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = adminDashboardSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.flatten().fieldErrors.pin?.[0] ??
          "Front-desk PIN is required.",
      },
      { status: 400 }
    );
  }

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

  const { data, error } = await supabase.rpc("admin_get_dashboard", {
    p_business: BUSINESS_SLUG,
    p_pin: parsed.data.pin,
  });

  if (error) {
    if (isUnauthorizedMessage(error.message)) {
      return NextResponse.json(
        { error: "Invalid Front-Desk PIN." },
        { status: 401 }
      );
    }
    return NextResponse.json(
      {
        error: "Unable to load Front-Desk dashboard.",
        details: error.message,
      },
      { status: 500 }
    );
  }

  if (!data || typeof data !== "object") {
    return NextResponse.json(
      { error: "Invalid Front-Desk PIN." },
      { status: 401 }
    );
  }

  const payload = data as Record<string, unknown>;
  if (payload.ok === false || payload.authorized === false) {
    return NextResponse.json(
      { error: String(payload.error ?? "Invalid Front-Desk PIN.") },
      { status: 401 }
    );
  }

  const bookings: BookingRecord[] = Array.isArray(payload.bookings)
    ? (payload.bookings as BookingRecord[])
    : [];
  const inquiries: InquiryRecord[] = Array.isArray(payload.inquiries)
    ? (payload.inquiries as InquiryRecord[])
    : [];

  return NextResponse.json(
    {
      ok: true,
      bookings,
      inquiries,
    },
    { status: 200 }
  );
}
