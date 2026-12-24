"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  Loader2,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
  Truck,
  Utensils,
} from "lucide-react";
import {
  DELIVERY_ZONES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  buildWhatsAppOrderUrl,
  formatXaf,
  type MenuCategory,
  type OrderItemPayload,
} from "@/lib/menu";

export interface CreatedOrderTicket {
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  fulfillment_type: "delivery" | "pickup";
  delivery_area: string;
  delivery_address: string | null;
  items: OrderItemPayload[];
  subtotal_xaf: number;
  delivery_fee_xaf: number;
  total_xaf: number;
  notes: string | null;
  status: string;
  created_at: string;
}

interface MenuAndCheckoutSectionProps {
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onDecreaseItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onOrderCreated: (ticket: CreatedOrderTicket) => void;
  onTrackOrderCode: (code: string) => void;
}

type CategoryFilter = "All" | MenuCategory;

export function MenuAndCheckoutSection({
  cart,
  onAddItem,
  onDecreaseItem,
  onRemoveItem,
  onClearCart,
  onOrderCreated,
  onTrackOrderCode,
}: MenuAndCheckoutSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [fulfillmentType, setFulfillmentType] = useState<"delivery" | "pickup">(
    "delivery"
  );
  const [deliveryZoneId, setDeliveryZoneId] =
    useState<string>("buea-road-fiango");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedTicket, setConfirmedTicket] =
    useState<CreatedOrderTicket | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const visibleItems =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const cartLines = MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map(
    (item) => ({
      item,
      qty: cart[item.id] ?? 0,
      lineTotal: item.priceXaf * (cart[item.id] ?? 0),
    })
  );

  const subtotalXaf = cartLines.reduce((sum, line) => sum + line.lineTotal, 0);
  const totalItems = cartLines.reduce((sum, line) => sum + line.qty, 0);

  const deliveryZonesOnly = DELIVERY_ZONES.filter(
    (z) => z.fulfillmentType === "delivery"
  );
  const activeZone =
    fulfillmentType === "pickup"
      ? DELIVERY_ZONES[0]
      : deliveryZonesOnly.find((z) => z.id === deliveryZoneId) ??
        deliveryZonesOnly[0];

  const deliveryFeeXaf = cartLines.length > 0 ? activeZone.feeXaf : 0;
  const grandTotalXaf = subtotalXaf + deliveryFeeXaf;

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2400);
    } catch {
      // Fallback ignored in restricted clipboard environments
    }
  }

  async function handleSubmitOrder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (cartLines.length === 0) {
      setErrorMsg("Please add at least one dish from the menu first.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          customer_phone: customerPhone.trim(),
          customer_email: customerEmail.trim(),
          fulfillment_type: fulfillmentType,
          delivery_zone_id:
            fulfillmentType === "pickup" ? "pickup-bisec" : activeZone.id,
          delivery_address:
            fulfillmentType === "delivery" ? deliveryAddress.trim() : "",
          items: cartLines.map((line) => ({
            id: line.item.id,
            qty: line.qty,
          })),
          notes: notes.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error || "Unable to place your order. Please check your details."
        );
        return;
      }

      const ticket = data.order as CreatedOrderTicket;
      setConfirmedTicket(ticket);
      onOrderCreated(ticket);
      onClearCart();
      setNotes("");
    } catch {
      setErrorMsg(
        "Network error while sending your order. Please try again or use WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="menu" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
              <Utensils className="h-3.5 w-3.5" />
              Freshly Prepared Daily in Kumba
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-cocoa sm:text-4xl">
              Explore Our Menu &amp; Order Online
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-cocoa-muted sm:text-base">
              Add your favorite Manyu soups, charcoal grills, and chilled
              homemade drinks. Prices are transparent in XAF — pay on delivery
              or at Bisec Junction pickup.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-amber-plantain/40 bg-amber-soft px-4 py-2 text-xs font-bold text-cocoa md:self-auto">
            <Sparkles className="h-4 w-4 text-terracotta" />
            Verified 2,000 FCFA Manyu Cultural Dishes
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {(["All", ...MENU_CATEGORIES] as CategoryFilter[]).map((cat) => {
            const count =
              cat === "All"
                ? MENU_ITEMS.length
                : MENU_ITEMS.filter((i) => i.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? "bg-emerald-manyu text-ivory shadow-sm"
                    : "border border-ivory-border bg-white text-cocoa-muted hover:border-emerald-manyu/40 hover:text-cocoa"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? "bg-amber-plantain text-cocoa"
                      : "bg-ivory-deep text-cocoa-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Grid: Menu Cards (Left) + Sticky Checkout Panel (Right) */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Menu List */}
          <div className="space-y-4 lg:col-span-7">
            {visibleItems.map((dish) => {
              const qtyInCart = cart[dish.id] ?? 0;
              return (
                <article
                  key={dish.id}
                  className={`group relative rounded-2xl border p-5 transition-all sm:p-6 ${
                    dish.isSignature2000
                      ? "border-amber-plantain/60 bg-gradient-to-br from-white via-white to-amber-soft/50 shadow-sm hover:shadow-md"
                      : "border-ivory-border bg-white hover:border-terracotta/40 hover:shadow-sm"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-manyu">
                          {dish.category}
                        </span>
                        {dish.tag && (
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              dish.isSignature2000
                                ? "bg-terracotta text-ivory"
                                : "bg-ivory-deep text-cocoa"
                            }`}
                          >
                            {dish.tag}
                          </span>
                        )}
                      </div>

                      <h3 className="font-editorial mt-2 text-lg font-bold text-cocoa sm:text-xl">
                        {dish.name}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-cocoa-muted">
                        {dish.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-cocoa-muted">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-terracotta" />
                          {dish.prepMinutes}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Flame className="h-3.5 w-3.5 text-amber-plantain" />
                          {dish.spiceLevel}
                        </span>
                        {dish.culturalNote && (
                          <span className="font-medium text-emerald-manyu">
                            · {dish.culturalNote}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price + Quantity Controls */}
                    <div className="flex items-center justify-between gap-4 border-t border-ivory-border/70 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                      <div className="text-left sm:text-right">
                        <p className="font-editorial text-xl font-bold text-cocoa">
                          {formatXaf(dish.priceXaf)}
                        </p>
                        {dish.isSignature2000 && (
                          <p className="text-[11px] font-semibold text-terracotta">
                            2,000 FCFA Dish
                          </p>
                        )}
                      </div>

                      {qtyInCart === 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmedTicket(null);
                            onAddItem(dish.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-manyu px-4 py-2 text-xs font-bold text-ivory shadow-xs transition-all hover:bg-terracotta active:scale-95"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add to Tray
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-terracotta-soft px-2 py-1">
                          <button
                            type="button"
                            onClick={() => onDecreaseItem(dish.id)}
                            aria-label={`Decrease quantity of ${dish.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-cocoa shadow-xs transition-colors hover:bg-terracotta hover:text-ivory"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-6 text-center text-sm font-bold text-cocoa">
                            {qtyInCart}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAddItem(dish.id)}
                            aria-label={`Increase quantity of ${dish.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-terracotta text-ivory shadow-xs transition-colors hover:bg-terracotta-dark"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Order Tray & Checkout Panel */}
          <div
            id="checkout"
            className="scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5"
          >
            {confirmedTicket ? (
              /* Order Confirmed Receipt Ticket */
              <div className="overflow-hidden rounded-3xl border-2 border-emerald-manyu bg-white shadow-xl">
                <div className="bg-emerald-manyu px-6 py-6 text-ivory">
                  <div className="flex items-center gap-2.5 text-amber-plantain">
                    <CheckCircle2 className="h-6 w-6" />
                    <span className="text-xs font-bold uppercase tracking-[0.18em]">
                      Order Confirmed &amp; Sent to Kitchen
                    </span>
                  </div>
                  <h3 className="font-editorial mt-2 text-2xl font-bold">
                    Thank you, {confirmedTicket.customer_name}!
                  </h3>
                  <p className="mt-1 text-xs text-ivory/80">
                    Your order is live in our Bisec Junction kitchen queue. Save
                    your ticket code below to track preparation &amp; dispatch.
                  </p>

                  {/* Copyable Ticket Code */}
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-amber-plantain/40 bg-emerald-deep/90 px-4 py-3">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/65">
                        Order Tracking Code
                      </span>
                      <span className="font-mono text-xl font-bold tracking-wider text-amber-plantain">
                        {confirmedTicket.booking_code}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyCode(confirmedTicket.booking_code)
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-ivory/15 px-3 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-ivory/25"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-amber-plantain" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-4 p-6">
                  <div className="space-y-2 border-b border-ivory-border pb-4 text-sm">
                    {confirmedTicket.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-start justify-between gap-2"
                      >
                        <span className="text-cocoa">
                          <strong className="font-bold text-terracotta">
                            {item.qty}×
                          </strong>{" "}
                          {item.name}
                        </span>
                        <span className="shrink-0 font-semibold text-cocoa">
                          {formatXaf(item.price_xaf * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-cocoa-muted">
                      <span>Subtotal</span>
                      <span>{formatXaf(confirmedTicket.subtotal_xaf)}</span>
                    </div>
                    <div className="flex justify-between text-cocoa-muted">
                      <span>
                        {confirmedTicket.fulfillment_type === "pickup"
                          ? "Bisec Junction Pickup"
                          : `Delivery (${confirmedTicket.delivery_area})`}
                      </span>
                      <span>{formatXaf(confirmedTicket.delivery_fee_xaf)}</span>
                    </div>
                    <div className="flex justify-between border-t border-ivory-border pt-2.5 text-base font-bold text-cocoa">
                      <span>Total Payable</span>
                      <span className="text-terracotta">
                        {formatXaf(confirmedTicket.total_xaf)}
                      </span>
                    </div>
                  </div>

                  {confirmedTicket.delivery_address && (
                    <div className="rounded-xl bg-ivory px-3.5 py-2.5 text-xs text-cocoa-muted">
                      <strong className="font-semibold text-cocoa">
                        {confirmedTicket.fulfillment_type === "pickup"
                          ? "Pickup Point: "
                          : "Delivery Landmark: "}
                      </strong>
                      {confirmedTicket.delivery_address}
                    </div>
                  )}

                  {/* 1-Click Send Order Slip via WhatsApp */}
                  <a
                    href={buildWhatsAppOrderUrl({
                      bookingCode: confirmedTicket.booking_code,
                      customerName: confirmedTicket.customer_name,
                      customerPhone: confirmedTicket.customer_phone,
                      fulfillmentType: confirmedTicket.fulfillment_type,
                      deliveryArea: confirmedTicket.delivery_area,
                      deliveryAddress: confirmedTicket.delivery_address,
                      items: confirmedTicket.items,
                      subtotalXaf: confirmedTicket.subtotal_xaf,
                      deliveryFeeXaf: confirmedTicket.delivery_fee_xaf,
                      totalXaf: confirmedTicket.total_xaf,
                      notes: confirmedTicket.notes,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E7F4B] px-4 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#17643B]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Order Slip via WhatsApp (+237 6 79 88 07 05)
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        onTrackOrderCode(confirmedTicket.booking_code)
                      }
                      className="rounded-xl border border-emerald-manyu/30 bg-emerald-soft px-3 py-2.5 text-xs font-bold text-emerald-manyu transition-colors hover:bg-emerald-manyu hover:text-ivory"
                    >
                      Track Order Live
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmedTicket(null)}
                      className="rounded-xl border border-ivory-border bg-white px-3 py-2.5 text-xs font-semibold text-cocoa transition-colors hover:bg-ivory"
                    >
                      Start New Order
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Active Order Tray & Checkout Form */
              <div className="overflow-hidden rounded-3xl border border-ivory-border bg-white shadow-lg">
                {/* Panel Header */}
                <div className="flex items-center justify-between border-b border-ivory-border bg-cocoa px-6 py-4 text-ivory">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="h-5 w-5 text-amber-plantain" />
                    <div>
                      <h3 className="font-editorial text-lg font-bold leading-tight">
                        Your Order Tray
                      </h3>
                      <p className="text-[11px] text-ivory/70">
                        {totalItems === 0
                          ? "Select dishes to begin checkout"
                          : `${totalItems} item${totalItems === 1 ? "" : "s"} · Fresh from Bisec Junction`}
                      </p>
                    </div>
                  </div>
                  {cartLines.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-ivory/80 transition-colors hover:bg-rose-500/80 hover:text-white"
                    >
                      <Trash2 className="h-3 w-3" />
                      Clear
                    </button>
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  {/* Cart Items List */}
                  {cartLines.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-ivory-border bg-ivory/70 p-5 text-center">
                      <p className="font-editorial text-base font-semibold text-cocoa">
                        Your tray is empty
                      </p>
                      <p className="mt-1 text-xs text-cocoa-muted">
                        Tap any dish on the left — or start with a Kumba
                        favorite below:
                      </p>
                      <div className="mt-3 flex flex-wrap justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => onAddItem("bayangi-eru")}
                          className="rounded-full border border-emerald-manyu/30 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-manyu transition-colors hover:bg-emerald-manyu hover:text-ivory"
                        >
                          + Bayangi Eru (2,000)
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddItem("tanchot-soup")}
                          className="rounded-full border border-terracotta/30 bg-white px-3 py-1.5 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-ivory"
                        >
                          + Tanchot Soup (2,000)
                        </button>
                      </div>
                    </div>
                  ) : (
                    <ul className="max-h-60 space-y-2.5 overflow-y-auto pr-1">
                      {cartLines.map(({ item, qty, lineTotal }) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-ivory-border/70 bg-ivory/50 px-3.5 py-2.5"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-cocoa">
                              {item.shortName}
                            </p>
                            <p className="text-xs text-cocoa-muted">
                              {formatXaf(item.priceXaf)} × {qty} ={" "}
                              <strong className="font-bold text-cocoa">
                                {formatXaf(lineTotal)}
                              </strong>
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onDecreaseItem(item.id)}
                              aria-label={`Remove one ${item.shortName}`}
                              className="flex h-6 w-6 items-center justify-center rounded-full border border-ivory-border bg-white text-cocoa hover:border-terracotta hover:text-terracotta"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-5 text-center text-xs font-bold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onAddItem(item.id)}
                              aria-label={`Add one ${item.shortName}`}
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-terracotta text-ivory hover:bg-terracotta-dark"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.shortName}`}
                              className="ml-1 text-cocoa-muted hover:text-rose-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Checkout Form */}
                  <form onSubmit={handleSubmitOrder} className="mt-5 space-y-4">
                    {/* Fulfillment Switch */}
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-cocoa-muted">
                        1. Fulfillment Method
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setFulfillmentType("delivery")}
                          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                            fulfillmentType === "delivery"
                              ? "border-terracotta bg-terracotta-soft text-terracotta"
                              : "border-ivory-border bg-white text-cocoa-muted hover:text-cocoa"
                          }`}
                        >
                          <Truck className="h-4 w-4" />
                          Doorstep Delivery
                        </button>
                        <button
                          type="button"
                          onClick={() => setFulfillmentType("pickup")}
                          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-all ${
                            fulfillmentType === "pickup"
                              ? "border-emerald-manyu bg-emerald-soft text-emerald-manyu"
                              : "border-ivory-border bg-white text-cocoa-muted hover:text-cocoa"
                          }`}
                        >
                          <Store className="h-4 w-4" />
                          Pickup (0 XAF)
                        </button>
                      </div>
                    </div>

                    {/* Delivery Zone Selector or Pickup Info */}
                    {fulfillmentType === "delivery" ? (
                      <div>
                        <label
                          htmlFor="delivery-zone"
                          className="block text-xs font-bold uppercase tracking-[0.14em] text-cocoa-muted"
                        >
                          2. Kumba Delivery Zone
                        </label>
                        <select
                          id="delivery-zone"
                          value={deliveryZoneId}
                          onChange={(e) => setDeliveryZoneId(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm font-medium text-cocoa outline-none transition-colors focus:border-terracotta focus:bg-white"
                        >
                          {deliveryZonesOnly.map((zone) => (
                            <option key={zone.id} value={zone.id}>
                              {zone.label} — {formatXaf(zone.feeXaf)} ({zone.eta}
                              )
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2.5 rounded-xl border border-emerald-manyu/25 bg-emerald-soft/60 p-3 text-xs text-emerald-manyu">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                        <div>
                          <p className="font-bold">
                            Free Pickup at Bisec Junction
                          </p>
                          <p className="mt-0.5 text-emerald-deep/80">
                            Ejed Clinic Building (beside Fokou), Buea Road,
                            Kumba · Ready in ~15–20 mins.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Customer Contact Inputs */}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-name"
                          className="block text-xs font-semibold text-cocoa"
                        >
                          Full Name *
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          required
                          minLength={2}
                          maxLength={120}
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Bessem Enow"
                          className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="order-phone"
                          className="block text-xs font-semibold text-cocoa"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="order-phone"
                          type="tel"
                          required
                          minLength={6}
                          maxLength={40}
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6XX XX XX XX"
                          className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                    </div>

                    {fulfillmentType === "delivery" && (
                      <div>
                        <label
                          htmlFor="order-address"
                          className="block text-xs font-semibold text-cocoa"
                        >
                          Delivery Address / Kumba Landmark *
                        </label>
                        <input
                          id="order-address"
                          type="text"
                          required
                          minLength={3}
                          maxLength={300}
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="e.g. Opposite Fiango Junction Pharmacy, Blue Gate"
                          className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                    )}

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-email"
                          className="block text-xs font-semibold text-cocoa"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="order-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="you@email.com"
                          className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="order-notes"
                          className="block text-xs font-semibold text-cocoa"
                        >
                          Kitchen Notes (Optional)
                        </label>
                        <input
                          id="order-notes"
                          type="text"
                          maxLength={500}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="e.g. Yellow garri, extra pepper"
                          className="mt-1 w-full rounded-xl border border-ivory-border bg-ivory/40 px-3.5 py-2.5 text-sm text-cocoa outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                    </div>

                    {/* Totals Box */}
                    <div className="rounded-2xl border border-ivory-border bg-ivory/75 p-4 text-sm">
                      <div className="flex justify-between text-cocoa-muted">
                        <span>Dishes Subtotal</span>
                        <span className="font-semibold text-cocoa">
                          {formatXaf(subtotalXaf)}
                        </span>
                      </div>
                      <div className="mt-1.5 flex justify-between text-cocoa-muted">
                        <span>
                          {fulfillmentType === "pickup"
                            ? "Pickup Fee"
                            : `Delivery (${activeZone.shortLabel})`}
                        </span>
                        <span className="font-semibold text-cocoa">
                          {formatXaf(deliveryFeeXaf)}
                        </span>
                      </div>
                      <div className="mt-2.5 flex items-baseline justify-between border-t border-ivory-border pt-2.5">
                        <span className="font-bold text-cocoa">
                          Total Payable
                        </span>
                        <span className="font-editorial text-xl font-bold text-terracotta">
                          {formatXaf(grandTotalXaf)}
                        </span>
                      </div>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || cartLines.length === 0}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-bold text-ivory shadow-md shadow-terracotta/20 transition-all hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending Order to Kitchen...
                        </>
                      ) : (
                        <>
                          Place Order · {formatXaf(grandTotalXaf)}
                        </>
                      )}
                    </button>

                    <p className="text-center text-[11px] text-cocoa-muted">
                      Pay in cash or Mobile Money (MTN MoMo / Orange Money) on
                      delivery or pickup.
                    </p>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
