import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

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

  const parsed = createInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Veuillez compléter tous les champs requis.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      sender_name: data.senderName,
      sender_phone: data.senderPhone,
      sender_email: data.senderEmail || null,
      subject: data.subject,
      message: data.message,
    });

    if (error) {
      console.error("[reine-blanche] business_inquiries insert error:", error.message);
      return NextResponse.json(
        { ok: false, error: "Impossible d'envoyer votre message pour le moment." },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("[reine-blanche] inquiry unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur serveur lors de l'envoi." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
