import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { lookupQuerySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code") ?? "";

  const parsed = lookupQuerySchema.safeParse({ code: rawCode });
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ?? "Please provide a valid booking code.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: parsed.data.code,
    });

    if (error) {
      console.error("[GET /api/records/lookup] RPC error:", error.message);
      return NextResponse.json(
        { error: "Unable to look up booking right now. Please try again." },
        { status: 500 }
      );
    }

    let record: Record<string, unknown> | null = null;
    if (Array.isArray(data)) {
      record = (data[0] as Record<string, unknown> | undefined) ?? null;
    } else if (data && typeof data === "object") {
      const obj = data as Record<string, unknown>;
      if (obj.found === false) {
        record = null;
      } else if (obj.record && typeof obj.record === "object") {
        record = obj.record as Record<string, unknown>;
      } else if (obj.booking_code) {
        record = obj;
      }
    }

    if (!record) {
      return NextResponse.json(
        {
          error: `No grill order or VIP lounge table was found for code "${parsed.data.code}". Please double-check the code or try one of the demo codes.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/records/lookup] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected error while looking up booking." },
      { status: 500 }
    );
  }
}
