import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/optic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = adminDashboardSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ?? "Optic Center Portal PIN is required.",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const lower = error.message.toLowerCase();
      const isAuthError =
        lower.includes("invalid pin") ||
        lower.includes("unauthorized") ||
        lower.includes("forbidden") ||
        lower.includes("pin");
      return NextResponse.json(
        {
          ok: false,
          error: isAuthError
            ? "Invalid Optic Center Portal PIN. Please verify and try again."
            : "Failed to load Optic Center dashboard.",
          details: error.message,
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    const payload = Array.isArray(data) ? (data[0] ?? {}) : (data ?? {});
    const records = Array.isArray(payload.records) ? payload.records : [];
    const inquiries = Array.isArray(payload.inquiries) ? payload.inquiries : [];

    return NextResponse.json({
      ok: true,
      records,
      inquiries,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
