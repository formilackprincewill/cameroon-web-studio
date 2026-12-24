import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { lookupCodeSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code") ?? "";

  const parsed = lookupCodeSchema.safeParse(rawCode);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ??
          "Please provide a valid booking reference code.",
      },
      { status: 400 }
    );
  }

  const code = parsed.data;

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: code,
    });

    if (error) {
      console.error("[GET /api/bookings/lookup] RPC error:", error);
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to look up reservation right now. Please try again.",
        },
        { status: 500 }
      );
    }

    const record = Array.isArray(data)
      ? data[0] ?? null
      : data && typeof data === "object"
        ? "booking" in (data as Record<string, unknown>)
          ? (data as Record<string, unknown>).booking
          : "found" in (data as Record<string, unknown>) &&
              (data as Record<string, unknown>).found === false
            ? null
            : Object.keys(data as Record<string, unknown>).length > 0
              ? data
              : null
        : null;

    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: `No reservation found with reference "${code}". Please check the code and try again.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        booking: record,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[GET /api/bookings/lookup] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Lookup service is temporarily unavailable." },
      { status: 500 }
    );
  }
}
