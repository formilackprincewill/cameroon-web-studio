import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateOrderCode,
  getDeliveryZoneById,
  getMenuItemById,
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
          error: "Please check your order and contact details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateOrderCode();

    let itemsSubtotalXaf = 0;
    const resolvedItems: Array<{
      id: string;
      name: string;
      quantity: number;
      unit_xaf: number;
      subtotal_xaf: number;
    }> = [];

    for (const line of data.items) {
      const menuItem = getMenuItemById(line.id);
      if (!menuItem) {
        return NextResponse.json(
          { ok: false, error: `Unknown menu item: ${line.id}` },
          { status: 400 }
        );
      }
      const subtotal = menuItem.priceXaf * line.quantity;
      itemsSubtotalXaf += subtotal;
      resolvedItems.push({
        id: menuItem.id,
        name: menuItem.name,
        quantity: line.quantity,
        unit_xaf: menuItem.priceXaf,
        subtotal_xaf: subtotal,
      });
    }

    let deliveryFeeXaf = 0;
    let deliveryZoneLabel = "Malingo Counter Pickup (Free)";
    let deliveryAddress = "Malingo Street, Molyko, Buea (In-Store Pickup)";

    if (data.fulfillment_mode === "delivery") {
      const zone = getDeliveryZoneById(data.delivery_zone_id);
      if (!zone) {
        return NextResponse.json(
          { ok: false, error: "Please select a valid Buea delivery zone." },
          { status: 400 }
        );
      }
      deliveryFeeXaf = zone.feeXaf;
      deliveryZoneLabel = `${zone.label} (${zone.eta})`;
      deliveryAddress = data.delivery_address;
    }

    const totalXaf = itemsSubtotalXaf + deliveryFeeXaf;
    const modeLabel =
      data.fulfillment_mode === "delivery" ? "Express Delivery" : "Counter Pickup";

    const itemsSummary = resolvedItems
      .map((item) => `${item.quantity}x ${item.name}`)
      .join(", ");

    const summary = `${modeLabel} · ${itemsSummary}`;

    const supabase = getSupabaseClient();
    const { error } = await supabase.from("studio_records").insert({
      business_slug: BUSINESS_SLUG,
      reference_code: referenceCode,
      record_kind: "order",
      status: "pending",
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email || null,
      scheduled_date: data.scheduled_date,
      scheduled_time: data.scheduled_time,
      total_xaf: totalXaf,
      summary,
      details: {
        fulfillment_mode: data.fulfillment_mode,
        delivery_zone: deliveryZoneLabel,
        delivery_address: deliveryAddress,
        items_subtotal_xaf: itemsSubtotalXaf,
        delivery_fee_xaf: deliveryFeeXaf,
        items: resolvedItems,
        notes: data.notes || "",
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not save your order right now. Please try again or order via WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME} (Malingo Street)!`,
      `Order Code: ${referenceCode}`,
      `Customer: ${data.customer_name} (${data.customer_phone})`,
      `Mode: ${modeLabel}`,
      data.fulfillment_mode === "delivery"
        ? `Delivery: ${deliveryZoneLabel} — ${deliveryAddress}`
        : `Pickup: Malingo Street Counter`,
      `Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Items: ${itemsSummary}`,
      `Total: ${formatXaf(totalXaf)}`,
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return NextResponse.json(
      {
        ok: true,
        reference_code: referenceCode,
        status: "pending",
        fulfillment_mode: data.fulfillment_mode,
        items_subtotal_xaf: itemsSubtotalXaf,
        delivery_fee_xaf: deliveryFeeXaf,
        total_xaf: totalXaf,
        summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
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
