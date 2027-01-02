import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, DEMO_LOOKUP_CODE } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();
    if (!code || code.length < 4) {
      return NextResponse.json(
        {
          ok: false,
          error: `Veuillez saisir un code de réservation valide (ex. ${DEMO_LOOKUP_CODE}).`,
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
          error: "Impossible de consulter cette réservation pour le moment.",
        },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? (data[0] ?? null) : (data ?? null);

    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: `Aucune réservation trouvée à l'Hôtel du Centre Bafoussam pour le code « ${code} ».`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record }, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Erreur inattendue lors de la recherche.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
