import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function PATCH(request: NextRequest) {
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
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Invalid status update request.",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_INFO.businessSlug,
      p_pin: parsed.data.pin,
      p_record_type: parsed.data.record_type,
      p_id: parsed.data.id,
      p_status: parsed.data.status,
    });

    if (error) {
      console.error("[PATCH /api/admin/status] RPC error:", error.message);
      return NextResponse.json(
        {
          ok: false,
          error: "Could not update status right now. Please try again.",
        },
        { status: 500 }
      );
    }

    const result = data as { ok?: boolean; error?: string } | null;
    if (!result?.ok) {
      const errMsg = result?.error || "Status update rejected.";
      const statusCode = errMsg.toLowerCase().includes("pin") ? 401 : 400;
      return NextResponse.json({ ok: false, error: errMsg }, { status: statusCode });
    }

    return NextResponse.json(
      {
        ok: true,
        record_type: parsed.data.record_type,
        id: parsed.data.id,
        status: parsed.data.status,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[PATCH /api/admin/status] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Admin status service is temporarily unavailable.",
      },
      { status: 500 }
    );
  }
}
