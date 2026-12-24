"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import {
  EVENT_PACKAGES,
  formatXaf,
  MENU_ITEMS,
  ORDER_MENU_ITEMS,
  WHATSAPP_DISPLAY,
} from "@/lib/catalog";

type ActiveMode = "order" | "event";
type ServiceMode = "takeaway" | "garden_table" | "delivery";

interface BookingConfirmation {
  reference_code: string;
  record_kind: ActiveMode;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

const EVENT_TYPES = [
  "Birthday Celebration",
  "Wedding / Traditional Reception",
  "Corporate Luncheon",
  "Family Reunion & Dinner",
  "Anniversary Al Fresco",
  "Community / Church Banquet",
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function GardenExperienceClient() {
  const [activeMode, setActiveMode] = useState<ActiveMode>("order");
  const [cart, setCart] = useState<Record<string, number>>({
    "jollof-grilled-chicken": 1,
  });

  // Order form state
  const [serviceMode, setServiceMode] = useState<ServiceMode>("garden_table");
  const [orderName, setOrderName] = useState("");
  const [orderPhone, setOrderPhone] = useState("");
  const [orderEmail, setOrderEmail] = useState("");
  const [orderDate, setOrderDate] = useState(() => getTodayIso());
  const [orderTime, setOrderTime] = useState("13:00");
  const [orderGuests, setOrderGuests] = useState(2);
  const [orderNotes, setOrderNotes] = useState("");

  // Event form state
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventName, setEventName] = useState("");
  const [eventPhone, setEventPhone] = useState("");
  const [eventEmail, setEventEmail] = useState("");
  const [eventDate, setEventDate] = useState(() => getTodayIso());
  const [eventTime, setEventTime] = useState("17:00");
  const [eventGuests, setEventGuests] = useState(40);
  const [eventNotes, setEventNotes] = useState("");

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const cartLines = useMemo(() => {
    return ORDER_MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map(
      (item) => ({
        item,
        quantity: cart[item.id] ?? 0,
        subtotal: item.priceXaf * (cart[item.id] ?? 0),
      })
    );
  }, [cart]);

  const cartTotalCount = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.quantity, 0),
    [cartLines]
  );

  const cartTotalXaf = useMemo(
    () => cartLines.reduce((sum, l) => sum + l.subtotal, 0),
    [cartLines]
  );

  const eventPkg = EVENT_PACKAGES[0];
  const eventTotalXaf = useMemo(() => {
    const extra = Math.max(0, eventGuests - 40);
    return eventPkg.priceXaf + extra * 3000;
  }, [eventGuests, eventPkg.priceXaf]);

  function updateQty(id: string, delta: number) {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      const copy = { ...prev };
      if (next === 0) {
        delete copy[id];
      } else {
        copy[id] = next;
      }
      return copy;
    });
    setActiveMode("order");
    setError(null);
  }

  function selectEventPackage() {
    setActiveMode("event");
    setError(null);
    const el = document.getElementById("order");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (activeMode === "order" && cartLines.length === 0) {
      setError("Please add at least one dish from the menu above.");
      return;
    }

    setSubmitting(true);
    try {
      const payload =
        activeMode === "order"
          ? {
              record_kind: "order" as const,
              customer_name: orderName,
              customer_phone: orderPhone,
              customer_email: orderEmail,
              service_mode: serviceMode,
              scheduled_date: orderDate,
              scheduled_time: orderTime,
              guest_count: Number(orderGuests) || 2,
              items: cartLines.map((l) => ({
                id: l.item.id,
                quantity: l.quantity,
              })),
              notes: orderNotes,
            }
          : {
              record_kind: "event" as const,
              customer_name: eventName,
              customer_phone: eventPhone,
              customer_email: eventEmail,
              package_id: eventPkg.id,
              event_type: eventType,
              scheduled_date: eventDate,
              scheduled_time: eventTime,
              guest_count: Number(eventGuests) || 40,
              notes: eventNotes,
            };

      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your booking. Please try again.");
        return;
      }

      setConfirmation(data as BookingConfirmation);
    } catch {
      setError("Network error while connecting to Garden Park. Please retry.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <>
      {/* MENU & CART SHOWCASE */}
      <section id="menu" className="bg-[#F2EDE2]/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C67A2E]">
                Kitchen &amp; Open-Flame Grill
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#1A3B2B] sm:text-4xl">
                Authentic Plates &amp; Lantern-Lit Al Fresco Platters
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C5851] sm:text-base">
                Every dish is cooked fresh in Kumba Town using local spices,
                wood charcoal, and seasonal market harvests. Tap to add dishes
                to your takeaway or garden table order — prices are transparent
                and server-verified in XAF.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1A3B2B] px-3.5 py-1.5 text-xs font-semibold text-[#FAF8F3]">
                  <Flame className="h-3.5 w-3.5 text-[#F7E8D4]" />
                  Starting from 3,000 XAF
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1A3B2B]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1A3B2B]">
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#C67A2E]" />
                  Breakfast · Lunch · Dinner
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-[#1A3B2B]/10">
                <img
                  src="/images/alfresco-evening.jpg"
                  alt="Lantern-lit al fresco evening dining at Garden Park Restaurant Kumba"
                  className="h-72 w-full object-cover sm:h-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11281D]/85 via-[#11281D]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-[#FAF8F3]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7E8D4]">
                      Evening Courtyard Experience
                    </p>
                    <p className="font-display mt-1 text-xl font-semibold">
                      Open Until 11:00 PM Every Night
                    </p>
                  </div>
                  <a
                    href="#order"
                    className="shrink-0 rounded-full bg-[#C67A2E] px-4 py-2 text-xs font-semibold text-[#FAF8F3] hover:bg-[#A5611E]"
                  >
                    Reserve Table
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Grid */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MENU_ITEMS.map((item) => {
              const qty = cart[item.id] ?? 0;
              const isEvent = item.recordKind === "event";

              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-3xl border p-6 transition-all ${
                    isEvent
                      ? "border-[#C67A2E]/40 bg-[#1A3B2B] text-[#FAF8F3] shadow-lg"
                      : qty > 0
                        ? "border-[#C67A2E] bg-white shadow-md ring-1 ring-[#C67A2E]/30"
                        : "border-[#1A3B2B]/10 bg-white shadow-sm hover:border-[#1A3B2B]/25"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                          isEvent
                            ? "bg-[#C67A2E] text-[#FAF8F3]"
                            : "bg-[#F7E8D4] text-[#A5611E]"
                        }`}
                      >
                        {isEvent && <Sparkles className="h-3 w-3" />}
                        {item.tag}
                      </span>
                      <span
                        className={`font-display text-lg font-bold ${
                          isEvent ? "text-[#F7E8D4]" : "text-[#1A3B2B]"
                        }`}
                      >
                        {formatXaf(item.priceXaf)}
                      </span>
                    </div>

                    <h3
                      className={`font-display mt-4 text-xl font-semibold leading-snug ${
                        isEvent ? "text-[#FAF8F3]" : "text-[#1A3B2B]"
                      }`}
                    >
                      {item.name}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        isEvent ? "text-[#F7E8D4]/80" : "text-[#C67A2E]"
                      }`}
                    >
                      {item.servingNote}
                    </p>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isEvent ? "text-[#FAF8F3]/80" : "text-[#5C5851]"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-current/10 pt-4">
                    {isEvent ? (
                      <button
                        type="button"
                        onClick={selectEventPackage}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C67A2E] px-5 py-2.5 text-sm font-semibold text-[#FAF8F3] transition-colors hover:bg-[#A5611E]"
                      >
                        <Sparkles className="h-4 w-4" />
                        Configure Garden Event
                      </button>
                    ) : qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1A3B2B]/20 bg-[#FAF8F3] px-5 py-2.5 text-sm font-semibold text-[#1A3B2B] transition-colors hover:bg-[#1A3B2B] hover:text-[#FAF8F3]"
                      >
                        <Plus className="h-4 w-4" />
                        Add to Order
                      </button>
                    ) : (
                      <div className="flex items-center justify-between rounded-full bg-[#1A3B2B] px-2 py-1.5 text-[#FAF8F3]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F3]/15 transition-colors hover:bg-[#FAF8F3]/25"
                          aria-label={`Remove one ${item.name}`}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="text-sm font-semibold">
                          {qty} in order · {formatXaf(item.priceXaf * qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C67A2E] transition-colors hover:bg-[#A5611E]"
                          aria-label={`Add one more ${item.name}`}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Live Cart Bar */}
          {cartTotalCount > 0 && (
            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-[#1A3B2B] px-6 py-4 text-[#FAF8F3] shadow-lg sm:flex-row">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C67A2E] text-[#FAF8F3]">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    {cartTotalCount} {cartTotalCount === 1 ? "item" : "items"} selected for your order
                  </p>
                  <p className="text-xs text-[#F7E8D4]">
                    Server-verified total: {formatXaf(cartTotalXaf)}
                  </p>
                </div>
              </div>
              <a
                href="#order"
                onClick={() => setActiveMode("order")}
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F3] px-5 py-2.5 text-sm font-semibold text-[#1A3B2B] transition-colors hover:bg-[#F7E8D4]"
              >
                Complete Order Below
              </a>
            </div>
          )}
        </div>
      </section>

      {/* DUAL-MODE ORDER & EVENT ENGINE */}
      <section id="order" className="bg-[#FAF8F3] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C67A2E]">
              Instant Confirmation &amp; WhatsApp Sync
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#1A3B2B] sm:text-4xl">
              Place Your Dining Order or Book a Garden Event
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5C5851] sm:text-base">
              Choose takeaway, reserve an al-fresco garden table, or schedule a
              catered celebration. You will receive an instant{" "}
              <span className="font-semibold text-[#1A3B2B]">GPR-2026</span>{" "}
              tracking reference and 1-click WhatsApp confirmation.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="mx-auto mt-8 grid max-w-xl grid-cols-2 rounded-full border border-[#1A3B2B]/15 bg-white p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => {
                setActiveMode("order");
                setConfirmation(null);
                setError(null);
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-all sm:text-sm ${
                activeMode === "order"
                  ? "bg-[#1A3B2B] text-[#FAF8F3] shadow-sm"
                  : "text-[#1D1B18]/75 hover:text-[#1A3B2B]"
              }`}
            >
              <UtensilsCrossed className="h-4 w-4" />
              Takeaway &amp; Garden Table
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveMode("event");
                setConfirmation(null);
                setError(null);
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold transition-all sm:text-sm ${
                activeMode === "event"
                  ? "bg-[#1A3B2B] text-[#FAF8F3] shadow-sm"
                  : "text-[#1D1B18]/75 hover:text-[#1A3B2B]"
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Garden Event &amp; Catering
            </button>
          </div>

          <div className="mt-8 rounded-3xl border border-[#1A3B2B]/12 bg-white p-6 shadow-lg shadow-[#1A3B2B]/5 sm:p-10">
            {confirmation ? (
              <div className="space-y-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1A3B2B] text-[#F7E8D4]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C67A2E]">
                    {confirmation.record_kind === "event"
                      ? "Garden Event Request Logged"
                      : "Order & Table Request Logged"}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#1A3B2B] sm:text-3xl">
                    Reference: {confirmation.reference_code}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C5851]">
                    Save this reference code to track your status live below.
                  </p>
                </div>

                <div className="mx-auto max-w-lg rounded-2xl border border-[#1A3B2B]/10 bg-[#FAF8F3] p-5 text-left text-sm">
                  <div className="flex items-center justify-between border-b border-[#1A3B2B]/10 pb-3">
                    <span className="text-[#5C5851]">Reference Code</span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(confirmation.reference_code)}
                      className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#1A3B2B] hover:text-[#C67A2E]"
                    >
                      {confirmation.reference_code}
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#5C5851]">Scheduled</span>
                      <span className="font-medium text-[#1D1B18]">
                        {confirmation.scheduled_date} at{" "}
                        {confirmation.scheduled_time}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#5C5851]">Summary</span>
                      <span className="text-right font-medium text-[#1D1B18]">
                        {confirmation.summary}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-[#1A3B2B]/10 pt-2">
                      <span className="font-semibold text-[#1A3B2B]">
                        Verified Total
                      </span>
                      <span className="font-display text-lg font-bold text-[#C67A2E]">
                        {formatXaf(confirmation.total_xaf)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={confirmation.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#1EB858]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirm on WhatsApp ({WHATSAPP_DISPLAY})
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="rounded-full border border-[#1A3B2B]/20 px-6 py-3.5 text-sm font-semibold text-[#1A3B2B] hover:bg-[#FAF8F3]"
                  >
                    Place Another Order
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {activeMode === "order" ? (
                  <>
                    {/* Service Mode Selector */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                        How would you like to dine?
                      </label>
                      <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {[
                          {
                            id: "garden_table" as const,
                            label: "Al Fresco Garden Table",
                            sub: "Dine beside Post Office",
                          },
                          {
                            id: "takeaway" as const,
                            label: "Takeaway Pickup",
                            sub: "Packed hot & ready",
                          },
                          {
                            id: "delivery" as const,
                            label: "Kumba Town Delivery",
                            sub: "Coordinated via WhatsApp",
                          },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setServiceMode(opt.id)}
                            className={`rounded-2xl border p-3.5 text-left transition-all ${
                              serviceMode === opt.id
                                ? "border-[#1A3B2B] bg-[#1A3B2B] text-[#FAF8F3]"
                                : "border-[#1A3B2B]/15 bg-[#FAF8F3] text-[#1D1B18] hover:border-[#C67A2E]"
                            }`}
                          >
                            <p className="text-sm font-semibold">{opt.label}</p>
                            <p
                              className={`mt-0.5 text-xs ${
                                serviceMode === opt.id
                                  ? "text-[#F7E8D4]"
                                  : "text-[#5C5851]"
                              }`}
                            >
                              {opt.sub}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Selected Items Summary */}
                    <div className="rounded-2xl border border-[#1A3B2B]/12 bg-[#FAF8F3] p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Selected Dishes ({cartTotalCount})
                        </p>
                        <a
                          href="#menu"
                          className="text-xs font-semibold text-[#C67A2E] underline underline-offset-4"
                        >
                          Edit Menu Items
                        </a>
                      </div>
                      {cartLines.length === 0 ? (
                        <p className="mt-2 text-sm text-[#5C5851]">
                          No dishes selected yet. Add dishes from the menu above
                          to calculate your XAF total.
                        </p>
                      ) : (
                        <ul className="mt-3 divide-y divide-[#1A3B2B]/10 text-sm">
                          {cartLines.map(({ item, quantity, subtotal }) => (
                            <li
                              key={item.id}
                              className="flex items-center justify-between py-2"
                            >
                              <span className="font-medium text-[#1D1B18]">
                                {quantity} × {item.name}
                              </span>
                              <span className="font-semibold text-[#1A3B2B]">
                                {formatXaf(subtotal)}
                              </span>
                            </li>
                          ))}
                          <li className="flex items-center justify-between pt-3">
                            <span className="font-semibold text-[#1A3B2B]">
                              Order Total
                            </span>
                            <span className="font-display text-xl font-bold text-[#C67A2E]">
                              {formatXaf(cartTotalXaf)}
                            </span>
                          </li>
                        </ul>
                      )}
                    </div>

                    {/* Customer & Timing Inputs */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={orderName}
                          onChange={(e) => setOrderName(e.target.value)}
                          placeholder="e.g. Ndi Emmanuel"
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          WhatsApp / Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={orderPhone}
                          onChange={(e) => setOrderPhone(e.target.value)}
                          placeholder="+237 6XX XX XX XX"
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          <Calendar className="h-3.5 w-3.5 text-[#C67A2E]" />
                          Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={orderDate}
                          onChange={(e) => setOrderDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                            <Clock className="h-3.5 w-3.5 text-[#C67A2E]" />
                            Time *
                          </label>
                          <input
                            type="time"
                            required
                            value={orderTime}
                            onChange={(e) => setOrderTime(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-3 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                            <Users className="h-3.5 w-3.5 text-[#C67A2E]" />
                            Guests
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={30}
                            value={orderGuests}
                            onChange={(e) =>
                              setOrderGuests(Number(e.target.value))
                            }
                            className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-3 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          value={orderEmail}
                          onChange={(e) => setOrderEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Spice Level / Seating Notes
                        </label>
                        <input
                          type="text"
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          placeholder="e.g. Extra pepper sauce, shaded garden corner"
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Event Package Banner */}
                    <div className="rounded-2xl bg-[#1A3B2B] p-5 text-[#FAF8F3]">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#C67A2E] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
                            <Sparkles className="h-3 w-3" />
                            Garden Event Package
                          </span>
                          <h3 className="font-display mt-2 text-xl font-semibold">
                            {eventPkg.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#F7E8D4]/85">
                            Includes courtyard lawn setup, full buffet for up to
                            40 guests, live grill station &amp; waitstaff. Extra
                            guests above 40 are 3,000 XAF each.
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-[#F7E8D4]/75">
                            Estimated Total
                          </p>
                          <p className="font-display text-2xl font-bold text-[#F7E8D4]">
                            {formatXaf(eventTotalXaf)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Event Occasion *
                        </label>
                        <select
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        >
                          {EVENT_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Expected Guests (10 – 300) *
                        </label>
                        <input
                          type="number"
                          min={10}
                          max={300}
                          required
                          value={eventGuests}
                          onChange={(e) =>
                            setEventGuests(Number(e.target.value))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Host Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={eventName}
                          onChange={(e) => setEventName(e.target.value)}
                          placeholder="e.g. Mrs. Enow Grace"
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          WhatsApp / Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={eventPhone}
                          onChange={(e) => setEventPhone(e.target.value)}
                          placeholder="+237 6XX XX XX XX"
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Event Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Start Time *
                        </label>
                        <input
                          type="time"
                          required
                          value={eventTime}
                          onChange={(e) => setEventTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          value={eventEmail}
                          onChange={(e) => setEventEmail(e.target.value)}
                          placeholder="host@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3B2B]">
                          Decor, Music &amp; Menu Preferences
                        </label>
                        <input
                          type="text"
                          value={eventNotes}
                          onChange={(e) => setEventNotes(e.target.value)}
                          placeholder="e.g. Live grill, white & gold garden tables, drinks"
                          className="mt-1.5 w-full rounded-xl border border-[#1A3B2B]/20 bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D1B18] focus:border-[#C67A2E] focus:outline-none"
                        />
                      </div>
                    </div>
                  </>
                )}

                {error && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {error}
                  </div>
                )}

                <div className="flex flex-col items-center justify-between gap-4 border-t border-[#1A3B2B]/10 pt-5 sm:flex-row">
                  <p className="text-xs text-[#5C5851]">
                    No online prepayment required · Pay at Garden Park or
                    confirm via Mobile Money on WhatsApp.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1A3B2B] px-8 py-3.5 text-sm font-semibold text-[#FAF8F3] shadow-md transition-all hover:bg-[#11281D] disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming...
                      </>
                    ) : activeMode === "order" ? (
                      <>
                        Confirm Order · {formatXaf(cartTotalXaf)}
                      </>
                    ) : (
                      <>
                        Reserve Garden Event · {formatXaf(eventTotalXaf)}
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
