import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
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
    const studioLabel =
      data.location_preference === "silver-spring"
        ? "Silver Spring Studio"
        : data.location_preference === "bowie"
          ? "Bowie Studio"
          : "Either MD Studio";

    const metaParts = [
      `[${data.topic}]`,
      `Studio: ${studioLabel}`,
      data.event_date ? `Date: ${data.event_date}` : "",
      data.party_size ? `Guests: ${data.party_size}` : "",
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
            "Could not submit your inquiry right now. Please email sugarbraid@gmail.com or call our studio.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Our Sugar Braid bridal & custom styling concierge has received your inquiry and will reply within 24 hours.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
