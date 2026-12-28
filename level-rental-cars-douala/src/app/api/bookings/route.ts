import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_SLUG,
  calculateBookingQuote,
  generateReferenceCode,
  getVehicleById,
} from "@/lib/fleet";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez vérifier les informations de votre réservation.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const vehicle = getVehicleById(data.vehicle_id);
    if (!vehicle) {
      return NextResponse.json(
        {
          ok: false,
          error: "Le véhicule sélectionné est introuvable dans notre flotte.",
        },
        { status: 400 }
      );
    }

    const quote = calculateBookingQuote({
      vehicle,
      pickupDate: data.pickup_date,
      returnDate: data.return_date,
      withChauffeur: data.with_chauffeur,
    });

    const referenceCode = generateReferenceCode();
    const chauffeurLabel =
      vehicle.chauffeurIncluded || data.with_chauffeur
        ? "Avec chauffeur VIP"
        : "Sans chauffeur";

    const durationLabel =
      vehicle.recordKind === "transfer" && vehicle.rateUnitLabel === "/ transfert"
        ? "Transfert VIP"
        : `${quote.days} jour${quote.days > 1 ? "s" : ""}`;

    const summary = `${vehicle.name} · ${durationLabel} · ${chauffeurLabel} · ${data.pickup_location}`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: vehicle.recordKind,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.pickup_date,
      scheduled_time: data.pickup_time,
      total_xaf: quote.totalXaf,
      summary,
      details: {
        vehicle_id: vehicle.id,
        vehicle_name: vehicle.name,
        category: vehicle.category,
        pickup_date: data.pickup_date,
        return_date: data.return_date,
        pickup_time: data.pickup_time,
        pickup_location: data.pickup_location,
        days: quote.days,
        with_chauffeur: vehicle.chauffeurIncluded || data.with_chauffeur,
        base_total_xaf: quote.baseTotalXaf,
        chauffeur_total_xaf: quote.chauffeurTotalXaf,
        flight_number: data.flight_number || "",
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Veuillez réessayer ou écrire à levelrentalcars@gmail.com.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        vehicle_name: vehicle.name,
        days: quote.days,
        total_xaf: quote.totalXaf,
        summary,
        pickup_date: data.pickup_date,
        return_date: data.return_date,
        pickup_time: data.pickup_time,
        pickup_location: data.pickup_location,
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
