import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/rooms";
import { getSupabaseClient } from "@/lib/supabase";
import type { AdminDashboardResponse } from "@/lib/types";
import { adminDashboardSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { authorized: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = adminDashboardSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        authorized: false,
        error: parsed.error.issues[0]?.message ?? "Please enter a valid PIN.",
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
      console.error("Supabase admin_get_dashboard RPC error:", error);
      return NextResponse.json(
        {
          authorized: false,
          error: "Unable to authenticate with Front-Desk database.",
        },
        { status: 500 }
      );
    }

    const result = data as AdminDashboardResponse | null;
    if (!result || !result.authorized) {
      return NextResponse.json(
        {
          authorized: false,
          error: result?.error ?? "Invalid Front-Desk PIN.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("Admin dashboard unexpected error:", err);
    return NextResponse.json(
      {
        authorized: false,
        error: "Front-Desk portal is temporarily unreachable.",
      },
      { status: 503 }
    );
  }
}
