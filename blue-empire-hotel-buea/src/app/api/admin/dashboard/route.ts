import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/hotel-data";
import { getSupabaseClient } from "@/lib/supabase";
import { adminPinSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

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

  const parsed = adminPinSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Manager PIN is required.",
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
      const msg = (error.message || "").toLowerCase();
      const isAuthFailure =
        msg.includes("pin") ||
        msg.includes("unauthorized") ||
        msg.includes("forbidden") ||
        msg.includes("invalid");

      if (isAuthFailure) {
        return NextResponse.json(
          { ok: false, error: "Invalid Manager PIN. Please try again." },
          { status: 401 }
        );
      }

      console.error("[POST /api/admin/dashboard] RPC error:", error);
      return NextResponse.json(
        { ok: false, error: "Unable to load management dashboard." },
        { status: 500 }
      );
    }

    if (
      data &&
      typeof data === "object" &&
      "ok" in (data as Record<string, unknown>) &&
      (data as Record<string, unknown>).ok === false
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            String((data as Record<string, unknown>).error ?? "") ||
            "Invalid Manager PIN.",
        },
        { status: 401 }
      );
    }

    const payload = (data ?? {}) as Record<string, unknown>;
    const bookings = Array.isArray(payload.bookings) ? payload.bookings : [];
    const inquiries = Array.isArray(payload.inquiries) ? payload.inquiries : [];

    return NextResponse.json(
      {
        ok: true,
        bookings,
        inquiries,
        raw: payload,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[POST /api/admin/dashboard] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Management service is temporarily unavailable." },
      { status: 500 }
    );
  }
}
