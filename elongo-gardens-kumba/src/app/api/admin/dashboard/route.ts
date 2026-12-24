import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function isAuthError(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("pin") ||
    lower.includes("unauthorized") ||
    lower.includes("invalid") ||
    lower.includes("forbidden") ||
    lower.includes("denied")
  );
}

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

  const parsed = adminDashboardSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Admin PIN is required.",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      if (isAuthError(error.message)) {
        return NextResponse.json(
          { ok: false, error: "Invalid Resort Admin PIN. Please try again." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to load the Resort Admin Dashboard.",
          details: error.message,
        },
        { status: 502 }
      );
    }

    if (!data || typeof data !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid Resort Admin PIN." },
        { status: 401 }
      );
    }

    const payload = data as Record<string, unknown>;
    if (payload.ok === false || payload.authorized === false || payload.error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            typeof payload.error === "string"
              ? payload.error
              : "Invalid Resort Admin PIN.",
        },
        { status: 401 }
      );
    }

    const records = Array.isArray(payload.records)
      ? payload.records
      : Array.isArray(payload.studio_records)
        ? payload.studio_records
        : [];

    const inquiries = Array.isArray(payload.inquiries)
      ? payload.inquiries
      : Array.isArray(payload.business_inquiries)
        ? payload.business_inquiries
        : [];

    return NextResponse.json(
      {
        ok: true,
        records,
        inquiries,
        raw_summary: payload.summary ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to connect to the Resort Admin service.",
        details: message,
      },
      { status: 503 }
    );
  }
}
