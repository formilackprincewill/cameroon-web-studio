import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { adminAuthSchema, adminUpdateStatusSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Portail praticien indisponible (configuration Supabase manquante).",
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = adminAuthSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Veuillez saisir un code PIN praticien valide (4 chiffres minimum).",
        },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const lower = error.message.toLowerCase();
      const isAuthError =
        lower.includes("invalid") ||
        lower.includes("unauthorized") ||
        lower.includes("pin") ||
        lower.includes("denied");

      return NextResponse.json(
        {
          ok: false,
          error: isAuthError
            ? "Code PIN incorrect. Veuillez vérifier vos accès."
            : "Impossible de charger le tableau de bord du cabinet.",
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    if (data && typeof data === "object" && "error" in data) {
      return NextResponse.json(
        { ok: false, error: String((data as { error: unknown }).error) },
        { status: 401 }
      );
    }

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Portail praticien indisponible (configuration Supabase manquante).",
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = adminUpdateStatusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Paramètres de mise à jour du statut invalides.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { pin, record_type, id, reference_code, status } = parsed.data;
    const targetId = id || reference_code;

    if (!targetId) {
      return NextResponse.json(
        {
          ok: false,
          error: "Identifiant du dossier manquant pour la mise à jour.",
        },
        { status: 400 }
      );
    }

    let { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: record_type,
      p_id: targetId,
      p_status: status,
    });

    // Compatibility fallback if the deployed RPC uses (p_business, p_pin, p_code, p_status)
    if (
      error &&
      reference_code &&
      (error.code === "PGRST202" ||
        error.code === "42883" ||
        error.message.toLowerCase().includes("function"))
    ) {
      const fallback = await supabase.rpc("admin_update_status", {
        p_business: BUSINESS_SLUG,
        p_pin: pin,
        p_code: reference_code,
        p_status: status,
      });
      data = fallback.data;
      error = fallback.error;
    }

    if (error) {
      const lower = error.message.toLowerCase();
      const isAuthError =
        lower.includes("invalid") ||
        lower.includes("unauthorized") ||
        lower.includes("pin") ||
        lower.includes("denied");

      return NextResponse.json(
        {
          ok: false,
          error: isAuthError
            ? "Code PIN non autorisé."
            : "Impossible de mettre à jour le statut du dossier.",
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    if (data && typeof data === "object" && "error" in data) {
      return NextResponse.json(
        { ok: false, error: String((data as { error: unknown }).error) },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: targetId,
        record_type,
        reference_code: reference_code ?? null,
        status,
        result: data,
      },
      { status: 200 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
