import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  BUSINESS_SLUG,
  generateReferenceCode,
  getSupabaseClient,
} from "@/lib/supabase";
import { getServiceById } from "@/lib/clinic-data";

export const dynamic = "force-dynamic";

const bookingSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer le nom complet du patient (minimum 2 caractères).")
    .max(120),
  customer_phone: z
    .string()
    .trim()
    .min(6, "Veuillez saisir un numéro de téléphone valide.")
    .max(40),
  customer_email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  service_id: z.string().trim().min(1, "Veuillez choisir un service médical."),
  scheduled_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date de rendez-vous invalide (AAAA-MM-JJ)."),
  scheduled_time: z
    .string()
    .trim()
    .min(2, "Veuillez choisir un créneau horaire.")
    .max(40),
  insurance_mode: z.string().trim().max(120).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Corps de requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Données de rendez-vous invalides.";
      return NextResponse.json(
        { ok: false, error: firstError, details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const service = getServiceById(data.service_id);
    if (!service) {
      return NextResponse.json(
        { ok: false, error: "Prestation médicale introuvable." },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    const supabase = getSupabaseClient();

    // CRITICAL RLS RULE: anon has INSERT-only access; NEVER chain .select() after .insert()
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      record_kind: "appointment",
      reference_code: referenceCode,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      service_name: service.name,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      party_size: 1,
      amount_xaf: service.priceXaf,
      status: "pending",
      notes: data.notes || null,
      metadata: {
        service_id: service.id,
        service_category: service.category,
        duration: service.duration,
        insurance_mode: data.insurance_mode || "Paiement Direct (Patient)",
      },
    });

    if (error) {
      console.error("[POST /api/bookings] Supabase insert error:", error);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre rendez-vous pour le moment. Veuillez réessayer ou appeler notre accueil 24h/24.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        booking: {
          reference_code: referenceCode,
          record_kind: "appointment",
          customer_name: data.customer_name,
          customer_phone: data.customer_phone,
          customer_email: data.customer_email || null,
          service_id: service.id,
          service_name: service.name,
          scheduled_date: data.scheduled_date,
          scheduled_time: data.scheduled_time,
          amount_xaf: service.priceXaf,
          insurance_mode: data.insurance_mode || "Paiement Direct (Patient)",
          status: "pending",
          notes: data.notes || null,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/bookings] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Erreur interne du serveur." },
      { status: 500 }
    );
  }
}
