import { NextResponse } from "next/server";
import {
  DELIVERY_ZONE_MAP,
  MENU_ITEM_MAP,
  generateBookingCode,
  type OrderItemPayload,
} from "@/lib/menu";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { createOrderSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const parsed = createOrderSchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Invalid order details.";
      return NextResponse.json(
        {
          ok: false,
          error: firstError,
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const input = parsed.data;

    // Server-authoritative item price calculation (consolidating duplicate item IDs)
    const aggregatedQuantities = new Map<string, number>();
    for (const item of input.items) {
      if (!MENU_ITEM_MAP.has(item.id)) {
        return NextResponse.json(
          { ok: false, error: `Unknown menu item: ${item.id}` },
          { status: 400 }
        );
      }
      const nextQty = (aggregatedQuantities.get(item.id) ?? 0) + item.qty;
      if (nextQty > 50) {
        return NextResponse.json(
          { ok: false, error: "Maximum quantity per dish is 50." },
          { status: 400 }
        );
      }
      aggregatedQuantities.set(item.id, nextQty);
    }

    const authoritativeItems: OrderItemPayload[] = [];
    let subtotalXaf = 0;

    for (const [itemId, qty] of aggregatedQuantities.entries()) {
      const menuItem = MENU_ITEM_MAP.get(itemId)!;
      authoritativeItems.push({
        name: menuItem.name,
        qty,
        price_xaf: menuItem.priceXaf,
      });
      subtotalXaf += menuItem.priceXaf * qty;
    }

    if (subtotalXaf <= 0) {
      return NextResponse.json(
        { ok: false, error: "Order total must be greater than 0 XAF." },
        { status: 400 }
      );
    }

    // Server-authoritative delivery zone & fee calculation
    let deliveryFeeXaf = 0;
    let deliveryArea: string | null = null;
    let deliveryAddress: string | null = null;

    if (input.fulfillment_type === "pickup") {
      const pickupZone = DELIVERY_ZONE_MAP.get("pickup-bisec")!;
      deliveryFeeXaf = pickupZone.feeXaf;
      deliveryArea = pickupZone.label;
      deliveryAddress =
        input.delivery_address?.trim() ||
        "Bisec Junction, Ejed Clinic Building (beside Fokou), Buea Road, Kumba";
    } else {
      const zone = input.delivery_zone_id
        ? DELIVERY_ZONE_MAP.get(input.delivery_zone_id)
        : undefined;
      if (!zone || zone.fulfillmentType !== "delivery") {
        return NextResponse.json(
          { ok: false, error: "Please select a valid Kumba delivery zone." },
          { status: 400 }
        );
      }
      deliveryFeeXaf = zone.feeXaf;
      deliveryArea = zone.label;
      deliveryAddress = input.delivery_address?.trim() || null;
    }

    const totalXaf = subtotalXaf + deliveryFeeXaf;

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          error: "Database connection is not configured on the server.",
        },
        { status: 503 }
      );
    }

    const supabase = getSupabaseClient();
    const customerEmail = input.customer_email?.trim() || null;
    const notes = input.notes?.trim() || null;

    let bookingCode = generateBookingCode();
    let insertError: { code?: string; message: string } | null = null;

    // Retry once on rare booking_code collision (23505)
    for (let attempt = 0; attempt < 2; attempt++) {
      const payload = {
        booking_code: bookingCode,
        customer_name: input.customer_name,
        customer_phone: input.customer_phone,
        customer_email: customerEmail,
        fulfillment_type: input.fulfillment_type,
        delivery_area: deliveryArea,
        delivery_address: deliveryAddress,
        items: authoritativeItems,
        subtotal_xaf: subtotalXaf,
        delivery_fee_xaf: deliveryFeeXaf,
        total_xaf: totalXaf,
        notes,
        status: "pending" as const,
      };

      // IMPORTANT: anon has INSERT-only RLS on public.restaurant_orders — DO NOT chain .select()
      const { error } = await supabase
        .from("restaurant_orders")
        .insert(payload);

      if (!error) {
        insertError = null;
        break;
      }

      insertError = error;
      if (error.code === "23505" && attempt === 0) {
        bookingCode = generateBookingCode();
        continue;
      }
      break;
    }

    if (insertError) {
      console.error("[POST /api/orders] Supabase insert error:", insertError);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to save your order right now. Please try again or order directly via WhatsApp (+237 6 79 88 07 05).",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        order: {
          booking_code: bookingCode,
          customer_name: input.customer_name,
          customer_phone: input.customer_phone,
          customer_email: customerEmail,
          fulfillment_type: input.fulfillment_type,
          delivery_area: deliveryArea,
          delivery_address: deliveryAddress,
          items: authoritativeItems,
          subtotal_xaf: subtotalXaf,
          delivery_fee_xaf: deliveryFeeXaf,
          total_xaf: totalXaf,
          notes,
          status: "pending",
          created_at: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/orders] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error while creating order." },
      { status: 500 }
    );
  }
}
