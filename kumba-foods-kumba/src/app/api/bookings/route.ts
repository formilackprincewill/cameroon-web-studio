import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getCatalogItemById,
  getDeliveryZoneById,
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
          error: "Please review your order and delivery details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();
    const deliveryZone = getDeliveryZoneById(data.delivery_zone);

    let itemsSubtotalXaf = 0;
    const resolvedItems: Array<{
      id: string;
      name: string;
      unit: string;
      quantity: number;
      unit_xaf: number;
      subtotal_xaf: number;
    }> = [];

    for (const line of data.items) {
      const catalogItem = getCatalogItemById(line.id);
      if (!catalogItem) {
        return NextResponse.json(
          {
            ok: false,
            error: `Unknown catalog item: ${line.id}`,
          },
          { status: 400 }
        );
      }

      const subtotal = catalogItem.priceXaf * line.quantity;
      itemsSubtotalXaf += subtotal;
      resolvedItems.push({
        id: catalogItem.id,
        name: catalogItem.name,
        unit: catalogItem.unit,
        quantity: line.quantity,
        unit_xaf: catalogItem.priceXaf,
        subtotal_xaf: subtotal,
      });
    }

    const totalXaf = itemsSubtotalXaf + deliveryZone.feeXaf;
    const itemSummary = resolvedItems
      .map((item) => `${item.quantity}x ${item.name}`)
      .join(", ");
    const summary = `${deliveryZone.label} · ${itemSummary}`;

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
        delivery_zone: deliveryZone.id,
        delivery_zone_label: deliveryZone.label,
        delivery_fee_xaf: deliveryZone.feeXaf,
        items_subtotal_xaf: itemsSubtotalXaf,
        delivery_address: data.delivery_address,
        recipient_name: data.recipient_name || "",
        recipient_phone: data.recipient_phone || "",
        notes: data.notes || "",
        items: resolvedItems,
      },
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not save your order right now. Please try again or reach us directly on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME}!`,
      `Order Ref: ${referenceCode}`,
      `Customer: ${data.customer_name} (${data.customer_phone})`,
      `Delivery: ${deliveryZone.label}`,
      `Address: ${data.delivery_address}`,
      data.recipient_name
        ? `Recipient: ${data.recipient_name}${data.recipient_phone ? ` (${data.recipient_phone})` : ""}`
        : "",
      `Preferred Schedule: ${data.scheduled_date} · ${data.scheduled_time}`,
      `Items: ${itemSummary}`,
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
        items_subtotal_xaf: itemsSubtotalXaf,
        delivery_fee_xaf: deliveryZone.feeXaf,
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
