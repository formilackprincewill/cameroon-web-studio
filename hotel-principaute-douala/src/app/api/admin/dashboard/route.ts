import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Requête invalide." },
        { status: 400 }
      );
    }

    const parsed = adminDashboardSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Code PIN invalide." },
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

    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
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
            : "Impossible de charger le tableau de bord.",
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    if (!data || (typeof data === "object" && "error" in data && data.error)) {
      return NextResponse.json(
        { ok: false, error: "Code PIN incorrect." },
        { status: 401 }
      );
    }

    const payload = data as {
      records?: unknown[];
      inquiries?: unknown[];
      stats?: Record<string, unknown>;
    };

    return NextResponse.json(
      {
        ok: true,
        records: Array.isArray(payload.records) ? payload.records : [],
        inquiries: Array.isArray(payload.inquiries) ? payload.inquiries : [],
        stats: payload.stats ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[POST /api/admin/dashboard] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur." },
      { status: 500 }
    );
  }
}
