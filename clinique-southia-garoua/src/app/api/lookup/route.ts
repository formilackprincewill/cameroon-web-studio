import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const rawCode = request.nextUrl.searchParams.get("code") ?? "";
    const code = rawCode.trim().toUpperCase();

    if (!code || code.length < 4) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Veuillez saisir un code de rendez-vous valide (ex. CSG-2027-8701).",
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: code,
    });

    if (error) {
      console.error("[GET /api/lookup] Supabase RPC error:", error);
      return NextResponse.json(
        {
          ok: false,
          error: "Impossible de vérifier ce code pour le moment.",
        },
        { status: 500 }
      );
    }

    const booking = Array.isArray(data) ? data[0] ?? null : data ?? null;

    if (!booking) {
      return NextResponse.json(
        {
          ok: false,
          error: `Aucun rendez-vous trouvé pour le code « ${code} ».`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, booking }, { status: 200 });
  } catch (err) {
    console.error("[GET /api/lookup] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur interne lors de la recherche." },
      { status: 500 }
    );
  }
}
