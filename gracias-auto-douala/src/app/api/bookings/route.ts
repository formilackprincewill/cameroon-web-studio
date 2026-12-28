import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateBookingTotal,
  computeRentalDays,
  formatXaf,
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
        { ok: false, error: "Corps de requête JSON invalide." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Veuillez vérifier les informations de votre réservation (dates, véhicule et coordonnées).",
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
          error: `Véhicule introuvable dans notre flotte (${data.vehicle_id}).`,
        },
        { status: 400 }
      );
    }

    const days = computeRentalDays(data.pickup_date, data.return_date);
    const pricing = calculateBookingTotal(vehicle, days, data.driver_option);
    const referenceCode = generateReferenceCode();

    const driverLabel =
      pricing.effectiveDriverOption === "avec_chauffeur"
        ? "Avec Chauffeur VIP"
        : "Sans Chauffeur";

    const dayLabel = pricing.days > 1 ? `${pricing.days} jours` : "1 jour";
    const summary = `${vehicle.name} · ${driverLabel} · ${dayLabel} (${data.pickup_date} → ${data.return_date})`;

    const recordKind =
      vehicle.category === "aeroport"
        ? "transfer"
        : vehicle.category === "evenements"
          ? "fleet_event"
          : "rental";

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: recordKind,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.pickup_date,
      scheduled_time: data.pickup_time,
      total_xaf: pricing.totalXaf,
      summary,
      details: {
        vehicle_id: vehicle.id,
        vehicle_name: vehicle.name,
        category: vehicle.category,
        driver_option: pricing.effectiveDriverOption,
        driver_label: driverLabel,
        pickup_date: data.pickup_date,
        return_date: data.return_date,
        pickup_time: data.pickup_time,
        pickup_location: data.pickup_location,
        flight_number: data.flight_number || "",
        days: pricing.days,
        daily_rate_xaf: vehicle.dailyRateXaf,
        base_total_xaf: pricing.baseTotalXaf,
        chauffeur_total_xaf: pricing.chauffeurTotalXaf,
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Contactez notre conciergerie sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Bonjour ${BUSINESS_NAME},`,
      `Référence : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      `Véhicule : ${vehicle.name} (${driverLabel})`,
      `Période : du ${data.pickup_date} au ${data.return_date} (${dayLabel}) à ${data.pickup_time}`,
      `Lieu : ${data.pickup_location}`,
      data.flight_number ? `Vol DLA : ${data.flight_number}` : "",
      `Estimation totale : ${formatXaf(pricing.totalXaf)}`,
      data.notes ? `Notes : ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        vehicle_name: vehicle.name,
        driver_option: pricing.effectiveDriverOption,
        driver_label: driverLabel,
        days: pricing.days,
        base_total_xaf: pricing.baseTotalXaf,
        chauffeur_total_xaf: pricing.chauffeurTotalXaf,
        total_xaf: pricing.totalXaf,
        pickup_date: data.pickup_date,
        return_date: data.return_date,
        pickup_time: data.pickup_time,
        summary,
        whatsapp_url: buildWhatsAppLink(whatsappMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
