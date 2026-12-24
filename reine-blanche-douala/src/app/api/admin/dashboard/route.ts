import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { adminPinSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = adminPinSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Code PIN requis." },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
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
            ? "Code PIN invalide. Utilisez le code PIN de l'institut."
            : "Impossible de charger le tableau de bord.",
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

    const payload = (data ?? {}) as Record<string, unknown>;
    const records = Array.isArray(payload.records) ? payload.records : [];
    const inquiries = Array.isArray(payload.inquiries) ? payload.inquiries : [];

    return NextResponse.json(
      {
        ok: true,
        records,
        inquiries,
        summary: payload.summary ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[reine-blanche] admin dashboard error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors du chargement du portail." },
      { status: 500 }
    );
  }
}
