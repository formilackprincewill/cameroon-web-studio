import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminStatusSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

function isPinAuthError(message: string | undefined, code?: string): boolean {
  const m = (message ?? "").toLowerCase();
  return (
    code === "42501" ||
    m.includes("pin") ||
    m.includes("unauthorized") ||
    m.includes("forbidden") ||
    m.includes("denied")
  );
}

export async function PATCH(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = adminStatusSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ??
          "Paramètres de mise à jour invalides.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Configuration Supabase manquante sur le serveur." },
      { status: 503 }
    );
  }

  const { pin, record_type, id, status } = parsed.data;
  const primaryType = record_type === "inquiry" ? "inquiry" : "booking";

  try {
    const supabase = getSupabaseClient();
    let result = await supabase.rpc("admin_update_status", {
      p_business: BUSINESS_SLUG,
      p_pin: pin,
      p_record_type: primaryType,
      p_id: id,
      p_status: status,
    });

    // If SQL CASE checks 'enrollment' instead of 'booking', fallback cleanly
    if (
      result.error &&
      primaryType === "booking" &&
      result.error.message.toLowerCase().includes("record_type")
    ) {
      result = await supabase.rpc("admin_update_status", {
        p_business: BUSINESS_SLUG,
        p_pin: pin,
        p_record_type: "enrollment",
        p_id: id,
        p_status: status,
      });
    }

    if (result.error) {
      if (isPinAuthError(result.error.message, result.error.code)) {
        return NextResponse.json(
          { ok: false, error: "Code PIN invalide ou accès refusé." },
          { status: 401 }
        );
      }
      console.error("[PATCH /api/admin/status] RPC error:", result.error);
      return NextResponse.json(
        { ok: false, error: "Échec de la mise à jour du statut." },
        { status: 502 }
      );
    }

    const payload =
      result.data && typeof result.data === "object"
        ? (result.data as Record<string, unknown>)
        : null;

    if (payload && (payload.ok === false || payload.authorized === false)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            typeof payload.error === "string"
              ? payload.error
              : "Action non autorisée.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id,
        status,
        data: result.data ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[PATCH /api/admin/status] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors de la mise à jour du statut." },
      { status: 500 }
    );
  }
}
