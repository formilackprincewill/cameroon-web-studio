"use client";

import { useMemo, useState } from "react";
import {
  Bike,
  Check,
  CheckCircle2,
  Copy,
  Flame,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Users,
  Utensils,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  formatXaf,
  getMenuItemById,
} from "@/lib/menu";

type BookingMode = "takeaway" | "delivery" | "table";
type SeatingZone =
  | "Main Dining Hall"
  | "Chilled Bar Lounge"
  | "Outdoor Terrace";

interface BookingConfirmation {
  reference_code: string;
  booking_mode: BookingMode;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

const DELIVERY_FEE_XAF = 1000;

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function MenuAndBookingClient({
  onTrackCode,
}: {
  onTrackCode: (code: string) => void;
}) {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("chicken");
  const [cart, setCart] = useState<Record<string, number>>({
    "tfc-2pc-combo": 1,
    "drink-cold-lager": 1,
  });

  // Form State
  const [bookingMode, setBookingMode] = useState<BookingMode>("takeaway");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayDateString);
  const [scheduledTime, setScheduledTime] = useState("13:00");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [guestCount, setGuestCount] = useState(4);
  const [seatingZone, setSeatingZone] =
    useState<SeatingZone>("Main Dining Hall");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategory)!,
    [activeCategory]
  );

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = getMenuItemById(id);
        return item ? { item, quantity: qty } : null;
      })
      .filter(
        (entry): entry is { item: NonNullable<ReturnType<typeof getMenuItemById>>; quantity: number } =>
          entry !== null
      );
  }, [cart]);

  const totalItemCount = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.quantity, 0),
    [cartLines]
  );

  const itemsSubtotal = useMemo(
    () =>
      cartLines.reduce(
        (sum, line) => sum + line.item.priceXaf * line.quantity,
        0
      ),
    [cartLines]
  );

  const estimatedTotal =
    itemsSubtotal + (bookingMode === "delivery" ? DELIVERY_FEE_XAF : 0);

  function incrementItem(id: string) {
    setCart((prev) => ({ ...prev, [id]: Math.min(30, (prev[id] || 0) + 1) }));
  }

  function decrementItem(id: string) {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) - 1;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: nextQty };
    });
  }

  function clearCart() {
    setCart({});
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (bookingMode !== "table" && cartLines.length === 0) {
      setError(
        "Your order bag is empty. Please add at least one dish or drink from the menu above."
      );
      return;
    }

    setSubmitting(true);

    const itemsPayload = cartLines.map((line) => ({
      id: line.item.id,
      quantity: line.quantity,
    }));

    const payload =
      bookingMode === "table"
        ? {
            booking_mode: "table" as const,
            customer_name: customerName,
            customer_phone: customerPhone,
            customer_email: customerEmail,
            scheduled_date: scheduledDate,
            scheduled_time: scheduledTime,
            guest_count: guestCount,
            seating_zone: seatingZone,
            items: itemsPayload,
            notes,
          }
        : bookingMode === "delivery"
          ? {
              booking_mode: "delivery" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              delivery_address: deliveryAddress,
              items: itemsPayload,
              notes,
            }
          : {
              booking_mode: "takeaway" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              items: itemsPayload,
              notes,
            };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Please check your details and try again.");
      } else {
        setConfirmation(data);
        setCart({});
        setNotes("");
      }
    } catch {
      setError("Network error submitting your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* MENU SECTION */}
      <section id="menu" className="bg-[#FFFDF7] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Kitchen Showcase Banner */}
          <div className="mb-12 grid overflow-hidden rounded-3xl border border-stone-200 bg-[#18181B] text-white shadow-xl lg:grid-cols-12">
            <div className="relative min-h-[240px] lg:col-span-5">
              <img
                src="/images/kitchen.jpg"
                alt="Inside TFC Restaurant and Bar Kosala kitchen and charcoal grill"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181B]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#18181B]" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F59E0B]/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
                <Flame className="h-3.5 w-3.5" />
                Made Fresh at Pa Mbunda Junction
              </span>
              <h2 className="font-display mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Our Kosala Kitchen &amp; Bar Menu
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-300 sm:text-base">
                Tap <strong className="text-white">+ Add</strong> on any crispy
                chicken bucket, grilled fish platter, local specialty, or cold
                bar drink to build your live order cart. All prices are in{" "}
                <strong className="text-[#F59E0B]">CFA Francs (XAF)</strong>.
              </p>
            </div>
          </div>

          {/* 4 Category Tabs */}
          <div className="flex flex-wrap gap-2.5 border-b border-stone-200 pb-4">
            {MENU_CATEGORIES.map((category) => {
              const active = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                    active
                      ? "bg-[#B91C1C] text-white shadow-md shadow-[#B91C1C]/25"
                      : "border border-stone-300 bg-white text-stone-700 hover:border-[#B91C1C] hover:text-[#B91C1C]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm font-medium text-stone-600">
            {activeCategoryMeta.tagline}
          </p>

          {/* Menu Grid */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const qty = cart[item.id] || 0;
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                    qty > 0
                      ? "border-[#B91C1C] bg-amber-50/40 shadow-md shadow-[#B91C1C]/10"
                      : "border-stone-200 bg-white shadow-sm hover:border-[#F59E0B]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-extrabold leading-snug text-[#18181B]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 rounded-lg bg-[#FEF3C7] px-2.5 py-1 font-display text-sm font-extrabold text-[#92400E]">
                        {formatXaf(item.priceXaf)}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {item.badge && (
                        <span className="rounded-full bg-[#B91C1C]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#B91C1C]">
                          {item.badge}
                        </span>
                      )}
                      {item.spicy && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-orange-800">
                          <Flame className="h-3 w-3" />
                          Spicy
                        </span>
                      )}
                      {item.serves && (
                        <span className="text-[11px] font-medium text-stone-500">
                          Serves {item.serves}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-stone-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                    {qty > 0 ? (
                      <div className="flex w-full items-center justify-between">
                        <span className="text-xs font-bold text-[#B91C1C]">
                          Subtotal: {formatXaf(item.priceXaf * qty)}
                        </span>
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#B91C1C]/30 bg-white p-1">
                          <button
                            type="button"
                            onClick={() => decrementItem(item.id)}
                            aria-label={`Remove one ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-stone-100 text-[#18181B] transition hover:bg-[#B91C1C] hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[20px] text-center text-sm font-extrabold text-[#18181B]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => incrementItem(item.id)}
                            aria-label={`Add one more ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#B91C1C] text-white transition hover:bg-[#991B1B]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => incrementItem(item.id)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-stone-300 bg-[#FFFDF7] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#18181B] transition hover:border-[#B91C1C] hover:bg-[#B91C1C] hover:text-white"
                      >
                        <Plus className="h-4 w-4" />
                        Add to Order
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Live Cart Bar */}
          {totalItemCount > 0 && (
            <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#18181B] px-6 py-4 text-white shadow-xl sm:flex-row">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F59E0B] text-[#18181B]">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-extrabold">
                    {totalItemCount}{" "}
                    {totalItemCount === 1 ? "item" : "items"} in your TFC bag
                  </p>
                  <p className="text-xs text-stone-300">
                    Food &amp; Drinks Subtotal:{" "}
                    <strong className="text-[#F59E0B]">
                      {formatXaf(itemsSubtotal)}
                    </strong>
                  </p>
                </div>
              </div>
              <a
                href="#order-book"
                className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#991B1B]"
              >
                Complete Order / Book Table
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ONLINE ORDER & TABLE RESERVATION SECTION */}
      <section
        id="order-book"
        className="border-t border-stone-200 bg-white py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#B91C1C]">
              Instant Online Confirmation
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl">
              Place a Takeaway Order, Delivery, or Table Reservation
            </h2>
            <p className="mt-2 text-sm text-stone-600 sm:text-base">
              Choose how you want to enjoy TFC Kosala today. You&apos;ll receive
              an instant <span className="font-mono font-bold">TFC-2026-XXXX</span>{" "}
              tracking code right after submitting.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Left: Booking / Order Form */}
            <div className="lg:col-span-7">
              {confirmation ? (
                <div className="rounded-3xl border-2 border-emerald-500/40 bg-emerald-50/50 p-6 sm:p-8">
                  <div className="flex items-center gap-3 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8 shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest">
                        Confirmed &amp; Sent to TFC Kosala Kitchen
                      </p>
                      <h3 className="font-display text-2xl font-extrabold text-[#18181B]">
                        Thank You! Your Reference Code is Ready
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#18181B] p-5 text-white">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-stone-400">
                        Tracking Reference Code
                      </p>
                      <p className="font-mono text-2xl font-black text-[#F59E0B]">
                        {confirmation.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        void handleCopyCode(confirmation.reference_code)
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Code
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-5 space-y-2 rounded-2xl bg-white p-5 text-sm text-stone-700 ring-1 ring-stone-200">
                    <p>
                      <strong className="text-[#18181B]">Scheduled:</strong>{" "}
                      {confirmation.scheduled_date} at{" "}
                      {confirmation.scheduled_time}
                    </p>
                    <p>
                      <strong className="text-[#18181B]">Summary:</strong>{" "}
                      {confirmation.summary}
                    </p>
                    {confirmation.total_xaf > 0 && (
                      <p className="pt-1 font-display text-lg font-extrabold text-[#B91C1C]">
                        Total: {formatXaf(confirmation.total_xaf)}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        onTrackCode(confirmation.reference_code);
                        document
                          .getElementById("track")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#18181B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#B91C1C]"
                    >
                      Track Live Status
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-bold text-stone-700 transition hover:bg-stone-50"
                    >
                      Place Another Order
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-stone-200 bg-[#FFFDF7] p-6 shadow-sm sm:p-8"
                >
                  {/* Mode Selector */}
                  <div className="grid grid-cols-3 gap-2 rounded-2xl bg-stone-200/70 p-1.5">
                    {(
                      [
                        {
                          id: "takeaway",
                          label: "Takeaway",
                          icon: ShoppingBag,
                        },
                        { id: "delivery", label: "Delivery", icon: Bike },
                        { id: "table", label: "Book Table", icon: Utensils },
                      ] as const
                    ).map((mode) => {
                      const Icon = mode.icon;
                      const active = bookingMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setBookingMode(mode.id)}
                          className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                            active
                              ? "bg-[#B91C1C] text-white shadow"
                              : "text-stone-700 hover:bg-white/60"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>

                  {error && (
                    <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                      {error}
                    </div>
                  )}

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Ashu Clarisse"
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-[#18181B] outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6XX XXX XXX"
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-[#18181B] outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                      />
                    </div>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-[#18181B] outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-[#18181B] outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="optional@email.com"
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-[#18181B] outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                      />
                    </div>
                  </div>

                  {/* Mode-specific fields */}
                  {bookingMode === "delivery" && (
                    <div className="mt-4">
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                        Kumba Delivery Neighborhood / Landmark *
                      </label>
                      <input
                        type="text"
                        required
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="e.g. Kosala 3 near Pa Mbunda Junction, Fiango, Buea Road, Kumba Town..."
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-[#18181B] outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                      />
                      <p className="mt-1 text-xs text-stone-500">
                        Standard Kumba town bike dispatch fee:{" "}
                        {formatXaf(DELIVERY_FEE_XAF)}
                      </p>
                    </div>
                  )}

                  {bookingMode === "table" && (
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                          Number of Guests *
                        </label>
                        <div className="relative">
                          <Users className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                          <input
                            type="number"
                            min={1}
                            max={40}
                            required
                            value={guestCount}
                            onChange={(e) =>
                              setGuestCount(
                                Math.max(1, Number(e.target.value) || 1)
                              )
                            }
                            className="w-full rounded-xl border border-stone-300 bg-white py-3 pl-10 pr-4 text-sm text-[#18181B] outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                          Preferred Seating Area
                        </label>
                        <select
                          value={seatingZone}
                          onChange={(e) =>
                            setSeatingZone(e.target.value as SeatingZone)
                          }
                          className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-[#18181B] outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                        >
                          <option value="Main Dining Hall">
                            Main Dining Hall
                          </option>
                          <option value="Chilled Bar Lounge">
                            Chilled Bar Lounge
                          </option>
                          <option value="Outdoor Terrace">
                            Outdoor Terrace
                          </option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="mt-4">
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-stone-600">
                      Special Notes (Spice Level, Drink Brand, Seating)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Extra pepper sauce on the side, 33 Export chilled, birthday table near TV..."
                      className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-[#18181B] outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#B91C1C] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#B91C1C]/25 transition hover:bg-[#991B1B] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming with TFC Kosala...
                      </>
                    ) : bookingMode === "table" ? (
                      "Confirm Table Reservation"
                    ) : bookingMode === "delivery" ? (
                      `Place Delivery Order (${formatXaf(estimatedTotal)})`
                    ) : (
                      `Place Takeaway Order (${formatXaf(estimatedTotal)})`
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Live Order Cart Summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-stone-200 bg-[#18181B] p-6 text-white shadow-xl sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="h-5 w-5 text-[#F59E0B]" />
                    <h3 className="font-display text-lg font-extrabold">
                      Your Live Order Cart
                    </h3>
                  </div>
                  {cartLines.length > 0 && (
                    <button
                      type="button"
                      onClick={clearCart}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-stone-400 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear
                    </button>
                  )}
                </div>

                {cartLines.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-sm font-medium text-stone-300">
                      No dishes selected yet.
                    </p>
                    <p className="mt-1 text-xs text-stone-500">
                      {bookingMode === "table"
                        ? "You can reserve a table now and order when you arrive, or pre-order dishes from the menu above."
                        : "Add crispy chicken, grilled fish, or cold drinks from the menu above."}
                    </p>
                    <a
                      href="#menu"
                      className="mt-4 inline-flex rounded-full bg-[#F59E0B] px-5 py-2 text-xs font-bold text-[#18181B] transition hover:bg-amber-400"
                    >
                      Browse Menu
                    </a>
                  </div>
                ) : (
                  <>
                    <ul className="divide-y divide-white/10 py-2">
                      {cartLines.map(({ item, quantity }) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-3 py-3.5"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-bold text-white">
                              {item.name}
                            </p>
                            <p className="text-xs text-stone-400">
                              {formatXaf(item.priceXaf)} each
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => decrementItem(item.id)}
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#B91C1C]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-bold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => incrementItem(item.id)}
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B91C1C] text-white hover:bg-[#991B1B]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="w-24 text-right font-display text-sm font-bold text-[#F59E0B]">
                            {formatXaf(item.priceXaf * quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm">
                      <div className="flex justify-between text-stone-300">
                        <span>Items Subtotal</span>
                        <span>{formatXaf(itemsSubtotal)}</span>
                      </div>
                      {bookingMode === "delivery" && (
                        <div className="flex justify-between text-stone-300">
                          <span>Kumba Bike Delivery</span>
                          <span>{formatXaf(DELIVERY_FEE_XAF)}</span>
                        </div>
                      )}
                      <div className="flex justify-between border-t border-white/10 pt-3 font-display text-lg font-extrabold text-white">
                        <span>Estimated Total</span>
                        <span className="text-[#F59E0B]">
                          {formatXaf(estimatedTotal)}
                        </span>
                      </div>
                      <p className="pt-1 text-[11px] text-stone-400">
                        Pay easily in cash or MTN MoMo / Orange Money upon
                        pickup, delivery, or at your table.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
