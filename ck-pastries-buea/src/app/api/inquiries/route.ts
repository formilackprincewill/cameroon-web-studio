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
          error: "Please fill in all required wedding or event inquiry fields.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const supabase = getSupabaseClient();

    const metaParts = [
      `Event: ${data.event_type}`,
      data.event_date ? `Date: ${data.event_date}` : null,
      data.guest_count ? `Guests: ~${data.guest_count}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    // IMPORTANT: Do NOT chain .select() after .insert()
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      message: `[${metaParts}] ${data.message}`,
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
          "Thank you! Our C$K Pastries bridal & events team in Molyko has received your inquiry and will reply shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
