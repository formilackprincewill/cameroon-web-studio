import { NextResponse } from "next/server";
import { adminPinSchema } from "@/lib/validation";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = adminPinSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid Hotel Portal PIN." },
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
      const lower = (error.message || "").toLowerCase();
      if (lower.includes("invalid pin") || lower.includes("unauthorized") || error.code === "P0001") {
        return NextResponse.json(
          { error: "Invalid Hotel Portal PIN. Access denied." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: "Unable to load Hotel Portal dashboard.", code: error.code },
        { status: 500 }
      );
    }

    if (!data || (typeof data === "object" && "error" in data)) {
      return NextResponse.json(
        { error: "Invalid Hotel Portal PIN. Access denied." },
        { status: 401 }
      );
    }

    return NextResponse.json({ ok: true, dashboard: data }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unexpected server error while loading dashboard.",
      },
      { status: 500 }
    );
  }
}
