import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

function isPinAuthError(message: string | undefined, code?: string): boolean {
  const m = (message ?? "").toLowerCase();
  return (
    code === "42501" ||
    code === "P0001" ||
    m.includes("pin") ||
    m.includes("unauthorized") ||
    m.includes("invalid") ||
    m.includes("forbidden") ||
    m.includes("denied")
  );
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = adminDashboardSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Code PIN requis.",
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

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      if (isPinAuthError(error.message, error.code)) {
        return NextResponse.json(
          { ok: false, error: "Code PIN invalide ou accès refusé." },
          { status: 401 }
        );
      }
      console.error("[POST /api/admin/dashboard] RPC error:", error);
      return NextResponse.json(
        { ok: false, error: "Impossible de charger le tableau de bord." },
        { status: 502 }
      );
    }

    const payload =
      data && typeof data === "object"
        ? (data as Record<string, unknown>)
        : null;

    if (
      !payload ||
      payload.authorized === false ||
      payload.ok === false ||
      payload.error
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            typeof payload?.error === "string"
              ? payload.error
              : "Code PIN invalide.",
        },
        { status: 401 }
      );
    }

    const enrollments = Array.isArray(payload.enrollments)
      ? payload.enrollments
      : Array.isArray(payload.bookings)
      ? payload.bookings
      : Array.isArray(payload.records)
      ? payload.records
      : [];

    const inquiries = Array.isArray(payload.inquiries) ? payload.inquiries : [];

    return NextResponse.json(
      {
        ok: true,
        enrollments,
        inquiries,
        summary: payload.summary ?? payload.stats ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[POST /api/admin/dashboard] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors du chargement du portail." },
      { status: 500 }
    );
  }
}
