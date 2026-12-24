import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import type { StudioRecord } from "@/lib/types";
import { lookupQuerySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function extractRecord(data: unknown): StudioRecord | null {
  if (!data) return null;

  if (Array.isArray(data)) {
    if (data.length === 0) return null;
    return extractRecord(data[0]);
  }

  if (typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if ("found" in obj && obj.found === false) {
      return null;
    }
    if ("record" in obj && obj.record && typeof obj.record === "object") {
      return obj.record as StudioRecord;
    }
    if ("booking" in obj && obj.booking && typeof obj.booking === "object") {
      return obj.booking as StudioRecord;
    }
    if ("booking_code" in obj || "status" in obj) {
      return obj as unknown as StudioRecord;
    }
  }

  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code") ?? "";

  const parsed = lookupQuerySchema.safeParse({ code: rawCode });
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        found: false,
        error:
          parsed.error.issues[0]?.message ||
          `Enter a valid booking code (e.g. ${BUSINESS_INFO.sampleBookingCode}).`,
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        found: false,
        error: "Tracking database is not configured.",
      },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.rpc("lookup_booking", {
    p_business: BUSINESS_SLUG,
    p_code: parsed.data.code,
  });

  if (error) {
    console.error("[GET /api/records/lookup] RPC error:", error);
    return NextResponse.json(
      {
        ok: false,
        found: false,
        error: "Unable to look up your appointment right now.",
      },
      { status: 502 }
    );
  }

  const record = extractRecord(data);
  if (!record) {
    return NextResponse.json(
      {
        ok: false,
        found: false,
        error: `No Banaah Beauty Lounge appointment found for "${parsed.data.code}". Double-check your code or try sample code ${BUSINESS_INFO.sampleBookingCode}.`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      found: true,
      record,
    },
    { status: 200 }
  );
}
