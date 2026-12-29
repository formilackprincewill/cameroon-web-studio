import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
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
          error: "Please complete all required inquiry fields.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const orgPrefix = data.organization ? ` (${data.organization})` : "";
    const formattedMessage = `[${data.topic}]${orgPrefix} ${data.message}`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.contact_name,
      customer_phone: data.phone,
      customer_email: data.email || null,
      message: formattedMessage,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not submit your inquiry right now. Please call +237 6 53 86 03 33.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Our Corporate & Medical Referrals desk in Limbe has received your request and will respond promptly.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
