import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/menu";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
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
            "Please complete all required inquiry fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { ok: false, error: "Database connection is not configured." },
        { status: 503 }
      );
    }

    const input = parsed.data;
    const supabase = getSupabaseClient();

    // IMPORTANT: anon has INSERT-only RLS on public.business_inquiries — DO NOT chain .select()
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      sender_name: input.sender_name,
      sender_phone: input.sender_phone,
      sender_email: input.sender_email?.trim() || null,
      subject: input.subject,
      message: input.message,
      status: "new",
    });

    if (error) {
      console.error("[POST /api/inquiries] Supabase insert error:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to submit your catering request right now. Please call +237 6 51 71 05 01 or message us on WhatsApp.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Your event catering request has been logged with our Kumba kitchen team.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error while submitting inquiry." },
      { status: 500 }
    );
  }
}
