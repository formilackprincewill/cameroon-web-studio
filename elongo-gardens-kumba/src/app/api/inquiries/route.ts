import { NextResponse } from "next/server";
import { buildWhatsAppUrl } from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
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
    const flattened = parsed.error.flatten();
    const firstError =
      Object.values(flattened.fieldErrors).flat()[0] ||
      flattened.formErrors[0] ||
      "Please check all required inquiry fields.";

    return NextResponse.json(
      {
        ok: false,
        error: firstError,
        fieldErrors: flattened.fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const payload = {
    business_slug: BUSINESS_SLUG,
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_email: input.customer_email || null,
    subject: input.subject,
    message: input.message,
    status: "new",
  };

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.from("business_inquiries").insert(payload);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to submit your inquiry right now. You can message us directly on WhatsApp.",
          details: error.message,
        },
        { status: 502 }
      );
    }

    const whatsappUrl = buildWhatsAppUrl(
      [
        `Hello Elongo Gardens Hotel & Resort!`,
        `Event / Concierge Inquiry from ${input.customer_name}`,
        `• Topic: ${input.subject}`,
        `• Message: ${input.message}`,
      ].join("\n")
    );

    return NextResponse.json(
      {
        ok: true,
        inquiry: {
          customer_name: payload.customer_name,
          subject: payload.subject,
          status: payload.status,
        },
        whatsapp_url: whatsappUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      {
        ok: false,
        error: "Inquiry service is temporarily unavailable.",
        details: message,
      },
      { status: 503 }
    );
  }
}
