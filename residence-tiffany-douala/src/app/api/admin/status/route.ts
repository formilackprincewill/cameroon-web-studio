import { NextRequest, NextResponse } from "next/server";
import { BUSINESS } from "@/lib/i18n";
import { getSupabaseClient } from "@/lib/supabase";
import { adminStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function PATCH(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = adminStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid status update payload",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS.slug,
      p_pin: parsed.data.pin,
      p_record_type: parsed.data.record_type,
      p_id: parsed.data.id,
      p_status: parsed.data.status,
    });

    if (error) {
      console.error("[PATCH /api/admin/status] RPC error:", error.message);
      return NextResponse.json(
        { ok: false, error: "Unable to update record status." },
        { status: 500 }
      );
    }

    if (!data || !data.ok) {
      const statusCode =
        typeof data?.error === "string" &&
        data.error.toLowerCase().includes("pin")
          ? 401
          : 400;
      return NextResponse.json(
        { ok: false, error: data?.error ?? "Status update rejected." },
        { status: statusCode }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("[PATCH /api/admin/status] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Database connection unavailable." },
      { status: 503 }
    );
  }
}
