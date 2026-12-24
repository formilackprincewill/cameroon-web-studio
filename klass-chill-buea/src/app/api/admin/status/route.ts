import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function isAuthFailure(message: string, code?: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("invalid pin") ||
    lower.includes("wrong pin") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("access denied") ||
    code === "28000" ||
    code === "42501"
  );
}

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
        error:
          parsed.error.issues[0]?.message || "Invalid status update payload.",
        fieldErrors: parsed.error.flatten().fieldErrors,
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

  const { pin, record_type, id, status } = parsed.data;

  const { data, error } = await supabase.rpc("admin_update_status", {
    p_business: BUSINESS_SLUG,
    p_pin: pin,
    p_record_type: record_type,
    p_id: id,
    p_status: status,
  });

  if (error) {
    if (isAuthFailure(error.message || "", error.code)) {
      return NextResponse.json(
        { ok: false, error: "Invalid Lounge Portal PIN. Update rejected." },
        { status: 401 }
      );
    }
    console.error("[PATCH /api/admin/status] RPC error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to update status right now." },
      { status: 502 }
    );
  }

  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (obj.ok === false || obj.authorized === false) {
      const errMsg =
        typeof obj.error === "string" ? obj.error : "Status update rejected.";
      return NextResponse.json(
        { ok: false, error: errMsg },
        { status: isAuthFailure(errMsg) ? 401 : 400 }
      );
    }
  }

  return NextResponse.json(
    { ok: true, id, record_type, status, data },
    { status: 200 }
  );
}
