import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_SLUG, createSupabaseClient } from "@/lib/supabase";
import { adminDashboardSchema } from "@/lib/validation";

interface RawRecord {
  id?: string | number;
  booking_code?: string;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  selection_title?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  status?: string;
  notes?: string | null;
  metadata?: { urgent?: boolean; preferred_language?: string } | null;
  created_at?: string;
}

interface RawInquiry {
  id?: string | number;
  customer_name?: string;
  customer_phone?: string;
  customer_email?: string | null;
  subject?: string;
  message?: string;
  status?: string;
  created_at?: string;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const parsed = adminDashboardSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "PIN is required" },
      { status: 400 }
    );
  }

  try {
    const supabase = createSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const msg = (error.message || "").toLowerCase();
      if (msg.includes("pin") || msg.includes("unauthorized") || msg.includes("invalid")) {
        return NextResponse.json(
          { ok: false, error: "Invalid PIN" },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { ok: false, error: "Unable to load dashboard", code: error.code },
        { status: 500 }
      );
    }

    if (!data || (typeof data === "object" && "authorized" in data && !data.authorized)) {
      return NextResponse.json(
        { ok: false, error: "Invalid PIN" },
        { status: 401 }
      );
    }

    const payload = data as {
      records?: RawRecord[];
      inquiries?: RawInquiry[];
      error?: string;
    };

    if (payload.error) {
      return NextResponse.json(
        { ok: false, error: payload.error },
        { status: 401 }
      );
    }

    const records = Array.isArray(payload.records) ? payload.records : [];
    const inquiries = Array.isArray(payload.inquiries) ? payload.inquiries : [];

    const stats = {
      total: records.length,
      pending: records.filter((r) => r.status === "pending").length,
      confirmed: records.filter((r) => r.status === "confirmed").length,
      completed: records.filter((r) => r.status === "completed").length,
      cancelled: records.filter((r) => r.status === "cancelled").length,
      estimatedRevenueXaf: records
        .filter((r) => r.status !== "cancelled")
        .reduce((sum, r) => sum + Number(r.total_xaf || 0), 0),
    };

    return NextResponse.json(
      {
        ok: true,
        records,
        inquiries,
        stats,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database service unavailable" },
      { status: 503 }
    );
  }
}
