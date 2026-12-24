import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { lookupQuerySchema } from "@/lib/validation";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const rawCode = searchParams.get("code") ?? "";
    const parsed = lookupQuerySchema.safeParse({ code: rawCode });

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsed.error.issues[0]?.message ?? "Code de réservation invalide.",
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { ok: false, error: "Service de suivi temporairement indisponible." },
        { status: 503 }
      );
    }

    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: parsed.data.code,
    });

    if (error) {
      console.error("[GET /api/records/lookup] RPC error:", error.message);
      return NextResponse.json(
        { ok: false, error: "Erreur lors de la recherche de réservation." },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] ?? null : data ?? null;
    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: `Aucune réservation trouvée pour le code ${parsed.data.code}.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/records/lookup] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors du suivi de réservation." },
      { status: 500 }
    );
  }
}
