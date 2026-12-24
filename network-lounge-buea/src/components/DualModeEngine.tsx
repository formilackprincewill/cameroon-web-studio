"use client";

import { useState, useEffect } from "react";
import {
  Bike,
  CheckCircle2,
  Copy,
  Flame,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Users,
} from "lucide-react";
import {
  BUSINESS_INFO,
  MENU_ITEMS,
  MOLYKO_NEIGHBORHOODS,
  VIP_TABLE_PACKAGES,
  formatXAF,
} from "@/lib/catalog";

interface DualModeEngineProps {
  activeTab: "order" | "table";
  onTabChange: (tab: "order" | "table") => void;
  cart: Record<string, number>;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onClearCart: () => void;
  selectedTableId: string;
  onSelectTableId: (tableId: string) => void;
  onTrackCode: (code: string) => void;
}

interface BookingConfirmation {
  booking_code: string;
  record: {
    booking_code: string;
    record_kind: "order" | "table";
    customer_name: string;
    customer_phone: string;
    selection_title: string;
    scheduled_date: string;
    scheduled_time: string;
    quantity_or_guests: number;
    total_xaf: number;
    status: string;
  };
  whatsappUrl: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function DualModeEngine({
  activeTab,
  onTabChange,
  cart,
  onIncrement,
  onDecrement,
  onClearCart,
  selectedTableId,
  onSelectTableId,
  onTrackCode,
}: DualModeEngineProps) {
  const [todayDate, setTodayDate] = useState("2026-05-15");

  useEffect(() => {
    setTodayDate(getTodayIso());
  }, []);

  // Shared fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!scheduledDate && todayDate) {
      setScheduledDate(todayDate);
    }
  }, [scheduledDate, todayDate]);

  // Order-specific fields
  const [fulfillmentMode, setFulfillmentMode] = useState<"delivery" | "takeout">(
    "delivery"
  );
  const [deliveryArea, setDeliveryArea] = useState<string>(
    MOLYKO_NEIGHBORHOODS[0]
  );
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [orderTime, setOrderTime] = useState("ASAP (30–45 min)");

  // Table-specific fields
  const [guests, setGuests] = useState(4);
  const [tableTime, setTableTime] = useState("20:00");
  const [occasion, setOccasion] = useState("Evening Lounge & Grill");

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const selectedTable =
    VIP_TABLE_PACKAGES.find((p) => p.id === selectedTableId) ??
    VIP_TABLE_PACKAGES[1];

  useEffect(() => {
    if (guests < selectedTable.minGuests || guests > selectedTable.maxGuests) {
      setGuests(
        Math.min(
          selectedTable.maxGuests,
          Math.max(selectedTable.minGuests, guests)
        )
      );
    }
  }, [selectedTable, guests]);

  const cartItems = MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map(
    (item) => ({
      item,
      quantity: cart[item.id] ?? 0,
    })
  );

  const orderTotalXaf = cartItems.reduce(
    (sum, entry) => sum + entry.item.priceXaf * entry.quantity,
    0
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (activeTab === "order" && cartItems.length === 0) {
      setError(
        "Please add at least one charcoal grill dish or cocktail to your tray before submitting."
      );
      return;
    }

    setSubmitting(true);
    try {
      const payload =
        activeTab === "order"
          ? {
              recordKind: "order" as const,
              customerName,
              customerPhone,
              customerEmail,
              fulfillmentMode,
              deliveryArea:
                fulfillmentMode === "delivery" ? deliveryArea : "",
              deliveryAddress:
                fulfillmentMode === "delivery" ? deliveryAddress : "",
              scheduledDate: scheduledDate || todayDate,
              scheduledTime: orderTime,
              items: cartItems.map((entry) => ({
                id: entry.item.id,
                quantity: entry.quantity,
              })),
              notes,
            }
          : {
              recordKind: "table" as const,
              customerName,
              customerPhone,
              customerEmail,
              tablePackageId: selectedTable.id,
              guests,
              scheduledDate: scheduledDate || todayDate,
              scheduledTime: tableTime,
              occasion,
              notes,
            };

      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not complete your request. Please check your details.");
        return;
      }

      setConfirmation(data as BookingConfirmation);
      if (activeTab === "order") {
        onClearCart();
      }
      setNotes("");
    } catch {
      setError(
        "Network error while contacting the kitchen. Please check your connection or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <section
      id="order"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[#D68838]/15 bg-[#141110]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#D68838] mb-3">
            <Flame className="w-3.5 h-3.5" />
            <span>Direct Kitchen & Concierge Engine</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F7F2EA] leading-tight">
            Order Charcoal Grill or{" "}
            <span className="italic text-[#D68838]">Book Your VIP Table</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C8BEB2]">
            Instant server-verified XAF totals, live booking code{" "}
            <span className="text-[#F7F2EA] font-semibold">NET-2026-XXXX</span>,
            and 1-click WhatsApp confirmation directly to Chief Street.
          </p>
        </div>

        {/* Dual-Mode Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-grid grid-cols-2 p-1.5 rounded-2xl bg-[#1B1715] border border-[#D68838]/25 w-full max-w-xl">
            <button
              type="button"
              onClick={() => {
                setConfirmation(null);
                setError(null);
                onTabChange("order");
              }}
              className={`flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === "order"
                  ? "bg-[#D68838] text-[#110F0E] shadow-lg shadow-[#D68838]/20"
                  : "text-[#C8BEB2] hover:text-[#F7F2EA]"
              }`}
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="truncate">Takeout / Molyko Delivery</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmation(null);
                setError(null);
                onTabChange("table");
              }}
              className={`flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === "table"
                  ? "bg-[#9E2A2B] text-[#F7F2EA] shadow-lg shadow-[#9E2A2B]/30"
                  : "text-[#C8BEB2] hover:text-[#F7F2EA]"
              }`}
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span className="truncate">VIP Lounge Table</span>
            </button>
          </div>
        </div>

        {confirmation ? (
          /* Success Confirmation Card */
          <div className="velvet-card rounded-3xl p-7 sm:p-10 max-w-2xl mx-auto border-[#D68838]/50">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#D68838]/20 border border-[#D68838]/50 flex items-center justify-center text-[#D68838] mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D68838]">
                {confirmation.record.record_kind === "order"
                  ? "Grill Order Logged With Kitchen"
                  : "VIP Lounge Table Request Logged"}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F2EA] mt-2">
                Thank You, {confirmation.record.customer_name}!
              </h3>

              {/* Booking Code Display */}
              <div className="mt-6 w-full rounded-2xl bg-[#110F0E] border border-[#D68838]/40 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="block text-[11px] uppercase tracking-widest text-[#C8BEB2]">
                    Your Live Tracking Code
                  </span>
                  <span className="font-mono text-2xl sm:text-3xl font-bold tracking-wider text-[#D68838]">
                    {confirmation.booking_code}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCode(confirmation.booking_code)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1B1715] hover:bg-[#241E1B] border border-[#D68838]/30 text-xs font-semibold text-[#F7F2EA] transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[#D68838]" />
                  <span>{copied ? "Copied!" : "Copy Code"}</span>
                </button>
              </div>

              {/* Summary Grid */}
              <dl className="mt-6 w-full grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-sm">
                <div className="rounded-xl bg-[#110F0E]/70 border border-[#D68838]/15 p-3.5">
                  <dt className="text-xs text-[#C8BEB2]">Selection</dt>
                  <dd className="font-semibold text-[#F7F2EA] mt-0.5">
                    {confirmation.record.selection_title}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#110F0E]/70 border border-[#D68838]/15 p-3.5">
                  <dt className="text-xs text-[#C8BEB2]">
                    {confirmation.record.record_kind === "order"
                      ? "Total Payable"
                      : "Bottle / Grill Credit"}
                  </dt>
                  <dd className="font-bold text-[#D68838] mt-0.5">
                    {formatXAF(confirmation.record.total_xaf)}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#110F0E]/70 border border-[#D68838]/15 p-3.5">
                  <dt className="text-xs text-[#C8BEB2]">Schedule</dt>
                  <dd className="font-semibold text-[#F7F2EA] mt-0.5">
                    {confirmation.record.scheduled_date} ·{" "}
                    {confirmation.record.scheduled_time}
                  </dd>
                </div>
                <div className="rounded-xl bg-[#110F0E]/70 border border-[#D68838]/15 p-3.5">
                  <dt className="text-xs text-[#C8BEB2]">
                    {confirmation.record.record_kind === "order"
                      ? "Items"
                      : "Party Size"}
                  </dt>
                  <dd className="font-semibold text-[#F7F2EA] mt-0.5">
                    {confirmation.record.quantity_or_guests}{" "}
                    {confirmation.record.record_kind === "order"
                      ? "item(s)"
                      : "guest(s)"}
                  </dd>
                </div>
              </dl>

              {/* 1-Click WhatsApp + Track Actions */}
              <div className="mt-7 w-full flex flex-col sm:flex-row gap-3">
                <a
                  href={confirmation.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#0B1410] font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Confirm via WhatsApp ({BUSINESS_INFO.whatsappDisplay})</span>
                </a>
                <button
                  type="button"
                  onClick={() => onTrackCode(confirmation.booking_code)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D68838]/15 hover:bg-[#D68838]/25 border border-[#D68838]/40 text-[#F7F2EA] font-semibold text-sm transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4 text-[#D68838]" />
                  <span>Track Live</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="mt-5 text-xs text-[#C8BEB2] hover:text-[#D68838] underline cursor-pointer"
              >
                Place another order or reserve another VIP table
              </button>
            </div>
          </div>
        ) : (
          /* Dual-Mode Form Card */
          <form
            onSubmit={handleSubmit}
            className="velvet-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left Side: Selection Builder */}
            <div className="lg:col-span-6 space-y-6">
              {activeTab === "order" ? (
                <>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#F7F2EA]">
                      1. Your Charcoal Grill & Bar Order
                    </h3>
                    <p className="text-xs text-[#C8BEB2] mt-1">
                      Adjust quantities below or quick-add our Chief Street favorites.
                    </p>
                  </div>

                  {cartItems.length === 0 ? (
                    <div className="rounded-2xl bg-[#110F0E] border border-[#D68838]/20 p-5 space-y-3">
                      <p className="text-sm text-[#C8BEB2]">
                        No items selected yet. Quick-add a bestseller right here:
                      </p>
                      <div className="grid grid-cols-1 gap-2.5">
                        {MENU_ITEMS.slice(0, 4).map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 rounded-xl bg-[#1B1715] px-3.5 py-2.5 border border-[#D68838]/15"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#F7F2EA] truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#D68838] font-medium">
                                {formatXAF(item.priceXaf)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onIncrement(item.id)}
                              className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D68838] text-[#110F0E] text-xs font-bold hover:bg-[#E7A55B] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[#110F0E] border border-[#D68838]/25 p-4 space-y-3">
                      <div className="divide-y divide-[#D68838]/10">
                        {cartItems.map(({ item, quantity }) => (
                          <div
                            key={item.id}
                            className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#F7F2EA] truncate">
                                {item.name}
                              </p>
                              <p className="text-xs text-[#C8BEB2]">
                                {formatXAF(item.priceXaf)} each
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => onDecrement(item.id)}
                                className="w-7 h-7 rounded-lg bg-[#1B1715] border border-[#D68838]/25 flex items-center justify-center text-[#F7F2EA] hover:border-[#D68838] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-5 text-center text-xs font-bold text-[#F7F2EA]">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onIncrement(item.id)}
                                className="w-7 h-7 rounded-lg bg-[#D68838] text-[#110F0E] flex items-center justify-center hover:bg-[#E7A55B] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="pt-3 border-t border-[#D68838]/20 flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-[#C8BEB2]">
                          Server-Verified Total
                        </span>
                        <span className="text-xl font-bold text-[#D68838]">
                          {formatXAF(orderTotalXaf)}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Fulfillment Toggle */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-2">
                      Fulfillment Method
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setFulfillmentMode("delivery")}
                        className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          fulfillmentMode === "delivery"
                            ? "bg-[#D68838]/15 border-[#D68838] text-[#F7F2EA]"
                            : "bg-[#110F0E] border-[#D68838]/20 text-[#C8BEB2] hover:border-[#D68838]/40"
                        }`}
                      >
                        <Bike className="w-5 h-5 text-[#D68838] shrink-0" />
                        <div>
                          <span className="block text-sm font-semibold">
                            Molyko Delivery
                          </span>
                          <span className="block text-[11px] text-[#C8BEB2]">
                            From 9:30 AM daily
                          </span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFulfillmentMode("takeout")}
                        className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          fulfillmentMode === "takeout"
                            ? "bg-[#D68838]/15 border-[#D68838] text-[#F7F2EA]"
                            : "bg-[#110F0E] border-[#D68838]/20 text-[#C8BEB2] hover:border-[#D68838]/40"
                        }`}
                      >
                        <Store className="w-5 h-5 text-[#D68838] shrink-0" />
                        <div>
                          <span className="block text-sm font-semibold">
                            Takeout Pickup
                          </span>
                          <span className="block text-[11px] text-[#C8BEB2]">
                            Chief St, Opp. NFC Bank
                          </span>
                        </div>
                      </button>
                    </div>
                  </div>

                  {fulfillmentMode === "delivery" && (
                    <div className="space-y-4">
                      <div>
                        <label
                          htmlFor="deliveryArea"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                        >
                          Buea / Molyko Axis
                        </label>
                        <select
                          id="deliveryArea"
                          value={deliveryArea}
                          onChange={(e) => setDeliveryArea(e.target.value)}
                          className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] focus:outline-none focus:border-[#D68838]"
                        >
                          {MOLYKO_NEIGHBORHOODS.map((area) => (
                            <option key={area} value={area}>
                              {area}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="deliveryAddress"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                        >
                          Exact Landmark / Street / Hostel *
                        </label>
                        <input
                          id="deliveryAddress"
                          type="text"
                          required
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="e.g. Opposite UB South Gate, Blue Gate Building"
                          className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
                        />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#F7F2EA]">
                      1. Choose Your VIP Lounge Tier
                    </h3>
                    <p className="text-xs text-[#C8BEB2] mt-1">
                      Air-conditioned comfort, velvet seating, and 100% redeemable bottle & grill credits.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {VIP_TABLE_PACKAGES.map((pkg) => {
                      const active = pkg.id === selectedTable.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => onSelectTableId(pkg.id)}
                          className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                            active
                              ? "bg-[#9E2A2B]/20 border-[#D68838] ring-1 ring-[#D68838]/40"
                              : "bg-[#110F0E] border-[#D68838]/20 hover:border-[#D68838]/45"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="font-display text-base font-semibold text-[#F7F2EA] block">
                                {pkg.name}
                              </span>
                              <span className="text-xs text-[#C8BEB2] mt-0.5 block">
                                {pkg.creditLabel}
                              </span>
                            </div>
                            <span className="text-sm font-bold text-[#D68838] shrink-0">
                              {formatXAF(pkg.creditXaf)}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5">
                        Number of Guests ({selectedTable.minGuests}–{selectedTable.maxGuests})
                      </label>
                      <div className="flex items-center justify-between rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-3 py-2">
                        <button
                          type="button"
                          onClick={() =>
                            setGuests((g) => Math.max(selectedTable.minGuests, g - 1))
                          }
                          className="w-8 h-8 rounded-lg bg-[#1B1715] flex items-center justify-center text-[#F7F2EA] hover:bg-[#D68838] hover:text-[#110F0E] transition-colors cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F7F2EA]">
                          <Users className="w-4 h-4 text-[#D68838]" />
                          {guests} Guests
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setGuests((g) => Math.min(selectedTable.maxGuests, g + 1))
                          }
                          className="w-8 h-8 rounded-lg bg-[#1B1715] flex items-center justify-center text-[#F7F2EA] hover:bg-[#D68838] hover:text-[#110F0E] transition-colors cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="occasion"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                      >
                        Occasion
                      </label>
                      <select
                        id="occasion"
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] focus:outline-none focus:border-[#D68838]"
                      >
                        <option value="Evening Lounge & Grill">Evening Lounge & Grill</option>
                        <option value="Birthday & Bottle Service">Birthday & Bottle Service</option>
                        <option value="Date Night Dinner">Date Night Dinner</option>
                        <option value="Executive / Business Dinner">Executive / Business Dinner</option>
                        <option value="Weekend Group Hangout">Weekend Group Hangout</option>
                      </select>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Right Side: Schedule & Guest Contact */}
            <div className="lg:col-span-6 space-y-5 lg:border-l lg:border-[#D68838]/15 lg:pl-8">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#F7F2EA]">
                  2. Schedule & Guest Contact
                </h3>
                <p className="text-xs text-[#C8BEB2] mt-1">
                  We send your confirmation code immediately for live tracking & WhatsApp dispatch.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="scheduledDate"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                  >
                    Date *
                  </label>
                  <input
                    id="scheduledDate"
                    type="date"
                    required
                    value={scheduledDate}
                    min={todayDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] focus:outline-none focus:border-[#D68838]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="scheduledTime"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                  >
                    {activeTab === "order" ? "Delivery / Pickup Time *" : "Arrival Time *"}
                  </label>
                  {activeTab === "order" ? (
                    <select
                      id="scheduledTime"
                      value={orderTime}
                      onChange={(e) => setOrderTime(e.target.value)}
                      className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] focus:outline-none focus:border-[#D68838]"
                    >
                      <option value="ASAP (30–45 min)">ASAP (30–45 min)</option>
                      <option value="10:30 AM">10:30 AM (Early Delivery)</option>
                      <option value="12:30 PM">12:30 PM (Lunch)</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="06:00 PM">06:00 PM (Evening Grill)</option>
                      <option value="08:00 PM">08:00 PM (Prime Night)</option>
                      <option value="10:00 PM">10:00 PM (Late Night)</option>
                    </select>
                  ) : (
                    <select
                      id="scheduledTime"
                      value={tableTime}
                      onChange={(e) => setTableTime(e.target.value)}
                      className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] focus:outline-none focus:border-[#D68838]"
                    >
                      <option value="12:30">12:30 PM (Executive Lunch)</option>
                      <option value="15:00">03:00 PM (Afternoon Lounge)</option>
                      <option value="18:00">06:00 PM (Sunset Cocktails)</option>
                      <option value="19:30">07:30 PM (Dinner Service)</option>
                      <option value="20:00">08:00 PM (Prime Evening)</option>
                      <option value="21:00">09:00 PM (VIP Lounge Night)</option>
                      <option value="22:30">10:30 PM (Late Night Drinks)</option>
                    </select>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Elvis Tambe"
                    className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customerPhone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                  >
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    id="customerPhone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6XX XX XX XX"
                    className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="customerEmail"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                >
                  Email Address (Optional)
                </label>
                <input
                  id="customerEmail"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
                />
              </div>

              <div>
                <label
                  htmlFor="orderNotes"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#C8BEB2] mb-1.5"
                >
                  {activeTab === "order"
                    ? "Spice Level & Kitchen Notes (Optional)"
                    : "Preferred Bottle, Pre-Order Grill or Seating Request (Optional)"}
                </label>
                <textarea
                  id="orderNotes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    activeTab === "order"
                      ? "e.g. Extra house piment on the side, well-charred plantains..."
                      : "e.g. Chilled red wine ready on arrival, corner AC banquette..."
                  }
                  className="w-full rounded-xl bg-[#110F0E] border border-[#D68838]/25 px-4 py-3 text-sm text-[#F7F2EA] placeholder:text-[#C8BEB2]/45 focus:outline-none focus:border-[#D68838]"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#9E2A2B]/25 border border-[#9E2A2B] px-4 py-3 text-sm text-[#F7F2EA]"
                >
                  {error}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl font-bold text-sm sm:text-base transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                    activeTab === "order"
                      ? "bg-[#D68838] hover:bg-[#E7A55B] text-[#110F0E] shadow-xl shadow-[#D68838]/20"
                      : "bg-[#9E2A2B] hover:bg-[#BD3738] text-[#F7F2EA] shadow-xl shadow-[#9E2A2B]/25"
                  }`}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Confirming With Chief Street...</span>
                    </>
                  ) : activeTab === "order" ? (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>
                        Submit Grill Order
                        {orderTotalXaf > 0 ? ` · ${formatXAF(orderTotalXaf)}` : ""}
                      </span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>
                        Reserve VIP Table
                        {selectedTable.creditXaf > 0
                          ? ` · ${formatXAF(selectedTable.creditXaf)} Credit`
                          : " · 0 XAF Deposit"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
