import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/rooms";
import { getSupabaseClient } from "@/lib/supabase";
import { lookupSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const codeParam = request.nextUrl.searchParams.get("code") ?? "";
  const parsed = lookupSchema.safeParse({ code: codeParam });

  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ?? "Please provide a valid booking code.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: parsed.data.code,
    });

    if (error) {
      console.error("Supabase lookup_booking RPC error:", error);
      return NextResponse.json(
        { error: "Unable to look up reservation at this moment." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        {
          found: false,
          error: `No reservation found for code "${parsed.data.code}". Please double-check your confirmation code.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        found: true,
        booking: data,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Booking lookup unexpected error:", err);
    return NextResponse.json(
      { error: "Reservation lookup service is temporarily unavailable." },
      { status: 503 }
    );
  }
}
