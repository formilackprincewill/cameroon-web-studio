import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawRef = searchParams.get("ref")?.trim().toUpperCase() ?? "";

  if (!rawRef || rawRef.length < 4 || rawRef.length > 40) {
    return NextResponse.json(
      { ok: false, error: "Valid reference code is required." },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_ref: rawRef,
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Lookup failed.", message: error.message },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] ?? null : data ?? null;
    if (!record) {
      return NextResponse.json(
        { ok: false, error: "Booking not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
