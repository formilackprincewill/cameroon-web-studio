import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/business";
import { createSupabaseServerClient } from "@/lib/supabase";
import type {
  AdminDashboardStats,
  BusinessInquiryItem,
  StudioRecordItem,
} from "@/lib/types";
import { adminDashboardSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function computeStats(
  records: StudioRecordItem[],
  inquiries: BusinessInquiryItem[]
): AdminDashboardStats {
  let pendingCount = 0;
  let activeCount = 0;
  let completedCount = 0;
  let pipelineXaf = 0;

  for (const r of records) {
    const status = (r.status || "").toLowerCase();
    if (status === "pending") pendingCount += 1;
    if (status === "confirmed" || status === "in_progress") activeCount += 1;
    if (status === "completed") completedCount += 1;
    if (status !== "cancelled") {
      pipelineXaf += typeof r.total_xaf === "number" ? r.total_xaf : 0;
    }
  }

  const newInquiriesCount = inquiries.filter(
    (inq) => (inq.status || "new").toLowerCase() === "new"
  ).length;

  return {
    totalRecords: records.length,
    pendingCount,
    activeCount,
    completedCount,
    pipelineXaf,
    totalInquiries: inquiries.length,
    newInquiriesCount,
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = adminDashboardSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Please provide a valid Operations PIN.",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = createSupabaseServerClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const msg = (error.message || "").toLowerCase();
      if (
        msg.includes("invalid pin") ||
        msg.includes("unauthorized") ||
        msg.includes("access denied") ||
        msg.includes("forbidden")
      ) {
        return NextResponse.json(
          { ok: false, error: "Invalid Operations PIN. Please try again." },
          { status: 401 }
        );
      }

      return NextResponse.json(
        {
          ok: false,
          error: "Unable to load operations dashboard.",
          details: error.message,
        },
        { status: 500 }
      );
    }

    if (data && typeof data === "object" && !Array.isArray(data)) {
      const payload = data as Record<string, unknown>;
      if (
        payload.authorized === false ||
        payload.ok === false ||
        (typeof payload.error === "string" &&
          payload.error.toLowerCase().includes("pin"))
      ) {
        return NextResponse.json(
          {
            ok: false,
            error:
              typeof payload.error === "string"
                ? payload.error
                : "Invalid Operations PIN.",
          },
          { status: 401 }
        );
      }

      const records = Array.isArray(payload.records)
        ? (payload.records as StudioRecordItem[])
        : Array.isArray(payload.bookings)
          ? (payload.bookings as StudioRecordItem[])
          : [];
      const inquiries = Array.isArray(payload.inquiries)
        ? (payload.inquiries as BusinessInquiryItem[])
        : [];

      return NextResponse.json(
        {
          ok: true,
          records,
          inquiries,
          stats: computeStats(records, inquiries),
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { ok: false, error: "Invalid Operations PIN or unexpected response." },
      { status: 401 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Connection failed.";
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to connect to Operations Portal.",
        details: message,
      },
      { status: 500 }
    );
  }
}
