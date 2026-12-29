"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  CalendarHeart,
  CheckCircle2,
  Clock,
  Flame,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatUsd,
  type MenuCategoryId,
} from "@/lib/catalog";

interface CartLine {
  id: string;
  quantity: number;
}

interface BookingConfirmation {
  reference_code: string;
  record_kind: "order" | "event";
  status: string;
  total_usd: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultDate(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function MenuAndOrderClient() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("charcoal-grills");
  const [cart, setCart] = useState<CartLine[]>([
    { id: "grilled-tilapia", quantity: 1 },
    { id: "ndole-royale", quantity: 1 },
  ]);

  // Booking form mode
  const [bookingMode, setBookingMode] = useState<"order" | "event">("order");
  const [serviceMode, setServiceMode] = useState<
    "takeout" | "dine_in" | "catering_pickup"
  >("takeout");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [eventGuestCount, setEventGuestCount] = useState<number>(60);
  const [eventType, setEventType] = useState<string>("Wedding Reception");
  const [eventLocation, setEventLocation] = useState<string>("Laurel, MD");

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>("18:30");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const visibleItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  const cartDetails = useMemo(() => {
    return cart
      .map((line) => {
        const item = MENU_ITEMS.find((m) => m.id === line.id);
        if (!item) return null;
        return {
          ...item,
          quantity: line.quantity,
          subtotalUsd: item.priceUsd * line.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart]);

  const cartTotalUsd = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.subtotalUsd, 0),
    [cartDetails]
  );

  const totalItemCount = useMemo(
    () => cart.reduce((sum, line) => sum + line.quantity, 0),
    [cart]
  );

  const eventEstimatedUsd = useMemo(() => {
    const base = 950;
    const extra = Math.max(0, eventGuestCount - 50) * 18;
    return base + extra;
  }, [eventGuestCount]);

  function addToCart(id: string) {
    const menuItem = MENU_ITEMS.find((m) => m.id === id);
    if (!menuItem) return;

    if (menuItem.recordKind === "event") {
      setBookingMode("event");
      document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setBookingMode("order");
    if (menuItem.category === "catering-trays") {
      setServiceMode("catering_pickup");
    }

    setCart((prev) => {
      const existing = prev.find((l) => l.id === id);
      if (existing) {
        return prev.map((l) =>
          l.id === id ? { ...l, quantity: Math.min(50, l.quantity + 1) } : l
        );
      }
      return [...prev, { id, quantity: 1 }];
    });
  }

  function updateQty(id: string, delta: number) {
    setCart((prev) =>
      prev
        .map((l) =>
          l.id === id ? { ...l, quantity: l.quantity + delta } : l
        )
        .filter((l) => l.quantity > 0)
    );
  }

  function getQtyInCart(id: string): number {
    return cart.find((l) => l.id === id)?.quantity ?? 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setConfirmation(null);

    if (bookingMode === "order" && cart.length === 0) {
      setErrorMsg("Please add at least one dish or catering tray to your cart.");
      return;
    }

    setSubmitting(true);
    try {
      const payload =
        bookingMode === "order"
          ? {
              record_kind: "order" as const,
              service_mode: serviceMode,
              guest_count: guestCount,
              items: cart,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
            }
          : {
              record_kind: "event" as const,
              package_id: "dmv-full-catering-package",
              event_type: eventType,
              event_location: eventLocation,
              guest_count: eventGuestCount,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(
          json.error || "Please double-check your details and try again."
        );
        return;
      }

      setConfirmation({
        reference_code: json.reference_code,
        record_kind: json.record_kind,
        status: json.status,
        total_usd: json.total_usd ?? json.total_xaf ?? 0,
        summary: json.summary,
        scheduled_date: json.scheduled_date,
        scheduled_time: json.scheduled_time,
        whatsapp_url: json.whatsapp_url,
      });

      if (bookingMode === "order") {
        setCart([]);
      }
      setNotes("");
    } catch {
      setErrorMsg(
        "Network error submitting your order. Please try again or call +1 (240) 543-4765."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="menu" className="bg-[#FAF7F2] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Catering Feature Banner */}
        <div className="mb-14 overflow-hidden rounded-3xl border border-[#1F1814]/10 bg-[#120E0C] text-[#FAF7F2] shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[260px] lg:col-span-5">
              <img
                src="/images/catering.jpg"
                alt="Afro Grill Laurel Maryland Cameroonian event catering banquet trays"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120E0C]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#120E0C]/70" />
              <div className="absolute bottom-4 left-4 rounded-full border border-[#D99B38]/40 bg-[#120E0C]/85 px-3.5 py-1.5 text-xs font-medium text-[#D99B38] backdrop-blur-sm">
                Fresh Daily · Laurel, MD Kitchen
              </div>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D99B38]">
                Menu &amp; Catering Trays
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-semibold leading-tight text-[#FAF7F2] sm:text-4xl">
                From Weeknight Charcoal Cravings to 300-Guest DMV Celebrations
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FAF7F2]/75 sm:text-base">
                Browse our signature charcoal-grilled fish, authentic Cameroonian
                classics, house-brewed drinks, and generous full-pan catering
                trays. Add items directly to your order below for hot pickup,
                Laurel table service, or DMV event catering.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs text-[#FAF7F2]/80">
                <span className="rounded-full border border-[#FAF7F2]/15 bg-[#1C1512] px-3.5 py-1.5">
                  All prices in USD ($)
                </span>
                <span className="rounded-full border border-[#FAF7F2]/15 bg-[#1C1512] px-3.5 py-1.5">
                  Live Charcoal Grill
                </span>
                <span className="rounded-full border border-[#FAF7F2]/15 bg-[#1C1512] px-3.5 py-1.5">
                  Instant Reference Tracking
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                    isActive
                      ? "bg-[#120E0C] text-[#FAF7F2] shadow-md ring-1 ring-[#D99B38]/40"
                      : "border border-[#1F1814]/15 bg-white text-[#1F1814] hover:border-[#C85A28]/50 hover:text-[#C85A28]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <a
            href="#order"
            className="inline-flex items-center gap-2 rounded-full border border-[#C85A28]/30 bg-[#C85A28]/10 px-4 py-2 text-xs font-semibold text-[#A5451B] transition-colors hover:bg-[#C85A28] hover:text-white"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              Cart ({totalItemCount}) · {formatUsd(cartTotalUsd)}
            </span>
          </a>
        </div>

        {activeCategoryMeta && (
          <p className="mb-8 max-w-3xl text-sm text-[#6E6259]">
            {activeCategoryMeta.tagline}
          </p>
        )}

        {/* Menu Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const qty = getQtyInCart(item.id);
            const isEventPkg = item.recordKind === "event";
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1F1814]/10 bg-white p-6 shadow-sm transition-all hover:border-[#C85A28]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      {item.badge && (
                        <span className="mb-2 inline-block rounded-full bg-[#D99B38]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#8A5B12]">
                          {item.badge}
                        </span>
                      )}
                      <h3 className="font-editorial text-xl font-semibold text-[#120E0C]">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#C85A28]">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-xl bg-[#FAF7F2] px-3 py-1.5 text-base font-bold text-[#120E0C] ring-1 ring-[#1F1814]/10">
                      {formatUsd(item.priceUsd)}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#6E6259]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#1F1814]/8 pt-4">
                  <div className="flex items-center gap-2 text-xs text-[#6E6259]">
                    <span>{item.servingNote}</span>
                    {item.spicyLevel && item.spicyLevel > 0 ? (
                      <span
                        className="inline-flex items-center text-[#C85A28]"
                        title={`Spice level ${item.spicyLevel}/3`}
                      >
                        {Array.from({ length: item.spicyLevel }).map((_, i) => (
                          <Flame key={i} className="h-3 w-3 fill-[#C85A28]" />
                        ))}
                      </span>
                    ) : null}
                  </div>

                  {isEventPkg ? (
                    <button
                      type="button"
                      onClick={() => addToCart(item.id)}
                      className="rounded-full bg-[#120E0C] px-4 py-2 text-xs font-semibold text-[#D99B38] transition-colors hover:bg-[#C85A28] hover:text-white"
                    >
                      Configure Package
                    </button>
                  ) : qty > 0 ? (
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#C85A28]/30 bg-[#FAF7F2] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#120E0C] shadow-xs hover:bg-[#C85A28] hover:text-white"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[20px] text-center text-xs font-bold text-[#120E0C]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C85A28] text-white hover:bg-[#A5451B]"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => addToCart(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#C85A28] px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#A5451B]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Integrated Order & Reservation Panel */}
        <div
          id="order"
          className="mt-20 scroll-mt-24 rounded-3xl border border-[#1F1814]/12 bg-white p-6 shadow-lg sm:p-10"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#1F1814]/10 pb-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C85A28]">
                Direct Kitchen &amp; Catering Desk
              </span>
              <h2 className="font-editorial mt-1.5 text-3xl font-semibold text-[#120E0C]">
                Place Your Order or Reserve Event Catering
              </h2>
              <p className="mt-2 text-sm text-[#6E6259]">
                Submitted directly to our Laurel kitchen. Receive an instant{" "}
                <span className="font-semibold text-[#120E0C]">AFG-2026-XXXX</span>{" "}
                tracking code and optional WhatsApp confirmation.
              </p>
            </div>

            {/* Mode Switcher */}
            <div className="inline-flex rounded-full bg-[#F2ECE1] p-1">
              <button
                type="button"
                onClick={() => setBookingMode("order")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  bookingMode === "order"
                    ? "bg-[#120E0C] text-[#FAF7F2] shadow-sm"
                    : "text-[#6E6259] hover:text-[#120E0C]"
                }`}
              >
                <UtensilsCrossed className="h-3.5 w-3.5" />
                Takeout / Table / Trays
              </button>
              <button
                type="button"
                onClick={() => setBookingMode("event")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  bookingMode === "event"
                    ? "bg-[#120E0C] text-[#FAF7F2] shadow-sm"
                    : "text-[#6E6259] hover:text-[#120E0C]"
                }`}
              >
                <CalendarHeart className="h-3.5 w-3.5" />
                Full-Service Event
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Live Cart or Event Summary */}
            <div className="lg:col-span-5">
              {bookingMode === "order" ? (
                <div className="rounded-2xl border border-[#1F1814]/10 bg-[#FAF7F2] p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-editorial text-lg font-semibold text-[#120E0C]">
                      Your Order Bag
                    </h3>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#C85A28] ring-1 ring-[#C85A28]/20">
                      {totalItemCount} {totalItemCount === 1 ? "item" : "items"}
                    </span>
                  </div>

                  {cartDetails.length === 0 ? (
                    <div className="mt-6 rounded-xl border border-dashed border-[#1F1814]/15 bg-white/70 p-6 text-center">
                      <ShoppingBag className="mx-auto h-7 w-7 text-[#6E6259]/50" />
                      <p className="mt-2 text-sm font-medium text-[#120E0C]">
                        Your bag is currently empty
                      </p>
                      <p className="mt-1 text-xs text-[#6E6259]">
                        Add grilled tilapia, Ndolé, suya, or catering trays from
                        the menu above.
                      </p>
                    </div>
                  ) : (
                    <ul className="mt-5 divide-y divide-[#1F1814]/8">
                      {cartDetails.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-3 py-3.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#120E0C]">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#6E6259]">
                              {formatUsd(item.priceUsd)} each
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#1F1814]/15 bg-white text-[#120E0C] hover:border-[#C85A28]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-bold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full border border-[#1F1814]/15 bg-white text-[#120E0C] hover:border-[#C85A28]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <span className="ml-1 min-w-[46px] text-right text-sm font-bold text-[#120E0C]">
                              {formatUsd(item.subtotalUsd)}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, -item.quantity)}
                              className="text-[#6E6259]/60 hover:text-red-600"
                              aria-label="Remove item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 border-t border-[#1F1814]/12 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#6E6259]">
                        Estimated Total (USD)
                      </span>
                      <span className="font-editorial text-2xl font-bold text-[#120E0C]">
                        {formatUsd(cartTotalUsd)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-[#6E6259]">
                      Pay upon pickup/dining at 13400 Baltimore Ave, Laurel MD, or
                      confirm via Zelle/CashApp after booking.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#D99B38]/35 bg-[#120E0C] p-6 text-[#FAF7F2]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D99B38]/15 px-3 py-1 text-xs font-semibold text-[#D99B38]">
                    <CalendarHeart className="h-3.5 w-3.5" />
                    DMV Full-Service Catering
                  </span>
                  <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#FAF7F2]">
                    Wedding, Graduation &amp; Gala Package
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#FAF7F2]/75">
                    Includes 3 signature entrees (Ndolé, Poulet DG, Eru, Charcoal
                    Tilapia, or Beef Suya), 2 banquet sides, Foléré &amp; Ginger
                    coolers, chafing warmers, and DMV setup.
                  </p>

                  <div className="mt-5 space-y-2 rounded-xl bg-[#1C1512] p-4 text-xs">
                    <div className="flex justify-between text-[#FAF7F2]/75">
                      <span>Base Package (up to 50 guests)</span>
                      <span className="font-semibold text-[#FAF7F2]">$950</span>
                    </div>
                    <div className="flex justify-between text-[#FAF7F2]/75">
                      <span>Extra Guests ({Math.max(0, eventGuestCount - 50)} × $18)</span>
                      <span className="font-semibold text-[#FAF7F2]">
                        {formatUsd(Math.max(0, eventGuestCount - 50) * 18)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#FAF7F2]/10 pt-2 text-sm font-bold text-[#D99B38]">
                      <span>Estimated Package Total</span>
                      <span>{formatUsd(eventEstimatedUsd)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Order / Event Form */}
            <div className="lg:col-span-7">
              {confirmation ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                        Confirmed in Kitchen Queue
                      </p>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#120E0C]">
                        Reference Code: {confirmation.reference_code}
                      </h3>
                      <p className="mt-2 text-sm text-[#1F1814]/80">
                        {confirmation.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium text-[#120E0C]">
                        <span className="rounded-full bg-white px-3 py-1.5 ring-1 ring-emerald-200">
                          Date: {confirmation.scheduled_date} at{" "}
                          {confirmation.scheduled_time}
                        </span>
                        <span className="rounded-full bg-white px-3 py-1.5 ring-1 ring-emerald-200">
                          Total: {formatUsd(confirmation.total_usd)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#120E0C] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#C85A28]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D99B38]" />
                      Send Summary to WhatsApp
                    </a>
                    <a
                      href="#tracker"
                      className="inline-flex items-center gap-2 rounded-full border border-[#120E0C]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#120E0C] hover:border-[#C85A28]"
                    >
                      Track Live Status
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="rounded-full px-4 py-2.5 text-xs font-semibold text-[#6E6259] hover:text-[#120E0C]"
                    >
                      Place Another Order
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {bookingMode === "order" ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {(
                        [
                          { id: "takeout", label: "Takeout Pickup" },
                          { id: "dine_in", label: "Laurel Dine-In Table" },
                          { id: "catering_pickup", label: "Catering Tray Pickup" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setServiceMode(opt.id)}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                            serviceMode === opt.id
                              ? "border-[#C85A28] bg-[#C85A28]/10 text-[#A5451B]"
                              : "border-[#1F1814]/15 bg-[#FAF7F2]/60 text-[#6E6259] hover:border-[#C85A28]/40"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                          Event Type *
                        </label>
                        <select
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value)}
                          className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                        >
                          <option>Wedding Reception</option>
                          <option>Traditional Engagement (Knock Door)</option>
                          <option>Graduation Celebration</option>
                          <option>Corporate Luncheon / Gala</option>
                          <option>Birthday / Family Banquet</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                          Guest Count (20–600) *
                        </label>
                        <input
                          type="number"
                          min={20}
                          max={600}
                          required
                          value={eventGuestCount}
                          onChange={(e) =>
                            setEventGuestCount(Number(e.target.value) || 50)
                          }
                          className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                          DMV City / Venue *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g., Silver Spring, MD"
                          value={eventLocation}
                          onChange={(e) => setEventLocation(e.target.value)}
                          className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Nadine Mbarga"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                        Mobile / WhatsApp Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (240) 555-0192"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-[#120E0C]">
                        <Calendar className="h-3.5 w-3.5 text-[#C85A28]" />
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-[#120E0C]">
                        <Clock className="h-3.5 w-3.5 text-[#C85A28]" />
                        Preferred Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                      />
                    </div>
                    {bookingMode === "order" ? (
                      <div>
                        <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-[#120E0C]">
                          <Users className="h-3.5 w-3.5 text-[#C85A28]" />
                          Party Size
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={200}
                          value={guestCount}
                          onChange={(e) =>
                            setGuestCount(Number(e.target.value) || 2)
                          }
                          className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {bookingMode === "order" && (
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                        Email for Receipt (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#120E0C]">
                      Spice Level, Allergies, or Entree Preferences
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g., Extra habanero pepper sauce on the side, mild spice for Ndolé, bobolo instead of rice..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl border border-[#1F1814]/15 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#120E0C] focus:border-[#C85A28] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C85A28] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] shadow-md transition-all hover:bg-[#A5451B] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending to Afro Grill Kitchen...
                      </>
                    ) : bookingMode === "order" ? (
                      <>
                        Confirm Order · {formatUsd(cartTotalUsd)}
                      </>
                    ) : (
                      <>
                        Reserve Event Catering · {formatUsd(eventEstimatedUsd)}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
