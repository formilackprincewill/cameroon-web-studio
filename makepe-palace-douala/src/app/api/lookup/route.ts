import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, SAMPLE_BOOKING_CODE } from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  try {
    const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();
    if (!code || code.length < 4) {
      return NextResponse.json(
        {
          ok: false,
          error: `Veuillez saisir un code de réservation valide (ex. ${SAMPLE_BOOKING_CODE}).`,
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
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible de consulter cette réservation pour le moment. Veuillez réessayer.",
        },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] ?? null : data ?? null;

    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: `Aucune réservation Makepe Palace Hotel trouvée pour le code « ${code} ».`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record }, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur lors de la recherche.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
