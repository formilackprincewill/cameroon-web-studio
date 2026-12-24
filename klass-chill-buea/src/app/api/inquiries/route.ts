import { NextResponse } from "next/server";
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
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Please fill in all required event inquiry fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  const input = parsed.data;

  // Universal Supabase contract: INSERT without .select() (anon RLS is INSERT-only)
  const { error } = await supabase.from("business_inquiries").insert({
    business_slug: BUSINESS_SLUG,
    sender_name: input.sender_name,
    sender_phone: input.sender_phone,
    sender_email: input.sender_email?.trim() || null,
    subject: input.subject,
    message: input.message,
    status: "new",
  });

  if (error) {
    console.error("[POST /api/inquiries] Supabase insert error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to send your private event request right now. Please message us on WhatsApp at +237 6 53 23 85 44.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        "Your private event inquiry has been received by the Klass Chill Molyko lounge team.",
    },
    { status: 201 }
  );
}
