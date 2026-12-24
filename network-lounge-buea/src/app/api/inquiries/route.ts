import { NextResponse } from "next/server";
import { BUSINESS_INFO, BUSINESS_SLUG, buildWhatsAppUrl } from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstIssue =
      parsed.error.issues[0]?.message ?? "Please complete all required fields.";
    return NextResponse.json(
      { error: firstIssue, fieldErrors },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  const input = parsed.data;
  const metaParts: string[] = [];
  if (input.preferredDate) metaParts.push(`Date: ${input.preferredDate}`);
  if (input.expectedGuests) metaParts.push(`Guests: ${input.expectedGuests}`);

  const subject =
    metaParts.length > 0
      ? `${input.eventType} (${metaParts.join(" · ")})`
      : input.eventType;

  const insertPayload = {
    business_slug: BUSINESS_SLUG,
    customer_name: input.customerName,
    customer_phone: input.customerPhone,
    customer_email: input.customerEmail ?? null,
    subject,
    message: input.message,
    status: "new",
  };

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase
      .from("business_inquiries")
      .insert(insertPayload);

    if (error) {
      console.error("[POST /api/inquiries] Supabase insert error:", error.message);
      return NextResponse.json(
        {
          error:
            "We could not submit your event inquiry right now. Please try again or message us on WhatsApp.",
        },
        { status: 500 }
      );
    }

    const whatsappText = `Hello ${BUSINESS_INFO.name}! I just sent a Private Event inquiry.\n\nEvent: ${subject}\nName: ${input.customerName}\nPhone: ${input.customerPhone}\nDetails: ${input.message}`;

    return NextResponse.json(
      {
        ok: true,
        message:
          "Your private event inquiry has been received by our Chief Street lounge coordinator.",
        whatsappUrl: buildWhatsAppUrl(whatsappText),
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected error while submitting inquiry." },
      { status: 500 }
    );
  }
}
