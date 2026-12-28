"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  MapPin,
  Minus,
  Package,
  Plus,
  ShoppingBasket,
  Trash2,
  MessageCircle,
  Loader2,
  AlertCircle,
  Copy,
  Check,
} from "lucide-react";
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  DELIVERY_ZONES,
  type CatalogCategoryId,
  type DeliveryZoneId,
  formatXaf,
  getCatalogItemById,
  getDeliveryZoneById,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  total_xaf: number;
  items_subtotal_xaf: number;
  delivery_fee_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export default function CatalogOrderClient() {
  const [activeCategory, setActiveCategory] =
    useState<CatalogCategoryId>("seafood");
  const [cart, setCart] = useState<Record<string, number>>({
    "kfs-crayfish-1kg": 1,
    "kfs-palm-oil-5l": 1,
  });

  // Order form state
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryZone, setDeliveryZone] =
    useState<DeliveryZoneId>("kumba_delivery");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("10:00 AM – 1:00 PM");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const visibleItems = useMemo(
    () => CATALOG_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => CATALOG_CATEGORIES.find((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = getCatalogItemById(id);
        return item ? { item, quantity, subtotal: item.priceXaf * quantity } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [cart]);

  const itemsSubtotal = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.subtotal, 0),
    [cartLines]
  );

  const totalItemCount = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.quantity, 0),
    [cartLines]
  );

  const selectedZone = getDeliveryZoneById(deliveryZone);
  const grandTotal = itemsSubtotal + (cartLines.length > 0 ? selectedZone.feeXaf : 0);

  function addToCart(id: string) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setConfirmation(null);
    setErrorMsg(null);
  }

  function decrementCart(id: string) {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) - 1;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: nextQty };
    });
  }

  function removeFromCart(id: string) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Clipboard not available
    }
  }

  async function handleSubmitOrder(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (cartLines.length === 0) {
      setErrorMsg("Please add at least one provision item to your order cart.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          delivery_zone: deliveryZone,
          delivery_address: deliveryAddress,
          recipient_name: recipientName,
          recipient_phone: recipientPhone,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          notes,
          items: cartLines.map((line) => ({
            id: line.item.id,
            quantity: line.quantity,
          })),
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Could not submit your order. Please check all fields."
        );
        return;
      }

      setConfirmation({
        reference_code: payload.reference_code,
        total_xaf: payload.total_xaf,
        items_subtotal_xaf: payload.items_subtotal_xaf,
        delivery_fee_xaf: payload.delivery_fee_xaf,
        summary: payload.summary,
        scheduled_date: payload.scheduled_date,
        scheduled_time: payload.scheduled_time,
        whatsapp_url: payload.whatsapp_url,
      });

      // Reset cart and form fields for next order
      setCart({});
      setNotes("");
    } catch {
      setErrorMsg(
        "Network error while submitting your order. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="catalog" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
            Agro-Food &amp; Provision Catalog
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#1B4332] sm:text-4xl">
            Build Your Household, Catering, or Diaspora Order
          </h2>
          <p className="mt-3 text-base text-[#44403C]">
            Transparent XAF pricing straight from our Kumba depot. Add items to
            your basket, pick your Kumba, Buea, Limbe, or Douala dispatch
            corridor, and receive an instant tracking code.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {CATALOG_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#1B4332] text-[#FAF8F3] shadow-sm"
                    : "border border-[#E5DEC9] bg-white text-[#44403C] hover:border-[#1B4332]/40 hover:text-[#1B4332]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {activeCategoryMeta && (
          <p className="mt-4 text-sm text-[#78716C]">
            {activeCategoryMeta.description}
          </p>
        )}

        {/* Main 2-Column Layout: Catalog Grid + Sticky Cart & Checkout */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Catalog Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {visibleItems.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5DEC9] bg-white p-5 shadow-xs transition-all hover:border-[#1B4332]/35 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center gap-1 rounded-md bg-[#F2F7F4] px-2.5 py-1 text-[11px] font-medium text-[#1B4332]">
                        <MapPin className="h-3 w-3 text-[#D97706]" />
                        {item.origin}
                      </span>
                      {item.badge && (
                        <span className="rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309]">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial mt-3 text-lg font-semibold leading-snug text-[#1C1917]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#78716C]">
                      {item.unit}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#44403C]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F1ECE1] pt-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#78716C]">
                        Unit Price
                      </span>
                      <span className="text-lg font-bold text-[#1B4332]">
                        {formatXaf(item.priceXaf)}
                      </span>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addToCart(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B4332] px-4 py-2 text-xs font-semibold text-[#FAF8F3] transition-colors hover:bg-[#102A1F]"
                      >
                        <Plus className="h-3.5 w-3.5 text-[#F59E0B]" />
                        Add to Order
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-xl border border-[#1B4332]/25 bg-[#F2F7F4] p-1">
                        <button
                          type="button"
                          onClick={() => decrementCart(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#1B4332] shadow-xs hover:bg-[#E6F0EB]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[1.5rem] text-center text-sm font-bold text-[#1B4332]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1B4332] text-white hover:bg-[#102A1F]"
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

          {/* Sticky Live Order Cart & Delivery Request Form */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-lg shadow-[#1B4332]/5">
              <div className="flex items-center justify-between bg-[#1B4332] px-6 py-4 text-[#FAF8F3]">
                <div className="flex items-center gap-2.5">
                  <ShoppingBasket className="h-5 w-5 text-[#F59E0B]" />
                  <h3 className="font-editorial text-lg font-semibold">
                    Live Order Basket
                  </h3>
                </div>
                <span className="rounded-full bg-[#102A1F] px-3 py-1 text-xs font-semibold text-[#FEF3C7]">
                  {totalItemCount} {totalItemCount === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="p-6">
                {confirmation ? (
                  <div className="rounded-xl border border-[#1B4332]/25 bg-[#F2F7F4] p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#1B4332]" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
                          Order Confirmed &amp; Logged
                        </p>
                        <h4 className="font-editorial mt-1 text-xl font-semibold text-[#1C1917]">
                          Thank you! Your provisions request is queued.
                        </h4>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E5DEC9] bg-white px-4 py-3">
                      <div>
                        <span className="block text-[11px] uppercase tracking-wider text-[#78716C]">
                          Tracking Code
                        </span>
                        <span className="font-mono text-lg font-bold text-[#1B4332]">
                          {confirmation.reference_code}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyCode(confirmation.reference_code)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] px-3 py-1.5 text-xs font-medium text-[#44403C] hover:bg-[#FAF8F3]"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#1B4332]" />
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

                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-[#78716C]">Schedule</dt>
                        <dd className="font-medium text-[#1C1917]">
                          {confirmation.scheduled_date} ·{" "}
                          {confirmation.scheduled_time}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-[#78716C]">Total Payable</dt>
                        <dd className="font-bold text-[#1B4332]">
                          {formatXaf(confirmation.total_xaf)}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-col gap-2.5">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D97706] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B45309]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Receipt to WhatsApp Desk
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="rounded-xl border border-[#E5DEC9] bg-white px-4 py-2.5 text-xs font-semibold text-[#44403C] hover:bg-[#FAF8F3]"
                      >
                        Start Another Order
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Cart Items */}
                    {cartLines.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-[#E5DEC9] bg-[#FAF8F3] px-4 py-6 text-center">
                        <Package className="mx-auto h-8 w-8 text-[#78716C]/70" />
                        <p className="mt-2 text-sm font-medium text-[#1C1917]">
                          Your basket is empty
                        </p>
                        <p className="mt-1 text-xs text-[#78716C]">
                          Select crayfish, palm oil, family hampers, or bulk
                          sacks from the catalog.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {cartLines.map(({ item, quantity, subtotal }) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-[#F1ECE1] bg-[#FAF8F3] px-3.5 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-[#1C1917]">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#78716C]">
                                {quantity} &times; {formatXaf(item.priceXaf)}
                              </p>
                            </div>
                            <div className="flex items-center gap-2.5">
                              <span className="text-sm font-bold text-[#1B4332]">
                                {formatXaf(subtotal)}
                              </span>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="text-[#78716C] hover:text-red-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        ))}

                        <div className="space-y-1.5 border-t border-[#E5DEC9] pt-3 text-sm">
                          <div className="flex justify-between text-[#44403C]">
                            <span>Provisions Subtotal</span>
                            <span className="font-medium">
                              {formatXaf(itemsSubtotal)}
                            </span>
                          </div>
                          <div className="flex justify-between text-[#44403C]">
                            <span>Dispatch ({selectedZone.eta})</span>
                            <span className="font-medium">
                              {selectedZone.feeXaf === 0
                                ? "Free Pickup"
                                : formatXaf(selectedZone.feeXaf)}
                            </span>
                          </div>
                          <div className="flex justify-between border-t border-[#E5DEC9] pt-2 text-base font-bold text-[#1B4332]">
                            <span>Estimated Total</span>
                            <span>{formatXaf(grandTotal)}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Delivery Request Form */}
                    <form
                      onSubmit={handleSubmitOrder}
                      className="mt-6 space-y-4 border-t border-[#E5DEC9] pt-5"
                    >
                      <h4 className="font-editorial text-base font-semibold text-[#1C1917]">
                        Delivery &amp; Contact Details
                      </h4>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                            Your Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="e.g. Ndi Beatrice"
                            className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                            Phone / WhatsApp *
                          </label>
                          <input
                            type="tel"
                            required
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            placeholder="+237 6XX XXX XXX"
                            className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                          Email (Optional — for diaspora receipts)
                        </label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                          Delivery Corridor *
                        </label>
                        <select
                          value={deliveryZone}
                          onChange={(e) =>
                            setDeliveryZone(e.target.value as DeliveryZoneId)
                          }
                          className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                        >
                          {DELIVERY_ZONES.map((zone) => (
                            <option key={zone.id} value={zone.id}>
                              {zone.label} (
                              {zone.feeXaf === 0
                                ? "Free"
                                : formatXaf(zone.feeXaf)}
                              )
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                          Delivery Quarter / Agency / Landmark *
                        </label>
                        <input
                          type="text"
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="e.g. Fiango Junction, Molyko Buea, or Bonaberi Douala"
                          className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                        />
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                            Recipient Name (If Diaspora Gift)
                          </label>
                          <input
                            type="text"
                            value={recipientName}
                            onChange={(e) => setRecipientName(e.target.value)}
                            placeholder="Optional"
                            className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                            Recipient Phone
                          </label>
                          <input
                            type="tel"
                            value={recipientPhone}
                            onChange={(e) => setRecipientPhone(e.target.value)}
                            placeholder="Optional"
                            className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                            Preferred Date *
                          </label>
                          <input
                            type="date"
                            required
                            value={scheduledDate}
                            onChange={(e) => setScheduledDate(e.target.value)}
                            className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                            Time Window *
                          </label>
                          <select
                            value={scheduledTime}
                            onChange={(e) => setScheduledTime(e.target.value)}
                            className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                          >
                            <option value="8:00 AM – 10:00 AM">
                              8:00 AM – 10:00 AM
                            </option>
                            <option value="10:00 AM – 1:00 PM">
                              10:00 AM – 1:00 PM
                            </option>
                            <option value="1:00 PM – 4:00 PM">
                              1:00 PM – 4:00 PM
                            </option>
                            <option value="4:00 PM – 6:30 PM">
                              4:00 PM – 6:30 PM
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#44403C]">
                          Packing or Payment Notes (MoMo / Cash / Vacuum Seal)
                        </label>
                        <textarea
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="e.g. Please vacuum-seal the crayfish; paying via MTN MoMo."
                          className="w-full rounded-xl border border-[#E5DEC9] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#1C1917] outline-none focus:border-[#1B4332] focus:bg-white"
                        />
                      </div>

                      {errorMsg && (
                        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs text-red-800">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{errorMsg}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting || cartLines.length === 0}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D97706] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B45309] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting Order...
                          </>
                        ) : (
                          <>
                            Submit Order &amp; Get Tracking Code
                            {cartLines.length > 0 && (
                              <span className="ml-1 rounded-md bg-black/15 px-2 py-0.5 text-xs">
                                {formatXaf(grandTotal)}
                              </span>
                            )}
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
