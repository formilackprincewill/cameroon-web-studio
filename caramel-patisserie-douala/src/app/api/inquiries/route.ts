import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corps de requête JSON invalide / Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Veuillez vérifier les champs du formulaire / Invalid inquiry fields.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const supabase = getSupabaseServerClient();

  // IMPORTANT: anon has INSERT-only RLS — do NOT chain .select() after .insert()
  const { error } = await supabase.from("business_inquiries").insert({
    business_slug: BUSINESS_INFO.slug,
    sender_name: data.sender_name,
    sender_phone: data.sender_phone,
    sender_email: data.sender_email ? data.sender_email : null,
    subject: data.subject,
    message: data.message,
    status: "new",
  });

  if (error) {
    console.error("[POST /api/inquiries] Supabase insert error:", error);
    return NextResponse.json(
      {
        error:
          "Impossible d'envoyer votre message pour le moment / Unable to submit inquiry.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      message: "Message enregistré / Inquiry submitted.",
    },
    { status: 201 }
  );
}
