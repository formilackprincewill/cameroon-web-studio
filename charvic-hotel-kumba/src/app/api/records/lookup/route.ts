import { NextResponse } from "next/server";
import { lookupQuerySchema } from "@/lib/validation";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code") ?? "";

  const parsed = lookupQuerySchema.safeParse({ code: rawCode });
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please enter a valid Charvic booking reference (e.g. CVH-2026-2001).",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: parsed.data.code,
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to look up reservation right now.", code: error.code },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] ?? null : data ?? null;

    if (!record) {
      return NextResponse.json(
        { error: `No reservation found for reference ${parsed.data.code}.` },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unexpected error during reservation lookup.",
      },
      { status: 500 }
    );
  }
}
