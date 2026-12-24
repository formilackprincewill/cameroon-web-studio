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
          "Please fill in all required inquiry fields.",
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

  const payload = {
    business_slug: BUSINESS_SLUG,
    customer_name: parsed.data.customer_name,
    customer_phone: parsed.data.customer_phone,
    customer_email: parsed.data.customer_email || null,
    subject: parsed.data.subject,
    message: parsed.data.message,
    status: "new" as const,
  };

  // Universal Supabase contract: INSERT without .select()
  const { error } = await supabase.from("business_inquiries").insert(payload);

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Could not submit your inquiry right now. Please reach our Clerks Quarters desk on WhatsApp or landline.",
        details: error.message,
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        "Thank you. Our Clerks Quarters reception desk has received your inquiry and will respond shortly.",
    },
    { status: 201 }
  );
}
