import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/academy";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = createInquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message ?? "Please complete all required inquiry fields.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customerName,
      customer_phone: data.customerPhone,
      customer_email: data.customerEmail || null,
      subject: data.subject,
      message: data.message,
    });

    if (error) {
      console.error("[POST /api/inquiries] Supabase insert error:", error.message);
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to send your inquiry right now. Please reach us directly on WhatsApp.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Your inquiry has been received by the Rising Star Academy Admissions Office.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected error while sending inquiry." },
      { status: 500 }
    );
  }
}
