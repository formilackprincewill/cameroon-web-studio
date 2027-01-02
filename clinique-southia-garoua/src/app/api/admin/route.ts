import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const adminLoginSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(12),
});

const adminUpdateSchema = z.object({
  pin: z.string().trim().min(4, "Code PIN requis.").max(12),
  record_type: z.enum(["record", "booking", "inquiry"]),
  id: z.string().trim().min(1, "Identifiant requis."),
  status: z.string().trim().min(2, "Statut invalide.").max(40),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = adminLoginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Veuillez saisir votre code PIN personnel." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const msg = error.message?.toLowerCase() ?? "";
      const isAuthError =
        msg.includes("pin") ||
        msg.includes("unauthorized") ||
        msg.includes("invalid") ||
        msg.includes("forbidden");

      return NextResponse.json(
        {
          ok: false,
          error: isAuthError
            ? "Code PIN incorrect. Veuillez réessayer."
            : "Impossible de charger le tableau de bord.",
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    if (data === null || data === undefined) {
      return NextResponse.json(
        { ok: false, error: "Code PIN incorrect." },
        { status: 401 }
      );
    }

    if (
      typeof data === "object" &&
      "error" in data &&
      (data as { error?: unknown }).error
    ) {
      return NextResponse.json(
        { ok: false, error: "Code PIN incorrect." },
        { status: 401 }
      );
    }

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch (err) {
    console.error("[POST /api/admin] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = adminUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            parsed.error.issues[0]?.message ??
            "Paramètres de mise à jour invalides.",
        },
        { status: 400 }
      );
    }

    const { pin, record_type, id, status } = parsed.data;
    const supabase = getSupabaseClient();

    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: record_type,
      p_id: id,
      p_status: status,
    });

    if (error) {
      const msg = error.message?.toLowerCase() ?? "";
      const isAuthError =
        msg.includes("pin") ||
        msg.includes("unauthorized") ||
        msg.includes("invalid");

      return NextResponse.json(
        {
          ok: false,
          error: isAuthError
            ? "Accès refusé : code PIN invalide."
            : "Impossible de mettre à jour le statut.",
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch (err) {
    console.error("[PATCH /api/admin] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}
