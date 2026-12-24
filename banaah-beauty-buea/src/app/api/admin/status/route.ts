import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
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
        error: parsed.error.issues[0]?.message || "Invalid status update request.",
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Salon database is not configured." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.rpc("admin_update_status", {
    p_business: BUSINESS_SLUG,
    p_pin: parsed.data.pin,
    p_record_type: parsed.data.record_type,
    p_id: parsed.data.id,
    p_status: parsed.data.status,
  });

  if (error) {
    console.error("[PATCH /api/admin/status] RPC error:", error);
    return NextResponse.json(
      { ok: false, error: "Could not update status right now. Please try again." },
      { status: 502 }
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
}
