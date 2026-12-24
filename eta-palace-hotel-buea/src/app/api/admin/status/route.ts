import { NextResponse } from "next/server";
import { BUSINESS_SLUG, createServerSupabaseClient } from "@/lib/supabase";
import {
  adminUpdateStatusSchema,
  BOOKING_STATUSES,
  INQUIRY_STATUSES,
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

export async function PATCH(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = adminUpdateStatusSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid status update payload.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { pin, record_type, id, status } = parsed.data;

  if (
    record_type === "booking" &&
    !(BOOKING_STATUSES as readonly string[]).includes(status)
  ) {
    return NextResponse.json(
      {
        error: `Invalid booking status "${status}". Allowed values: ${BOOKING_STATUSES.join(", ")}.`,
      },
      { status: 400 }
    );
  }

  if (
    record_type === "inquiry" &&
    !(INQUIRY_STATUSES as readonly string[]).includes(status)
  ) {
    return NextResponse.json(
      {
        error: `Invalid inquiry status "${status}". Allowed values: ${INQUIRY_STATUSES.join(", ")}.`,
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

  const { data, error } = await supabase.rpc("admin_update_status", {
    p_business: BUSINESS_SLUG,
    p_pin: pin,
    p_record_type: record_type,
    p_id: id,
    p_status: status,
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
        error: "Failed to update record status.",
        details: error.message,
      },
      { status: 500 }
    );
  }

  if (
    data &&
    typeof data === "object" &&
    "ok" in data &&
    (data as Record<string, unknown>).ok === false
  ) {
    const errText = String(
      (data as Record<string, unknown>).error ?? "Status update rejected."
    );
    return NextResponse.json(
      { error: errText },
      { status: isUnauthorizedMessage(errText) ? 401 : 400 }
    );
  }

  return NextResponse.json({ ok: true, data }, { status: 200 });
}
