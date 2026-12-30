import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, DEMO_BOOKING_CODE } from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  try {
    const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();
    if (!code || code.length < 4) {
      return NextResponse.json(
        {
          ok: false,
          error: `Please enter a valid booking reference (e.g. ${DEMO_BOOKING_CODE}).`,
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
        {
          ok: false,
          error: "Unable to look up that reservation right now. Please try again.",
        },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] ?? null : data ?? null;

    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: `No Victoria Guest House Hotel reservation found for "${code}".`,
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
