"use client";

import { useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Flame,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Wine,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  formatXaf,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  record_kind: string;
  status: string;
  total_xaf: number;
  summary: string;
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

export default function MenuAndBooking() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("grills");
  const [bookingMode, setBookingMode] = useState<"order" | "vip_booth">("order");
  const [cart, setCart] = useState<Record<string, number>>({
    "grill-platinum-platter": 1,
    "cocktail-sata-sunset": 2,
  });
  const [selectedBoothId, setSelectedBoothId] = useState<string>(
    "booth-birthday-royalty"
  );

  // Shared form fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayIso);
  const [scheduledTime, setScheduledTime] = useState("21:00");
  const [guestCount, setGuestCount] = useState(4);
  const [serviceMode, setServiceMode] = useState<
    "lounge_table" | "vip_pickup" | "kumba_delivery"
  >("lounge_table");
  const [occasion, setOccasion] = useState("VIP Night Out");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const boothPackages = useMemo(
    () => MENU_ITEMS.filter((item) => item.recordKind === "vip_booth"),
    []
  );

  const cartLines = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        if (!item) return null;
        return { item, quantity, subtotal: item.priceXaf * quantity };
      })
      .filter(Boolean) as Array<{
      item: (typeof MENU_ITEMS)[number];
      quantity: number;
      subtotal: number;
    }>;
  }, [cart]);

  const orderTotalXaf = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.subtotal, 0),
    [cartLines]
  );

  const selectedBooth = useMemo(
    () => boothPackages.find((b) => b.id === selectedBoothId) ?? boothPackages[0],
    [boothPackages, selectedBoothId]
  );

  const activeTotalXaf =
    bookingMode === "vip_booth" ? selectedBooth?.priceXaf ?? 0 : orderTotalXaf;

  function adjustQty(itemId: string, delta: number) {
    setBookingMode("order");
    setCart((prev) => {
      const nextQty = Math.max(0, Math.min(20, (prev[itemId] ?? 0) + delta));
      const updated = { ...prev };
      if (nextQty === 0) {
        delete updated[itemId];
      } else {
        updated[itemId] = nextQty;
      }
      return updated;
    });
  }

  function handleSelectBooth(boothId: string) {
    setSelectedBoothId(boothId);
    setBookingMode("vip_booth");
    setActiveCategory("booths");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setConfirmation(null);

    if (bookingMode === "order" && cartLines.length === 0) {
      setErrorMsg(
        "Please add at least one grill platter, cocktail, or VIP bottle pack to your order."
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload =
        bookingMode === "order"
          ? {
              record_kind: "order" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              service_mode: serviceMode,
              guest_count: Number(guestCount),
              items: cartLines.map((l) => ({
                id: l.item.id,
                quantity: l.quantity,
              })),
              notes,
            }
          : {
              record_kind: "vip_booth" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              booth_id: selectedBoothId,
              occasion,
              guest_count: Number(guestCount),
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
          json.error || "Could not complete your reservation. Please try again."
        );
        return;
      }

      setConfirmation(json as BookingConfirmation);
    } catch {
      setErrorMsg(
        "Network error while submitting your booking. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  const activeCategoryMeta = MENU_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  return (
    <section
      id="menu"
      className="relative border-b border-white/10 bg-[#090B10] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-[#EAB308]">
              Interactive Menu &amp; VIP Packages
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Curate Your Night at Platinum.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#94A3B8]">
              Build a charcoal grill &amp; bottle pre-order for your table, or lock in a
              velvet VIP booth with sparkler presentation. All prices in XAF.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-white/15 bg-[#131722] p-1">
            <button
              type="button"
              onClick={() => setBookingMode("order")}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                bookingMode === "order"
                  ? "bg-[#EAB308] text-[#090B10]"
                  : "text-[#CBD5E1] hover:text-white"
              }`}
            >
              Grill &amp; Bottles
            </button>
            <button
              type="button"
              onClick={() => {
                setBookingMode("vip_booth");
                setActiveCategory("booths");
              }}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                bookingMode === "vip_booth"
                  ? "bg-[#EAB308] text-[#090B10]"
                  : "text-[#CBD5E1] hover:text-white"
              }`}
            >
              VIP Booths
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  if (cat.id === "booths") {
                    setBookingMode("vip_booth");
                  }
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "border-[#EAB308] bg-[#EAB308]/15 text-[#FACC15]"
                    : "border-white/10 bg-[#131722] text-[#CBD5E1] hover:border-white/25 hover:text-white"
                }`}
              >
                {cat.id === "grills" && <Flame className="h-3.5 w-3.5" />}
                {cat.id === "cocktails" && <Sparkles className="h-3.5 w-3.5" />}
                {cat.id === "bottles" && <Wine className="h-3.5 w-3.5" />}
                {cat.id === "booths" && <Crown className="h-3.5 w-3.5" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {activeCategoryMeta && (
          <p className="mt-4 text-xs text-[#94A3B8] sm:text-sm">
            {activeCategoryMeta.subtitle}
          </p>
        )}

        {/* Main Grid: Menu Items (Left) + Reservation Form (Right) */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {visibleItems.map((item) => {
              const isBooth = item.recordKind === "vip_booth";
              const qty = cart[item.id] ?? 0;
              const isSelectedBooth =
                isBooth &&
                bookingMode === "vip_booth" &&
                selectedBoothId === item.id;

              return (
                <div
                  key={item.id}
                  className={`group rounded-2xl border p-5 transition ${
                    isSelectedBooth || qty > 0
                      ? "border-[#EAB308]/60 bg-[#161C2B]"
                      : "border-white/10 bg-[#131722] hover:border-white/25"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-white">
                          {item.name}
                        </h3>
                        {item.badge && (
                          <span className="rounded-full bg-[#EAB308]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FACC15]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                        {item.description}
                      </p>
                      {item.serves && (
                        <p className="mt-2.5 text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                          Ideal for: <span className="text-[#CBD5E1]">{item.serves}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <span className="tabular-nums font-display text-lg font-extrabold text-[#FACC15]">
                        {formatXaf(item.priceXaf)}
                      </span>

                      {isBooth ? (
                        <button
                          type="button"
                          onClick={() => handleSelectBooth(item.id)}
                          className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                            isSelectedBooth
                              ? "bg-[#EAB308] text-[#090B10]"
                              : "border border-[#EAB308]/50 bg-[#090B10] text-[#FACC15] hover:bg-[#EAB308] hover:text-[#090B10]"
                          }`}
                        >
                          {isSelectedBooth ? "Selected Booth" : "Select Booth"}
                        </button>
                      ) : qty > 0 ? (
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/40 bg-[#090B10] px-2 py-1">
                          <button
                            type="button"
                            onClick={() => adjustQty(item.id, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums min-w-[1.5rem] text-center text-sm font-bold text-white">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => adjustQty(item.id, 1)}
                            aria-label={`Add one ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EAB308] text-[#090B10] transition hover:bg-[#FACC15]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => adjustQty(item.id, 1)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#090B10] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#EAB308] hover:text-[#FACC15]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add to Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Panel: Live Booking & Order Form */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#EAB308]/30 bg-[#131722] p-6 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EAB308]">
                    {bookingMode === "vip_booth"
                      ? "VIP Booth Reservation"
                      : "Grill & Bottle Order"}
                  </span>
                  <h3 className="font-display mt-1 text-xl font-extrabold text-white">
                    {bookingMode === "vip_booth"
                      ? "Lock In Your Booth"
                      : "Your Lounge Tray"}
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAB308]/15 text-[#EAB308]">
                  {bookingMode === "vip_booth" ? (
                    <Crown className="h-5 w-5" />
                  ) : (
                    <ShoppingBag className="h-5 w-5" />
                  )}
                </div>
              </div>

              {/* Selected Summary */}
              <div className="mt-4 rounded-2xl border border-white/10 bg-[#090B10]/80 p-4">
                {bookingMode === "vip_booth" ? (
                  <div>
                    <label
                      htmlFor="booth-select"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]"
                    >
                      Selected VIP Booth Package
                    </label>
                    <select
                      id="booth-select"
                      value={selectedBoothId}
                      onChange={(e) => setSelectedBoothId(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#131722] px-3 py-2.5 text-sm font-semibold text-white outline-none focus:border-[#EAB308]"
                    >
                      {boothPackages.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name} — {formatXaf(b.priceXaf)}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : cartLines.length === 0 ? (
                  <p className="py-2 text-center text-xs text-[#94A3B8]">
                    Your tray is empty. Add charcoal grills, cocktails, or VIP
                    bottles from the menu.
                  </p>
                ) : (
                  <ul className="space-y-2.5">
                    {cartLines.map(({ item, quantity, subtotal }) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="text-[#E2E8F0]">
                          <span className="font-bold text-[#FACC15]">
                            {quantity}x
                          </span>{" "}
                          {item.name}
                        </span>
                        <span className="tabular-nums shrink-0 font-semibold text-white">
                          {formatXaf(subtotal)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                    Estimated Total
                  </span>
                  <span className="tabular-nums font-display text-xl font-extrabold text-[#FACC15]">
                    {formatXaf(activeTotalXaf)}
                  </span>
                </div>
              </div>

              {confirmation ? (
                <div className="mt-5 rounded-2xl border border-[#EAB308]/50 bg-[#090B10] p-5">
                  <div className="flex items-center gap-2.5 text-[#FACC15]">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="font-display text-base font-bold">
                      Reservation Logged!
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#CBD5E1]">
                    Save your Platinum reference code to track status live below:
                  </p>
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-[#EAB308]/40 bg-[#131722] px-4 py-3">
                    <span className="font-mono text-base font-bold tracking-wider text-[#FACC15]">
                      {confirmation.reference_code}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyCode(confirmation.reference_code)}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#FACC15]" />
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
                  <div className="mt-3 space-y-1 text-xs text-[#94A3B8]">
                    <p>
                      <span className="text-white">Summary:</span>{" "}
                      {confirmation.summary}
                    </p>
                    <p>
                      <span className="text-white">Scheduled:</span>{" "}
                      {confirmation.scheduled_date} at{" "}
                      {confirmation.scheduled_time}
                    </p>
                    <p>
                      <span className="text-white">Total:</span>{" "}
                      {formatXaf(confirmation.total_xaf)}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAB308] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#090B10] transition hover:bg-[#FACC15]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Confirmation on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="text-xs font-medium text-[#94A3B8] underline hover:text-white"
                    >
                      Make another reservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-[#CBD5E1]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Ndi Elvis"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#CBD5E1]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6XX XXX XXX"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-[#CBD5E1]">
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#EAB308]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#CBD5E1]">
                        Arrival / Delivery Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#EAB308]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-[#CBD5E1]">
                        Guests
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={50}
                        required
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#EAB308]"
                      />
                    </div>

                    {bookingMode === "order" ? (
                      <div>
                        <label className="block text-xs font-medium text-[#CBD5E1]">
                          Service Type
                        </label>
                        <select
                          value={serviceMode}
                          onChange={(e) =>
                            setServiceMode(
                              e.target.value as
                                | "lounge_table"
                                | "vip_pickup"
                                | "kumba_delivery"
                            )
                          }
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#EAB308]"
                        >
                          <option value="lounge_table">Lounge Table Service</option>
                          <option value="vip_pickup">VIP Express Pickup</option>
                          <option value="kumba_delivery">
                            Kumba Night Delivery
                          </option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-medium text-[#CBD5E1]">
                          Occasion
                        </label>
                        <input
                          type="text"
                          required
                          value={occasion}
                          onChange={(e) => setOccasion(e.target.value)}
                          placeholder="Birthday, VIP Night Out..."
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#CBD5E1]">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-2.5 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#CBD5E1]">
                      Bottle Preference / DJ Shout-Out / Spice Level
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Extra pepper on the braised fish, birthday sparkler for Brenda at 11 PM..."
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090B10] px-3.5 py-2 text-sm text-white placeholder-[#64748B] outline-none focus:border-[#EAB308]"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EAB308] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#090B10] transition hover:bg-[#FACC15] disabled:opacity-60 gold-glow"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming with Platinum Host...
                      </>
                    ) : bookingMode === "vip_booth" ? (
                      "Confirm VIP Booth Reservation"
                    ) : (
                      "Place Grill & Bottle Order"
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
