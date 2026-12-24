import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_SLUG,
  type AppointmentRecord,
  type AppointmentStatus,
  type PatientType,
} from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { lookupCodeSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function normalizeAppointment(raw: Record<string, unknown>): AppointmentRecord {
  const rawType = String(raw.patient_type ?? "adult").toLowerCase();
  const patientType: PatientType = rawType === "child" ? "child" : "adult";
  const rawStatus = String(raw.status ?? "pending").toLowerCase();
  const allowedStatuses: AppointmentStatus[] = [
    "pending",
    "confirmed",
    "completed",
    "cancelled",
  ];
  const status: AppointmentStatus = allowedStatuses.includes(
    rawStatus as AppointmentStatus
  )
    ? (rawStatus as AppointmentStatus)
    : "pending";

  return {
    id: raw.id ? String(raw.id) : undefined,
    booking_code: String(raw.booking_code ?? raw.code ?? ""),
    patient_name: String(raw.patient_name ?? raw.customer_name ?? raw.guest_name ?? ""),
    patient_phone: String(raw.patient_phone ?? raw.customer_phone ?? raw.phone ?? ""),
    patient_email: raw.patient_email ? String(raw.patient_email) : null,
    patient_type: patientType,
    treatment_name: String(raw.treatment_name ?? raw.service_name ?? ""),
    estimated_fee_xaf: Number(raw.estimated_fee_xaf ?? raw.total_xaf ?? raw.price_xaf ?? 0),
    preferred_date: String(raw.preferred_date ?? raw.appointment_date ?? raw.date ?? ""),
    preferred_time: String(raw.preferred_time ?? raw.appointment_time ?? raw.time ?? ""),
    is_urgent: Boolean(raw.is_urgent ?? false),
    preferred_language: raw.preferred_language ? String(raw.preferred_language) : "fr",
    notes: raw.notes ? String(raw.notes) : null,
    status,
    created_at: raw.created_at ? String(raw.created_at) : null,
  };
}

export async function GET(request: NextRequest) {
  const codeParam = request.nextUrl.searchParams.get("code") ?? "";
  const parsed = lookupCodeSchema.safeParse(codeParam);

  if (!parsed.success) {
    return NextResponse.json(
      {
        found: false,
        error: parsed.error.issues[0]?.message ?? "Référence de rendez-vous invalide.",
      },
      { status: 400 }
    );
  }

  const code = parsed.data;

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("lookup_booking", {
      p_business: BUSINESS_SLUG,
      p_code: code,
    });

    if (error) {
      return NextResponse.json(
        {
          found: false,
          error: "Erreur lors de la recherche du rendez-vous.",
          detail: error.message,
        },
        { status: 500 }
      );
    }

    let record: Record<string, unknown> | null = null;

    if (Array.isArray(data)) {
      if (data.length > 0 && typeof data[0] === "object" && data[0] !== null) {
        record = data[0] as Record<string, unknown>;
      }
    } else if (data && typeof data === "object") {
      const obj = data as Record<string, unknown>;
      if (obj.found === false) {
        record = null;
      } else if (obj.booking && typeof obj.booking === "object") {
        record = obj.booking as Record<string, unknown>;
      } else if (obj.appointment && typeof obj.appointment === "object") {
        record = obj.appointment as Record<string, unknown>;
      } else if (obj.record && typeof obj.record === "object") {
        record = obj.record as Record<string, unknown>;
      } else if (obj.booking_code || obj.patient_name) {
        record = obj;
      }
    }

    if (!record) {
      return NextResponse.json(
        {
          found: false,
          error: `Aucun rendez-vous trouvé avec la référence ${code}.`,
        },
        { status: 404 }
      );
    }

    const appointment = normalizeAppointment(record);
    return NextResponse.json(
      {
        found: true,
        appointment,
      },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur serveur inattendue";
    return NextResponse.json(
      {
        found: false,
        error: "Impossible de contacter le serveur de suivi pour le moment.",
        detail: message,
      },
      { status: 500 }
    );
  }
}
