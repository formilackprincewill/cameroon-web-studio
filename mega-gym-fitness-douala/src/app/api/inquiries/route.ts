import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { inquirySchema } from "@/lib/validators";

export const dynamic = "force-dynamic";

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

  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Données de demande invalides.",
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

  const input = parsed.data;

  try {
    const supabase = getSupabaseClient();
    // IMPORTANT: INSERT without .select() (anon insert-only RLS)
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      sender_name: input.sender_name,
      sender_phone: input.sender_phone,
      sender_email: input.sender_email,
      subject: input.subject,
      message: input.message,
      status: "new",
    });

    if (error) {
      console.error("[POST /api/inquiries] Supabase insert error:", error);
      return NextResponse.json(
        {
          ok: false,
          error: "Impossible d'enregistrer votre demande pour le moment.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Demande enregistrée avec succès.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors de l'envoi de votre demande." },
      { status: 500 }
    );
  }
}
