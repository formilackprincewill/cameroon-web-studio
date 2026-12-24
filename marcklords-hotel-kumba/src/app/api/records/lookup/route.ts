import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { lookupQuerySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawRef = searchParams.get("ref") ?? "";

  const parsed = lookupQuerySchema.safeParse({ ref: rawRef });
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Please provide a valid booking reference.",
      },
      { status: 400 }
    );
  }

  const normalizedRef = parsed.data.ref.toUpperCase();

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_ref: normalizedRef,
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Unable to look up reservation right now.", details: error.message },
        { status: 500 }
      );
    }

    const booking = Array.isArray(data) ? data[0] ?? null : data ?? null;

    if (!booking) {
      return NextResponse.json(
        {
          ok: false,
          error: `No reservation found with reference "${normalizedRef}".`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, booking }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected lookup error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
