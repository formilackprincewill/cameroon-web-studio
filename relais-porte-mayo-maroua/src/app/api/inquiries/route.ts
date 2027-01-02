import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Corps de requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = createInquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue =
        parsed.error.issues[0]?.message ??
        "Veuillez compléter tous les champs requis pour votre demande.";
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue,
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const formattedMessage = [
      `[${data.topic}]`,
      data.organization ? `Organisation : ${data.organization}` : "",
      data.group_size ? `Effectif : ${data.group_size}` : "",
      data.message,
    ]
      .filter(Boolean)
      .join(" | ");

    const supabase = getSupabaseClient();
    // CRITICAL RLS RULE: anon has INSERT-only RLS on public.business_inquiries — NEVER chain .select()
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      message: formattedMessage,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible de transmettre votre demande pour le moment. Vous pouvez nous joindre directement sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Merci ! Votre demande a bien été transmise à la direction du Relais de la Porte Mayo. Notre équipe à Domayo vous répondra dans les plus brefs délais.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
