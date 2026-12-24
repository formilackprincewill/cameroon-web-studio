import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { adminUpdateStatusSchema } from "@/lib/validation";

export async function PATCH(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = adminUpdateStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Paramètres de mise à jour invalides.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
      p_id: parsed.data.id,
      p_status: parsed.data.status,
    });

    if (error) {
      const isAuthErr =
        error.message.toLowerCase().includes("pin") ||
        error.message.toLowerCase().includes("unauthorized") ||
        error.message.toLowerCase().includes("invalid");
      return NextResponse.json(
        {
          ok: false,
          error: isAuthErr
            ? "Code PIN invalide."
            : "Impossible de mettre à jour le statut.",
        },
        { status: isAuthErr ? 401 : 500 }
      );
    }

    if (data && typeof data === "object" && "error" in data && data.error) {
      return NextResponse.json(
        { ok: false, error: String(data.error) },
        { status: 401 }
      );
    }

    return NextResponse.json({ ok: true, result: data ?? null }, { status: 200 });
  } catch (err) {
    console.error("[reine-blanche] admin status update error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors de la mise à jour." },
      { status: 500 }
    );
  }
}
