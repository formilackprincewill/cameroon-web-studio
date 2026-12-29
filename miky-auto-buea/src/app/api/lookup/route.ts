import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, DEMO_TRACKING_CODE } from "@/lib/inventory";
import { getSupabaseClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  try {
    const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();
    if (!code || code.length < 4) {
      return NextResponse.json(
        {
          ok: false,
          error: `Please enter a valid booking code (e.g. ${DEMO_TRACKING_CODE}).`,
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: code,
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Could not look up that reference code right now." },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? (data[0] ?? null) : (data ?? null);

    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: `No Miky Auto inspection or pre-order found for reference "${code}".`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record }, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected lookup error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
