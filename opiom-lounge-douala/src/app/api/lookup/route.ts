import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  try {
    const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();

    if (!code || code.length < 4) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Veuillez saisir un code de réservation valide (ex : OPL-2026-6901).",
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
          error: "Impossible de consulter le statut pour le moment.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] : data;

    if (
      !record ||
      (typeof record === "object" && "error" in record && record.error) ||
      (typeof record === "object" && Object.keys(record).length === 0)
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: `Aucune réservation trouvée avec le code ${code}. Vérifiez votre référence ou essayez OPL-2026-6901.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        booking: record,
      },
      { status: 200 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
