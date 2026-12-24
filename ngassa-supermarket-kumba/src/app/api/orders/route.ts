import { NextResponse } from 'next/server';
import {
  DELIVERY_ZONES,
  generateOrderCode,
  getDeliveryZoneById,
  getProductById,
  type OrderItemPayload,
} from '@/lib/catalog';
import { getSupabaseClient } from '@/lib/supabase';
import { createOrderSchema } from '@/lib/validation';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = createOrderSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? 'Please check the order form fields.',
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Authoritative server-side product pricing & deduplication
  const qtyByProductId = new Map<string, number>();
  for (const line of data.items) {
    const product = getProductById(line.productId);
    if (!product) {
      return NextResponse.json(
        { ok: false, error: `Unknown product selected: ${line.productId}` },
        { status: 400 }
      );
    }
    const nextQty = (qtyByProductId.get(product.id) ?? 0) + line.qty;
    if (nextQty > 50) {
      return NextResponse.json(
        { ok: false, error: `Maximum quantity per item is 50 (${product.name}).` },
        { status: 400 }
      );
    }
    qtyByProductId.set(product.id, nextQty);
  }

  const authoritativeItems: OrderItemPayload[] = [];
  let subtotalXaf = 0;

  for (const [productId, qty] of qtyByProductId.entries()) {
    const product = getProductById(productId);
    if (!product) continue;
    authoritativeItems.push({
      name: product.name,
      qty,
      price_xaf: product.priceXaf,
    });
    subtotalXaf += product.priceXaf * qty;
  }

  // Authoritative server-side delivery zone & fee calculation
  let resolvedZone = getDeliveryZoneById(data.deliveryZoneId);
  if (data.fulfillmentType === 'pickup') {
    resolvedZone = DELIVERY_ZONES.find((z) => z.fulfillmentType === 'pickup');
  } else if (!resolvedZone || resolvedZone.fulfillmentType !== 'delivery') {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please select a valid Kumba same-day delivery zone.',
      },
      { status: 400 }
    );
  }

  if (!resolvedZone) {
    return NextResponse.json(
      { ok: false, error: 'Fulfillment zone configuration error.' },
      { status: 500 }
    );
  }

  const deliveryFeeXaf = resolvedZone.feeXaf;
  const totalXaf = subtotalXaf + deliveryFeeXaf;
  const deliveryAddress =
    data.fulfillmentType === 'pickup'
      ? 'Sonac Street (Opposite Marcklords Hotel), Kumba'
      : data.deliveryAddress.trim();

  try {
    const supabase = getSupabaseClient();

    let bookingCode = generateOrderCode();
    let inserted = false;
    let lastError: { message?: string; code?: string } | null = null;

    for (let attempt = 0; attempt < 3; attempt++) {
      const insertPayload = {
        booking_code: bookingCode,
        customer_name: data.customerName,
        customer_phone: data.customerPhone,
        customer_email: data.customerEmail ? data.customerEmail : null,
        fulfillment_type: data.fulfillmentType,
        delivery_area: resolvedZone.label,
        delivery_address: deliveryAddress,
        items: authoritativeItems,
        subtotal_xaf: subtotalXaf,
        delivery_fee_xaf: deliveryFeeXaf,
        total_xaf: totalXaf,
        notes: data.notes ? data.notes : null,
        status: 'pending' as const,
      };

      // IMPORTANT: public.supermarket_orders has INSERT-only RLS — NEVER chain .select()
      const { error } = await supabase
        .from('supermarket_orders')
        .insert(insertPayload);

      if (!error) {
        inserted = true;
        break;
      }

      lastError = error;
      if (error.code === '23505') {
        bookingCode = generateOrderCode();
        continue;
      }
      break;
    }

    if (!inserted) {
      console.error('[POST /api/orders] Supabase insert error:', lastError);
      return NextResponse.json(
        {
          ok: false,
          error:
            'Unable to save your order right now. Please try again or order via WhatsApp (+237 6 79 95 39 00).',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        order: {
          booking_code: bookingCode,
          customer_name: data.customerName,
          customer_phone: data.customerPhone,
          customer_email: data.customerEmail || null,
          fulfillment_type: data.fulfillmentType,
          delivery_area: resolvedZone.label,
          delivery_address: deliveryAddress,
          items: authoritativeItems,
          subtotal_xaf: subtotalXaf,
          delivery_fee_xaf: deliveryFeeXaf,
          total_xaf: totalXaf,
          notes: data.notes || null,
          status: 'pending',
          created_at: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/orders] Unexpected error:', err);
    return NextResponse.json(
      {
        ok: false,
        error: 'Server configuration error while placing order.',
      },
      { status: 500 }
    );
  }
}
