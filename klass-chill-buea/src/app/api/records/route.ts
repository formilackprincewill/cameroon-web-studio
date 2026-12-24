import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import {
  buildWhatsAppLink,
  findDeliveryZoneById,
  findMenuItemById,
  findTableById,
  formatXaf,
} from "@/lib/catalog";
import { BUSINESS_SLUG, getSupabaseClient } from "@/lib/supabase";
import type { OrderLineItem } from "@/lib/types";
import { createRecordSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

function generateKlassChillCode(): string {
  const digits = randomInt(1000, 10000);
  return `KLC-2026-${digits}`;
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = createRecordSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstMessage =
      parsed.error.issues[0]?.message ||
      "Please check your reservation or order details.";
    return NextResponse.json(
      {
        ok: false,
        error: firstMessage,
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Database connection is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const input = parsed.data;
  let selectionTitle = "";
  let quantityOrGuests = 1;
  let totalXaf = 0;
  let metadata: Record<string, unknown> = {};
  let summaryLines: string[] = [];

  if (input.record_kind === "table") {
    const table = findTableById(input.offering_id);
    if (!table) {
      return NextResponse.json(
        { ok: false, error: "Selected lounge table does not exist." },
        { status: 400 }
      );
    }

    selectionTitle = table.name;
    quantityOrGuests = input.quantity_or_guests;
    totalXaf = table.priceXaf;
    metadata = {
      offering_id: table.id,
      table_credit_xaf: table.priceXaf,
      guests_label: table.guestsLabel,
      vibe_preference: input.vibe_preference || "Karaoke Stage",
    };

    summaryLines = [
      `Hello Klass Chill (Malingo Street, Molyko, Buea),`,
      `I just reserved a VIP Lounge / Karaoke Table:`,
      `• Code: __CODE__`,
      `• Guest: ${input.customer_name}`,
      `• Table: ${table.name}`,
      `• Date & Arrival: ${input.scheduled_date} at ${input.scheduled_time}`,
      `• Party Size: ${quantityOrGuests} guest(s)`,
      `• Vibe Focus: ${input.vibe_preference || "Karaoke Stage"}`,
      `• Table Credit / Deposit: ${
        totalXaf === 0 ? "0 XAF (No Deposit)" : formatXaf(totalXaf)
      }`,
      input.notes ? `• Notes: ${input.notes}` : "",
      `Please confirm our table.`,
    ];
  } else {
    // Consolidate duplicate menu item IDs and compute server-authoritative XAF total
    const consolidated = new Map<string, number>();
    for (const entry of input.items) {
      const nextQty = (consolidated.get(entry.id) ?? 0) + entry.qty;
      if (nextQty > 30) {
        return NextResponse.json(
          { ok: false, error: "Maximum quantity per dish or cocktail is 30." },
          { status: 400 }
        );
      }
      consolidated.set(entry.id, nextQty);
    }

    const authoritativeItems: OrderLineItem[] = [];
    let subtotalXaf = 0;
    let totalItemCount = 0;

    for (const [id, qty] of consolidated.entries()) {
      const menuItem = findMenuItemById(id);
      if (!menuItem) {
        return NextResponse.json(
          { ok: false, error: `Unknown menu item: ${id}` },
          { status: 400 }
        );
      }
      authoritativeItems.push({
        id: menuItem.id,
        name: menuItem.name,
        qty,
        price_xaf: menuItem.priceXaf,
      });
      subtotalXaf += menuItem.priceXaf * qty;
      totalItemCount += qty;
    }

    const zone = findDeliveryZoneById(input.delivery_zone_id);
    if (!zone || zone.fulfillmentType !== input.fulfillment_type) {
      return NextResponse.json(
        { ok: false, error: "Invalid Buea delivery or pickup zone selected." },
        { status: 400 }
      );
    }

    const deliveryFeeXaf = zone.feeXaf;
    totalXaf = subtotalXaf + deliveryFeeXaf;
    quantityOrGuests = totalItemCount;

    const firstItem = authoritativeItems[0];
    selectionTitle =
      authoritativeItems.length === 1
        ? `${firstItem.qty}× ${firstItem.name}`
        : `${firstItem.qty}× ${firstItem.name} + ${
            authoritativeItems.length - 1
          } more item${authoritativeItems.length - 1 > 1 ? "s" : ""}`;

    const deliveryAddress =
      input.fulfillment_type === "pickup"
        ? "Pickup at Klass Chill, Untarred Malingo Street, Molyko, Buea"
        : input.delivery_address?.trim() || zone.label;

    metadata = {
      fulfillment_type: input.fulfillment_type,
      delivery_zone_id: zone.id,
      delivery_zone_label: zone.label,
      delivery_address: deliveryAddress,
      items: authoritativeItems,
      subtotal_xaf: subtotalXaf,
      delivery_fee_xaf: deliveryFeeXaf,
    };

    const itemsSummary = authoritativeItems
      .map((i) => `  - ${i.qty}× ${i.name} (${formatXaf(i.price_xaf * i.qty)})`)
      .join("\n");

    summaryLines = [
      `Hello Klass Chill (Malingo Street, Molyko, Buea),`,
      `I just placed a Grill & Cocktail ${
        input.fulfillment_type === "pickup" ? "Takeout" : "Delivery"
      } Order:`,
      `• Order Code: __CODE__`,
      `• Customer: ${input.customer_name}`,
      `• Items:\n${itemsSummary}`,
      `• Fulfillment: ${zone.label}`,
      input.fulfillment_type === "delivery"
        ? `• Landmark / Address: ${deliveryAddress}`
        : "",
      `• Preferred Time: ${input.scheduled_date} at ${input.scheduled_time}`,
      `• Total (incl. delivery): ${formatXaf(totalXaf)}`,
      input.notes ? `• Notes: ${input.notes}` : "",
      `Please confirm my order.`,
    ];
  }

  let bookingCode = generateKlassChillCode();
  let insertError: { code?: string; message: string } | null = null;

  const buildPayload = (code: string) => ({
    business_slug: BUSINESS_SLUG,
    booking_code: code,
    record_kind: input.record_kind,
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_email: input.customer_email?.trim() || null,
    selection_title: selectionTitle,
    scheduled_date: input.scheduled_date,
    scheduled_time: input.scheduled_time,
    end_date: null,
    quantity_or_guests: quantityOrGuests,
    total_xaf: totalXaf,
    metadata,
    notes: input.notes?.trim() || null,
    status: "pending" as const,
  });

  let finalPayload = buildPayload(bookingCode);

  for (let attempt = 0; attempt < 2; attempt++) {
    finalPayload = buildPayload(bookingCode);
    // Universal Supabase contract: INSERT without .select() (anon RLS is INSERT-only)
    const { error } = await supabase
      .from("studio_records")
      .insert(finalPayload);

    if (!error) {
      insertError = null;
      break;
    }

    insertError = error;
    if (error.code === "23505" && attempt === 0) {
      bookingCode = generateKlassChillCode();
      continue;
    }
    break;
  }

  if (insertError) {
    console.error("[POST /api/records] Supabase insert error:", insertError);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not save your request right now. Please try again or message Klass Chill on WhatsApp (+237 6 53 23 85 44).",
        details: insertError.message,
      },
      { status: 502 }
    );
  }

  const whatsappMessage = summaryLines
    .filter(Boolean)
    .join("\n")
    .replace("__CODE__", bookingCode);
  const whatsappUrl = buildWhatsAppLink(whatsappMessage);

  return NextResponse.json(
    {
      ok: true,
      booking_code: bookingCode,
      record: {
        ...finalPayload,
        created_at: new Date().toISOString(),
      },
      whatsapp_url: whatsappUrl,
    },
    { status: 201 }
  );
}
