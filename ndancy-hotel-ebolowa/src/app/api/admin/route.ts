import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import type { AdminDashboardResponse } from "@/lib/types";
import { adminGetSchema, adminPatchSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { authorized: false, error: "Requête JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = adminGetSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        authorized: false,
        error:
          parsed.error.issues[0]?.message ||
          "Veuillez saisir un code PIN staff valide.",
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        authorized: false,
        error: "La base de données de l'hôtel n'est pas configurée.",
      },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.rpc("admin_get_dashboard", {
    p_business: BUSINESS_SLUG,
    p_pin: parsed.data.pin,
  });

  if (error) {
    console.error("[POST /api/admin] RPC error:", error);
    return NextResponse.json(
      {
        authorized: false,
        error: "Impossible de joindre le portail de gestion de l'hôtel.",
      },
      { status: 502 }
    );
  }

  const result = data as AdminDashboardResponse | null;
  if (!result || !result.authorized) {
    return NextResponse.json(
      {
        authorized: false,
        error: result?.error || "Code PIN staff incorrect.",
      },
      { status: 401 }
    );
  }

  return NextResponse.json(result, { status: 200 });
}

export async function PATCH(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Requête JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = adminPatchSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Paramètres de mise à jour invalides.",
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "La base de données de l'hôtel n'est pas configurée.",
      },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.rpc("admin_update_status", {
    p_business: BUSINESS_SLUG,
    p_pin: parsed.data.pin,
    p_record_type: parsed.data.record_type,
    p_id: parsed.data.id,
    p_status: parsed.data.status,
  });

  if (error) {
    console.error("[PATCH /api/admin] RPC error:", error);
    return NextResponse.json(
      { ok: false, error: "Impossible de mettre à jour le statut actuellement." },
      { status: 502 }
    );
  }

  const result = data as { ok?: boolean; error?: string } | null;
  if (!result?.ok) {
    const errMsg = result?.error || "La mise à jour du statut a été refusée.";
    const statusCode = errMsg.toLowerCase().includes("pin") ? 401 : 400;
    return NextResponse.json({ ok: false, error: errMsg }, { status: statusCode });
  }

  return NextResponse.json(
    {
      ok: true,
      record_type: parsed.data.record_type,
      id: parsed.data.id,
      status: parsed.data.status,
    },
    { status: 200 }
  );
}
