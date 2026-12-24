import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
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
          parsed.error.issues[0]?.message ??
          "Please complete all required inquiry fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;

  try {
    const supabase = getSupabaseClient();
    // CRITICAL: anon has INSERT-only RLS on business_inquiries — do NOT chain .select()
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      sender_name: input.sender_name,
      sender_phone: input.sender_phone,
      sender_email: input.sender_email,
      subject: input.subject,
      message: input.message,
      status: "new",
    });

    if (error) {
      console.error("[POST /api/inquiries] Supabase insert failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to submit your inquiry right now. Please contact our 24-hour front desk directly.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Your inquiry has been received by Blue Empire Hotel Concierge. Our team will respond shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Inquiry service is temporarily unavailable." },
      { status: 500 }
    );
  }
}
