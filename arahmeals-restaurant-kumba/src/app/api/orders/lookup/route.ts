import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/menu";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { lookupOrderSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawCode = searchParams.get("code") ?? "";

    const parsed = lookupOrderSchema.safeParse({ code: rawCode });
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsed.error.issues[0]?.message ||
            "Please enter a valid order code (e.g., ARM-2026-501).",
        },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { ok: false, error: "Database connection is not configured." },
        { status: 503 }
      );
    }

    const normalizedCode = parsed.data.code.toUpperCase();
    const supabase = getSupabaseClient();

    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: normalizedCode,
    });

    if (error) {
      console.error("[GET /api/orders/lookup] RPC error:", error);
      return NextResponse.json(
        { ok: false, error: "Unable to look up order right now." },
        { status: 500 }
      );
    }

    // Normalize common RPC return shapes (object, { found, booking/order/record }, or array)
    let orderRecord: Record<string, unknown> | null = null;

    if (Array.isArray(data)) {
      orderRecord = (data[0] as Record<string, unknown> | undefined) ?? null;
    } else if (data && typeof data === "object") {
      const obj = data as Record<string, unknown>;
      if (obj.found === false) {
        orderRecord = null;
      } else if (obj.booking && typeof obj.booking === "object") {
        orderRecord = obj.booking as Record<string, unknown>;
      } else if (obj.order && typeof obj.order === "object") {
        orderRecord = obj.order as Record<string, unknown>;
      } else if (obj.record && typeof obj.record === "object") {
        orderRecord = obj.record as Record<string, unknown>;
      } else if (obj.data && typeof obj.data === "object") {
        orderRecord = obj.data as Record<string, unknown>;
      } else if (obj.booking_code || obj.status) {
        orderRecord = obj;
      }
    }

    if (!orderRecord) {
      return NextResponse.json(
        {
          ok: false,
          error: `No order found for code "${normalizedCode}". Please double-check your slip or try sample code ARM-2026-501.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, order: orderRecord }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/orders/lookup] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error while tracking order." },
      { status: 500 }
    );
  }
}
