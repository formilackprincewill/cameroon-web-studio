import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, DEMO_LOOKUP_CODE } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Service de suivi indisponible (configuration Supabase manquante).",
        },
        { status: 503 }
      );
    }

    const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();
    if (!code || code.length < 4) {
      return NextResponse.json(
        {
          ok: false,
          error: `Veuillez saisir un code de rendez-vous valide (ex. ${DEMO_LOOKUP_CODE}).`,
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: code,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible de consulter ce rendez-vous pour le moment. Veuillez réessayer.",
        },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] ?? null : data ?? null;

    if (!record) {
      return NextResponse.json(
        {
          ok: false,
          error: `Aucun rendez-vous trouvé au Cabinet Dentaire Bouda Seidou pour le code « ${code} ».`,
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
