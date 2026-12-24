import { NextResponse } from "next/server";
import { EJED_INSTITUTION } from "@/lib/ejed-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = adminUpdateStatusSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid status update payload.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: "Database connection is not configured on this server.",
      },
      { status: 503 }
    );
  }

  const supabase = getSupabaseClient();
  const rpcRecordType =
    parsed.data.record_type === "inquiry" ? "inquiry" : "booking";

  const { data, error } = await supabase.rpc("admin_update_status", {
    p_business: EJED_INSTITUTION.businessSlug,
    p_pin: parsed.data.pin,
    p_record_type: rpcRecordType,
    p_id: parsed.data.id,
    p_status: parsed.data.status,
  });

  if (error) {
    const msg = error.message.toLowerCase();
    if (msg.includes("invalid") || msg.includes("pin") || msg.includes("unauthorized")) {
      return NextResponse.json(
        { ok: false, error: "Invalid Staff Portal PIN." },
        { status: 401 }
      );
    }
    console.error("[PATCH /api/admin/status] RPC error:", error);
    return NextResponse.json(
      { ok: false, error: "Could not update record status." },
      { status: 500 }
    );
  }

  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (obj.authorized === false || obj.ok === false || typeof obj.error === "string") {
      const errText =
        typeof obj.error === "string" ? obj.error : "Status update rejected.";
      const isAuth = errText.toLowerCase().includes("pin") || obj.authorized === false;
      return NextResponse.json(
        { ok: false, error: errText },
        { status: isAuth ? 401 : 400 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      id: parsed.data.id,
      record_type: rpcRecordType,
      status: parsed.data.status,
    },
    { status: 200 }
  );
}
