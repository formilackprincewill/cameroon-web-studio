import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/optic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { adminStatusSchema } from "@/lib/validation";

export async function PATCH(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = adminStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ?? "Invalid status update payload.",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
      p_record_id: parsed.data.record_id,
      p_status: parsed.data.status,
    });

    if (error) {
      const lower = error.message.toLowerCase();
      const isAuthError =
        lower.includes("invalid pin") ||
        lower.includes("unauthorized") ||
        lower.includes("forbidden");
      return NextResponse.json(
        {
          ok: false,
          error: isAuthError
            ? "Invalid Optic Center Portal PIN."
            : "Could not update appointment status.",
          details: error.message,
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      result: data ?? {
        record_id: parsed.data.record_id,
        status: parsed.data.status,
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
