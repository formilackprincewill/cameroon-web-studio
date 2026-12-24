import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, createSupabaseClient } from "@/lib/supabase";
import { lookupQuerySchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const codeParam = request.nextUrl.searchParams.get("code") ?? "";
  const parsed = lookupQuerySchema.safeParse({ code: codeParam });

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid booking reference code",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = createSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: parsed.data.code,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Lookup failed",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] ?? null : data ?? null;
    if (!record || (typeof record === "object" && Object.keys(record).length === 0)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Appointment not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        record,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Database service unavailable",
      },
      { status: 503 }
    );
  }
}
