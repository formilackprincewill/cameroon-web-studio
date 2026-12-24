import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please complete all required concierge inquiry fields.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const payload = {
    business_slug: BUSINESS_SLUG,
    customer_name: parsed.data.customer_name,
    customer_phone: parsed.data.customer_phone,
    customer_email: parsed.data.customer_email,
    subject: parsed.data.subject,
    message: parsed.data.message,
    status: "new",
  };

  try {
    const supabase = getSupabaseClient();
    // Universal Supabase Contract: INSERT without .select()
    const { error } = await supabase.from("business_inquiries").insert(payload);

    if (error) {
      return NextResponse.json(
        {
          error: "Could not deliver your concierge message right now. Please try again.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Your inquiry has been received by Charvic Luxury Hotel Concierge.",
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unexpected server error while submitting inquiry.",
      },
      { status: 500 }
    );
  }
}
