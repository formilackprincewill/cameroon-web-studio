import { NextResponse } from "next/server";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";
import type {
  AdminDashboardSummary,
  BusinessInquiry,
  StudioRecord,
} from "@/lib/types";

export const dynamic = "force-dynamic";

function isAuthFailure(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("invalid pin") ||
    lower.includes("unauthorized") ||
    lower.includes("forbidden") ||
    lower.includes("wrong pin") ||
    lower.includes("access denied")
  );
}

function normalizeDashboard(data: unknown): {
  authorized: boolean;
  error?: string;
  records: StudioRecord[];
  inquiries: BusinessInquiry[];
  summary: AdminDashboardSummary;
} {
  if (!data || typeof data !== "object") {
    return {
      authorized: false,
      error: "Invalid response from dashboard RPC.",
      records: [],
      inquiries: [],
      summary: {
        total_records: 0,
        confirmed_or_active: 0,
        projected_revenue_xaf: 0,
        new_inquiries: 0,
      },
    };
  }

  const obj = data as Record<string, unknown>;
  if (obj.ok === false || obj.authorized === false) {
    return {
      authorized: false,
      error:
        typeof obj.error === "string"
          ? obj.error
          : "Invalid Owner PIN. Please try again.",
      records: [],
      inquiries: [],
      summary: {
        total_records: 0,
        confirmed_or_active: 0,
        projected_revenue_xaf: 0,
        new_inquiries: 0,
      },
    };
  }

  const rawRecords = obj.records ?? obj.bookings ?? obj.studio_records ?? [];
  const rawInquiries = obj.inquiries ?? obj.business_inquiries ?? [];

  const records = Array.isArray(rawRecords)
    ? (rawRecords as StudioRecord[])
    : [];
  const inquiries = Array.isArray(rawInquiries)
    ? (rawInquiries as BusinessInquiry[])
    : [];

  const activeStatuses = new Set([
    "confirmed",
    "in_progress",
    "checked_in",
    "completed",
    "delivered",
  ]);

  const confirmedOrActive = records.filter((r) =>
    activeStatuses.has(String(r.status || "").toLowerCase())
  ).length;

  const projectedRevenue = records.reduce((sum, r) => {
    if (String(r.status || "").toLowerCase() === "cancelled") return sum;
    return sum + (Number(r.total_xaf) || 0);
  }, 0);

  const newInquiries = inquiries.filter(
    (inq) => String(inq.status || "new").toLowerCase() === "new"
  ).length;

  return {
    authorized: true,
    records,
    inquiries,
    summary: {
      total_records: records.length,
      confirmed_or_active: confirmedOrActive,
      projected_revenue_xaf: projectedRevenue,
      new_inquiries: newInquiries,
    },
  };
}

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
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Please provide an admin PIN.",
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: "Database connection is not configured." },
      { status: 503 }
    );
  }

  const { data, error } = await supabase.rpc("admin_get_dashboard", {
    p_business: BUSINESS_SLUG,
    p_pin: parsed.data.pin,
  });

  if (error) {
    if (isAuthFailure(error.message)) {
      return NextResponse.json(
        { ok: false, error: "Invalid Owner PIN. Access denied." },
        { status: 401 }
      );
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to load Capitol Hotel dashboard right now.",
        details: error.message,
      },
      { status: 502 }
    );
  }

  const normalized = normalizeDashboard(data);
  if (!normalized.authorized) {
    return NextResponse.json(
      { ok: false, error: normalized.error || "Invalid Owner PIN." },
      { status: 401 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      records: normalized.records,
      inquiries: normalized.inquiries,
      summary: normalized.summary,
    },
    { status: 200 }
  );
}
