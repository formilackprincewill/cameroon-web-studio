import { NextRequest, NextResponse } from "next/server";
import { BUSINESS } from "@/lib/i18n";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let rawBody: Record<string, unknown>;
  try {
    const parsedJson = await req.json();
    if (!parsedJson || typeof parsedJson !== "object") {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }
    rawBody = parsedJson as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const normalized = {
    sender_name: rawBody.sender_name ?? rawBody.full_name ?? rawBody.name ?? "",
    sender_phone: rawBody.sender_phone ?? rawBody.phone ?? "",
    sender_email: rawBody.sender_email ?? rawBody.email ?? "",
    subject:
      rawBody.subject && String(rawBody.subject).trim().length > 0
        ? rawBody.subject
        : "Demande d'information — Résidence Tiffany",
    message: rawBody.message ?? "",
  };

  const parsed = createInquirySchema.safeParse(normalized);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const insertPayload = {
    business_slug: BUSINESS.slug,
    sender_name: parsed.data.sender_name,
    sender_phone: parsed.data.sender_phone,
    sender_email: parsed.data.sender_email ? parsed.data.sender_email : null,
    subject: parsed.data.subject,
    message: parsed.data.message,
    status: "new" as const,
  };

  try {
    const supabase = getSupabaseClient();
    // Anon role has INSERT-only RLS; do not chain .select()
    const { error } = await supabase
      .from("business_inquiries")
      .insert(insertPayload);

    if (error) {
      console.error("[POST /api/inquiries] Supabase insert error:", error.message);
      return NextResponse.json(
        { error: "Unable to send inquiry right now. Please try again." },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      { error: "Database connection unavailable." },
      { status: 503 }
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
}
