import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corps JSON invalide.", details: [] },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Veuillez compléter correctement tous les champs requis.",
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;

  try {
    const supabase = getSupabaseClient();
    const insertPayload = {
      business_slug: BUSINESS_SLUG,
      sender_name: input.sender_name,
      sender_phone: input.sender_phone,
      sender_email: input.sender_email,
      subject: input.subject,
      message: input.message,
      status: "new" as const,
    };

    // IMPORTANT: INSERT without .select() due to INSERT-only RLS
    const { error } = await supabase
      .from("business_inquiries")
      .insert(insertPayload);

    if (error) {
      return NextResponse.json(
        {
          error:
            "Impossible d'envoyer votre message pour le moment. Vous pouvez nous joindre sur WhatsApp au +237 6 98 45 18 58.",
          detail: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        inquiry: {
          ...insertPayload,
          created_at: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur serveur inattendue";
    return NextResponse.json(
      {
        error: "Erreur de connexion serveur. Veuillez réessayer.",
        detail: message,
      },
      { status: 500 }
    );
  }
}
