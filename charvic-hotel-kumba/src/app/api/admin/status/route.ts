import { NextResponse } from "next/server";
import { adminStatusUpdateSchema } from "@/lib/validation";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export async function PATCH(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminStatusUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid status update payload.",
        details: parsed.error.flatten().fieldErrors,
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
      const lower = (error.message || "").toLowerCase();
      if (lower.includes("invalid pin") || lower.includes("unauthorized") || error.code === "P0001") {
        return NextResponse.json(
          { error: "Invalid Hotel Portal PIN. Access denied." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: "Unable to update reservation status.", code: error.code },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, result: data }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unexpected server error while updating status.",
      },
      { status: 500 }
    );
  }
}
