import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Please complete all required inquiry fields.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      subject: data.subject,
      message: data.message,
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: "Could not submit your inquiry right now. Please try WhatsApp or call us directly.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Your inquiry has been received by the St. Pius Dental Clinic reception desk.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 }
    );
  }
}
