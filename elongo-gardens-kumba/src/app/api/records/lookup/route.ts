import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code")?.trim().toUpperCase() || "";

  if (!rawCode || rawCode.length < 4 || rawCode.length > 40) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a valid booking code (for example, ELG-2026-1401).",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: rawCode,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to look up that reservation right now.",
          details: error.message,
        },
        { status: 502 }
      );
    }

    const record = Array.isArray(data)
      ? data[0] ?? null
      : data && typeof data === "object"
        ? data
        : null;

    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: `No reservation was found for code "${rawCode}". Check the code or try ELG-2026-1401.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record }, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      {
        ok: false,
        error: "Reservation lookup service is temporarily unavailable.",
        details: message,
      },
      { status: 503 }
    );
  }
}
