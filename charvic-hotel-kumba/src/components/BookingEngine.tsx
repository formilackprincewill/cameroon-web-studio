"use client";

import { useState, useEffect, type FormEvent } from "react";
import {
  BedDouble,
  Sparkles,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  Loader2,
  Mail,
  Plane,
  Building2,
} from "lucide-react";
import {
  ROOM_TIERS,
  EVENT_PACKAGES,
  HOTEL_PROFILE,
  calculateNights,
  formatXaf,
  getTodayIsoDate,
  getTomorrowIsoDate,
} from "@/lib/hotel-data";

export type BookingMode = "room" | "event";

interface BookingEngineProps {
  externalMode?: BookingMode;
  externalSelection?: string;
}

interface ConfirmedBooking {
  booking_code: string;
  record_kind: string;
  selection_title: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  scheduled_date: string;
  scheduled_time: string;
  end_date: string | null;
  quantity_or_guests: number;
  nights: number | null;
  total_xaf: number;
  status: string;
  notes: string | null;
}

export function BookingEngine({
  externalMode,
  externalSelection,
}: BookingEngineProps) {
  const [mode, setMode] = useState<BookingMode>(externalMode ?? "room");
  const [roomTitle, setRoomTitle] = useState<string>(ROOM_TIERS[1].title);
  const [eventTitle, setEventTitle] = useState<string>(EVENT_PACKAGES[0].title);

  // Sync external selection from Showcase clicks
  useEffect(() => {
    if (externalMode) {
      setMode(externalMode);
    }
    if (externalSelection) {
      if (externalMode === "event") {
        setEventTitle(externalSelection);
      } else {
        setRoomTitle(externalSelection);
      }
    }
  }, [externalMode, externalSelection]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  const [checkIn, setCheckIn] = useState(getTodayIsoDate);
  const [checkOut, setCheckOut] = useState(getTomorrowIsoDate);
  const [arrivalTime, setArrivalTime] = useState("14:00");
  const [roomGuests, setRoomGuests] = useState(2);
  const [airportShuttle, setAirportShuttle] = useState(false);

  const [eventDate, setEventDate] = useState(getTomorrowIsoDate);
  const [eventTime, setEventTime] = useState("10:00");
  const [eventGuests, setEventGuests] = useState(80);
  const [organization, setOrganization] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedRoom =
    ROOM_TIERS.find((r) => r.title === roomTitle) ?? ROOM_TIERS[0];
  const selectedEvent =
    EVENT_PACKAGES.find((e) => e.title === eventTitle) ?? EVENT_PACKAGES[0];

  const nights = calculateNights(checkIn, checkOut);
  const estimatedTotal =
    mode === "room" ? selectedRoom.rateXaf * nights : selectedEvent.rateXaf;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const payload =
      mode === "room"
        ? {
            record_kind: "room",
            selection_title: roomTitle,
            customer_name: customerName,
            customer_phone: customerPhone,
            customer_email: customerEmail,
            scheduled_date: checkIn,
            end_date: checkOut,
            scheduled_time: arrivalTime,
            quantity_or_guests: Number(roomGuests),
            airport_shuttle: airportShuttle,
            notes,
          }
        : {
            record_kind: "event",
            selection_title: eventTitle,
            customer_name: customerName,
            customer_phone: customerPhone,
            customer_email: customerEmail,
            scheduled_date: eventDate,
            end_date: eventDate,
            scheduled_time: eventTime,
            quantity_or_guests: Number(eventGuests),
            organization,
            notes,
          };

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not complete reservation. Please check fields.");
        return;
      }

      setConfirmed(data.booking as ConfirmedBooking);
    } catch {
      setError("Network error while submitting reservation. Please retry.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <section id="reserve" className="relative bg-[#F9F7F3] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C59A45]">
            Direct Reservations
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#121417] sm:text-5xl">
            Reserve Your Stay or Celebration
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A5E66] sm:text-base">
            Instant reference generation with transparent XAF rates. No hidden fees —
            receive immediate confirmation summary and 24-hour concierge coordination.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="mx-auto mt-10 flex max-w-xl rounded-sm border border-[#121417]/15 bg-white p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => {
              setMode("room");
              setError(null);
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
              mode === "room"
                ? "bg-[#121417] text-[#F9F7F3] shadow"
                : "text-[#5A5E66] hover:text-[#121417]"
            }`}
          >
            <BedDouble className="h-4 w-4 text-[#C59A45]" />
            Room Stay
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("event");
              setError(null);
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
              mode === "event"
                ? "bg-[#1E4652] text-[#F9F7F3] shadow"
                : "text-[#5A5E66] hover:text-[#121417]"
            }`}
          >
            <Sparkles className="h-4 w-4 text-[#C59A45]" />
            Wedding & Conference
          </button>
        </div>

        {confirmed ? (
          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-sm border border-[#C59A45]/45 bg-[#121417] text-[#F9F7F3] shadow-2xl">
            <div className="border-b border-white/10 bg-[#1E4652]/35 px-6 py-6 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-8 w-8 text-[#C59A45]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DEC07D]">
                      Reservation Received · Pending Front Desk Confirmation
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-white sm:text-3xl">
                      Thank You, {confirmed.customer_name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCode(confirmed.booking_code)}
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C59A45]/50 bg-[#C59A45]/15 px-4 py-2 font-mono text-sm font-bold text-[#DEC07D] transition-colors hover:bg-[#C59A45]/25"
                >
                  {confirmed.booking_code}
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/55">
                    Selected Package
                  </p>
                  <p className="mt-1 font-semibold text-white">
                    {confirmed.selection_title}
                  </p>
                </div>
                <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/55">
                    Schedule
                  </p>
                  <p className="mt-1 font-semibold text-white">
                    {confirmed.scheduled_date}
                    {confirmed.end_date && confirmed.end_date !== confirmed.scheduled_date
                      ? ` → ${confirmed.end_date} (${confirmed.nights} night${
                          confirmed.nights === 1 ? "" : "s"
                        })`
                      : ` · ${confirmed.scheduled_time}`}
                  </p>
                </div>
                <div className="rounded-sm border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/55">
                    Guest Contact & Email Confirmation
                  </p>
                  <p className="mt-1 text-sm text-white">
                    {confirmed.customer_email} · {confirmed.customer_phone}
                  </p>
                </div>
                <div className="rounded-sm border border-[#C59A45]/40 bg-[#C59A45]/15 p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#DEC07D]">
                    Authoritative Total Tariff
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    {formatXaf(confirmed.total_xaf)}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <div className="flex items-center gap-2 text-xs text-white/70">
                  <Mail className="h-4 w-4 text-[#C59A45]" />
                  <span>
                    Concierge copy logged for{" "}
                    <strong className="text-white">{HOTEL_PROFILE.email}</strong>
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#tracker"
                    className="rounded-sm border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:border-[#C59A45] hover:text-[#DEC07D]"
                  >
                    Track Status
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="rounded-sm bg-[#C59A45] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#121417] hover:bg-[#DEC07D]"
                  >
                    New Reservation
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form Column */}
            <form
              onSubmit={handleSubmit}
              className="rounded-sm border border-[#121417]/10 bg-white p-6 shadow-xl shadow-[#121417]/5 sm:p-8 lg:col-span-8"
            >
              <div className="space-y-5">
                {/* Package Selection */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                    {mode === "room"
                      ? "Choose Your Suite or Studio *"
                      : "Choose Your Event Package *"}
                  </label>
                  {mode === "room" ? (
                    <select
                      value={roomTitle}
                      onChange={(e) => setRoomTitle(e.target.value)}
                      className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3.5 py-3 text-sm font-medium text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                    >
                      {ROOM_TIERS.map((room) => (
                        <option key={room.id} value={room.title}>
                          {room.title} — {formatXaf(room.rateXaf)} / night
                        </option>
                      ))}
                    </select>
                  ) : (
                    <select
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                      className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3.5 py-3 text-sm font-medium text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                    >
                      {EVENT_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.title}>
                          {pkg.title} — {formatXaf(pkg.rateXaf)}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {/* Dates & Guests */}
                {mode === "room" ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#121417]">
                        <Calendar className="h-3.5 w-3.5 text-[#C59A45]" />
                        Check-In *
                      </label>
                      <input
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#121417]">
                        <Calendar className="h-3.5 w-3.5 text-[#C59A45]" />
                        Check-Out *
                      </label>
                      <input
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#121417]">
                          <Users className="h-3.5 w-3.5 text-[#C59A45]" />
                          Guests
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          required
                          value={roomGuests}
                          onChange={(e) => setRoomGuests(Number(e.target.value))}
                          className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#121417]">
                          <Clock className="h-3.5 w-3.5 text-[#C59A45]" />
                          ETA
                        </label>
                        <input
                          type="time"
                          value={arrivalTime}
                          onChange={(e) => setArrivalTime(e.target.value)}
                          className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-2.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#121417]">
                        <Calendar className="h-3.5 w-3.5 text-[#C59A45]" />
                        Event Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#121417]">
                        <Clock className="h-3.5 w-3.5 text-[#C59A45]" />
                        Start Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={eventTime}
                        onChange={(e) => setEventTime(e.target.value)}
                        className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#121417]">
                        <Users className="h-3.5 w-3.5 text-[#C59A45]" />
                        Expected Guests *
                      </label>
                      <input
                        type="number"
                        min={10}
                        max={500}
                        required
                        value={eventGuests}
                        onChange={(e) => setEventGuests(Number(e.target.value))}
                        className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Guest Details */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ndoh Clara"
                      className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XXX XXX"
                      className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Mode-Specific Extra Field */}
                {mode === "room" ? (
                  <label className="flex cursor-pointer items-center gap-3 rounded-sm border border-[#1E4652]/20 bg-[#1E4652]/5 px-4 py-3 text-sm text-[#121417]">
                    <input
                      type="checkbox"
                      checked={airportShuttle}
                      onChange={(e) => setAirportShuttle(e.target.checked)}
                      className="h-4 w-4 accent-[#1E4652]"
                    />
                    <Plane className="h-4 w-4 text-[#1E4652]" />
                    <span>
                      Request Airport Shuttle coordination (Douala / Tiko transfer
                      arrangements with concierge)
                    </span>
                  </label>
                ) : (
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#121417]">
                      <Building2 className="h-3.5 w-3.5 text-[#C59A45]" />
                      Organization / Couple Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. South West Chamber of Commerce or Enow & Bessem Wedding"
                      className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                {/* Special Requests */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#121417]">
                    Special Requests / Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      mode === "room"
                        ? "e.g. Late arrival, poolside view preference, spa appointment..."
                        : "e.g. Seating layout, catering preferences, poolside lighting setup..."
                    }
                    className="w-full rounded-sm border border-[#121417]/20 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#121417] focus:border-[#C59A45] focus:bg-white focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 rounded-sm border border-rose-500/35 bg-rose-50 p-3.5 text-sm text-rose-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    <p>{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C59A45] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#121417] transition-all hover:bg-[#DEC07D] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Confirming Reservation...
                    </>
                  ) : mode === "room" ? (
                    `Confirm Room Reservation · ${formatXaf(estimatedTotal)}`
                  ) : (
                    `Reserve Event Package · ${formatXaf(estimatedTotal)}`
                  )}
                </button>
              </div>
            </form>

            {/* Live Pricing Summary Card */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-sm border border-[#C59A45]/35 bg-[#121417] p-6 text-[#F9F7F3] shadow-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C59A45]">
                  Live Tariff Summary
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-white">
                  {mode === "room" ? selectedRoom.title : selectedEvent.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/65">
                  {mode === "room" ? selectedRoom.summary : selectedEvent.summary}
                </p>

                <div className="my-5 h-px bg-white/10" />

                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between text-white/75">
                    <dt>{mode === "room" ? "Nightly Rate" : "Package Rate"}</dt>
                    <dd className="font-medium text-white">
                      {formatXaf(
                        mode === "room" ? selectedRoom.rateXaf : selectedEvent.rateXaf
                      )}
                    </dd>
                  </div>
                  {mode === "room" && (
                    <div className="flex items-center justify-between text-white/75">
                      <dt>Duration</dt>
                      <dd className="font-medium text-white">
                        {nights} Night{nights === 1 ? "" : "s"}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-white/75">
                    <dt>Guests</dt>
                    <dd className="font-medium text-white">
                      {mode === "room" ? roomGuests : eventGuests}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-white/75">
                    <dt>Pool, Wi-Fi & 24h Security</dt>
                    <dd className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                      Included
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 rounded-sm border border-[#C59A45]/40 bg-[#C59A45]/10 p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#DEC07D]">
                      Estimated Total
                    </span>
                    <span className="font-editorial text-2xl font-bold text-white">
                      {formatXaf(estimatedTotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-white/60">
                    Server-verified XAF rate · Pay on arrival or via concierge invoice.
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-white/70">
                  {(mode === "room" ? selectedRoom.perks : selectedEvent.includes).map(
                    (perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59A45]" />
                        <span>{perk}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
