'use client';

import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Croissant,
  Loader2,
  MapPin,
  MessageCircle,
  Minus,
  PackageSearch,
  Plus,
  Search,
  ShoppingBag,
  ShoppingBasket,
  Sparkles,
  Store,
  Trash2,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import {
  buildWhatsAppOrderUrl,
  CATALOG_PRODUCTS,
  DELIVERY_ZONES,
  DEPARTMENTS,
  formatXaf,
  type DepartmentId,
  type FulfillmentType,
  type OrderItemPayload,
} from '@/lib/catalog';

interface ConfirmedOrder {
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  fulfillment_type: FulfillmentType;
  delivery_area: string;
  delivery_address: string;
  items: OrderItemPayload[];
  subtotal_xaf: number;
  delivery_fee_xaf: number;
  total_xaf: number;
  notes: string | null;
  status: string;
}

interface StorefrontSectionProps {
  activeDepartment: DepartmentId | 'all';
  onChangeDepartment: (dept: DepartmentId | 'all') => void;
  cart: Record<string, number>;
  onUpdateQty: (productId: string, delta: number) => void;
  onClearCart: () => void;
  onTrackCode: (code: string) => void;
}

const DEPT_ICON_MAP: Record<
  DepartmentId,
  React.ComponentType<{ className?: string }>
> = {
  supermarket: ShoppingBasket,
  bakery: Croissant,
  restaurant: UtensilsCrossed,
  catering: Sparkles,
};

const DEPT_PILL_COLOR: Record<DepartmentId, string> = {
  supermarket: 'bg-[#EEF4F0] text-[#1B4332] border-[#D5E2DA]',
  bakery: 'bg-[#FDF4E7] text-[#9A5B1A] border-[#F0D5B0]',
  restaurant: 'bg-[#F5EFEA] text-[#6B3E26] border-[#E6D5C7]',
  catering: 'bg-[#EEF4F0] text-[#122E22] border-[#C5D8CC]',
};

export function StorefrontSection({
  activeDepartment,
  onChangeDepartment,
  cart,
  onUpdateQty,
  onClearCart,
  onTrackCode,
}: StorefrontSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Checkout state
  const [fulfillmentType, setFulfillmentType] =
    useState<FulfillmentType>('delivery');
  const [deliveryZoneId, setDeliveryZoneId] = useState<string>(
    'zone-sonac-town-green'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((product) => {
      const matchesDept =
        activeDepartment === 'all' || product.department === activeDepartment;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.departmentLabel.toLowerCase().includes(q);
      return matchesDept && matchesSearch;
    });
  }, [activeDepartment, searchQuery]);

  const cartLines = useMemo(() => {
    return CATALOG_PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((p) => ({
      product: p,
      qty: cart[p.id] ?? 0,
      lineTotalXaf: p.priceXaf * (cart[p.id] ?? 0),
    }));
  }, [cart]);

  const subtotalXaf = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.lineTotalXaf, 0),
    [cartLines]
  );

  const activeZone = useMemo(() => {
    if (fulfillmentType === 'pickup') {
      return DELIVERY_ZONES.find((z) => z.fulfillmentType === 'pickup')!;
    }
    return (
      DELIVERY_ZONES.find(
        (z) => z.id === deliveryZoneId && z.fulfillmentType === 'delivery'
      ) ?? DELIVERY_ZONES.find((z) => z.fulfillmentType === 'delivery')!
    );
  }, [fulfillmentType, deliveryZoneId]);

  const deliveryFeeXaf = cartLines.length > 0 ? activeZone.feeXaf : 0;
  const totalXaf = subtotalXaf + deliveryFeeXaf;

  const deliveryOnlyZones = useMemo(
    () => DELIVERY_ZONES.filter((z) => z.fulfillmentType === 'delivery'),
    []
  );

  function handleSelectFulfillment(next: FulfillmentType) {
    setFulfillmentType(next);
    if (next === 'pickup') {
      setDeliveryZoneId('pickup-sonac');
    } else if (deliveryZoneId === 'pickup-sonac') {
      setDeliveryZoneId('zone-sonac-town-green');
    }
  }

  async function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);

    if (cartLines.length === 0) {
      setSubmitError('Please add at least one item to your basket first.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail: customerEmail.trim() || undefined,
          fulfillmentType,
          deliveryZoneId:
            fulfillmentType === 'pickup' ? 'pickup-sonac' : activeZone.id,
          deliveryAddress:
            fulfillmentType === 'pickup' ? '' : deliveryAddress.trim(),
          notes: notes.trim(),
          items: cartLines.map((line) => ({
            productId: line.product.id,
            qty: line.qty,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error || 'Could not place your order. Please verify your details.'
        );
        return;
      }

      setConfirmedOrder(data.order as ConfirmedOrder);
      onClearCart();
      setNotes('');
    } catch {
      setSubmitError(
        'Network error while submitting your order. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section id="shop" className="bg-[#FAF8F4] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#D5E2DA] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#1B4332] uppercase">
              Interactive Multi-Department Storefront
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#1C1B19] sm:text-4xl">
              Build your Kumba basket online.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#57534E]">
              Mix supermarket groceries, warm bakery boxes, hot restaurant
              lunches, or catering trays in one seamless order. All prices are
              verified in XAF.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#57534E]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search croissants, fish, rice..."
              aria-label="Search Ngassa Supermarket catalog"
              className="w-full rounded-full border border-[#D5E2DA] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1C1B19] placeholder:text-stone-400 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeDepartment('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              activeDepartment === 'all'
                ? 'bg-[#1B4332] text-white shadow-sm'
                : 'border border-[#D5E2DA] bg-white text-[#1C1B19] hover:border-[#1B4332] hover:text-[#1B4332]'
            }`}
          >
            All Departments ({CATALOG_PRODUCTS.length})
          </button>

          {DEPARTMENTS.map((dept) => {
            const count = CATALOG_PRODUCTS.filter(
              (p) => p.department === dept.id
            ).length;
            const active = activeDepartment === dept.id;
            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => onChangeDepartment(dept.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'bg-[#1B4332] text-white shadow-sm'
                    : 'border border-[#D5E2DA] bg-white text-[#1C1B19] hover:border-[#1B4332] hover:text-[#1B4332]'
                }`}
              >
                {dept.shortName} ({count})
              </button>
            );
          })}
        </div>

        {/* Main 12-Col Split Layout: Catalog (8) + Sticky Checkout (4) */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Product Grid */}
          <div className="lg:col-span-7 xl:col-span-8">
            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D5E2DA] bg-white p-10 text-center">
                <p className="font-editorial text-xl font-semibold text-[#1C1B19]">
                  No products match &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-1.5 text-sm text-[#57534E]">
                  Try clearing your search or switching to All Departments.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    onChangeDepartment('all');
                  }}
                  className="mt-4 rounded-full bg-[#1B4332] px-5 py-2 text-xs font-semibold text-white hover:bg-[#122E22]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredProducts.map((product) => {
                  const qty = cart[product.id] ?? 0;
                  const DeptIcon = DEPT_ICON_MAP[product.department];
                  return (
                    <article
                      key={product.id}
                      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all duration-200 ${
                        qty > 0
                          ? 'border-[#1B4332] shadow-md ring-1 ring-[#1B4332]/15'
                          : 'border-[#D5E2DA] hover:border-[#1B4332]/45 hover:shadow-sm'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${DEPT_PILL_COLOR[product.department]}`}
                          >
                            <DeptIcon className="h-3.5 w-3.5" />
                            {product.departmentLabel}
                          </span>
                          {product.tag && (
                            <span className="rounded-full bg-[#C87D2F]/12 px-2.5 py-1 text-[11px] font-bold text-[#A5621E]">
                              {product.tag}
                            </span>
                          )}
                        </div>

                        <h3 className="font-editorial mt-3.5 text-lg leading-snug font-semibold text-[#1C1B19]">
                          {product.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                          {product.description}
                        </p>
                      </div>

                      <div className="mt-5 flex items-end justify-between gap-3 border-t border-stone-100 pt-4">
                        <div>
                          <span className="block text-[11px] font-medium tracking-wide text-stone-500 uppercase">
                            {product.unitLabel}
                          </span>
                          <span className="text-lg font-bold text-[#1B4332]">
                            {formatXaf(product.priceXaf)}
                          </span>
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmedOrder(null);
                              onUpdateQty(product.id, 1);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#1B4332] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#122E22]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add</span>
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-1 rounded-full border border-[#1B4332] bg-[#EEF4F0] p-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1B4332] shadow-xs transition-colors hover:bg-[#1B4332] hover:text-white"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[26px] text-center text-sm font-bold text-[#1B4332]">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B4332] text-white shadow-xs transition-colors hover:bg-[#122E22]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sticky Checkout & Confirmation Panel */}
          <aside
            id="checkout"
            className="scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4"
          >
            <div className="overflow-hidden rounded-3xl border border-[#D5E2DA] bg-white shadow-lg shadow-[#1B4332]/5">
              {/* Panel Header */}
              <div className="bg-[#1B4332] px-6 py-5 text-[#FAF8F4]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="h-5 w-5 text-[#E9A95C]" />
                    <h3 className="font-editorial text-xl font-semibold">
                      {confirmedOrder ? 'Order Confirmed' : 'Your Store Basket'}
                    </h3>
                  </div>
                  {!confirmedOrder && cartLines.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#FAF8F4]/75 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear
                    </button>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#FAF8F4]/75">
                  {confirmedOrder
                    ? 'Saved live in our Sonac Street dispatch system.'
                    : 'Pay on delivery, via Mobile Money, or at our Sonac Street counter.'}
                </p>
              </div>

              {/* Confirmation Slip State */}
              {confirmedOrder ? (
                <div className="p-6">
                  <div className="rounded-2xl border border-emerald-200 bg-[#EEF4F0] p-4">
                    <div className="flex items-center gap-2 text-[#1B4332]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span className="text-xs font-bold tracking-wider uppercase">
                        Official Order Slip
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-white px-4 py-3 ring-1 ring-[#D5E2DA]">
                      <div>
                        <span className="block text-[10px] font-semibold tracking-wider text-stone-500 uppercase">
                          Order Reference Code
                        </span>
                        <span className="font-mono text-xl font-bold tracking-tight text-[#1B4332]">
                          {confirmedOrder.booking_code}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(confirmedOrder.booking_code)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5E2DA] bg-[#FAF8F4] px-3 py-2 text-xs font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-white"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Summary Details */}
                  <div className="mt-4 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#57534E]">Customer</span>
                      <span className="font-semibold text-[#1C1B19]">
                        {confirmedOrder.customer_name}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#57534E]">Fulfillment</span>
                      <span className="font-semibold capitalize text-[#1C1B19]">
                        {confirmedOrder.fulfillment_type === 'pickup'
                          ? 'Store Pickup (0 XAF)'
                          : 'Same-Day Delivery'}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#57534E]">Zone</span>
                      <span className="text-right font-medium text-[#1C1B19]">
                        {confirmedOrder.delivery_area}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-stone-200 pt-3">
                    <p className="text-xs font-bold tracking-wider text-stone-500 uppercase">
                      Itemized Basket
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#1C1B19]">
                      {confirmedOrder.items.map((item, idx) => (
                        <li key={idx} className="flex justify-between gap-2">
                          <span>
                            <strong>{item.qty}×</strong> {item.name}
                          </span>
                          <span className="shrink-0 font-semibold">
                            {formatXaf(item.price_xaf * item.qty)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 space-y-1 border-t border-stone-100 pt-2.5 text-sm">
                      <div className="flex justify-between text-xs text-[#57534E]">
                        <span>Subtotal</span>
                        <span>{formatXaf(confirmedOrder.subtotal_xaf)}</span>
                      </div>
                      <div className="flex justify-between text-xs text-[#57534E]">
                        <span>Delivery Fee</span>
                        <span>{formatXaf(confirmedOrder.delivery_fee_xaf)}</span>
                      </div>
                      <div className="flex justify-between pt-1 text-base font-bold text-[#1B4332]">
                        <span>Total Due</span>
                        <span>{formatXaf(confirmedOrder.total_xaf)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 flex flex-col gap-2.5">
                    <a
                      href={buildWhatsAppOrderUrl({
                        bookingCode: confirmedOrder.booking_code,
                        customerName: confirmedOrder.customer_name,
                        fulfillmentType: confirmedOrder.fulfillment_type,
                        deliveryArea: confirmedOrder.delivery_area,
                        deliveryAddress: confirmedOrder.delivery_address,
                        items: confirmedOrder.items,
                        subtotalXaf: confirmedOrder.subtotal_xaf,
                        deliveryFeeXaf: confirmedOrder.delivery_fee_xaf,
                        totalXaf: confirmedOrder.total_xaf,
                        notes: confirmedOrder.notes ?? undefined,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#122E22]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#E9A95C]" />
                      Send Order Summary on WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={() => onTrackCode(confirmedOrder.booking_code)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1B4332] bg-[#EEF4F0] px-4 py-2.5 text-sm font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-white"
                    >
                      <PackageSearch className="h-4 w-4" />
                      Track Live Order Status
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmedOrder(null)}
                      className="mt-1 text-xs font-semibold text-[#57534E] underline underline-offset-4 hover:text-[#1C1B19]"
                    >
                      Start Another Order
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCheckoutSubmit} className="p-5 sm:p-6">
                  {/* Basket Items */}
                  {cartLines.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#D5E2DA] bg-[#FAF8F4] px-4 py-7 text-center">
                      <ShoppingBag className="mx-auto h-7 w-7 text-[#1B4332]/40" />
                      <p className="mt-2 text-sm font-semibold text-[#1C1B19]">
                        Your basket is empty
                      </p>
                      <p className="mt-1 text-xs text-[#57534E]">
                        Tap <strong>+ Add</strong> on any grocery, bakery,
                        restaurant, or catering pack to begin.
                      </p>
                    </div>
                  ) : (
                    <div className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
                      {cartLines.map(({ product, qty, lineTotalXaf }) => (
                        <div
                          key={product.id}
                          className="flex items-start justify-between gap-2 rounded-xl bg-[#FAF8F4] p-3 ring-1 ring-stone-200/70"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-[#1C1B19]">
                              {product.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#57534E]">
                              {formatXaf(product.priceXaf)} each ·{' '}
                              <strong className="text-[#1B4332]">
                                {formatXaf(lineTotalXaf)}
                              </strong>
                            </p>
                          </div>
                          <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white p-0.5 ring-1 ring-stone-200">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-[#1B4332] hover:bg-[#EEF4F0]"
                              aria-label={`Remove one ${product.name}`}
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[18px] text-center text-xs font-bold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full text-[#1B4332] hover:bg-[#EEF4F0]"
                              aria-label={`Add one ${product.name}`}
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Fulfillment Toggle */}
                  <div className="mt-5">
                    <label className="block text-xs font-bold tracking-wider text-[#57534E] uppercase">
                      Fulfillment Method
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectFulfillment('delivery')}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                          fulfillmentType === 'delivery'
                            ? 'border-[#1B4332] bg-[#EEF4F0] text-[#1B4332]'
                            : 'border-stone-200 bg-white text-[#57534E] hover:border-stone-300'
                        }`}
                      >
                        <Truck className="h-4 w-4" />
                        Same-Day Delivery
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectFulfillment('pickup')}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                          fulfillmentType === 'pickup'
                            ? 'border-[#1B4332] bg-[#EEF4F0] text-[#1B4332]'
                            : 'border-stone-200 bg-white text-[#57534E] hover:border-stone-300'
                        }`}
                      >
                        <Store className="h-4 w-4" />
                        Store Pickup (0 XAF)
                      </button>
                    </div>
                  </div>

                  {/* Delivery Zone or Pickup Banner */}
                  {fulfillmentType === 'delivery' ? (
                    <div className="mt-4 space-y-3">
                      <div>
                        <label
                          htmlFor="delivery-zone"
                          className="block text-xs font-semibold text-[#1C1B19]"
                        >
                          Kumba Delivery Zone
                        </label>
                        <select
                          id="delivery-zone"
                          value={activeZone.id}
                          onChange={(e) => setDeliveryZoneId(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-xs font-medium text-[#1C1B19] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                        >
                          {deliveryOnlyZones.map((zone) => (
                            <option key={zone.id} value={zone.id}>
                              {zone.label} — {formatXaf(zone.feeXaf)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="delivery-address"
                          className="block text-xs font-semibold text-[#1C1B19]"
                        >
                          Street / Landmark in Kumba *
                        </label>
                        <input
                          id="delivery-address"
                          type="text"
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="e.g. Behind Fiango Clinic, blue gate"
                          className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-stone-400 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#D5E2DA] bg-[#EEF4F0] p-3 text-xs text-[#1B4332]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C87D2F]" />
                      <div>
                        <p className="font-semibold">
                          Free Pickup at Sonac Street
                        </p>
                        <p className="mt-0.5 text-[#1B4332]/80">
                          Opposite Marcklords Hotel / Bypass Road area, Kumba.
                          Usually ready in 20–30 minutes.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Customer Contact Details */}
                  <div className="mt-4 space-y-3">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-semibold text-[#1C1B19]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Enow Clarisse"
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-stone-400 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="block text-xs font-semibold text-[#1C1B19]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6XX XX XX XX"
                          className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-stone-400 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="customer-email"
                          className="block text-xs font-semibold text-[#1C1B19]"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="customer-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-stone-400 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="order-notes"
                        className="block text-xs font-semibold text-[#1C1B19]"
                      >
                        Order Notes (Optional)
                      </label>
                      <textarea
                        id="order-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Cake inscription, pepper preference, or preferred delivery time..."
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-[#1C1B19] placeholder:text-stone-400 focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/15 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="mt-5 space-y-1.5 rounded-2xl bg-[#FAF8F4] p-4 ring-1 ring-[#D5E2DA]">
                    <div className="flex justify-between text-xs text-[#57534E]">
                      <span>Basket Subtotal</span>
                      <span className="font-semibold text-[#1C1B19]">
                        {formatXaf(subtotalXaf)}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-[#57534E]">
                      <span>
                        {fulfillmentType === 'pickup'
                          ? 'Store Pickup Fee'
                          : 'Kumba Delivery Fee'}
                      </span>
                      <span className="font-semibold text-[#1C1B19]">
                        {formatXaf(deliveryFeeXaf)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#D5E2DA] pt-2 text-base font-bold text-[#1B4332]">
                      <span>Total</span>
                      <span>{formatXaf(totalXaf)}</span>
                    </div>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || cartLines.length === 0}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C87D2F] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#b56f26] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming Order...
                      </>
                    ) : (
                      <>
                        <span>
                          Place Order · {formatXaf(totalXaf)}
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
