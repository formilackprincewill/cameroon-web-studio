import { NextResponse } from "next/server";
import { EJED_INSTITUTION } from "@/lib/ejed-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { lookupQuerySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

type RawRecord = Record<string, unknown>;

function extractLookupRecord(rpcData: unknown): RawRecord | null {
  if (!rpcData) return null;

  if (Array.isArray(rpcData)) {
    const first = rpcData[0];
    return first && typeof first === "object" ? (first as RawRecord) : null;
  }

  if (typeof rpcData === "object") {
    const obj = rpcData as RawRecord;
    if (obj.found === false || obj.ok === false || obj.error) {
      return null;
    }
    if (obj.booking && typeof obj.booking === "object") {
      return obj.booking as RawRecord;
    }
    if (obj.submission && typeof obj.submission === "object") {
      return obj.submission as RawRecord;
    }
    if (obj.record && typeof obj.record === "object") {
      return obj.record as RawRecord;
    }
    if (obj.data && typeof obj.data === "object" && !Array.isArray(obj.data)) {
      return obj.data as RawRecord;
    }
    if (
      "booking_code" in obj ||
      "applicant_name" in obj ||
      "department_or_program" in obj ||
      "status" in obj
    ) {
      return obj;
    }
  }

  return null;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = lookupQuerySchema.safeParse({
    code: searchParams.get("code") ?? "",
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.flatten().fieldErrors.code?.[0] ??
          "Please enter a valid reference code (e.g., EJED-2026-801).",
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
  const { data, error } = await supabase.rpc("lookup_booking", {
    p_business: EJED_INSTITUTION.businessSlug,
    p_code: parsed.data.code,
  });

  if (error) {
    console.error("[GET /api/submissions/lookup] RPC error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to look up that reference right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }

  const record = extractLookupRecord(data);
  if (!record) {
    return NextResponse.json(
      {
        ok: false,
        error: `No clinic appointment or EHIMBS admission record found for reference "${parsed.data.code}".`,
      },
      { status: 404 }
    );
  }

  const normalized = {
    id: String(record.id ?? ""),
    booking_code: String(record.booking_code ?? parsed.data.code),
    submission_kind:
      record.submission_kind === "admission" ? "admission" : "appointment",
    applicant_name: String(record.applicant_name ?? record.customer_name ?? ""),
    applicant_phone: String(record.applicant_phone ?? record.customer_phone ?? ""),
    applicant_email: record.applicant_email ? String(record.applicant_email) : null,
    department_or_program: String(
      record.department_or_program ?? record.service_name ?? ""
    ),
    preferred_date: record.preferred_date ? String(record.preferred_date) : null,
    preferred_time: record.preferred_time ? String(record.preferred_time) : null,
    academic_qualification: record.academic_qualification
      ? String(record.academic_qualification)
      : null,
    intake_term: record.intake_term ? String(record.intake_term) : null,
    fee_xaf: Number(record.fee_xaf ?? record.total_xaf ?? 0),
    notes: record.notes ? String(record.notes) : null,
    status: String(record.status ?? "pending"),
    created_at: record.created_at ? String(record.created_at) : null,
  };

  return NextResponse.json(
    {
      ok: true,
      submission: normalized,
    },
    { status: 200 }
  );
}
