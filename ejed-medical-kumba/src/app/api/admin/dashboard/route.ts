import { NextResponse } from "next/server";
import { EJED_INSTITUTION } from "@/lib/ejed-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { adminPinSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

type RawRow = Record<string, unknown>;

export interface NormalizedAdminSubmission {
  id: string;
  booking_code: string;
  submission_kind: "appointment" | "admission";
  applicant_name: string;
  applicant_phone: string;
  applicant_email: string | null;
  department_or_program: string;
  preferred_date: string | null;
  preferred_time: string | null;
  academic_qualification: string | null;
  intake_term: string | null;
  fee_xaf: number;
  notes: string | null;
  status: string;
  created_at: string | null;
}

export interface NormalizedAdminInquiry {
  id: string;
  sender_name: string;
  sender_phone: string;
  sender_email: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string | null;
}

function normalizeSubmission(row: RawRow): NormalizedAdminSubmission {
  return {
    id: String(row.id ?? ""),
    booking_code: String(row.booking_code ?? ""),
    submission_kind:
      row.submission_kind === "admission" ? "admission" : "appointment",
    applicant_name: String(row.applicant_name ?? row.customer_name ?? ""),
    applicant_phone: String(row.applicant_phone ?? row.customer_phone ?? ""),
    applicant_email: row.applicant_email ? String(row.applicant_email) : null,
    department_or_program: String(
      row.department_or_program ?? row.service_name ?? ""
    ),
    preferred_date: row.preferred_date ? String(row.preferred_date) : null,
    preferred_time: row.preferred_time ? String(row.preferred_time) : null,
    academic_qualification: row.academic_qualification
      ? String(row.academic_qualification)
      : null,
    intake_term: row.intake_term ? String(row.intake_term) : null,
    fee_xaf: Number(row.fee_xaf ?? row.total_xaf ?? 0),
    notes: row.notes ? String(row.notes) : null,
    status: String(row.status ?? "pending"),
    created_at: row.created_at ? String(row.created_at) : null,
  };
}

function normalizeInquiry(row: RawRow): NormalizedAdminInquiry {
  return {
    id: String(row.id ?? ""),
    sender_name: String(row.sender_name ?? ""),
    sender_phone: String(row.sender_phone ?? ""),
    sender_email: row.sender_email ? String(row.sender_email) : null,
    subject: String(row.subject ?? "General Inquiry"),
    message: String(row.message ?? ""),
    status: String(row.status ?? "new"),
    created_at: row.created_at ? String(row.created_at) : null,
  };
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = adminPinSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.flatten().fieldErrors.pin?.[0] ??
          "Please enter a valid Staff Portal PIN.",
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error: "Database connection is not configured on this server.",
      },
      { status: 503 }
    );
  }

  const supabase = getSupabaseClient();
  const { data, error } = await supabase.rpc("admin_get_dashboard", {
    p_business: EJED_INSTITUTION.businessSlug,
    p_pin: parsed.data.pin,
  });

  if (error) {
    const msg = error.message.toLowerCase();
    if (msg.includes("invalid") || msg.includes("pin") || msg.includes("unauthorized")) {
      return NextResponse.json(
        { ok: false, error: "Invalid Staff Portal PIN." },
        { status: 401 }
      );
    }
    console.error("[POST /api/admin/dashboard] RPC error:", error);
    return NextResponse.json(
      { ok: false, error: "Could not load staff dashboard data." },
      { status: 500 }
    );
  }

  if (!data || typeof data !== "object") {
    return NextResponse.json(
      { ok: false, error: "Invalid Staff Portal PIN." },
      { status: 401 }
    );
  }

  const payload = data as RawRow;
  if (
    payload.authorized === false ||
    payload.ok === false ||
    typeof payload.error === "string"
  ) {
    return NextResponse.json(
      {
        ok: false,
        error:
          typeof payload.error === "string"
            ? payload.error
            : "Invalid Staff Portal PIN.",
      },
      { status: 401 }
    );
  }

  const rawSubmissions = Array.isArray(payload.bookings)
    ? (payload.bookings as RawRow[])
    : Array.isArray(payload.submissions)
      ? (payload.submissions as RawRow[])
      : Array.isArray(payload.records)
        ? (payload.records as RawRow[])
        : [];

  const rawInquiries = Array.isArray(payload.inquiries)
    ? (payload.inquiries as RawRow[])
    : [];

  const submissions = rawSubmissions.map(normalizeSubmission);
  const inquiries = rawInquiries.map(normalizeInquiry);

  const totalFeesXaf = submissions
    .filter((s) => s.status !== "cancelled")
    .reduce((sum, item) => sum + (Number.isFinite(item.fee_xaf) ? item.fee_xaf : 0), 0);

  const pendingCount = submissions.filter((s) => s.status === "pending").length;
  const confirmedOrReviewCount = submissions.filter(
    (s) => s.status === "confirmed" || s.status === "in_review"
  ).length;
  const appointmentCount = submissions.filter(
    (s) => s.submission_kind === "appointment"
  ).length;
  const admissionCount = submissions.filter(
    (s) => s.submission_kind === "admission"
  ).length;

  return NextResponse.json(
    {
      ok: true,
      submissions,
      inquiries,
      summary: {
        total_fees_xaf: totalFeesXaf,
        pending_count: pendingCount,
        confirmed_or_review_count: confirmedOrReviewCount,
        inquiries_count: inquiries.length,
        appointments_count: appointmentCount,
        admissions_count: admissionCount,
        total_submissions: submissions.length,
      },
    },
    { status: 200 }
  );
}
