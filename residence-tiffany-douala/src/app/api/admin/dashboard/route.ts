import { NextRequest, NextResponse } from "next/server";
import { BUSINESS } from "@/lib/i18n";
import { getSupabaseClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = adminDashboardSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { authorized: false, error: "Please enter a valid admin PIN." },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS.slug,
      p_pin: parsed.data.pin,
    });

    if (error) {
      console.error("[POST /api/admin/dashboard] RPC error:", error.message);
      return NextResponse.json(
        { authorized: false, error: "Unable to load manager dashboard." },
        { status: 500 }
      );
    }

    if (!data || !data.authorized) {
      return NextResponse.json(
        { authorized: false, error: data?.error ?? "Invalid admin PIN" },
        { status: 401 }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    console.error("[POST /api/admin/dashboard] Unexpected error:", err);
    return NextResponse.json(
      { authorized: false, error: "Database connection unavailable." },
      { status: 503 }
    );
  }
}
