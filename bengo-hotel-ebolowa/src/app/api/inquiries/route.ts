import { NextResponse } from "next/server";
import { HOTEL_INFO } from "@/lib/hotel-data";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps de requête JSON invalide." },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Veuillez vérifier les champs de votre demande.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Le service de messagerie n'est pas configuré sur le serveur.",
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const enrichedMessage = data.organization?.trim()
    ? `Organisation / Institution : ${data.organization.trim()}\n\n${data.message}`
    : data.message;

  const payload = {
    business_slug: BUSINESS_SLUG,
    sender_name: data.sender_name,
    sender_phone: data.sender_phone,
    sender_email: data.sender_email?.trim() || null,
    subject: data.subject,
    message: enrichedMessage,
    status: "new" as const,
  };

  // CRITICAL RLS RULE: INSERT-only policy for anon — NEVER chain .select() after .insert()
  const { error } = await supabase.from("business_inquiries").insert(payload);

  if (error) {
    console.error("[POST /api/inquiries] Supabase insert error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: `Impossible d'envoyer votre demande actuellement. Contactez directement la réception au ${HOTEL_INFO.phonePrimary}.`,
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      inquiry: {
        ...payload,
        created_at: new Date().toISOString(),
      },
      message:
        "Votre demande a bien été transmise à la direction de Bengo Hotel — Ebolowa. Notre équipe vous répondra dans les plus brefs délais.",
    },
    { status: 201 }
  );
}
