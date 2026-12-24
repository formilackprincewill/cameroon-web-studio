import { NextResponse } from "next/server";
import { BUSINESS_SLUG, createServerSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check your inquiry details and try again.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;

  let supabase;
  try {
    supabase = createServerSupabaseClient();
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Database service unavailable.",
      },
      { status: 503 }
    );
  }

  const payload = {
    business_slug: BUSINESS_SLUG,
    sender_name: input.sender_name,
    sender_phone: input.sender_phone,
    sender_email: input.sender_email ? input.sender_email : null,
    subject: input.subject,
    message: input.message,
    status: "new" as const,
  };

  // INSERT-only RLS for anon: do NOT chain .select()
  const { error } = await supabase.from("business_inquiries").insert(payload);

  if (error) {
    return NextResponse.json(
      {
        error: "Unable to submit inquiry at this time.",
        details: error.message,
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      inquiry: payload,
    },
    { status: 201 }
  );
}
