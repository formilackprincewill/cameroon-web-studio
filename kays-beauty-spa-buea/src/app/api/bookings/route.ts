import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getServiceById,
} from "@/lib/catalog";
import { getSupabaseClient } from "@/lib/supabase";
import { createBookingSchema } from "@/lib/validation";

const EXPERIENCE_LABELS: Record<string, string> = {
  private_suite: "Private Treatment Suite",
  beauty_lounge: "Sunlit Nails & Hair Lounge",
  couples_suite: "Couples Tranquility Suite",
  bridal_suite: "Bridal & VIP Sanctuary Suite",
};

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
    const uniqueIds = Array.from(new Set(data.service_ids));
    const resolvedServices = [];
    let totalXaf = 0;

    for (const id of uniqueIds) {
      const service = getServiceById(id);
      if (!service) {
        return NextResponse.json(
          { ok: false, error: `Unknown spa service selected: ${id}` },
          { status: 400 }
        );
      }
      totalXaf += service.priceXaf;
      resolvedServices.push({
        id: service.id,
        name: service.name,
        category: service.category,
        duration: service.duration,
        price_xaf: service.priceXaf,
      });
    }

    const referenceCode = generateReferenceCode();
    const isBridalOrVip = resolvedServices.some(
      (s) => s.category === "bridal_vip"
    );
    const recordKind = isBridalOrVip ? "vip_package" : "appointment";
    const suiteLabel =
      EXPERIENCE_LABELS[data.experience_preference] ?? "Private Treatment Suite";

    const serviceNames = resolvedServices.map((s) => s.name).join(" + ");
    const summary = `${serviceNames} (${suiteLabel}, ${data.guest_count} ${
      data.guest_count === 1 ? "Guest" : "Guests"
    })`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: recordKind,
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalXaf,
      summary,
      details: {
        suite_preference: data.experience_preference,
        suite_label: suiteLabel,
        guest_count: data.guest_count,
        services: resolvedServices,
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not save your spa appointment right now. Please try again or message us on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Hello ${BUSINESS_NAME} (Checkpoint Molyko, Buea)!`,
      `Appointment Ref: ${referenceCode}`,
      `Guest: ${data.customer_name}`,
      `Date & Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Suite: ${suiteLabel} (${data.guest_count} ${
        data.guest_count === 1 ? "guest" : "guests"
      })`,
      `Treatments: ${serviceNames}`,
      `Estimated Total: ${formatXaf(totalXaf)}`,
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        record_kind: recordKind,
        status: "pending",
        total_xaf: totalXaf,
        summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        whatsapp_url: buildWhatsAppLink(whatsappMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
