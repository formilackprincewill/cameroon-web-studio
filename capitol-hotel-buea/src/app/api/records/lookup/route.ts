import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { lookupQuerySchema } from "@/lib/validation";
import type { StudioRecord } from "@/lib/types";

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
    if ("booking_code" in obj) {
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
        error: parsed.error.issues[0]?.message || "Invalid booking code.",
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
        error: "Reservation lookup service is not configured.",
      },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.rpc("lookup_booking", {
    p_business: BUSINESS_SLUG,
    p_code: parsed.data.code,
  });

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        found: false,
        error: "Unable to query reservation status right now.",
        details: error.message,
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
        error: `No Capitol Hotel reservation found for code "${parsed.data.code}". Please verify your code or message our reception on WhatsApp.`,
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
