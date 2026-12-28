import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  calculateNights,
  calculateStayQuote,
  formatXaf,
  generateBookingCode,
  getRoomById,
  getSpaAddonById,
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
      const firstIssue = parsed.error.issues[0]?.message;
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue || "Please review your reservation details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const room = getRoomById(data.room_id);
    if (!room) {
      return NextResponse.json(
        { ok: false, error: `Unknown accommodation option: ${data.room_id}` },
        { status: 400 }
      );
    }

    if (data.guest_count > room.maxGuests) {
      return NextResponse.json(
        {
          ok: false,
          error: `${room.name} accommodates up to ${room.maxGuests} guests. Please select a larger suite or adjust guest count.`,
        },
        { status: 400 }
      );
    }

    const spaAddon = getSpaAddonById(data.spa_addon_id || "none");
    const nights = calculateNights(data.check_in, data.check_out);
    const quote = calculateStayQuote(room, nights, spaAddon);
    const referenceCode = generateBookingCode();

    const spaLabel =
      spaAddon && spaAddon.priceXaf > 0 ? ` + ${spaAddon.name}` : "";
    const summary = `${room.name} · ${quote.nights} ${
      quote.nights === 1 ? "Night" : "Nights"
    } (${data.check_in} → ${data.check_out}) · ${data.guest_count} ${
      data.guest_count === 1 ? "Guest" : "Guests"
    }${spaLabel}`;

    const recordDetails = {
      room_id: room.id,
      room_name: room.name,
      nightly_rate_xaf: room.pricePerNightXaf,
      check_in: data.check_in,
      check_out: data.check_out,
      nights: quote.nights,
      guest_count: data.guest_count,
      arrival_time: data.arrival_time,
      room_subtotal_xaf: quote.roomSubtotalXaf,
      long_stay_discount_xaf: quote.longStayDiscountXaf,
      spa_addon_id: spaAddon?.id || "none",
      spa_addon_name: spaAddon?.name || "None",
      spa_addon_xaf: quote.spaAddonXaf,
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
      scheduled_time: data.arrival_time || "14:00",
      total_xaf: quote.totalXaf,
      summary,
      details: recordDetails,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not record your reservation right now. Please try again or reach us directly on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappMessage = [
      `Hello ${BUSINESS_NAME} Reception!`,
      `Booking Ref: ${referenceCode}`,
      `Guest: ${data.customer_name}`,
      `Room: ${room.name}`,
      `Check-In: ${data.check_in} (Est. ${data.arrival_time || "14:00"})`,
      `Check-Out: ${data.check_out} (${quote.nights} ${quote.nights === 1 ? "night" : "nights"})`,
      `Guests: ${data.guest_count}`,
      spaAddon && spaAddon.priceXaf > 0 ? `Spa Add-On: ${spaAddon.name}` : "",
      `Estimated Total: ${formatXaf(quote.totalXaf)}`,
      data.notes ? `Special Requests: ${data.notes}` : "",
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
        nights: quote.nights,
        total_xaf: quote.totalXaf,
        long_stay_discount_xaf: quote.longStayDiscountXaf,
        summary,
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
