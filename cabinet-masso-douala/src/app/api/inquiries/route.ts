import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, createSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const insertPayload = {
    business_slug: BUSINESS_SLUG,
    customer_name: data.customer_name,
    customer_phone: data.customer_phone,
    customer_email: data.customer_email || null,
    subject: data.subject,
    message: data.message,
    status: "new",
  };

  try {
    const supabase = createSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert(insertPayload);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to send inquiry right now",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Inquiry recorded",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Database service unavailable",
      },
      { status: 503 }
    );
  }
}
