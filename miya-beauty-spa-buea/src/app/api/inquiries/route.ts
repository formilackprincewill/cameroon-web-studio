import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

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

  const parsed = createInquirySchema.safeParse(body);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    const firstError =
      Object.values(flattened.fieldErrors).flat()[0] ||
      "Please check your inquiry details and try again.";
    return NextResponse.json(
      {
        error: firstError,
        fieldErrors: flattened.fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const payload = {
    business_slug: BUSINESS_INFO.businessSlug,
    sender_name: data.sender_name,
    sender_phone: data.sender_phone,
    sender_email: data.sender_email,
    subject: data.subject ?? "General Spa Consultation",
    message: data.message,
    status: "new" as const,
  };

  try {
    const supabase = getSupabaseClient();

    // Note: anon has INSERT-only RLS policy on business_inquiries (no SELECT),
    // so we never chain .select() after .insert().
    const { error } = await supabase.from("business_inquiries").insert(payload);

    if (error) {
      console.error("[POST /api/inquiries] Supabase insert error:", error.message);
      return NextResponse.json(
        {
          error:
            "We could not submit your inquiry right now. Please message us directly on WhatsApp.",
        },
        { status: 500 }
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
          "Thank you for reaching out. Our Molyko reception team will respond shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      {
        error:
          "Inquiry service is temporarily unavailable. Please reach us on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
