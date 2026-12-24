import { NextResponse } from "next/server";
import { adminStatusSchema } from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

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

  const parsed = adminStatusSchema.safeParse(rawBody);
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

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
      p_id: parsed.data.id,
      p_status: parsed.data.status,
    });

    if (error) {
      const msg = error.message.toLowerCase();
      if (msg.includes("pin") || msg.includes("unauthorized") || msg.includes("invalid")) {
        return NextResponse.json(
          { ok: false, error: "Invalid PIN." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, result: data ?? null });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
