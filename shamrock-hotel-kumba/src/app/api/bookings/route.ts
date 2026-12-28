import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateNights,
  formatXaf,
  generateBookingCode,
  getRoomById,
} from "@/lib/hotel";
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
          error:
            parsed.error.issues[0]?.message ||
            "Please check your reservation details and try again.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const room = getRoomById(data.room_id);
    if (!room) {
      return NextResponse.json(
        { ok: false, error: `Selected room category "${data.room_id}" was not found.` },
        { status: 400 }
      );
    }

    if (data.guest_count > room.maxGuests) {
      return NextResponse.json(
        {
          ok: false,
          error: `${room.name} accommodates up to ${room.maxGuests} guests. Please select a larger suite or reduce the guest count.`,
        },
        { status: 400 }
      );
    }

    const nights = calculateNights(data.check_in, data.check_out);
    const totalXaf = room.rateXaf * nights;
    const referenceCode = generateBookingCode();
    const nightsLabel = nights === 1 ? "1 Night" : `${nights} Nights`;
    const guestsLabel = data.guest_count === 1 ? "1 Guest" : `${data.guest_count} Guests`;
    const summary = `${room.name} · ${nightsLabel} (${data.check_in} → ${data.check_out}) · ${guestsLabel}`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "booking",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.check_in,
      scheduled_time: data.arrival_time || "14:00",
      total_xaf: totalXaf,
      summary,
      details: {
        room_id: room.id,
        room_name: room.name,
        nightly_rate_xaf: room.rateXaf,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        guest_count: data.guest_count,
        arrival_time: data.arrival_time || "14:00",
        special_requests: data.special_requests || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not record your reservation right now. Please try again or reach our front desk on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME} Front Desk!`,
      `Reservation Ref: ${referenceCode}`,
      `Guest: ${data.customer_name}`,
      `Room: ${room.name}`,
      `Stay: ${data.check_in} to ${data.check_out} (${nightsLabel})`,
      `Guests: ${guestsLabel}`,
      `Estimated Total: ${formatXaf(totalXaf)}`,
      data.special_requests ? `Requests: ${data.special_requests}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        room_name: room.name,
        check_in: data.check_in,
        check_out: data.check_out,
        nights,
        guest_count: data.guest_count,
        nightly_rate_xaf: room.rateXaf,
        total_xaf: totalXaf,
        summary,
        whatsapp_url: buildWhatsAppLink(whatsappText),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
