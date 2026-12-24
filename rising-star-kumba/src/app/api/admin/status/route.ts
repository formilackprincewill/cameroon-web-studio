import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/academy";
import { getSupabaseClient } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export async function PATCH(request: Request) {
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

    const parsed = adminUpdateStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid status update payload." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
      p_record_id: parsed.data.recordId,
      p_status: parsed.data.status,
    });

    if (error) {
      const msg = error.message || "";
      if (msg.toLowerCase().includes("invalid") || msg.toLowerCase().includes("pin") || msg.toLowerCase().includes("unauthorized")) {
        return NextResponse.json(
          { ok: false, error: "Invalid Admissions Portal PIN." },
          { status: 401 }
        );
      }
      console.error("[PATCH /api/admin/status] RPC error:", msg);
      return NextResponse.json(
        { ok: false, error: "Unable to update application status." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        result: data,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[PATCH /api/admin/status] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error updating status." },
      { status: 500 }
    );
  }
}
