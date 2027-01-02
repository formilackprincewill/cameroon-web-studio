import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { adminPinSchema, adminUpdateStatusSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = adminPinSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez saisir un code PIN staff valide (4 chiffres minimum).",
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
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
            ? "Code PIN incorrect. Veuillez vérifier votre accès équipe."
            : "Impossible de charger le tableau de bord Le Koumbou.",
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
    const body = await request.json().catch(() => null);
    const parsed = adminUpdateStatusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Données de mise à jour du statut invalides.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { pin, record_type, id, reference_code, status } = parsed.data;
    const supabase = getSupabaseClient();

    let rpcResult = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: record_type,
      p_id: id ?? reference_code ?? "",
      p_status: status,
    });

    if (
      rpcResult.error &&
      (rpcResult.error.code === "PGRST202" ||
        rpcResult.error.message
          .toLowerCase()
          .includes("could not find the function")) &&
      reference_code
    ) {
      rpcResult = await supabase.rpc("admin_update_status", {
        p_business: BUSINESS_SLUG,
        p_pin: pin,
        p_code: reference_code,
        p_status: status,
      });
    }

    const { data, error } = rpcResult;

    if (error) {
      const lower = error.message.toLowerCase();
      const isAuthError =
        lower.includes("invalid") ||
        lower.includes("unauthorized") ||
        lower.includes("pin");

      return NextResponse.json(
        {
          ok: false,
          error: isAuthError
            ? "Code PIN staff invalide."
            : "Impossible de mettre à jour le statut.",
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
      { ok: true, id, reference_code, status, result: data },
      { status: 200 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
