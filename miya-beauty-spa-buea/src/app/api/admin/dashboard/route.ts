import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_INFO } from "@/lib/catalog";
import { getSupabaseClient, type AdminDashboardResponse } from "@/lib/supabase";
import { adminPinSchema } from "@/lib/validation";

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

  const parsed = adminPinSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        authorized: false,
        error: parsed.error.issues[0]?.message || "Please enter a valid PIN.",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_INFO.businessSlug,
      p_pin: parsed.data.pin,
    });

    if (error) {
      console.error("[POST /api/admin/dashboard] RPC error:", error.message);
      return NextResponse.json(
        {
          authorized: false,
          error: "Unable to connect to reception database. Please try again.",
        },
        { status: 500 }
      );
    }

    const result = data as AdminDashboardResponse | null;
    if (!result || !result.authorized) {
      return NextResponse.json(
        {
          authorized: false,
          error: result?.error || "Invalid admin PIN.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("[POST /api/admin/dashboard] Unexpected error:", err);
    return NextResponse.json(
      {
        authorized: false,
        error: "Admin portal service is temporarily unavailable.",
      },
      { status: 500 }
    );
  }
}
