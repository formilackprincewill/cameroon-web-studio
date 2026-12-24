import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/menu";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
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
          error: parsed.error.issues[0]?.message || "Kitchen PIN is required.",
        },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { ok: false, error: "Database connection is not configured." },
        { status: 503 }
      );
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const msg = error.message || "";
      if (
        msg.toLowerCase().includes("invalid") ||
        msg.toLowerCase().includes("pin") ||
        msg.toLowerCase().includes("unauthorized") ||
        error.code === "28000" ||
        error.code === "42501"
      ) {
        return NextResponse.json(
          { ok: false, error: "Invalid Kitchen PIN. Please try again." },
          { status: 401 }
        );
      }
      console.error("[POST /api/admin/dashboard] RPC error:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to load Kitchen Portal data." },
        { status: 500 }
      );
    }

    if (
      data &&
      typeof data === "object" &&
      "error" in (data as Record<string, unknown>) &&
      (data as Record<string, unknown>).error
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: String((data as Record<string, unknown>).error),
        },
        { status: 401 }
      );
    }

    if (
      data &&
      typeof data === "object" &&
      "authorized" in (data as Record<string, unknown>) &&
      (data as Record<string, unknown>).authorized === false
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid Kitchen PIN. Access denied." },
        { status: 401 }
      );
    }

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch (err) {
    console.error("[POST /api/admin/dashboard] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error while loading dashboard." },
      { status: 500 }
    );
  }
}
