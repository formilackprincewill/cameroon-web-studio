"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  MessageCircle,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BUSINESS_PROFILE,
  ROOM_OFFERINGS,
  WEDDING_OFFERINGS,
  calculateNights,
  formatXaf,
  getDefaultDates,
  type RecordKind,
} from "@/lib/catalog";

interface ReservationEngineProps {
  mode: RecordKind;
  onModeChange: (mode: RecordKind) => void;
  selectedOfferingId: string;
  onSelectOfferingId: (id: string) => void;
  onTrackBooking: (code: string) => void;
}

interface BookingReceipt {
  booking_code: string;
  whatsapp_url: string;
  record: {
    record_kind: RecordKind;
    customer_name: string;
    customer_phone: string;
    selection_title: string;
    scheduled_date: string;
    end_date: string | null;
    scheduled_time: string | null;
    quantity_or_guests: number;
    total_xaf: number;
    status: string;
  };
}

export default function ReservationEngine({
  mode,
  onModeChange,
  selectedOfferingId,
  onSelectOfferingId,
  onTrackBooking,
}: ReservationEngineProps) {
  const defaults = useMemo(() => getDefaultDates(), []);
  const activeOfferings = mode === "room" ? ROOM_OFFERINGS : WEDDING_OFFERINGS;

  const selectedOffering = useMemo(() => {
    return (
      activeOfferings.find((item) => item.id === selectedOfferingId) ||
      activeOfferings[0]
    );
  }, [activeOfferings, selectedOfferingId]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(defaults.today);
  const [endDate, setEndDate] = useState(defaults.tomorrow);
  const [scheduledTime, setScheduledTime] = useState("14:00");
  const [guests, setGuests] = useState<number>(2);
  const [roomsCount, setRoomsCount] = useState<number>(1);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (mode === "room") {
      setScheduledTime("14:00");
      setGuests((prev) => (prev > 8 ? 2 : Math.max(1, prev)));
      if (!ROOM_OFFERINGS.some((o) => o.id === selectedOfferingId)) {
        onSelectOfferingId(ROOM_OFFERINGS[0].id);
      }
    } else {
      setScheduledTime("10:00");
      const currentEvent =
        WEDDING_OFFERINGS.find((o) => o.id === selectedOfferingId) ||
        WEDDING_OFFERINGS[0];
      setGuests(currentEvent.defaultGuests);
      if (!WEDDING_OFFERINGS.some((o) => o.id === selectedOfferingId)) {
        onSelectOfferingId(WEDDING_OFFERINGS[0].id);
      }
    }
  }, [mode, selectedOfferingId, onSelectOfferingId]);

  const handleOfferingPick = (id: string) => {
    onSelectOfferingId(id);
    const found = activeOfferings.find((item) => item.id === id);
    if (found && mode === "wedding") {
      setGuests(found.defaultGuests);
    }
  };

  const nights = useMemo(() => {
    if (mode !== "room") return 1;
    const computed = calculateNights(scheduledDate, endDate);
    return computed > 0 ? computed : 1;
  }, [mode, scheduledDate, endDate]);

  const invalidDateRange =
    mode === "room" && Boolean(endDate) && calculateNights(scheduledDate, endDate) < 1;

  const estimatedTotalXaf = useMemo(() => {
    if (selectedOffering.pricingMode === "per_night") {
      return selectedOffering.priceXaf * nights * roomsCount;
    }
    return selectedOffering.priceXaf;
  }, [selectedOffering, nights, roomsCount]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (invalidDateRange) {
      setErrorMessage("Check-out date must be at least 1 night after check-in.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          record_kind: mode,
          offering_id: selectedOffering.id,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          end_date: mode === "room" ? endDate : "",
          scheduled_time: scheduledTime,
          quantity_or_guests: guests,
          rooms_count: mode === "room" ? roomsCount : 1,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ||
            "We could not submit your reservation. Please review the form and try again."
        );
        return;
      }

      setReceipt({
        booking_code: data.booking_code,
        whatsapp_url: data.whatsapp_url,
        record: data.record,
      });
    } catch {
      setErrorMessage(
        "Network error while submitting your reservation. You may also book directly via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode() {
    if (!receipt?.booking_code) return;
    try {
      await navigator.clipboard.writeText(receipt.booking_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function resetForm() {
    setReceipt(null);
    setErrorMessage(null);
    setNotes("");
  }

  return (
    <section
      id="reserve"
      className="relative scroll-mt-24 py-20 sm:py-28 bg-ivory"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-lagoon">
            Direct Resort Reservations
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-emerald">
            Reserve Your Sanctuary or Grand Celebration
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Book directly with Elongo Gardens on Alaska Street with transparent,
            server-verified XAF rates. Receive an instant{" "}
            <span className="font-semibold text-emerald">ELG-2026</span>{" "}
            confirmation code and 1-click WhatsApp desk confirmation.
          </p>
        </div>

        {/* Dual-Mode Toggle */}
        <div className="mt-10 inline-flex flex-wrap gap-2 rounded-2xl bg-ivory-deep p-1.5 border border-emerald/10">
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              onModeChange("room");
            }}
            className={`inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-all cursor-pointer ${
              mode === "room"
                ? "bg-emerald text-ivory shadow-md shadow-emerald/20"
                : "text-emerald/80 hover:text-emerald hover:bg-white/60"
            }`}
          >
            <BedDouble className="h-4 w-4" />
            Resort Stay & Suites
          </button>
          <button
            type="button"
            onClick={() => {
              setReceipt(null);
              onModeChange("wedding");
            }}
            className={`inline-flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-semibold transition-all cursor-pointer ${
              mode === "wedding"
                ? "bg-emerald text-ivory shadow-md shadow-emerald/20"
                : "text-emerald/80 hover:text-emerald hover:bg-white/60"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Weddings, Banquets & Day Retreats
          </button>
        </div>

        {receipt ? (
          <div className="mt-10 rounded-3xl bg-emerald text-ivory p-8 sm:p-12 shadow-2xl border border-gold/30 relative overflow-hidden">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
            <div className="relative z-10 grid gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">
                  <CheckCircle2 className="h-4 w-4" />
                  Reservation Logged · Pending Confirmation
                </div>
                <h3 className="mt-5 font-serif text-3xl sm:text-4xl font-semibold text-white">
                  Thank you, {receipt.record.customer_name}.
                </h3>
                <p className="mt-3 text-ivory/80 leading-relaxed">
                  Your booking request has been saved to Elongo Gardens&apos;
                  live reservation desk. Keep your booking code below to track
                  confirmation status anytime, or send it directly to our
                  WhatsApp concierge for immediate confirmation.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl bg-emerald-deep/80 border border-gold/30 px-5 py-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-gold-soft">
                      Booking Reference Code
                    </p>
                    <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold tracking-wider text-white tabular-nums">
                      {receipt.booking_code}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="ml-auto inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 px-4 py-2.5 text-xs font-semibold text-white transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-gold-soft" />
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

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={receipt.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-gold hover:bg-gold-soft text-emerald-deep px-6 py-3.5 text-sm font-bold transition shadow-lg shadow-black/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirm on WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onTrackBooking(receipt.booking_code)}
                    className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 px-5 py-3.5 text-sm font-semibold text-white transition cursor-pointer"
                  >
                    <Search className="h-4 w-4" />
                    Track Live Status
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-medium text-ivory/80 hover:text-white transition cursor-pointer"
                  >
                    New Booking
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white/6 border border-white/12 p-6 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-soft">
                  Reservation Summary
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <span className="text-ivory/70">Selection</span>
                    <span className="font-semibold text-right text-white">
                      {receipt.record.selection_title}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <span className="text-ivory/70">
                      {receipt.record.record_kind === "room"
                        ? "Stay Dates"
                        : "Event Date"}
                    </span>
                    <span className="font-medium text-right text-white tabular-nums">
                      {receipt.record.scheduled_date}
                      {receipt.record.end_date
                        ? ` → ${receipt.record.end_date}`
                        : ""}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <span className="text-ivory/70">Guests</span>
                    <span className="font-medium text-white tabular-nums">
                      {receipt.record.quantity_or_guests}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 pt-1">
                    <span className="text-ivory/70">Authoritative Total</span>
                    <span className="font-serif text-2xl font-semibold text-gold-soft tabular-nums">
                      {formatXaf(receipt.record.total_xaf)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 grid gap-8 lg:grid-cols-12 items-start"
          >
            {/* Left Column: Selection & Details */}
            <div className="lg:col-span-8 ivory-card rounded-3xl p-6 sm:p-8 lg:p-10 space-y-8">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.22em] text-lagoon">
                  1. Choose Your{" "}
                  {mode === "room"
                    ? "Room or Resort Suite"
                    : "Wedding, Seminar or Retreat Package"}
                </label>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {activeOfferings.map((item) => {
                    const active = item.id === selectedOffering.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleOfferingPick(item.id)}
                        className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                          active
                            ? "border-emerald bg-emerald/[0.04] ring-2 ring-emerald/20 shadow-sm"
                            : "border-emerald/12 bg-white hover:border-emerald/35"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                            {item.badge}
                          </span>
                          <span
                            className={`h-5 w-5 rounded-full flex items-center justify-center border ${
                              active
                                ? "bg-emerald border-emerald text-white"
                                : "border-emerald/25"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                        <p className="mt-2 font-serif text-xl font-semibold text-emerald leading-snug">
                          {item.title}
                        </p>
                        <p className="mt-2 text-sm font-bold text-charcoal tabular-nums">
                          {formatXaf(item.priceXaf)}{" "}
                          <span className="font-normal text-xs text-muted">
                            / {item.unitLabel}
                          </span>
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="h-px bg-emerald/10" />

              {/* Dates & Guests */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lagoon">
                  2. Schedule & Party Size
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label
                      htmlFor="res-start-date"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      {mode === "room" ? "Check-In Date *" : "Event Date *"}
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-lagoon" />
                      <input
                        id="res-start-date"
                        type="date"
                        required
                        min={defaults.today}
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-emerald/18 bg-white pl-10 pr-3.5 py-3 text-sm text-charcoal focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20 tabular-nums"
                      />
                    </div>
                  </div>

                  {mode === "room" ? (
                    <div>
                      <label
                        htmlFor="res-end-date"
                        className="block text-xs font-semibold text-emerald mb-1.5"
                      >
                        Check-Out Date *
                      </label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-lagoon" />
                        <input
                          id="res-end-date"
                          type="date"
                          required
                          min={scheduledDate}
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="w-full rounded-xl border border-emerald/18 bg-white pl-10 pr-3.5 py-3 text-sm text-charcoal focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20 tabular-nums"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-xs font-semibold text-emerald mb-1.5"
                      >
                        Preferred Start Time
                      </label>
                      <input
                        id="res-time"
                        type="time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-emerald/18 bg-white px-3.5 py-3 text-sm text-charcoal focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20 tabular-nums"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      {mode === "room" ? "Total Guests *" : "Expected Guests *"}
                    </label>
                    <div className="relative">
                      <Users className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-lagoon" />
                      <input
                        id="res-guests"
                        type="number"
                        required
                        min={1}
                        max={mode === "room" ? 40 : 1000}
                        value={guests}
                        onChange={(e) =>
                          setGuests(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-full rounded-xl border border-emerald/18 bg-white pl-10 pr-3.5 py-3 text-sm text-charcoal focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20 tabular-nums"
                      />
                    </div>
                  </div>
                </div>

                {mode === "room" && (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="res-rooms"
                        className="block text-xs font-semibold text-emerald mb-1.5"
                      >
                        Number of Rooms / Suites
                      </label>
                      <select
                        id="res-rooms"
                        value={roomsCount}
                        onChange={(e) => setRoomsCount(Number(e.target.value))}
                        className="w-full rounded-xl border border-emerald/18 bg-white px-3.5 py-3 text-sm text-charcoal focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "Room / Suite" : "Rooms / Suites"}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="res-arrival"
                        className="block text-xs font-semibold text-emerald mb-1.5"
                      >
                        Estimated Arrival Time
                      </label>
                      <input
                        id="res-arrival"
                        type="time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-emerald/18 bg-white px-3.5 py-3 text-sm text-charcoal focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20 tabular-nums"
                      />
                    </div>
                  </div>
                )}

                {invalidDateRange && (
                  <p className="mt-2 text-xs font-medium text-red-700">
                    Check-out date must be at least 1 night after check-in.
                  </p>
                )}
              </div>

              <div className="h-px bg-emerald/10" />

              {/* Guest Details */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-lagoon">
                  3. Guest or Event Host Details
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      minLength={2}
                      placeholder="e.g. Ndi Bertrand Enow"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl border border-emerald/18 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      minLength={7}
                      placeholder="+237 6XX XXX XXX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full rounded-xl border border-emerald/18 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-email"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      placeholder="guest@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full rounded-xl border border-emerald/18 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="res-notes"
                      className="block text-xs font-semibold text-emerald mb-1.5"
                    >
                      Special Requests, Catering or Airport Transfer Notes
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      placeholder={
                        mode === "room"
                          ? "Poolside table request, early check-in, extra bedding, or tennis court slot..."
                          : "Wedding decor theme, catering menu preferences, stage/audio needs, or seminar layout..."
                      }
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl border border-emerald/18 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-lagoon focus:outline-none focus:ring-2 focus:ring-lagoon/20"
                    />
                  </div>
                </div>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3.5 text-sm text-red-800"
                >
                  {errorMessage}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-muted leading-relaxed">
                  Pay comfortably upon arrival or event contract confirmation at
                  Elongo Gardens front desk.
                </p>
                <button
                  type="submit"
                  disabled={submitting || invalidDateRange}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald hover:bg-emerald-light disabled:opacity-60 text-ivory px-7 py-4 text-sm font-semibold transition shadow-lg shadow-emerald/20 cursor-pointer shrink-0"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating Booking Code...
                    </>
                  ) : (
                    <>
                      Complete Reservation
                      <CheckCircle2 className="h-4 w-4 text-gold-soft" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Live Authoritative Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-3xl bg-emerald text-ivory p-7 sm:p-8 shadow-xl border border-gold/25">
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-soft">
                Live XAF Rate Summary
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-white leading-snug">
                {selectedOffering.title}
              </h3>
              <p className="mt-2 text-xs text-ivory/75 leading-relaxed">
                {selectedOffering.subtitle}
              </p>

              <div className="mt-6 space-y-3 border-y border-white/12 py-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-ivory/70">Standard Rate</span>
                  <span className="font-semibold text-white tabular-nums">
                    {formatXaf(selectedOffering.priceXaf)}
                  </span>
                </div>
                {mode === "room" ? (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-ivory/70">Duration</span>
                      <span className="font-medium text-white tabular-nums">
                        {nights} night{nights > 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-ivory/70">Rooms / Suites</span>
                      <span className="font-medium text-white tabular-nums">
                        {roomsCount}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-ivory/70">Package Billing</span>
                    <span className="font-medium text-white">
                      Flat Resort Package
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-ivory/70">Guests</span>
                  <span className="font-medium text-white tabular-nums">
                    {guests}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.2em] text-ivory/75">
                  Estimated Total
                </span>
                <span className="font-serif text-3xl font-semibold text-gold-soft tabular-nums">
                  {formatXaf(estimatedTotalXaf)}
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs text-ivory/80">
                {selectedOffering.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl bg-emerald-deep/70 border border-white/10 p-4 text-xs text-ivory/80">
                Need immediate assistance? WhatsApp our reservations desk at{" "}
                <a
                  href={BUSINESS_PROFILE.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold-soft hover:underline"
                >
                  {BUSINESS_PROFILE.phoneDisplay}
                </a>
                .
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
