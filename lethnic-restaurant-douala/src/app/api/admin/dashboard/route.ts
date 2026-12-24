import { NextResponse } from "next/server";
import { adminDashboardSchema } from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = adminDashboardSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "PIN is required." },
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
      const msg = error.message.toLowerCase();
      if (msg.includes("pin") || msg.includes("unauthorized") || msg.includes("invalid")) {
        return NextResponse.json(
          { ok: false, error: "Invalid PIN." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 500 }
      );
    }

    if (
      data &&
      typeof data === "object" &&
      "authorized" in data &&
      (data as { authorized?: boolean }).authorized === false
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid PIN." },
        { status: 401 }
      );
    }

    const payload = (data ?? {}) as {
      records?: unknown[];
      inquiries?: unknown[];
      kpis?: Record<string, unknown>;
    };

    return NextResponse.json({
      ok: true,
      records: Array.isArray(payload.records) ? payload.records : [],
      inquiries: Array.isArray(payload.inquiries) ? payload.inquiries : [],
      kpis: payload.kpis ?? null,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
