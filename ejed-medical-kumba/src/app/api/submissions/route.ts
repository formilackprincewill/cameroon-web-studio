import { NextResponse } from "next/server";
import {
  generateBookingCode,
  resolveSubmissionFee,
} from "@/lib/ejed-data";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { submissionSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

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

  const parsed = submissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const authoritativeFee = resolveSubmissionFee(
    data.submission_kind,
    data.department_or_program
  );

  if (authoritativeFee === null) {
    return NextResponse.json(
      {
        ok: false,
        error: "Selected clinical department or EHIMBS program is not recognized.",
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
  const isAppointment = data.submission_kind === "appointment";

  let bookingCode = generateBookingCode();
  let lastError: { message: string; code?: string } | null = null;

  for (let attempt = 0; attempt < 3; attempt++) {
    const payload = {
      booking_code: bookingCode,
      submission_kind: data.submission_kind,
      applicant_name: data.applicant_name,
      applicant_phone: data.applicant_phone,
      applicant_email: data.applicant_email,
      department_or_program: data.department_or_program,
      preferred_date: isAppointment ? data.preferred_date : null,
      preferred_time: isAppointment ? data.preferred_time : null,
      academic_qualification: isAppointment ? null : data.academic_qualification,
      intake_term: isAppointment ? null : data.intake_term,
      fee_xaf: authoritativeFee,
      notes: data.notes,
      status: "pending" as const,
    };

    // INSERT-only RLS for anon: DO NOT chain .select() after .insert()
    const { error } = await supabase.from("ejed_submissions").insert(payload);

    if (!error) {
      return NextResponse.json(
        {
          ok: true,
          booking_code: bookingCode,
          submission: {
            ...payload,
            created_at: new Date().toISOString(),
          },
        },
        { status: 201 }
      );
    }

    lastError = error;
    if (error.code === "23505") {
      bookingCode = generateBookingCode();
      continue;
    }
    break;
  }

  console.error("[POST /api/submissions] Supabase insert error:", lastError);
  return NextResponse.json(
    {
      ok: false,
      error:
        "We could not save your submission right now. Please try again or contact Ejed Medical Foundation directly on WhatsApp.",
    },
    { status: 500 }
  );
}
