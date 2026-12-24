import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/academy";
import { getSupabaseClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = adminDashboardSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Admin PIN is required." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const msg = error.message || "";
      if (msg.toLowerCase().includes("invalid") || msg.toLowerCase().includes("pin") || msg.toLowerCase().includes("unauthorized")) {
        return NextResponse.json(
          { ok: false, error: "Invalid Admissions Portal PIN." },
          { status: 401 }
        );
      }
      console.error("[POST /api/admin/dashboard] RPC error:", msg);
      return NextResponse.json(
        { ok: false, error: "Unable to load admissions dashboard." },
        { status: 500 }
      );
    }

    if (!data || (typeof data === "object" && "error" in data && data.error)) {
      return NextResponse.json(
        { ok: false, error: "Invalid Admissions Portal PIN." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        dashboard: data,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[POST /api/admin/dashboard] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error loading dashboard." },
      { status: 500 }
    );
  }
}
