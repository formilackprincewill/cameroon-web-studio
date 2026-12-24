import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { lookupQuerySchema } from "@/lib/validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawRef = searchParams.get("ref") ?? "";

  const parsed = lookupQuerySchema.safeParse({ ref: rawRef });
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Veuillez saisir une référence valide (ex. RBO-2026-2701)." },
      { status: 400 }
    );
  }

  const ref = parsed.data.ref.toUpperCase();

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_ref: ref,
    });

    if (error) {
      console.error("[reine-blanche] lookup_booking rpc error:", error.message);
      return NextResponse.json(
        { ok: false, error: "Erreur lors de la recherche de votre référence." },
        { status: 500 }
      );
    }

    const record = Array.isArray(data) ? data[0] ?? null : data ?? null;
    if (!record || (typeof record === "object" && Object.keys(record).length === 0)) {
      return NextResponse.json(
        { ok: false, error: "Référence introuvable." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true, record }, { status: 200 });
  } catch (err) {
    console.error("[reine-blanche] lookup unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Service de suivi momentanément indisponible." },
      { status: 500 }
    );
  }
}
