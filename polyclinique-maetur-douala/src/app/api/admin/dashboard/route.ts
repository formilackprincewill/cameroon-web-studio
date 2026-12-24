import { NextResponse } from "next/server";
import { BUSINESS_SLUG } from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import type { BusinessInquiry, StudioRecord } from "@/lib/types";
import { adminDashboardSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function normalizeDashboard(data: unknown): {
  authorized: boolean;
  records: StudioRecord[];
  inquiries: BusinessInquiry[];
} {
  if (!data || typeof data !== "object") {
    return { authorized: false, records: [], inquiries: [] };
  }

  const obj = data as Record<string, unknown>;
  if (obj.authorized === false || obj.ok === false || typeof obj.error === "string") {
    return { authorized: false, records: [], inquiries: [] };
  }

  const rawRecords = Array.isArray(obj.records)
    ? obj.records
    : Array.isArray(obj.bookings)
    ? obj.bookings
    : Array.isArray(obj.appointments)
    ? obj.appointments
    : [];

  const rawInquiries = Array.isArray(obj.inquiries)
    ? obj.inquiries
    : Array.isArray(obj.messages)
    ? obj.messages
    : [];

  return {
    authorized: true,
    records: rawRecords as StudioRecord[],
    inquiries: rawInquiries as BusinessInquiry[],
  };
}

export async function POST(request: Request) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const parsed = adminDashboardSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json({ error: "Code PIN requis." }, { status: 400 });
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const msg = error.message.toLowerCase();
      if (msg.includes("pin") || msg.includes("unauthorized") || msg.includes("forbidden")) {
        return NextResponse.json({ error: "Code PIN invalide." }, { status: 401 });
      }
      return NextResponse.json(
        { error: "Erreur lors du chargement du tableau de bord.", details: error.message },
        { status: 500 }
      );
    }

    const normalized = normalizeDashboard(data);
    if (!normalized.authorized) {
      return NextResponse.json({ error: "Code PIN invalide." }, { status: 401 });
    }

    return NextResponse.json(
      {
        ok: true,
        records: normalized.records,
        inquiries: normalized.inquiries,
      },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
