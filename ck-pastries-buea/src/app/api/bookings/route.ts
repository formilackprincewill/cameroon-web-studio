import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_NAME,
  BUSINESS_SLUG,
  DELIVERY_FEES,
  buildWhatsAppLink,
  formatXaf,
  generateReferenceCode,
  getCakeFlavorById,
  getCakeFrostingById,
  getCakeSizeById,
  getMenuItemById,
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
          error: "Please check your cake or pastry order details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const referenceCode = generateReferenceCode();
    const deliveryInfo = DELIVERY_FEES[data.delivery_mode];
    let subtotalXaf = 0;
    let summary = "";
    let recordKind = "pastry_order";
    let details: Record<string, unknown> = {};

    if (data.order_type === "menu_order") {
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
            { ok: false, error: `Unknown bakery item: ${line.id}` },
            { status: 400 }
          );
        }
        const lineTotal = item.priceXaf * line.quantity;
        subtotalXaf += lineTotal;
        resolvedItems.push({
          id: item.id,
          name: item.name,
          quantity: line.quantity,
          unit_xaf: item.priceXaf,
          subtotal_xaf: lineTotal,
        });
      }

      const itemList = resolvedItems
        .map((i) => `${i.quantity}x ${i.name}`)
        .join(", ");

      summary = `${deliveryInfo.label} · ${itemList}`;
      recordKind = "pastry_order";
      details = {
        order_type: "menu_order",
        delivery_mode: data.delivery_mode,
        delivery_label: deliveryInfo.label,
        delivery_fee_xaf: deliveryInfo.feeXaf,
        delivery_address: data.delivery_address || "Molyko Bakery Pickup",
        items: resolvedItems,
        notes: data.notes || "",
      };
    } else {
      const size = getCakeSizeById(data.cake_size);
      const flavor = getCakeFlavorById(data.cake_flavor);
      const frosting = getCakeFrostingById(data.cake_frosting);

      if (!size || !flavor || !frosting) {
        return NextResponse.json(
          {
            ok: false,
            error: "Please select a valid custom cake size, flavor, and frosting.",
          },
          { status: 400 }
        );
      }

      const cakeBaseTotal = size.basePriceXaf + flavor.extraXaf + frosting.extraXaf;
      subtotalXaf += cakeBaseTotal;

      const resolvedExtras: Array<{
        id: string;
        name: string;
        quantity: number;
        unit_xaf: number;
        subtotal_xaf: number;
      }> = [];

      if (data.extras && data.extras.length > 0) {
        for (const extra of data.extras) {
          const item = getMenuItemById(extra.id);
          if (!item) continue;
          const lineTotal = item.priceXaf * extra.quantity;
          subtotalXaf += lineTotal;
          resolvedExtras.push({
            id: item.id,
            name: item.name,
            quantity: extra.quantity,
            unit_xaf: item.priceXaf,
            subtotal_xaf: lineTotal,
          });
        }
      }

      const inscriptionPart = data.inscription
        ? ` · "${data.inscription}"`
        : "";
      const extrasPart =
        resolvedExtras.length > 0
          ? ` + ${resolvedExtras.map((e) => `${e.quantity}x ${e.name}`).join(", ")}`
          : "";

      summary = `Custom ${size.label} (${flavor.label}, ${frosting.label})${inscriptionPart}${extrasPart}`;
      recordKind = "custom_cake";
      details = {
        order_type: "custom_cake",
        cake_size: size.label,
        cake_flavor: flavor.label,
        cake_frosting: frosting.label,
        cake_price_xaf: cakeBaseTotal,
        inscription: data.inscription || "",
        color_theme: data.color_theme || "",
        extras: resolvedExtras,
        delivery_mode: data.delivery_mode,
        delivery_label: deliveryInfo.label,
        delivery_fee_xaf: deliveryInfo.feeXaf,
        delivery_address: data.delivery_address || "Molyko Bakery Pickup",
        notes: data.notes || "",
      };
    }

    const totalXaf = subtotalXaf + deliveryInfo.feeXaf;
    const supabase = getSupabaseClient();

    // IMPORTANT: Do NOT chain .select() after .insert()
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
            "Could not save your bakery order right now. Please try again or reach us on WhatsApp.",
          code: error.code,
        },
        { status: 500 }
      );
    }

    const whatsappText = [
      `Hello ${BUSINESS_NAME}!`,
      `Order Ref: ${referenceCode}`,
      `Name: ${data.customer_name}`,
      `Date & Time: ${data.scheduled_date} at ${data.scheduled_time}`,
      `Fulfillment: ${deliveryInfo.label}${data.delivery_address ? ` (${data.delivery_address})` : ""}`,
      `Order: ${summary}`,
      `Total: ${formatXaf(totalXaf)}`,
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
        subtotal_xaf: subtotalXaf,
        delivery_fee_xaf: deliveryInfo.feeXaf,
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
