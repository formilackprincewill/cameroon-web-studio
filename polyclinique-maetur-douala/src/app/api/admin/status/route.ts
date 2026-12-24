import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { adminStatusSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function PATCH(request: Request) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const parsed = adminStatusSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Paramètres de mise à jour invalides.",
          fieldErrors: parsed.error.flatten().fieldErrors,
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
      const msg = error.message.toLowerCase();
      if (msg.includes("pin") || msg.includes("unauthorized") || msg.includes("forbidden")) {
        return NextResponse.json({ error: "Code PIN invalide." }, { status: 401 });
      }
      return NextResponse.json(
        { error: "Impossible de mettre à jour le statut.", details: error.message },
        { status: 500 }
      );
    }

    if (data && typeof data === "object" && "ok" in data && (data as { ok?: boolean }).ok === false) {
      return NextResponse.json(
        { error: (data as { error?: string }).error || "Mise à jour refusée." },
        { status: 401 }
      );
    }

    return NextResponse.json({ ok: true, id, status }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
