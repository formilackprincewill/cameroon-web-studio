import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/menu";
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
    const extraMeta = [
      data.guest_estimate ? `Guests: ${data.guest_estimate}` : "",
      data.event_date ? `Date: ${data.event_date}` : "",
    ]
      .filter(Boolean)
      .join(" · ");

    const composedMessage = extraMeta
      ? `[${data.topic}] (${extraMeta}) ${data.message}`
      : `[${data.topic}] ${data.message}`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      message: composedMessage,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not submit your catering inquiry right now. Please message us on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Our TFC Kosala events & catering team has received your inquiry and will reply shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
