import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, createSupabaseClient } from "@/lib/supabase";
import { adminStatusSchema } from "@/lib/validation";

export async function PATCH(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const parsed = adminStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { pin, record_id, booking_code, status } = parsed.data;

  try {
    const supabase = createSupabaseClient();

    // Primary RPC signature using p_record_id (fallback to p_booking_code / p_id if PGRST202)
    let rpcResult = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_id: record_id ?? booking_code,
      p_status: status,
    });

    if (rpcResult.error?.code === "PGRST202" && booking_code) {
      rpcResult = await supabase.rpc("admin_update_status", {
        p_business: BUSINESS_SLUG,
        p_pin: pin,
        p_booking_code: booking_code,
        p_status: status,
      });
    }

    if (rpcResult.error?.code === "PGRST202" && record_id) {
      rpcResult = await supabase.rpc("admin_update_status", {
        p_business: BUSINESS_SLUG,
        p_pin: pin,
        p_id: record_id,
        p_status: status,
      });
    }

    if (rpcResult.error) {
      const msg = (rpcResult.error.message || "").toLowerCase();
      if (msg.includes("pin") || msg.includes("unauthorized") || msg.includes("invalid")) {
        return NextResponse.json(
          { ok: false, error: "Invalid PIN" },
          { status: 401 }
        );
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to update appointment status",
          code: rpcResult.error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        status,
        data: rpcResult.data ?? null,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database service unavailable" },
      { status: 503 }
    );
  }
}
