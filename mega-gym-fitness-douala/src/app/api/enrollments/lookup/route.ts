import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { lookupQuerySchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

function unwrapLookupRecord(data: unknown): Record<string, unknown> | null {
  if (!data) return null;
  if (Array.isArray(data)) {
    return data.length > 0 && typeof data[0] === "object" && data[0] !== null
      ? (data[0] as Record<string, unknown>)
      : null;
  }
  if (typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if ("found" in obj && obj.found === false) return null;
    if ("ok" in obj && obj.ok === false) return null;
    if (obj.booking && typeof obj.booking === "object") {
      return obj.booking as Record<string, unknown>;
    }
    if (obj.enrollment && typeof obj.enrollment === "object") {
      return obj.enrollment as Record<string, unknown>;
    }
    if (obj.record && typeof obj.record === "object") {
      return obj.record as Record<string, unknown>;
    }
    if ("booking_code" in obj || "member_name" in obj || "status" in obj) {
      return obj;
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
        error: parsed.error.issues[0]?.message ?? "Code d'inscription invalide.",
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Configuration Supabase manquante sur le serveur." },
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
      console.error("[GET /api/enrollments/lookup] RPC error:", error);
      return NextResponse.json(
        {
          ok: false,
          error: "Impossible de consulter ce code pour le moment.",
        },
        { status: 502 }
      );
    }

    const record = unwrapLookupRecord(data);
    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: "Aucun dossier trouvé pour ce code d'inscription.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        enrollment: record,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[GET /api/enrollments/lookup] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors de la recherche du pass." },
      { status: 500 }
    );
  }
}
