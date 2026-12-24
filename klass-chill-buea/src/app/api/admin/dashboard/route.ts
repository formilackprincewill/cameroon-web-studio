import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function isAuthError(message: string, code?: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("invalid") ||
    lower.includes("pin") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("access denied") ||
    code === "28000" ||
    code === "42501"
  );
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

  const parsed = adminDashboardSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Lounge Portal PIN is required.",
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.rpc("admin_get_dashboard", {
    p_business: BUSINESS_SLUG,
    p_pin: parsed.data.pin,
  });

  if (error) {
    if (isAuthError(error.message || "", error.code)) {
      return NextResponse.json(
        { ok: false, error: "Invalid Lounge Portal PIN. Please try again." },
        { status: 401 }
      );
    }
    console.error("[POST /api/admin/dashboard] RPC error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to load Lounge Portal data right now." },
      { status: 502 }
    );
  }

  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (obj.authorized === false || (obj.error && typeof obj.error === "string")) {
      return NextResponse.json(
        {
          ok: false,
          error:
            typeof obj.error === "string"
              ? obj.error
              : "Invalid Lounge Portal PIN.",
        },
        { status: 401 }
      );
    }
  }

  return NextResponse.json({ ok: true, data }, { status: 200 });
}
