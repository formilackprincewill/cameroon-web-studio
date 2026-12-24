import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_SLUG,
  type AppointmentRecord,
  type AppointmentStatus,
  type InquiryRecord,
  type PatientType,
} from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { adminPinSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function normalizeAppointmentsList(items: unknown): AppointmentRecord[] {
  if (!Array.isArray(items)) return [];
  const allowedStatuses: AppointmentStatus[] = [
    "pending",
    "confirmed",
    "completed",
    "cancelled",
  ];
  return items
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((raw) => {
      const rawType = String(raw.patient_type ?? "adult").toLowerCase();
      const patientType: PatientType = rawType === "child" ? "child" : "adult";
      const rawStatus = String(raw.status ?? "pending").toLowerCase();
      const status: AppointmentStatus = allowedStatuses.includes(
        rawStatus as AppointmentStatus
      )
        ? (rawStatus as AppointmentStatus)
        : "pending";
      return {
        id: raw.id !== undefined ? String(raw.id) : undefined,
        booking_code: String(raw.booking_code ?? ""),
        patient_name: String(raw.patient_name ?? ""),
        patient_phone: String(raw.patient_phone ?? ""),
        patient_email: raw.patient_email ? String(raw.patient_email) : null,
        patient_type: patientType,
        treatment_name: String(raw.treatment_name ?? ""),
        estimated_fee_xaf: Number(raw.estimated_fee_xaf ?? 0),
        preferred_date: String(raw.preferred_date ?? ""),
        preferred_time: String(raw.preferred_time ?? ""),
        is_urgent: Boolean(raw.is_urgent ?? false),
        preferred_language: raw.preferred_language ? String(raw.preferred_language) : "fr",
        notes: raw.notes ? String(raw.notes) : null,
        status,
        created_at: raw.created_at ? String(raw.created_at) : null,
      };
    });
}

function normalizeInquiriesList(items: unknown): InquiryRecord[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === "object"))
    .map((raw) => ({
      id: String(raw.id ?? ""),
      business_slug: raw.business_slug ? String(raw.business_slug) : BUSINESS_SLUG,
      sender_name: String(raw.sender_name ?? ""),
      sender_phone: String(raw.sender_phone ?? ""),
      sender_email: raw.sender_email ? String(raw.sender_email) : null,
      subject: String(raw.subject ?? ""),
      message: String(raw.message ?? ""),
      status: String(raw.status ?? "new"),
      created_at: raw.created_at ? String(raw.created_at) : null,
    }));
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps JSON invalide." }, { status: 400 });
  }

  const parsed = adminPinSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Code PIN requis." },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("admin_get_dashboard", {
      p_business: BUSINESS_SLUG,
      p_pin: parsed.data.pin,
    });

    if (error) {
      const msg = error.message.toLowerCase();
      if (
        msg.includes("pin") ||
        msg.includes("unauthorized") ||
        msg.includes("invalid") ||
        msg.includes("forbidden") ||
        msg.includes("refus")
      ) {
        return NextResponse.json(
          { error: "Code PIN incorrect. Accès refusé." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: "Impossible de charger le tableau de bord.", detail: error.message },
        { status: 500 }
      );
    }

    if (!data || typeof data !== "object") {
      return NextResponse.json(
        { error: "Code PIN incorrect ou réponse vide." },
        { status: 401 }
      );
    }

    const payload = data as Record<string, unknown>;
    if (payload.authorized === false || payload.ok === false || payload.error) {
      return NextResponse.json(
        { error: String(payload.error ?? "Code PIN incorrect. Accès refusé.") },
        { status: 401 }
      );
    }

    const appointments = normalizeAppointmentsList(
      payload.appointments ?? payload.bookings ?? payload.records ?? []
    );
    const inquiries = normalizeInquiriesList(payload.inquiries ?? []);

    const metrics = {
      totalAppointments: appointments.length,
      pendingAppointments: appointments.filter((a) => a.status === "pending").length,
      confirmedAppointments: appointments.filter((a) => a.status === "confirmed").length,
      urgentAppointments: appointments.filter(
        (a) => a.is_urgent && a.status !== "cancelled" && a.status !== "completed"
      ).length,
      pediatricAppointments: appointments.filter((a) => a.patient_type === "child").length,
      totalInquiries: inquiries.length,
      unreadInquiries: inquiries.filter((i) => i.status === "new").length,
      estimatedRevenueXaf: appointments
        .filter((a) => a.status !== "cancelled")
        .reduce((sum, a) => sum + (Number.isFinite(a.estimated_fee_xaf) ? a.estimated_fee_xaf : 0), 0),
    };

    return NextResponse.json(
      {
        ok: true,
        appointments,
        inquiries,
        metrics,
      },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur serveur inattendue";
    return NextResponse.json(
      { error: "Erreur de connexion au serveur du cabinet.", detail: message },
      { status: 500 }
    );
  }
}
