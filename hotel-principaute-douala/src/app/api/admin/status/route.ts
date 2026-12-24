import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { adminStatusSchema } from "@/lib/validation";

export async function PATCH(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Requête invalide." },
        { status: 400 }
      );
    }

    const parsed = adminStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Paramètres invalides.",
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { ok: false, error: "Base de données non configurée." },
        { status: 503 }
      );
    }

    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
      p_record_id: parsed.data.record_id,
      p_status: parsed.data.status,
    });

    if (error) {
      const isAuthError =
        error.message.toLowerCase().includes("invalid") ||
        error.message.toLowerCase().includes("pin") ||
        error.message.toLowerCase().includes("unauthorized");
      return NextResponse.json(
        {
          ok: false,
          error: isAuthError
            ? "Code PIN incorrect."
            : "Impossible de mettre à jour le statut.",
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    return NextResponse.json({ ok: true, result: data ?? null }, { status: 200 });
  } catch (err) {
    console.error("[PATCH /api/admin/status] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
