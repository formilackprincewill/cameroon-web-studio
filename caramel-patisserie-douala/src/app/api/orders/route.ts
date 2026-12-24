import { NextResponse } from "next/server";
import { computeOrderEstimate, generateBookingCode } from "@/lib/catalog";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { createOrderSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: "Corps de requête JSON invalide / Invalid JSON payload.",
      },
      { status: 400 }
    );
  }

  const parsed = createOrderSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Données de commande invalides / Invalid order data.",
        details: parsed.error.flatten().fieldErrors,
        issues: parsed.error.issues.map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const estimate = computeOrderEstimate({
    orderType: data.order_type,
    productName: data.product_name,
    servingsOrQty: data.servings_or_qty,
    fulfillmentType: data.fulfillment_type,
    deliveryZone: data.delivery_zone || null,
  });

  if (!estimate || estimate.totalXaf <= 0) {
    return NextResponse.json(
      {
        error:
          "Impossible de calculer le tarif officiel pour cette configuration / Unable to calculate authoritative pricing.",
      },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Base de données non configurée / Database connection is not configured.",
      },
      { status: 503 }
    );
  }

  const supabase = getSupabaseServerClient();

  let bookingCode = generateBookingCode();
  let insertError: { code?: string; message: string } | null = null;

  for (let attempt = 0; attempt < 3; attempt++) {
    const payload = {
      booking_code: bookingCode,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      customer_email: data.customer_email ? data.customer_email : null,
      order_type: data.order_type,
      product_name: data.product_name,
      flavor_or_menu: data.flavor_or_menu ? data.flavor_or_menu : null,
      servings_or_qty: data.servings_or_qty,
      inscription: data.inscription ? data.inscription : null,
      event_date: data.event_date,
      fulfillment_type: data.fulfillment_type,
      delivery_zone:
        data.fulfillment_type === "delivery" ? estimate.resolvedZoneLabel : null,
      estimated_total_xaf: estimate.totalXaf,
      preferred_language: data.preferred_language,
      notes: data.notes ? data.notes : null,
      status: "pending",
    };

    // IMPORTANT: anon has INSERT-only RLS — do NOT chain .select() after .insert()
    const { error } = await supabase.from("patisserie_orders").insert(payload);

    if (!error) {
      insertError = null;
      break;
    }

    insertError = error;
    if (error.code === "23505") {
      bookingCode = generateBookingCode();
      continue;
    }
    break;
  }

  if (insertError) {
    console.error("[POST /api/orders] Supabase insert error:", insertError);
    return NextResponse.json(
      {
        error:
          "Échec de l'enregistrement de la commande. Veuillez réessayer / Failed to save order.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      booking_code: bookingCode,
      order: {
        booking_code: bookingCode,
        customer_name: data.customer_name,
        customer_phone: data.customer_phone,
        customer_email: data.customer_email || null,
        order_type: data.order_type,
        product_name: data.product_name,
        flavor_or_menu: data.flavor_or_menu || null,
        servings_or_qty: data.servings_or_qty,
        inscription: data.inscription || null,
        event_date: data.event_date,
        fulfillment_type: data.fulfillment_type,
        delivery_zone:
          data.fulfillment_type === "delivery" ? estimate.resolvedZoneLabel : null,
        unit_price_xaf: estimate.unitPriceXaf,
        subtotal_xaf: estimate.subtotalXaf,
        delivery_fee_xaf: estimate.deliveryFeeXaf,
        estimated_total_xaf: estimate.totalXaf,
        preferred_language: data.preferred_language,
        notes: data.notes || null,
        status: "pending",
      },
    },
    { status: 201 }
  );
}
