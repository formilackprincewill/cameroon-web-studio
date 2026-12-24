import { NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstMessage =
      parsed.error.issues[0]?.message ||
      "Please check your inquiry details and try again.";
    return NextResponse.json(
      {
        ok: false,
        error: firstMessage,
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
        error: "Inquiry database is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const payload = {
    business_slug: BUSINESS_SLUG,
    sender_name: data.sender_name,
    sender_phone: data.sender_phone,
    sender_email: data.sender_email?.trim() || null,
    subject: data.subject,
    message: data.message,
    status: "new" as const,
  };

  // Universal Supabase contract: INSERT without .select() (anon RLS is INSERT-only)
  const { error } = await supabase.from("business_inquiries").insert(payload);

  if (error) {
    console.error("[POST /api/inquiries] Supabase insert error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: `We could not send your message right now. Please WhatsApp us directly at ${BUSINESS_INFO.whatsappDisplay}.`,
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
        "Thank you for contacting Banaah Beauty Lounge. Our Molyko reception desk will respond shortly.",
    },
    { status: 201 }
  );
}
