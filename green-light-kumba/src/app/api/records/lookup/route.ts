import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/business";
import { createSupabaseServerClient } from "@/lib/supabase";
import type { StudioRecordItem } from "@/lib/types";
import { lookupCodeSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function extractRecord(data: unknown): StudioRecordItem | null {
  if (!data) return null;
  if (Array.isArray(data)) {
    const first = data[0];
    return first && typeof first === "object" ? (first as StudioRecordItem) : null;
  }
  if (typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if ("found" in obj && obj.found === false) return null;
    if ("record" in obj && obj.record && typeof obj.record === "object") {
      return obj.record as StudioRecordItem;
    }
    if ("booking_code" in obj && typeof obj.booking_code === "string") {
      return obj as unknown as StudioRecordItem;
    }
  }
  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code") ?? "";

  const parsed = lookupCodeSchema.safeParse(rawCode);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        found: false,
        error: parsed.error.issues[0]?.message ?? "Please provide a valid booking code.",
      },
      { status: 400 }
    );
  }

  const code = parsed.data;

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: code,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          found: false,
          error: "Could not look up that tracking code right now.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    const record = extractRecord(data);
    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          found: false,
          error: `No active request found for code ${code}. Double-check your code or message us on WhatsApp.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, found: true, record }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Lookup request failed.";
    return NextResponse.json(
      {
        ok: false,
        found: false,
        error: "Unable to connect to tracking service.",
        details: message,
      },
      { status: 500 }
    );
  }
}
