import { NextRequest, NextResponse } from "next/server";
import {
  buildWhatsAppAppointmentLink,
  findTreatmentByNameOrId,
  generateBookingCode,
  type AppointmentRecord,
} from "@/lib/clinic-data";
import { getSupabaseClient } from "@/lib/supabase";
import { createAppointmentSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Corps JSON invalide.", details: [] },
      { status: 400 }
    );
  }

  const parsed = createAppointmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Veuillez vérifier les informations du rendez-vous.",
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const authoritativeTreatment = findTreatmentByNameOrId(input.treatment_name);
  if (!authoritativeTreatment) {
    return NextResponse.json(
      { error: "Soin non reconnu dans le catalogue du cabinet." },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    let bookingCode = generateBookingCode();
    let lastError: { message: string; code?: string } | null = null;

    // Retry up to 3 times only if a random booking_code collides (23505)
    for (let attempt = 0; attempt < 3; attempt++) {
      const insertPayload = {
        booking_code: bookingCode,
        patient_name: input.patient_name,
        patient_phone: input.patient_phone,
        patient_email: input.patient_email,
        patient_type: input.patient_type,
        treatment_name: authoritativeTreatment.name,
        estimated_fee_xaf: authoritativeTreatment.feeXaf,
        preferred_date: input.preferred_date,
        preferred_time: input.preferred_time,
        is_urgent: input.is_urgent,
        preferred_language: input.preferred_language,
        notes: input.notes,
        status: "pending" as const,
      };

      // IMPORTANT: INSERT-only RLS on public.dental_appointments — DO NOT chain .select()
      const { error } = await supabase
        .from("dental_appointments")
        .insert(insertPayload);

      if (!error) {
        const appointment: AppointmentRecord = {
          ...insertPayload,
          created_at: new Date().toISOString(),
        };

        const whatsappUrl = buildWhatsAppAppointmentLink({
          bookingCode,
          patientName: appointment.patient_name,
          patientType: appointment.patient_type,
          treatmentName: appointment.treatment_name,
          preferredDate: appointment.preferred_date,
          preferredTime: appointment.preferred_time,
          estimatedFeeXaf: appointment.estimated_fee_xaf,
          isUrgent: appointment.is_urgent,
          lang: input.preferred_language,
        });

        return NextResponse.json(
          {
            ok: true,
            booking_code: bookingCode,
            appointment,
            whatsapp_url: whatsappUrl,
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

    return NextResponse.json(
      {
        error:
          "Impossible d'enregistrer votre rendez-vous pour le moment. Veuillez réessayer ou contacter le cabinet sur WhatsApp.",
        detail: lastError?.message,
      },
      { status: 500 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur serveur inattendue";
    return NextResponse.json(
      {
        error:
          "Erreur de connexion avec la base de données. Contactez le cabinet au +237 6 98 45 18 58.",
        detail: message,
      },
      { status: 500 }
    );
  }
}
