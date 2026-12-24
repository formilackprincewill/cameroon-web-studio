import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/apartments";
import { createSupabaseServerClient } from "@/lib/supabase";
import { lookupBookingSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function extractBookingRecord(data: unknown): Record<string, unknown> | null {
  if (!data) return null;

  if (Array.isArray(data)) {
    const first = data[0];
    if (first && typeof first === "object") {
      return first as Record<string, unknown>;
    }
    return null;
  }

  if (typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if ("found" in obj && obj.found === false) return null;
    if ("booking" in obj && obj.booking && typeof obj.booking === "object") {
      return obj.booking as Record<string, unknown>;
    }
    if ("error" in obj && !("booking_code" in obj)) return null;
    if (Object.keys(obj).length === 0) return null;
    return obj;
  }

  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code") ?? "";

  const parsed = lookupBookingSchema.safeParse({ code: rawCode });
  if (!parsed.success) {
    return NextResponse.json(
      {
        found: false,
        error: "Please enter a valid booking code (e.g. RVE-2026-1001).",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: parsed.data.code,
    });

    if (error) {
      return NextResponse.json(
        { found: false, error: "Could not look up booking at this time." },
        { status: 500 }
      );
    }

    const record = extractBookingRecord(data);
    if (!record) {
      return NextResponse.json(
        {
          found: false,
          error: "No reservation found with that reference code.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ found: true, booking: record }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      { found: false, error: "Lookup service error.", detail: message },
      { status: 500 }
    );
  }
}
