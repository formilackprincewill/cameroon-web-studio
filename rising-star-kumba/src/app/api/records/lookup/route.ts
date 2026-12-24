import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/academy";
import { getSupabaseClient } from "@/lib/supabase";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const ref = (searchParams.get("ref") ?? "").trim().toUpperCase();

    if (!ref || ref.length < 4) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid application reference code (e.g., RSA-2026-2601)." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_ref: ref,
    });

    if (error) {
      console.error("[GET /api/records/lookup] RPC error:", error.message);
      return NextResponse.json(
        { ok: false, error: "Unable to look up application right now." },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] ?? null : data ?? null;

    if (!record) {
      return NextResponse.json(
        { ok: false, error: `No application found for reference "${ref}".` },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/records/lookup] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error while looking up application." },
      { status: 500 }
    );
  }
}
