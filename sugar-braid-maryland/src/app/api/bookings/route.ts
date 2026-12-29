import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_SLUG,
  generateReferenceCode,
  getLocationById,
  getServiceById,
  getUpgradeById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsed = createBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check your appointment details and try again.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const studio = getLocationById(data.location_id);
    const service = getServiceById(data.service_id);
    const upgrade = getUpgradeById(data.upgrade_id);

    if (!studio) {
      return NextResponse.json(
        { ok: false, error: "Please choose either Silver Spring or Bowie studio." },
        { status: 400 }
      );
    }

    if (!service) {
      return NextResponse.json(
        { ok: false, error: `Unknown braiding style: ${data.service_id}` },
        { status: 400 }
      );
    }

    const referenceCode = generateReferenceCode();
    const totalUsd = service.priceUsd + upgrade.addUsd;
    const upgradeSuffix =
      upgrade.addUsd > 0 ? ` + ${upgrade.label}` : "";
    const summary = `${studio.shortName} Studio · ${service.name}${upgradeSuffix}`;

    const recordDetails = {
      location_id: studio.id,
      location_name: studio.name,
      location_short: studio.shortName,
      location_phone: studio.phoneDisplay,
      service_id: service.id,
      service_name: service.name,
      service_duration: service.duration,
      base_price_usd: service.priceUsd,
      upgrade_id: upgrade.id,
      upgrade_label: upgrade.label,
      upgrade_usd: upgrade.addUsd,
      hair_color: data.hair_color || "1B (Natural Black)",
      notes: data.notes || "",
      currency: "USD",
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "booking",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalUsd,
      summary,
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not confirm your appointment right now. Please call our studio directly or try again.",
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
        total_usd: totalUsd,
        total_xaf: totalUsd,
        summary,
        studio: {
          id: studio.id,
          name: studio.name,
          address: `${studio.address}, ${studio.cityStateZip}`,
          phone: studio.phoneDisplay,
        },
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
