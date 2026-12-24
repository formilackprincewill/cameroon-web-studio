import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/catalog";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminPinSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

interface RawDashboardRecord {
  id: string;
  booking_code?: string;
  record_kind?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  selection_title?: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  quantity_or_guests?: number | null;
  total_xaf?: number | null;
  status?: string;
  notes?: string | null;
  metadata?: Record<string, unknown> | null;
  created_at?: string;
}

interface RawDashboardInquiry {
  id: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  subject?: string | null;
  message?: string;
  status?: string;
  created_at?: string;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = adminPinSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "PIN is required." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const lower = error.message.toLowerCase();
      const isAuthError =
        lower.includes("pin") ||
        lower.includes("unauth") ||
        lower.includes("invalid") ||
        lower.includes("forbidden");
      return NextResponse.json(
        {
          error: isAuthError
            ? "Invalid Lounge & Kitchen Portal PIN."
            : "Unable to load admin dashboard right now.",
        },
        { status: isAuthError ? 401 : 500 }
      );
    }

    const payload = (data ?? {}) as Record<string, unknown>;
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
              : "Invalid Lounge & Kitchen Portal PIN.",
        },
        { status: 401 }
      );
    }

    const records = (
      Array.isArray(payload.records)
        ? payload.records
        : Array.isArray(payload.studio_records)
        ? payload.studio_records
        : Array.isArray(data)
        ? data
        : []
    ) as RawDashboardRecord[];

    const inquiries = (
      Array.isArray(payload.inquiries)
        ? payload.inquiries
        : Array.isArray(payload.business_inquiries)
        ? payload.business_inquiries
        : []
    ) as RawDashboardInquiry[];

    const totalRecords = records.length;
    const pendingCount = records.filter((r) => r.status === "pending").length;
    const activeCount = records.filter((r) =>
      ["confirmed", "in_progress"].includes(r.status ?? "")
    ).length;
    const confirmedRevenueXaf = records
      .filter((r) => r.status !== "cancelled")
      .reduce((sum, r) => sum + (Number(r.total_xaf) || 0), 0);

    return NextResponse.json(
      {
        ok: true,
        records,
        inquiries,
        kpis: {
          totalRecords,
          pendingCount,
          activeCount,
          confirmedRevenueXaf,
          vipTableCount: records.filter((r) => r.record_kind === "table").length,
          grillOrderCount: records.filter((r) => r.record_kind === "order").length,
          newInquiriesCount: inquiries.filter((i) => i.status === "new").length,
        },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[POST /api/admin/dashboard] Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected error while loading dashboard." },
      { status: 500 }
    );
  }
}
