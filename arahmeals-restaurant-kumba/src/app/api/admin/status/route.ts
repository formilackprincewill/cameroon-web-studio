import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/menu";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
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

    const parsed = adminUpdateStatusSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsed.error.issues[0]?.message ||
            "Invalid status update request.",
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

    const { pin, record_type, id, status } = parsed.data;
    const supabase = getSupabaseClient();

    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: record_type,
      p_id: id,
      p_status: status,
    });

    if (error) {
      const msg = error.message || "";
      if (
        msg.toLowerCase().includes("invalid") &&
        msg.toLowerCase().includes("pin")
      ) {
        return NextResponse.json(
          { ok: false, error: "Invalid Kitchen PIN." },
          { status: 401 }
        );
      }
      if (
        msg.toLowerCase().includes("unauthorized") ||
        error.code === "28000" ||
        error.code === "42501"
      ) {
        return NextResponse.json(
          { ok: false, error: "Unauthorized Kitchen PIN." },
          { status: 401 }
        );
      }
      console.error("[PATCH /api/admin/status] RPC error:", error);
      return NextResponse.json(
        { ok: false, error: error.message || "Unable to update record status." },
        { status: 500 }
      );
    }

    if (
      data &&
      typeof data === "object" &&
      "ok" in (data as Record<string, unknown>) &&
      (data as Record<string, unknown>).ok === false
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: String(
            (data as Record<string, unknown>).error || "Status update failed."
          ),
        },
        { status: 400 }
      );
    }

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch (err) {
    console.error("[PATCH /api/admin/status] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error while updating status." },
      { status: 500 }
    );
  }
}
