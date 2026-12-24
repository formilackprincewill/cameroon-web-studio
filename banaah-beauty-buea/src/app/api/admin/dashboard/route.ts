import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import type { AdminDashboardResponse } from "@/lib/types";
import { adminDashboardSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { authorized: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = adminDashboardSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        authorized: false,
        error: parsed.error.issues[0]?.message || "Please enter a valid Salon Portal PIN.",
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { authorized: false, error: "Salon database is not configured." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.rpc("admin_get_dashboard", {
    p_business: BUSINESS_SLUG,
    p_pin: parsed.data.pin,
  });

  if (error) {
    console.error("[POST /api/admin/dashboard] RPC error:", error);
    return NextResponse.json(
      {
        authorized: false,
        error: "Unable to connect to the salon database. Please try again.",
      },
      { status: 502 }
    );
  }

  const result = data as AdminDashboardResponse | null;
  if (!result || !result.authorized) {
    return NextResponse.json(
      {
        authorized: false,
        error: result?.error || "Invalid Salon Portal PIN.",
      },
      { status: 401 }
    );
  }

  return NextResponse.json(result, { status: 200 });
}
