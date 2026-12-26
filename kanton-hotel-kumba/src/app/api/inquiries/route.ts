import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel";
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
    const metaParts = [
      `[${data.inquiry_type}]`,
      data.organization ? `Org: ${data.organization}` : "",
      data.estimated_rooms ? `Rooms: ${data.estimated_rooms}` : "",
      data.preferred_dates ? `Dates: ${data.preferred_dates}` : "",
    ].filter(Boolean);

    const formattedMessage = `${metaParts.join(" · ")} — ${data.message}`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      message: formattedMessage,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not submit your inquiry right now. Please contact our front desk on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Our Kanton Hotel corporate & reservations desk has received your request.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
