import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildSmsLink,
  buildWhatsAppLink,
  formatUsd,
  generateReferenceCode,
  getAddOnById,
  getLengthOptionById,
  getServiceById,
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
    const service = getServiceById(data.style_id);
    if (!service) {
      return NextResponse.json(
        { ok: false, error: "Selected braiding style was not found." },
        { status: 400 }
      );
    }

    const lengthOption = getLengthOptionById(data.length_option);
    const uniqueAddOnIds = Array.from(new Set(data.add_on_ids));
    const resolvedAddOns: Array<{ id: string; label: string; price_usd: number }> =
      [];
    let addOnTotalUsd = 0;

    for (const addOnId of uniqueAddOnIds) {
      const addOn = getAddOnById(addOnId);
      if (addOn) {
        addOnTotalUsd += addOn.priceUsd;
        resolvedAddOns.push({
          id: addOn.id,
          label: addOn.label,
          price_usd: addOn.priceUsd,
        });
      }
    }

    // Only apply length surcharge to styles that support full length extensions
    const lengthExtraUsd =
      service.category === "cornrows-care" &&
      (service.id === "mens-precision-cornrows" ||
        service.id === "braid-touchup-perimeter" ||
        service.id === "gentle-braid-takedown" ||
        service.id === "scalp-detox-steam")
        ? 0
        : lengthOption.extraUsd;

    const totalUsd = service.priceUsd + lengthExtraUsd + addOnTotalUsd;
    const referenceCode = generateReferenceCode();

    const summaryParts = [
      service.name,
      lengthExtraUsd > 0 ? lengthOption.label : null,
      resolvedAddOns.length > 0
        ? `+ ${resolvedAddOns.map((a) => a.label).join(", ")}`
        : null,
    ].filter(Boolean);

    const summary = summaryParts.join(" · ");

    const details = {
      currency: "USD",
      style_id: service.id,
      style_name: service.name,
      base_price_usd: service.priceUsd,
      duration: service.duration,
      hair_included: service.hairIncluded,
      length_option: lengthOption.label,
      length_extra_usd: lengthExtraUsd,
      hair_color: data.hair_color,
      add_ons: resolvedAddOns,
      notes: data.notes || "",
    };

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "appointment",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalUsd,
      summary,
      details,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not save your appointment right now. Please try again or text us at +1 (240) 398-4077.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const messageText = [
      `Hi ${BUSINESS_NAME}! I just booked an appointment online.`,
      `Confirmation Code: ${referenceCode}`,
      `Client: ${data.customer_name}`,
      `Style: ${summary}`,
      `Hair Color: ${data.hair_color}`,
      `Date & Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Estimated Total: ${formatUsd(totalUsd)}`,
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        total_usd: totalUsd,
        total_xaf: totalUsd,
        summary,
        hair_color: data.hair_color,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        whatsapp_url: buildWhatsAppLink(messageText),
        sms_url: buildSmsLink(messageText),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
