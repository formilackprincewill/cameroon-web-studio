import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminPinSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function isAuthError(message?: string): boolean {
  if (!message) return false;
  const lower = message.toLowerCase();
  return (
    lower.includes("invalid pin") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("pin") ||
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

  const parsed = adminPinSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Code PIN requis / PIN is required.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase.rpc("admin_get_dashboard", {
    p_business: BUSINESS_INFO.slug,
    p_pin: parsed.data.pin,
  });

  if (error) {
    if (isAuthError(error.message)) {
      return NextResponse.json(
        { error: "Code PIN incorrect / Invalid PIN." },
        { status: 401 }
      );
    }
    console.error("[POST /api/admin/dashboard] RPC error:", error);
    return NextResponse.json(
      { error: "Unable to load atelier dashboard." },
      { status: 500 }
    );
  }

  const payload = (Array.isArray(data) ? data[0] : data) as
    | Record<string, unknown>
    | null
    | undefined;

  if (!payload || typeof payload !== "object") {
    return NextResponse.json(
      { error: "Code PIN incorrect / Invalid PIN." },
      { status: 401 }
    );
  }

  if (
    ("authorized" in payload && payload.authorized === false) ||
    ("ok" in payload && payload.ok === false) ||
    ("error" in payload && typeof payload.error === "string")
  ) {
    return NextResponse.json(
      {
        error:
          typeof payload.error === "string"
            ? payload.error
            : "Code PIN incorrect / Invalid PIN.",
      },
      { status: 401 }
    );
  }

  const bookings = Array.isArray(payload.bookings)
    ? payload.bookings
    : Array.isArray(payload.orders)
      ? payload.orders
      : [];

  const inquiries = Array.isArray(payload.inquiries) ? payload.inquiries : [];

  return NextResponse.json({
    authorized: true,
    bookings,
    inquiries,
    stats: payload.stats ?? null,
  });
}
