import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/apartments";
import { createSupabaseServerClient } from "@/lib/supabase";
import { createInquirySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the required inquiry fields.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;

  try {
    const supabase = createSupabaseServerClient();

    // INSERT-only RLS: DO NOT chain .select() after .insert()
    const { error } = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      sender_name: input.sender_name,
      sender_phone: input.sender_phone,
      sender_email: input.sender_email,
      subject: input.subject,
      message: input.message,
      status: "new",
    });

    if (error) {
      return NextResponse.json(
        {
          error: "Could not submit your inquiry right now. Please message us on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Inquiry received by Rovie Estates management.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      { error: "Unable to process inquiry.", detail: message },
      { status: 500 }
    );
  }
}
