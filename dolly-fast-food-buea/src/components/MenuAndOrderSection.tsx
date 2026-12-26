"use client";

import { useState } from "react";
import {
  Bike,
  Check,
  Clock,
  Copy,
  Flame,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
} from "lucide-react";
import {
  DELIVERY_ZONES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  formatXaf,
} from "@/lib/menu";

export interface CartEntry {
  id: string;
  quantity: number;
}

interface MenuAndOrderSectionProps {
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
}

interface OrderConfirmation {
  reference_code: string;
  total_xaf: number;
  summary: string;
  fulfillment_mode: "delivery" | "pickup";
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function MenuAndOrderSection({
  cart,
  onAddItem,
  onUpdateQty,
  onClearCart,
}: MenuAndOrderSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("shawarma");
  const [fulfillmentMode, setFulfillmentMode] = useState<"delivery" | "pickup">(
    "delivery"
  );
  const [deliveryZoneId, setDeliveryZoneId] = useState<string>(
    DELIVERY_ZONES[0].id
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayIso);
  const [scheduledTime, setScheduledTime] = useState("ASAP (20–25 mins)");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const activeCategoryObj =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0];

  const visibleItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  const cartLines = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      return item ? { item, quantity: qty } : null;
    })
    .filter(
      (entry): entry is { item: (typeof MENU_ITEMS)[number]; quantity: number } =>
        entry !== null
    );

  const itemsSubtotalXaf = cartLines.reduce(
    (sum, line) => sum + line.item.priceXaf * line.quantity,
    0
  );

  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === deliveryZoneId) ?? DELIVERY_ZONES[0];

  const deliveryFeeXaf =
    fulfillmentMode === "delivery" && cartLines.length > 0
      ? selectedZone.feeXaf
      : 0;

  const grandTotalXaf = itemsSubtotalXaf + deliveryFeeXaf;

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (cartLines.length === 0) {
      setErrorMsg("Add at least one meal or drink from the menu to order.");
      return;
    }

    setSubmitting(true);
    try {
      const payload =
        fulfillmentMode === "delivery"
          ? {
              fulfillment_mode: "delivery" as const,
              delivery_zone_id: deliveryZoneId,
              delivery_address: deliveryAddress,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
              items: cartLines.map((line) => ({
                id: line.item.id,
                quantity: line.quantity,
              })),
            }
          : {
              fulfillment_mode: "pickup" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
              items: cartLines.map((line) => ({
                id: line.item.id,
                quantity: line.quantity,
              })),
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Could not place your order. Please retry.");
        return;
      }

      setConfirmation({
        reference_code: json.reference_code,
        total_xaf: json.total_xaf,
        summary: json.summary,
        fulfillment_mode: json.fulfillment_mode,
        scheduled_date: json.scheduled_date,
        scheduled_time: json.scheduled_time,
        whatsapp_url: json.whatsapp_url,
      });
      onClearCart();
      setNotes("");
    } catch {
      setErrorMsg("Network error while sending your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  }

  return (
    <section id="menu" className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#92400E]">
              <Flame className="h-3.5 w-3.5 text-[#C81E1E]" />
              Freshly Made to Order
            </span>
            <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-[#1C1917] sm:text-4xl">
              Explore the Menu &amp; Order Online
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-600 sm:text-base">
              Build your bag below for fast rider delivery across Molyko, UB
              Campus &amp; Buea — or free express pickup on Malingo Street.
            </p>
          </div>
          <div className="text-xs font-semibold text-stone-500">
            All prices in <span className="font-bold text-[#1C1917]">XAF</span>{" "}
            · Pay via MTN MoMo, Orange Money or Cash
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {MENU_CATEGORIES.map((category) => {
            const active = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                  active
                    ? "bg-[#C81E1E] text-white shadow-md shadow-[#C81E1E]/25"
                    : "border border-stone-200 bg-white text-stone-700 hover:border-[#C81E1E]/40 hover:text-[#C81E1E]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <p className="mt-3 text-sm font-medium text-stone-500">
          {activeCategoryObj.tagline}
        </p>

        {/* Main 2-column layout: Menu Grid + Live Cart/Checkout */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Menu Items */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {visibleItems.map((item) => {
              const qtyInCart = cart[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className={`group flex flex-col justify-between rounded-2xl border bg-white p-5 transition-all ${
                    qtyInCart > 0
                      ? "border-[#C81E1E] shadow-md shadow-[#C81E1E]/10"
                      : "border-stone-200/90 hover:border-stone-300 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {item.badge ? (
                        <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-extrabold text-[#92400E]">
                          {item.badge}
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Freshly Prepared
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-500">
                        <Clock className="h-3 w-3 text-[#F59E0B]" />
                        ~{item.prepMinutes}m
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-lg font-extrabold text-[#1C1917] group-hover:text-[#C81E1E]">
                      {item.name}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-stone-600 sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                    <div>
                      <span className="font-display text-lg font-black text-[#1C1917]">
                        {formatXaf(item.priceXaf)}
                      </span>
                      {item.spicyLevel && (
                        <span className="ml-2 rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-stone-600">
                          {item.spicyLevel}
                        </span>
                      )}
                    </div>

                    {qtyInCart === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddItem(item.id)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#C81E1E]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#C81E1E]/30 bg-[#FFF3E2] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white text-[#1C1917] shadow-xs hover:bg-[#C81E1E] hover:text-white"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.25rem] text-center text-xs font-extrabold text-[#1C1917]">
                          {qtyInCart}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[#C81E1E] text-white shadow-xs hover:bg-[#9F1616]"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Order Bag & Express Checkout */}
          <div
            id="checkout-panel"
            className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-stone-900/5 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C81E1E] text-white">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-[#1C1917]">
                    Your Order Bag
                  </h3>
                  <p className="text-xs text-stone-500">
                    Instant kitchen ticket · Malingo St
                  </p>
                </div>
              </div>
              {cartLines.length > 0 && (
                <button
                  type="button"
                  onClick={onClearCart}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-stone-400 hover:text-[#C81E1E]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>

            {/* Order Confirmation State */}
            {confirmation ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Check className="h-5 w-5 rounded-full bg-emerald-600 p-1 text-white" />
                  <h4 className="font-display text-lg font-extrabold">
                    Order Sent to Kitchen!
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-emerald-900/80">
                  Save your live tracking code below. You can track preparation
                  status anytime in the Order Tracker.
                </p>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-white px-4 py-3">
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Order Code
                    </span>
                    <span className="font-display text-xl font-black tracking-wide text-[#C81E1E]">
                      {confirmation.reference_code}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(confirmation.reference_code)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-50"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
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

                <div className="mt-3 space-y-1 text-xs text-stone-700">
                  <p>
                    <strong className="text-[#1C1917]">Summary:</strong>{" "}
                    {confirmation.summary}
                  </p>
                  <p>
                    <strong className="text-[#1C1917]">Total Due:</strong>{" "}
                    {formatXaf(confirmation.total_xaf)}
                  </p>
                  <p>
                    <strong className="text-[#1C1917]">Scheduled:</strong>{" "}
                    {confirmation.scheduled_date} ·{" "}
                    {confirmation.scheduled_time}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={confirmation.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-extrabold text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Order Alert on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="cursor-pointer rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs font-bold text-stone-700 hover:bg-stone-50"
                  >
                    Start Another Order
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Cart items list */}
                <div className="mt-4">
                  {cartLines.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-stone-200 bg-[#FFFBF5] px-4 py-7 text-center">
                      <ShoppingBag className="mx-auto h-7 w-7 text-stone-300" />
                      <p className="mt-2 text-sm font-bold text-stone-700">
                        Your bag is empty
                      </p>
                      <p className="mt-1 text-xs text-stone-500">
                        Tap <strong>+ Add</strong> on any shawarma, chicken
                        combo, burger, or smoothie to start.
                      </p>
                    </div>
                  ) : (
                    <ul className="max-h-56 space-y-2.5 overflow-y-auto pr-1">
                      {cartLines.map(({ item, quantity }) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-3 rounded-xl bg-[#FFFBF5] px-3 py-2.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-[#1C1917]">
                              {item.name}
                            </p>
                            <p className="text-[11px] font-semibold text-stone-500">
                              {formatXaf(item.priceXaf)} × {quantity}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-[#1C1917]">
                              {formatXaf(item.priceXaf * quantity)}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 hover:border-[#C81E1E]"
                                aria-label={`Remove one ${item.name}`}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[#C81E1E] text-white"
                                aria-label={`Add one ${item.name}`}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Express Checkout Form */}
                <form onSubmit={handleCheckout} className="mt-5 space-y-4">
                  {/* Delivery vs Pickup Toggle */}
                  <div className="grid grid-cols-2 gap-2 rounded-2xl bg-stone-100 p-1">
                    <button
                      type="button"
                      onClick={() => setFulfillmentMode("delivery")}
                      className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all ${
                        fulfillmentMode === "delivery"
                          ? "bg-[#C81E1E] text-white shadow-xs"
                          : "text-stone-600 hover:text-[#1C1917]"
                      }`}
                    >
                      <Bike className="h-3.5 w-3.5" />
                      Buea Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillmentMode("pickup")}
                      className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all ${
                        fulfillmentMode === "pickup"
                          ? "bg-[#C81E1E] text-white shadow-xs"
                          : "text-stone-600 hover:text-[#1C1917]"
                      }`}
                    >
                      <Store className="h-3.5 w-3.5" />
                      Malingo Pickup
                    </button>
                  </div>

                  {fulfillmentMode === "delivery" && (
                    <div className="space-y-3 rounded-2xl border border-stone-200/80 bg-[#FFFBF5] p-3.5">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                          Delivery Zone
                        </label>
                        <select
                          value={deliveryZoneId}
                          onChange={(e) => setDeliveryZoneId(e.target.value)}
                          className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-[#1C1917] focus:border-[#C81E1E] focus:outline-none"
                        >
                          {DELIVERY_ZONES.map((zone) => (
                            <option key={zone.id} value={zone.id}>
                              {zone.label} (+{formatXaf(zone.feeXaf)} ·{" "}
                              {zone.eta})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                          Hostel / Street / Landmark *
                        </label>
                        <input
                          type="text"
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="e.g. UB Main Gate, Mayor St, or Malingo Junction"
                          className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#C81E1E] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Elvis Tabi"
                        className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#C81E1E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6XX XXX XXX"
                        className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#C81E1E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                        Order Date
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-[#1C1917] focus:border-[#C81E1E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                        Preferred Time
                      </label>
                      <select
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-[#1C1917] focus:border-[#C81E1E] focus:outline-none"
                      >
                        <option value="ASAP (20–25 mins)">
                          ASAP (20–25 mins)
                        </option>
                        <option value="12:30 PM (Lunch)">12:30 PM (Lunch)</option>
                        <option value="2:00 PM">2:00 PM</option>
                        <option value="5:30 PM">5:30 PM</option>
                        <option value="7:30 PM (Dinner)">
                          7:30 PM (Dinner)
                        </option>
                        <option value="9:00 PM (Late Night)">
                          9:00 PM (Late Night)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-600">
                      Email (Optional) &amp; Spice Notes
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="Email for receipt (optional)"
                      className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#C81E1E] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Extra garlic sauce, no pepper, call at gate..."
                      className="mt-2 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#C81E1E] focus:outline-none"
                    />
                  </div>

                  {/* Totals */}
                  <div className="space-y-1.5 border-t border-stone-100 pt-3 text-xs">
                    <div className="flex justify-between text-stone-600">
                      <span>Items Subtotal</span>
                      <span className="font-semibold text-[#1C1917]">
                        {formatXaf(itemsSubtotalXaf)}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>
                        {fulfillmentMode === "delivery"
                          ? "Rider Delivery Fee"
                          : "Malingo Counter Pickup"}
                      </span>
                      <span className="font-semibold text-[#1C1917]">
                        {deliveryFeeXaf > 0 ? formatXaf(deliveryFeeXaf) : "Free"}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-stone-100 pt-2 text-base font-black text-[#1C1917]">
                      <span>Total</span>
                      <span className="font-display text-[#C81E1E]">
                        {formatXaf(grandTotalXaf)}
                      </span>
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || cartLines.length === 0}
                    className="w-full cursor-pointer rounded-xl bg-[#C81E1E] px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-[#C81E1E]/25 transition-all hover:bg-[#9F1616] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {submitting
                      ? "Sending Order to Kitchen..."
                      : `Place Express Order · ${formatXaf(grandTotalXaf)}`}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
