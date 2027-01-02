import { NextResponse } from "next/server";
import { PHARMACY_INFO } from "@/lib/pharmacy-data";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Please check your stock check or inquiry details and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Pharmacy inquiry service is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const data = parsed.data;
  const enrichedMessage = data.organization?.trim()
    ? `Organization / Insurance: ${data.organization.trim()}\n\n${data.message}`
    : data.message;

  const payload = {
    business_slug: BUSINESS_SLUG,
    sender_name: data.sender_name,
    sender_phone: data.sender_phone,
    sender_email: data.sender_email?.trim() || null,
    subject: data.subject,
    message: enrichedMessage,
    status: "new" as const,
  };

  // CRITICAL RLS RULE: INSERT-only policy for anon — NEVER chain .select() after .insert()
  const { error } = await supabase.from("business_inquiries").insert(payload);

  if (error) {
    console.error("[POST /api/inquiries] Supabase insert error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: `We could not submit your inquiry right now. Please call our pharmacists at ${PHARMACY_INFO.phones[0].display}.`,
      },
      { status: 502 }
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
        "Thank you. Our pharmacist team at City Chemist Roundabout has received your inquiry and will reply shortly.",
    },
    { status: 201 }
  );
}
