import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/apartments";
import { createSupabaseServerClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function isUnauthorizedMessage(msg: string): boolean {
  const lower = msg.toLowerCase();
  return (
    lower.includes("invalid pin") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("wrong pin") ||
    lower.includes("access denied")
  );
}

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

  const parsed = adminDashboardSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please enter a valid manager PIN.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      if (isUnauthorizedMessage(error.message)) {
        return NextResponse.json(
          { error: "Invalid manager PIN." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: "Failed to load admin dashboard.", detail: error.message },
        { status: 500 }
      );
    }

    if (!data || typeof data !== "object") {
      return NextResponse.json(
        { error: "Invalid manager PIN or empty dashboard response." },
        { status: 401 }
      );
    }

    const payload = data as Record<string, unknown>;
    if (
      payload.authorized === false ||
      payload.ok === false ||
      (typeof payload.error === "string" && payload.error.length > 0)
    ) {
      return NextResponse.json(
        {
          error:
            typeof payload.error === "string"
              ? payload.error
              : "Invalid manager PIN.",
        },
        { status: 401 }
      );
    }

    const bookings = Array.isArray(payload.bookings) ? payload.bookings : [];
    const inquiries = Array.isArray(payload.inquiries) ? payload.inquiries : [];

    return NextResponse.json(
      {
        ok: true,
        bookings,
        inquiries,
        raw_summary: payload.summary ?? payload.stats ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      { error: "Admin dashboard service error.", detail: message },
      { status: 500 }
    );
  }
}
