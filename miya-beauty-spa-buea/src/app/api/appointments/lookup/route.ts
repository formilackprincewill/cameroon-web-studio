import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { getSupabaseClient, type BookingLookupResult } from "@/lib/supabase";
import { lookupCodeSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const rawCode = request.nextUrl.searchParams.get("code") ?? "";
  const parsed = lookupCodeSchema.safeParse(rawCode);

  if (!parsed.success) {
    return NextResponse.json(
      {
        found: false,
        error:
          parsed.error.issues[0]?.message ||
          "Please provide a valid booking code.",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_INFO.businessSlug,
      p_code: parsed.data,
    });

    if (error) {
      console.error("[GET /api/appointments/lookup] RPC error:", error.message);
      return NextResponse.json(
        {
          found: false,
          error: "Unable to check booking status right now. Please try again.",
        },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        {
          found: false,
          error: `No appointment found for code "${parsed.data}". Please double-check your booking reference.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        found: true,
        booking: data as BookingLookupResult,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[GET /api/appointments/lookup] Unexpected error:", err);
    return NextResponse.json(
      {
        found: false,
        error: "Booking lookup is temporarily unavailable.",
      },
      { status: 500 }
    );
  }
}
