"use client";

import { useState, useEffect, type FormEvent } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Mic2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import {
  DELIVERY_ZONES,
  LOUNGE_TABLES,
  MENU_ITEMS,
  formatXaf,
  getDefaultScheduleDate,
} from "@/lib/catalog";
import type { StudioRecord } from "@/lib/types";

export type EngineMode = "table" | "order";

interface ReserveAndOrderEngineProps {
  mode: EngineMode;
  onModeChange: (mode: EngineMode) => void;
  selectedTableId: string;
  onSelectTableId: (tableId: string) => void;
  cart: Record<string, number>;
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearCart: () => void;
  onRecordCreated?: (code: string) => void;
}

interface SubmissionSuccess {
  booking_code: string;
  record: StudioRecord;
  whatsapp_url: string;
}

const VIBE_OPTIONS = [
  "Karaoke Stage",
  "VR Gaming",
  "Board Games & Chill",
  "Birthday Setup",
] as const;

export default function ReserveAndOrderEngine({
  mode,
  onModeChange,
  selectedTableId,
  onSelectTableId,
  cart,
  onUpdateQty,
  onClearCart,
  onRecordCreated,
}: ReserveAndOrderEngineProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(() => getDefaultScheduleDate());
  const [scheduledTime, setScheduledTime] = useState("19:30");
  const [guestCount, setGuestCount] = useState(4);
  const [vibePreference, setVibePreference] =
    useState<(typeof VIBE_OPTIONS)[number]>("Karaoke Stage");

  const [fulfillmentType, setFulfillmentType] = useState<"pickup" | "delivery">(
    "pickup"
  );
  const [deliveryZoneId, setDeliveryZoneId] = useState("pickup-malingo");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  const selectedTable =
    LOUNGE_TABLES.find((t) => t.id === selectedTableId) ?? LOUNGE_TABLES[1];

  useEffect(() => {
    if (guestCount > selectedTable.maxGuests) {
      setGuestCount(selectedTable.maxGuests);
    }
  }, [selectedTable.maxGuests, guestCount]);

  useEffect(() => {
    if (fulfillmentType === "pickup") {
      setDeliveryZoneId("pickup-malingo");
    } else if (deliveryZoneId === "pickup-malingo") {
      setDeliveryZoneId("delivery-molyko");
    }
  }, [fulfillmentType, deliveryZoneId]);

  const cartEntries = MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map(
    (item) => ({
      item,
      qty: cart[item.id] ?? 0,
    })
  );

  const orderSubtotal = cartEntries.reduce(
    (sum, entry) => sum + entry.item.priceXaf * entry.qty,
    0
  );
  const activeZone =
    DELIVERY_ZONES.find((z) => z.id === deliveryZoneId) ?? DELIVERY_ZONES[0];
  const orderTotal = orderSubtotal + (cartEntries.length > 0 ? activeZone.feeXaf : 0);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccess(null);

    if (mode === "order" && cartEntries.length === 0) {
      setErrorMsg(
        "Please add at least one grill plate, local pot, or cocktail before submitting your order."
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload =
        mode === "table"
          ? {
              record_kind: "table" as const,
              offering_id: selectedTable.id,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              quantity_or_guests: guestCount,
              vibe_preference: vibePreference,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              notes,
            }
          : {
              record_kind: "order" as const,
              items: cartEntries.map(({ item, qty }) => ({
                id: item.id,
                qty,
              })),
              fulfillment_type: fulfillmentType,
              delivery_zone_id: deliveryZoneId,
              delivery_address: deliveryAddress,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              notes,
            };

      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to submit right now. Please try again.");
        return;
      }

      setSuccess({
        booking_code: data.booking_code,
        record: data.record,
        whatsapp_url: data.whatsapp_url,
      });

      if (mode === "order") {
        onClearCart();
      }
      onRecordCreated?.(data.booking_code);
    } catch {
      setErrorMsg(
        "Network error while contacting Klass Chill. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="reserve" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9933C]">
            <Sparkles className="h-3.5 w-3.5" />
            Instant Confirmation · Server-Verified XAF
          </p>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#F6F3EC] sm:text-5xl">
            Reserve Your Table or{" "}
            <span className="italic text-[#D9933C]">Order Fresh Off the Grill</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#C9C3B6] sm:text-base">
            Switch seamlessly between booking a VIP Karaoke / VR table and
            ordering charcoal grills, Ndolé, or cocktails for pickup or Buea
            delivery.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="mx-auto mt-9 flex max-w-xl rounded-full border border-[#F6F3EC]/15 bg-[#15221B] p-1.5">
          <button
            type="button"
            onClick={() => {
              onModeChange("table");
              setErrorMsg(null);
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-bold transition sm:text-sm ${
              mode === "table"
                ? "bg-[#D9933C] text-[#101914] shadow-lg"
                : "text-[#C9C3B6] hover:text-[#F6F3EC]"
            }`}
          >
            <Mic2 className="h-4 w-4" />
            VIP Karaoke &amp; Lounge Table
          </button>

          <button
            type="button"
            onClick={() => {
              onModeChange("order");
              setErrorMsg(null);
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-bold transition sm:text-sm ${
              mode === "order"
                ? "bg-[#D9933C] text-[#101914] shadow-lg"
                : "text-[#C9C3B6] hover:text-[#F6F3EC]"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Takeout / Delivery Order
            {cartEntries.length > 0 && (
              <span className="rounded-full bg-[#101914] px-2 py-0.5 text-[11px] font-bold text-[#D9933C]">
                {cartEntries.reduce((s, e) => s + e.qty, 0)}
              </span>
            )}
          </button>
        </div>

        {/* Main Form Card */}
        <div className="mt-8 rounded-3xl border border-[#D9933C]/30 bg-[#15221B]/95 p-6 shadow-2xl sm:p-8">
          {success ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1C3D2E] text-[#D9933C]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#D9933C]">
                Confirmed in Klass Chill System
              </p>
              <h3 className="font-editorial mt-2 text-3xl font-semibold text-[#F6F3EC]">
                {success.booking_code}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#C9C3B6]">
                Your{" "}
                {success.record.record_kind === "table"
                  ? "VIP lounge table reservation"
                  : "grill & cocktail order"}{" "}
                is logged for{" "}
                <strong className="text-[#F6F3EC]">
                  {success.record.customer_name}
                </strong>
                . Save your code to track live status below.
              </p>

              <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-[#F6F3EC]/10 bg-[#101914]/80 p-5 text-left text-sm">
                <div className="flex justify-between py-1.5">
                  <span className="text-[#C9C3B6]">Selection</span>
                  <span className="font-semibold text-[#F6F3EC]">
                    {success.record.selection_title}
                  </span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-[#C9C3B6]">Schedule</span>
                  <span className="font-semibold text-[#F6F3EC]">
                    {success.record.scheduled_date} · {success.record.scheduled_time}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#F6F3EC]/10 pt-2.5 mt-1.5">
                  <span className="text-[#C9C3B6]">Server-Verified Total</span>
                  <span className="text-base font-bold text-[#D9933C]">
                    {success.record.total_xaf === 0
                      ? "0 XAF Deposit"
                      : formatXaf(success.record.total_xaf)}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={success.whatsapp_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ember-glow inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#0B1D13] transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  1-Click Confirm on WhatsApp (+237 6 53 23 85 44)
                </a>

                <button
                  type="button"
                  onClick={() => setSuccess(null)}
                  className="rounded-full border border-[#F6F3EC]/20 px-6 py-3.5 text-sm font-semibold text-[#F6F3EC] transition hover:border-[#D9933C]"
                >
                  Make Another Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {mode === "table" ? (
                <>
                  {/* Table Tier Picker */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#E7AE62]">
                      1. Select Lounge / VIP Table Package
                    </label>
                    <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                      {LOUNGE_TABLES.map((tbl) => {
                        const active = tbl.id === selectedTable.id;
                        return (
                          <button
                            key={tbl.id}
                            type="button"
                            onClick={() => onSelectTableId(tbl.id)}
                            className={`rounded-2xl border p-4 text-left transition ${
                              active
                                ? "border-[#D9933C] bg-[#1C3D2E]/80"
                                : "border-[#F6F3EC]/12 bg-[#101914]/65 hover:border-[#D9933C]/45"
                            }`}
                          >
                            <p className="text-xs font-semibold text-[#D9933C]">
                              {tbl.guestsLabel}
                            </p>
                            <p className="mt-1 text-sm font-semibold text-[#F6F3EC]">
                              {tbl.name}
                            </p>
                            <p className="mt-2 text-sm font-bold text-[#E7AE62]">
                              {tbl.priceLabel}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Vibe + Guests */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                        Experience Focus
                      </label>
                      <select
                        value={vibePreference}
                        onChange={(e) =>
                          setVibePreference(
                            e.target.value as (typeof VIBE_OPTIONS)[number]
                          )
                        }
                        className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] outline-none focus:border-[#D9933C]"
                      >
                        {VIBE_OPTIONS.map((vibe) => (
                          <option key={vibe} value={vibe}>
                            {vibe}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                        Number of Guests (Max {selectedTable.maxGuests})
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={selectedTable.maxGuests}
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(
                            Math.max(
                              1,
                              Math.min(
                                selectedTable.maxGuests,
                                Number(e.target.value) || 1
                              )
                            )
                          )
                        }
                        className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] outline-none focus:border-[#D9933C]"
                        required
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Order Items Summary + Quick Add */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#E7AE62]">
                      1. Your Grill &amp; Cocktail Selection
                    </label>
                    {cartEntries.length === 0 ? (
                      <div className="mt-3 rounded-2xl border border-dashed border-[#D9933C]/40 bg-[#101914]/60 p-5">
                        <p className="text-sm text-[#C9C3B6]">
                          No items in your tray yet. Quick-add a bestseller below
                          or pick from the full menu above:
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {MENU_ITEMS.slice(0, 4).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#D9933C]/40 bg-[#1C3D2E]/60 px-3.5 py-1.5 text-xs font-semibold text-[#F6F3EC] hover:bg-[#D9933C] hover:text-[#101914]"
                            >
                              <Plus className="h-3 w-3" />
                              {item.name} ({formatXaf(item.priceXaf)})
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-3 space-y-2.5 rounded-2xl border border-[#F6F3EC]/12 bg-[#101914]/70 p-4">
                        {cartEntries.map(({ item, qty }) => (
                          <div
                            key={item.id}
                            className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F6F3EC]/8 pb-2.5 last:border-none last:pb-0"
                          >
                            <div>
                              <p className="text-sm font-semibold text-[#F6F3EC]">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#C9C3B6]">
                                {formatXaf(item.priceXaf)} each
                              </p>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F3EC]/15 bg-[#15221B] p-1">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, -1)}
                                  className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#1C3D2E]"
                                  aria-label={`Remove ${item.name}`}
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-5 text-center text-xs font-bold">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, 1)}
                                  className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D9933C] text-[#101914]"
                                  aria-label={`Add ${item.name}`}
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="min-w-20 text-right text-xs font-bold text-[#E7AE62]">
                                {formatXaf(item.priceXaf * qty)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Fulfillment Type & Buea Zone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                        Fulfillment Method
                      </label>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setFulfillmentType("pickup")}
                          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition ${
                            fulfillmentType === "pickup"
                              ? "border-[#D9933C] bg-[#1C3D2E] text-[#F6F3EC]"
                              : "border-[#F6F3EC]/15 bg-[#101914] text-[#C9C3B6]"
                          }`}
                        >
                          <ShoppingBag className="h-3.5 w-3.5 text-[#D9933C]" />
                          Pickup (Free)
                        </button>
                        <button
                          type="button"
                          onClick={() => setFulfillmentType("delivery")}
                          className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition ${
                            fulfillmentType === "delivery"
                              ? "border-[#D9933C] bg-[#1C3D2E] text-[#F6F3EC]"
                              : "border-[#F6F3EC]/15 bg-[#101914] text-[#C9C3B6]"
                          }`}
                        >
                          <Truck className="h-3.5 w-3.5 text-[#D9933C]" />
                          Buea Delivery
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                        Buea Zone / Pickup Point
                      </label>
                      <select
                        value={deliveryZoneId}
                        onChange={(e) => setDeliveryZoneId(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] outline-none focus:border-[#D9933C]"
                      >
                        {DELIVERY_ZONES.filter(
                          (z) => z.fulfillmentType === fulfillmentType
                        ).map((z) => (
                          <option key={z.id} value={z.id}>
                            {z.label} (
                            {z.feeXaf === 0 ? "Free" : `+${formatXaf(z.feeXaf)}`})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {fulfillmentType === "delivery" && (
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                        Delivery Street / Landmark in Buea
                      </label>
                      <input
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="e.g., Molyko UB Junction, opposite Mayor Street gate"
                        className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] placeholder:text-[#C9C3B6]/45 outline-none focus:border-[#D9933C]"
                        required
                      />
                    </div>
                  )}
                </>
              )}

              {/* Shared Schedule + Contact Fields */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                    <Calendar className="h-3.5 w-3.5 text-[#D9933C]" />
                    Date (Tue – Sun)
                  </label>
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] outline-none focus:border-[#D9933C]"
                    required
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                    <Clock className="h-3.5 w-3.5 text-[#D9933C]" />
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] outline-none focus:border-[#D9933C]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Brandon Eyong"
                    className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] placeholder:text-[#C9C3B6]/45 outline-none focus:border-[#D9933C]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                    WhatsApp / Phone *
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] placeholder:text-[#C9C3B6]/45 outline-none focus:border-[#D9933C]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] placeholder:text-[#C9C3B6]/45 outline-none focus:border-[#D9933C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#C9C3B6]">
                  Special Notes (Spice Level, Karaoke Song, Birthday Cake)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional instructions for our grill chef or lounge host..."
                  className="mt-2 w-full rounded-xl border border-[#F6F3EC]/15 bg-[#101914] px-4 py-3 text-sm text-[#F6F3EC] placeholder:text-[#C9C3B6]/45 outline-none focus:border-[#D9933C]"
                />
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
                  {errorMsg}
                </div>
              )}

              {/* Footer Total + Submit */}
              <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F6F3EC]/10 pt-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#C9C3B6]">
                    {mode === "table"
                      ? "Table Credit / Deposit"
                      : "Estimated Total (incl. delivery)"}
                  </p>
                  <p className="mt-0.5 text-2xl font-bold text-[#D9933C]">
                    {mode === "table"
                      ? selectedTable.priceLabel
                      : formatXaf(orderTotal)}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="ember-glow inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D9933C] px-8 py-4 text-sm font-bold text-[#101914] transition hover:bg-[#E7AE62] disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Confirming with Klass Chill...
                    </>
                  ) : mode === "table" ? (
                    "Confirm VIP Table Reservation"
                  ) : (
                    "Submit Grill & Cocktail Order"
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
