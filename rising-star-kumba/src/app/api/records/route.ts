import { NextResponse } from "next/server";
import {
  BUSINESS_SLUG,
  findProgramByIdOrTitle,
  generateReferenceCode,
} from "@/lib/academy";
import { getSupabaseClient } from "@/lib/supabase";
import { createRecordSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = createRecordSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message ?? "Please check the required admissions fields.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const program = findProgramByIdOrTitle(data.program);
    if (!program) {
      return NextResponse.json(
        { ok: false, error: "Selected academic program is not recognized." },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    const noteParts: string[] = [];
    if (data.studentName) {
      noteParts.push(`Student: ${data.studentName}`);
    }
    if (data.studentAge) {
      noteParts.push(`Age/Level: ${data.studentAge}`);
    }
    if (data.notes) {
      noteParts.push(data.notes);
    }
    const combinedNotes = noteParts.join(" | ") || null;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_type: program.recordType,
      customer_name: data.parentName,
      customer_phone: data.phone,
      customer_email: data.email || null,
      service_name: program.title,
      preferred_date: data.preferredDate,
      preferred_time: data.preferredTime,
      party_size: data.partySize,
      amount_xaf: program.feeXaf,
      status: "pending",
      notes: combinedNotes,
    });

    if (error) {
      console.error("[POST /api/records] Supabase insert error:", error.message);
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to save your application right now. Please try again or contact admissions on WhatsApp.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_type: program.recordType,
        service_name: program.title,
        amount_xaf: program.feeXaf,
        preferred_date: data.preferredDate,
        preferred_time: data.preferredTime,
        status: "pending",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/records] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Unexpected server error while processing application." },
      { status: 500 }
    );
  }
}
