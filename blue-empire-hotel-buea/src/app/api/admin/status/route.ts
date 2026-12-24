import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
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
        error:
          parsed.error.issues[0]?.message ??
          "Invalid status update request.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { pin, record_type, id, status } = parsed.data;

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: record_type,
      p_id: id,
      p_status: status,
    });

    if (error) {
      const msg = (error.message || "").toLowerCase();
      if (msg.includes("pin") || msg.includes("unauthorized")) {
        return NextResponse.json(
          { ok: false, error: "Invalid Manager PIN." },
          { status: 401 }
        );
      }

      console.error("[PATCH /api/admin/status] RPC error:", error);
      return NextResponse.json(
        {
          ok: false,
          error: error.message || "Unable to update status.",
        },
        { status: 400 }
      );
    }

    if (
      data &&
      typeof data === "object" &&
      "ok" in (data as Record<string, unknown>) &&
      (data as Record<string, unknown>).ok === false
    ) {
      const errMsg = String((data as Record<string, unknown>).error ?? "");
      const statusCode = errMsg.toLowerCase().includes("pin") ? 401 : 400;
      return NextResponse.json(
        { ok: false, error: errMsg || "Status update rejected." },
        { status: statusCode }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        result: data ?? { id, record_type, status },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[PATCH /api/admin/status] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Status update service is temporarily unavailable." },
      { status: 500 }
    );
  }
}
