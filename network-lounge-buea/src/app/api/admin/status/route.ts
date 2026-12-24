import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = adminUpdateStatusSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ?? "Invalid status update payload.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  const { pin, recordType, id, status } = parsed.data;

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: recordType,
      p_id: id,
      p_status: status,
    });

    if (error) {
      const lower = error.message.toLowerCase();
      const isAuthError =
        lower.includes("pin") ||
        lower.includes("unauth") ||
        lower.includes("invalid") ||
        lower.includes("forbidden");
      return NextResponse.json(
        {
          error: isAuthError
            ? "Invalid Lounge & Kitchen Portal PIN."
            : error.message || "Failed to update status.",
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    const payload = (data ?? {}) as Record<string, unknown>;
    if (
      payload.authorized === false ||
      payload.ok === false ||
      (typeof payload.error === "string" && payload.error.length > 0)
    ) {
      return NextResponse.json(
        {
          error:
            typeof payload.error === "string"
              ? payload.error
              : "Status update rejected.",
        },
        { status: payload.authorized === false ? 401 : 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id,
        recordType,
        status,
        data,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[PATCH /api/admin/status] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected error while updating status." },
      { status: 500 }
    );
  }
}
