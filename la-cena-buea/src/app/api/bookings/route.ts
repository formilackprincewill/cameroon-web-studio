import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppUrl,
  formatXaf,
  generateBookingCode,
  getMenuItemById,
  getVipPackageById,
} from "@/lib/menu";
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
          error: "Please check your booking details and try again.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateBookingCode();
    let recordKind = "reservation";
    let totalXaf = 0;
    let summary = "";
    let details: Record<string, unknown> = {};

    if (data.booking_type === "table_reservation") {
      recordKind = "reservation";
      const areaLabel =
        data.seating_area === "cocktail_lounge"
          ? "Cocktail Lounge"
          : data.seating_area === "terrace"
            ? "Evening Terrace"
            : "Main Dining Room";

      const resolvedPreorder: Array<{
        id: string;
        name: string;
        quantity: number;
        unit_xaf: number;
        subtotal_xaf: number;
      }> = [];

      for (const line of data.preorder_items ?? []) {
        const item = getMenuItemById(line.id);
        if (!item) {
          return NextResponse.json(
            { ok: false, error: `Unknown menu item: ${line.id}` },
            { status: 400 }
          );
        }
        const subtotal = item.priceXaf * line.quantity;
        totalXaf += subtotal;
        resolvedPreorder.push({
          id: item.id,
          name: item.name,
          quantity: line.quantity,
          unit_xaf: item.priceXaf,
          subtotal_xaf: subtotal,
        });
      }

      const preorderText =
        resolvedPreorder.length > 0
          ? ` · Pre-order: ${resolvedPreorder.map((i) => `${i.quantity}x ${i.name}`).join(", ")}`
          : "";

      summary = `Table for ${data.guest_count} · ${areaLabel} (${data.occasion || "Evening Dining"})${preorderText}`;
      details = {
        booking_type: data.booking_type,
        guest_count: data.guest_count,
        seating_area: data.seating_area,
        seating_area_label: areaLabel,
        occasion: data.occasion || "Evening Dining",
        preorder_items: resolvedPreorder,
        notes: data.notes || "",
      };
    } else if (data.booking_type === "takeaway_order") {
      recordKind = "order";
      const resolvedItems: Array<{
        id: string;
        name: string;
        quantity: number;
        unit_xaf: number;
        subtotal_xaf: number;
      }> = [];

      for (const line of data.items) {
        const item = getMenuItemById(line.id);
        if (!item) {
          return NextResponse.json(
            { ok: false, error: `Unknown menu item: ${line.id}` },
            { status: 400 }
          );
        }
        const subtotal = item.priceXaf * line.quantity;
        totalXaf += subtotal;
        resolvedItems.push({
          id: item.id,
          name: item.name,
          quantity: line.quantity,
          unit_xaf: item.priceXaf,
          subtotal_xaf: subtotal,
        });
      }

      const deliveryFee = data.fulfillment_mode === "buea_delivery" ? 1500 : 0;
      totalXaf += deliveryFee;

      const modeLabel =
        data.fulfillment_mode === "buea_delivery"
          ? "Molyko / Buea Delivery"
          : "Takeaway Pickup";

      const itemSummary = resolvedItems
        .map((i) => `${i.quantity}x ${i.name}`)
        .join(", ");

      summary = `${modeLabel} · ${itemSummary}`;
      details = {
        booking_type: data.booking_type,
        fulfillment_mode: data.fulfillment_mode,
        fulfillment_label: modeLabel,
        delivery_address: data.delivery_address || "",
        delivery_fee_xaf: deliveryFee,
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else {
      recordKind = "vip_lounge";
      const pkg = getVipPackageById(data.package_id);
      if (!pkg) {
        return NextResponse.json(
          { ok: false, error: `Unknown VIP package: ${data.package_id}` },
          { status: 400 }
        );
      }

      totalXaf = pkg.priceXaf;
      summary = `VIP Lounge · ${pkg.name} (${data.guest_count} Guests · ${data.occasion || "VIP Night"})`;
      details = {
        booking_type: data.booking_type,
        package_id: pkg.id,
        package_name: pkg.name,
        guest_count: data.guest_count,
        occasion: data.occasion || "VIP Lounge Night",
        notes: data.notes || "",
      };
    }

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
      details,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not record your booking right now. Please try again or reach us on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME}!`,
      `Booking Code: ${referenceCode}`,
      `Guest: ${data.customer_name}`,
      `Date & Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Details: ${summary}`,
      totalXaf > 0 ? `Estimated Total: ${formatXaf(totalXaf)}` : "",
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
        whatsapp_url: buildWhatsAppUrl(whatsappText),
      },
      { status: 201 }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
