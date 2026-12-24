import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/business";
import { createSupabaseServerClient } from "@/lib/supabase";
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
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstIssue = parsed.error.issues[0]?.message ?? "Please review your inquiry fields.";
    return NextResponse.json(
      { ok: false, error: firstIssue, fieldErrors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  try {
    const supabase = createSupabaseServerClient();

    // Primary insert matching studio_records naming convention (without .select())
    const primaryResult = await supabase.from("business_inquiries").insert({
      business_slug: BUSINESS_SLUG,
      customer_name: data.customerName,
      customer_phone: data.customerPhone,
      customer_email: data.customerEmail ? data.customerEmail : null,
      subject: data.subject,
      message: data.message,
      status: "new",
    });

    if (primaryResult.error) {
      const code = primaryResult.error.code ?? "";
      const msg = primaryResult.error.message ?? "";
      // Defensive fallback if schema uses full_name/phone/email column names
      if (
        code === "PGRST204" ||
        code === "42703" ||
        msg.includes("customer_name") ||
        msg.includes("customer_phone")
      ) {
        const fallbackResult = await supabase.from("business_inquiries").insert({
          business_slug: BUSINESS_SLUG,
          full_name: data.customerName,
          phone: data.customerPhone,
          email: data.customerEmail ? data.customerEmail : null,
          subject: data.subject,
          message: data.message,
          status: "new",
        });

        if (fallbackResult.error) {
          return NextResponse.json(
            {
              ok: false,
              error: "Unable to submit your inquiry right now. Please reach us directly on WhatsApp.",
              details: fallbackResult.error.message,
            },
            { status: 500 }
          );
        }
      } else {
        return NextResponse.json(
          {
            ok: false,
            error: "Unable to submit your inquiry right now. Please try again shortly.",
            details: primaryResult.error.message,
          },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Your inquiry has been received by our St. Anthony Business Center desk in Kumba.",
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database connection failed.";
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to connect to the inquiry service.",
        details: message,
      },
      { status: 500 }
    );
  }
}
