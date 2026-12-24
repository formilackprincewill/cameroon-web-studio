import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/optic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { lookupQuerySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const codeParam = request.nextUrl.searchParams.get("code") ?? "";
  const parsed = lookupQuerySchema.safeParse({ code: codeParam.toUpperCase() });

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ??
          "Please enter a valid reference code.",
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
        {
          ok: false,
          error: "Unable to look up your optical appointment right now.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? (data[0] ?? null) : (data ?? null);

    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: `No appointment or eyewear order found for reference "${parsed.data.code}". Please verify your code.`,
        },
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
