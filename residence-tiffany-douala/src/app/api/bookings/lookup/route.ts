import { NextRequest, NextResponse } from "next/server";
import { BUSINESS } from "@/lib/i18n";
import { getSupabaseClient } from "@/lib/supabase";
import { lookupBookingSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const rawCode = req.nextUrl.searchParams.get("code") ?? "";
  const parsed = lookupBookingSchema.safeParse({ code: rawCode });

  if (!parsed.success) {
    return NextResponse.json(
      {
        found: false,
        error: "Please enter a valid booking reference (e.g. RTF-2026-301).",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS.slug,
      p_code: parsed.data.code,
    });

    if (error) {
      console.error("[GET /api/bookings/lookup] RPC error:", error.message);
      return NextResponse.json(
        { found: false, error: "Unable to query reservation right now." },
        { status: 500 }
      );
    }

    const booking = Array.isArray(data) ? (data[0] ?? null) : data;

    if (!booking) {
      return NextResponse.json(
        { found: false, error: "Reservation not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ found: true, booking }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/bookings/lookup] Unexpected error:", err);
    return NextResponse.json(
      { found: false, error: "Database connection unavailable." },
      { status: 503 }
    );
  }
}
