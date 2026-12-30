import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateNights,
  calculateStayPricing,
  formatXaf,
  generateReferenceCode,
  getApartmentById,
  getDistrictLabel,
} from "@/lib/catalog";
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
          error: "Veuillez vérifier les informations de votre réservation.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const apartment = getApartmentById(data.apartment_id);
    if (!apartment) {
      return NextResponse.json(
        {
          ok: false,
          error: `Logement introuvable : ${data.apartment_id}`,
        },
        { status: 400 }
      );
    }

    const nights = calculateNights(data.check_in, data.check_out);
    if (nights < 1) {
      return NextResponse.json(
        {
          ok: false,
          error: "La date de départ doit être postérieure à la date d'arrivée.",
        },
        { status: 400 }
      );
    }

    const pricing = calculateStayPricing(apartment, nights, data.airport_pickup);
    const referenceCode = generateReferenceCode();
    const districtLabel = getDistrictLabel(data.district);
    const summary = `${apartment.name} · ${districtLabel} · ${nights} nuit${nights > 1 ? "s" : ""} (${data.check_in} → ${data.check_out})`;

    const recordDetails: Record<string, unknown> = {
      apartment_id: apartment.id,
      apartment_name: apartment.name,
      district: data.district,
      district_label: districtLabel,
      check_in: data.check_in,
      check_out: data.check_out,
      nights,
      guests: data.guests,
      airport_pickup: data.airport_pickup,
      accommodation_xaf: pricing.accommodationXaf,
      weekly_savings_xaf: pricing.weeklySavingsXaf,
      airport_pickup_xaf: pricing.airportPickupXaf,
      notes: data.notes || "",
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "stay",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.check_in,
      scheduled_time: data.arrival_time,
      total_xaf: pricing.totalXaf,
      summary,
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Impossible d'enregistrer votre réservation pour le moment. Veuillez réessayer ou nous écrire sur WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Bonjour ${BUSINESS_NAME} !`,
      `Référence : ${referenceCode}`,
      `Client : ${data.customer_name}`,
      `Logement : ${apartment.name} (${districtLabel})`,
      `Séjour : du ${data.check_in} au ${data.check_out} (${nights} nuit${nights > 1 ? "s" : ""})`,
      `Arrivée estimée : ${data.arrival_time} · ${data.guests} occupant(s)`,
      data.airport_pickup ? "Option : Navette Aéroport International de Douala" : "",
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
        summary,
        nights,
        pricing,
        check_in: data.check_in,
        check_out: data.check_out,
        arrival_time: data.arrival_time,
        whatsapp_url: buildWhatsAppLink(whatsappText),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur serveur inattendue.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
