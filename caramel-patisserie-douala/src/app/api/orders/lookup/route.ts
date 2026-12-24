import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { lookupCodeSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function extractBookingRecord(rpcData: unknown): Record<string, unknown> | null {
  if (!rpcData) return null;

  if (Array.isArray(rpcData)) {
    if (rpcData.length === 0) return null;
    const first = rpcData[0];
    if (first && typeof first === "object") {
      return extractBookingRecord(first);
    }
    return null;
  }

  if (typeof rpcData === "object") {
    const obj = rpcData as Record<string, unknown>;
    if ("found" in obj && obj.found === false) {
      return null;
    }
    if ("booking" in obj && obj.booking && typeof obj.booking === "object") {
      return obj.booking as Record<string, unknown>;
    }
    if ("order" in obj && obj.order && typeof obj.order === "object") {
      return obj.order as Record<string, unknown>;
    }
    if ("data" in obj && obj.data && typeof obj.data === "object") {
      return extractBookingRecord(obj.data);
    }
    if ("booking_code" in obj || "product_name" in obj || "status" in obj) {
      return obj;
    }
  }

  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCode = searchParams.get("code") ?? "";

  const parsed = lookupCodeSchema.safeParse({ code: rawCode });
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Code commande invalide / Invalid booking code.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  const normalizedCode = parsed.data.code.toUpperCase();
  const supabase = getSupabaseServerClient();

  const { data, error } = await supabase.rpc("lookup_booking", {
    p_business: BUSINESS_INFO.slug,
    p_code: normalizedCode,
  });

  if (error) {
    console.error("[GET /api/orders/lookup] RPC error:", error);
    return NextResponse.json(
      {
        error:
          "Erreur lors de la recherche de commande / Unable to look up order right now.",
      },
      { status: 500 }
    );
  }

  const booking = extractBookingRecord(data);
  if (!booking) {
    return NextResponse.json(
      {
        found: false,
        error: "Commande introuvable / Order not found.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    found: true,
    order: booking,
  });
}
