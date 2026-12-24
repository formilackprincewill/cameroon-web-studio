import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/rooms";
import { getSupabaseClient } from "@/lib/supabase";
import { inquirySchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstIssue = parsed.error.issues[0]?.message ?? "Validation failed.";
    return NextResponse.json(
      {
        error: firstIssue,
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  try {
    const supabase = getSupabaseClient();

    // IMPORTANT: Do NOT chain .select() after .insert() — anon has INSERT-only RLS
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      sender_name: data.sender_name,
      sender_phone: data.sender_phone,
      sender_email: data.sender_email ? data.sender_email : null,
      subject: data.subject,
      message: data.message,
      status: "new",
    });

    if (error) {
      console.error("Supabase business_inquiries insert error:", error);
      return NextResponse.json(
        {
          error:
            "Could not submit your inquiry right now. Please call or WhatsApp reception directly.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Your inquiry has been received by the Mac Penny Hotel front desk.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Inquiry route unexpected error:", err);
    return NextResponse.json(
      { error: "Inquiry service is temporarily unavailable." },
      { status: 503 }
    );
  }
}
