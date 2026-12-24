import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/rooms";
import { getSupabaseClient } from "@/lib/supabase";
import { adminStatusSchema } from "@/lib/validation";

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
      console.error("Supabase admin_update_status RPC error:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to update record status." },
        { status: 500 }
      );
    }

    const result = data as { ok?: boolean; error?: string } | null;
    if (!result?.ok) {
      const isAuthError = (result?.error ?? "").toLowerCase().includes("pin");
      return NextResponse.json(
        { ok: false, error: result?.error ?? "Status update was rejected." },
        { status: isAuthError ? 401 : 400 }
      );
    }

    return NextResponse.json({ ok: true, id, status }, { status: 200 });
  } catch (err) {
    console.error("Admin status update unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to reach Front-Desk service." },
      { status: 503 }
    );
  }
}
