import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = adminDashboardSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 4+ digit restaurant PIN." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const lower = error.message.toLowerCase();
      const isAuthError =
        lower.includes("invalid") ||
        lower.includes("unauthorized") ||
        lower.includes("pin") ||
        lower.includes("denied");

      return NextResponse.json(
        {
          ok: false,
          error: isAuthError
            ? "Invalid restaurant PIN. Please check your PIN and try again."
            : "Could not load restaurant dashboard data.",
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    if (data && typeof data === "object" && "error" in data) {
      return NextResponse.json(
        { ok: false, error: String((data as { error: unknown }).error) },
        { status: 401 }
      );
    }

    return NextResponse.json({ ok: true, data }, { status: 200 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
