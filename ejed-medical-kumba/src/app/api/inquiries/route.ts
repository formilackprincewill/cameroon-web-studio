import { NextResponse } from "next/server";
import { EJED_INSTITUTION } from "@/lib/ejed-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { inquirySchema } from "@/lib/validation";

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

  const parsed = inquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check your inquiry fields and try again.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: "Database connection is not configured on this server.",
      },
      { status: 503 }
    );
  }

  const supabase = getSupabaseClient();
  const payload = {
    business_slug: EJED_INSTITUTION.businessSlug,
    sender_name: parsed.data.sender_name,
    sender_phone: parsed.data.sender_phone,
    sender_email: parsed.data.sender_email,
    subject: parsed.data.subject,
    message: parsed.data.message,
    status: "new" as const,
  };

  // INSERT-only RLS for anon: DO NOT chain .select() after .insert()
  const { error } = await supabase.from("business_inquiries").insert(payload);

  if (error) {
    console.error("[POST /api/inquiries] Supabase insert error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not submit your inquiry right now. Please try again or reach us on WhatsApp.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        "Thank you. Your message has been logged with the Ejed Medical Foundation reception desk.",
    },
    { status: 201 }
  );
}
