"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Wine,
} from "lucide-react";
import {
  HOTEL_INFO,
  ROOFTOP_TIERS,
  ROOFTOP_TIME_SLOTS,
  ROOM_TIERS,
  calculateNights,
  formatXaf,
  getDateOffsetIso,
  type BookingKind,
} from "@/lib/hotel-data";

export interface CreatedBookingResponse {
  booking_code: string;
  booking_kind: BookingKind;
  guest_name: string;
  guest_phone: string;
  guest_email: string | null;
  selection_name: string;
  unit_price_xaf: number;
  check_in: string;
  check_out: string | null;
  nights: number;
  preferred_time: string | null;
  guests: number;
  total_xaf: number;
  special_requests: string | null;
  status: string;
  whatsapp_url: string;
}

interface ReservationEngineProps {
  bookingKind: BookingKind;
  onChangeBookingKind: (kind: BookingKind) => void;
  selectedRoomName: string;
  onChangeSelectedRoom: (name: string) => void;
  selectedRooftopName: string;
  onChangeSelectedRooftop: (name: string) => void;
  onTrackCreatedCode?: (code: string) => void;
}

export function ReservationEngine({
  bookingKind,
  onChangeBookingKind,
  selectedRoomName,
  onChangeSelectedRoom,
  selectedRooftopName,
  onChangeSelectedRooftop,
  onTrackCreatedCode,
}: ReservationEngineProps) {
  const [checkIn, setCheckIn] = useState<string>(() => getDateOffsetIso(1));
  const [checkOut, setCheckOut] = useState<string>(() => getDateOffsetIso(3));
  const [preferredTime, setPreferredTime] = useState<string>("19:30");
  const [guests, setGuests] = useState<number>(2);
  const [guestName, setGuestName] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");
  const [guestEmail, setGuestEmail] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] =
    useState<CreatedBookingResponse | null>(null);
  const [copied, setCopied] = useState(false);

  const activeRoom = useMemo(
    () =>
      ROOM_TIERS.find((r) => r.name === selectedRoomName) ?? ROOM_TIERS[1],
    [selectedRoomName]
  );

  const activeRooftop = useMemo(
    () =>
      ROOFTOP_TIERS.find((t) => t.name === selectedRooftopName) ??
      ROOFTOP_TIERS[0],
    [selectedRooftopName]
  );

  const maxGuests =
    bookingKind === "room" ? activeRoom.maxGuests : activeRooftop.maxGuests;

  useEffect(() => {
    if (guests > maxGuests) {
      setGuests(maxGuests);
    }
  }, [guests, maxGuests]);

  const nights = useMemo(() => {
    if (bookingKind !== "room") return 1;
    return Math.max(0, calculateNights(checkIn, checkOut));
  }, [bookingKind, checkIn, checkOut]);

  const computedTotalXaf = useMemo(() => {
    if (bookingKind === "room") {
      return nights > 0 ? activeRoom.priceXaf * nights : 0;
    }
    return activeRooftop.priceXaf;
  }, [bookingKind, nights, activeRoom.priceXaf, activeRooftop.priceXaf]);

  const otaSavingsXaf = useMemo(() => {
    if (bookingKind !== "room" || nights <= 0) return 0;
    return (activeRoom.otaReferenceXaf - activeRoom.priceXaf) * nights;
  }, [bookingKind, nights, activeRoom]);

  const todayIso = useMemo(() => getDateOffsetIso(0), []);

  function handleCheckInChange(nextDate: string) {
    setCheckIn(nextDate);
    if (bookingKind === "room" && nextDate >= checkOut) {
      const base = new Date(`${nextDate}T00:00:00Z`);
      if (!Number.isNaN(base.getTime())) {
        base.setUTCDate(base.getUTCDate() + 1);
        setCheckOut(base.toISOString().slice(0, 10));
      }
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (bookingKind === "room" && nights < 1) {
      setErrorMsg("Check-out date must be at least 1 night after check-in.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          booking_kind: bookingKind,
          guest_name: guestName.trim(),
          guest_phone: guestPhone.trim(),
          guest_email: guestEmail.trim() || null,
          selection_name:
            bookingKind === "room" ? activeRoom.name : activeRooftop.name,
          check_in: checkIn,
          check_out: bookingKind === "room" ? checkOut : null,
          preferred_time: bookingKind === "rooftop" ? preferredTime : null,
          guests,
          special_requests: specialRequests.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || "Please check your reservation details and try again."
        );
        return;
      }

      setConfirmation(data.booking as CreatedBookingResponse);
    } catch {
      setErrorMsg(
        "Network issue while submitting reservation. Please retry or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS contexts
    }
  }

  function resetBooking() {
    setConfirmation(null);
    setErrorMsg(null);
    setSpecialRequests("");
  }

  return (
    <section
      id="reserve"
      className="relative scroll-mt-24 bg-alabaster py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-teal">
            Instant Direct Reservation Engine
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-sapphire sm:text-4xl lg:text-[2.75rem]">
            Reserve Your Stay or Rooftop Table Directly
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-sapphire/75 sm:text-base">
            Receive an instant <span className="font-semibold text-sapphire">BEH-2026</span>{" "}
            confirmation code recorded directly with our 24-hour Molyko front
            desk—no third-party commissions, transparent XAF pricing.
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="mx-auto mt-10 flex max-w-xl rounded-sm border border-sapphire/15 bg-white p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => {
              onChangeBookingKind("room");
              setConfirmation(null);
              setErrorMsg(null);
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all sm:text-sm ${
              bookingKind === "room"
                ? "bg-sapphire text-cream shadow-sm"
                : "text-sapphire/70 hover:bg-alabaster hover:text-sapphire"
            }`}
          >
            <BedDouble className="h-4 w-4 text-gold" />
            Hotel Room Stay
          </button>
          <button
            type="button"
            onClick={() => {
              onChangeBookingKind("rooftop");
              setConfirmation(null);
              setErrorMsg(null);
            }}
            className={`flex flex-1 items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all sm:text-sm ${
              bookingKind === "rooftop"
                ? "bg-sapphire text-cream shadow-sm"
                : "text-sapphire/70 hover:bg-alabaster hover:text-sapphire"
            }`}
          >
            <Wine className="h-4 w-4 text-gold" />
            Rooftop Table
          </button>
        </div>

        {/* Main Card */}
        {confirmation ? (
          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-sm border border-gold/50 bg-white shadow-[0_24px_60px_rgba(12,24,41,0.12)]">
            <div className="sapphire-editorial-bg px-6 py-7 text-cream sm:px-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold-light">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      Direct Reservation Received
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      Thank You, {confirmation.guest_name}
                    </h3>
                  </div>
                </div>
                <span className="rounded-sm border border-gold/40 bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
                  Status: Pending Confirmation
                </span>
              </div>

              {/* Copyable Code Strip */}
              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-sm border border-gold/35 bg-sapphire-deep/80 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/65">
                    Your Blue Empire Booking Reference
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold tracking-[0.12em] text-gold-light sm:text-3xl">
                    {confirmation.booking_code}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCode(confirmation.booking_code)}
                  className="inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-gold/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light transition-colors hover:bg-gold hover:text-sapphire-deep"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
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
            </div>

            <div className="p-6 sm:p-9">
              <dl className="grid grid-cols-1 gap-4 rounded-sm border border-sapphire/10 bg-cream/60 p-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sapphire/55">
                    Reservation Type
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-sapphire">
                    {confirmation.booking_kind === "room"
                      ? "Hotel Room Stay"
                      : "Blue Empire Rooftop Table"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sapphire/55">
                    Selection
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-sapphire">
                    {confirmation.selection_name}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sapphire/55">
                    {confirmation.booking_kind === "room"
                      ? "Stay Dates"
                      : "Visit Date & Time"}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-sapphire">
                    {confirmation.booking_kind === "room"
                      ? `${confirmation.check_in} → ${confirmation.check_out} (${confirmation.nights} ${
                          confirmation.nights === 1 ? "night" : "nights"
                        })`
                      : `${confirmation.check_in} at ${confirmation.preferred_time ?? "19:30"}`}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sapphire/55">
                    Guests & Contact
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-sapphire">
                    {confirmation.guests}{" "}
                    {confirmation.guests === 1 ? "Guest" : "Guests"} ·{" "}
                    {confirmation.guest_phone}
                  </dd>
                </div>
                <div className="sm:col-span-2 border-t border-sapphire/10 pt-3 flex items-center justify-between">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-sapphire/65">
                    {confirmation.booking_kind === "room"
                      ? "Direct Stay Total"
                      : confirmation.total_xaf === 0
                        ? "Reservation Deposit"
                        : "Table / Cabana Credit"}
                  </dt>
                  <dd className="font-display text-2xl font-semibold text-sapphire">
                    {confirmation.total_xaf === 0
                      ? "0 XAF (Pay at Venue)"
                      : formatXaf(confirmation.total_xaf)}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={confirmation.whatsapp_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#167A51] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-colors hover:bg-[#126443]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Confirmation via WhatsApp ({HOTEL_INFO.primaryPhoneDisplay})
                </a>
                {onTrackCreatedCode && (
                  <button
                    type="button"
                    onClick={() => onTrackCreatedCode(confirmation.booking_code)}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-sapphire/25 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-sapphire transition-colors hover:border-sapphire hover:bg-alabaster"
                  >
                    <Search className="h-4 w-4 text-teal" />
                    Track Status
                  </button>
                )}
              </div>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={resetBooking}
                  className="text-xs font-medium text-sapphire/65 underline underline-offset-4 hover:text-sapphire"
                >
                  Make another room or rooftop reservation
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form Column */}
            <form
              onSubmit={handleSubmit}
              className="rounded-sm border border-sapphire/10 bg-white p-6 shadow-[0_14px_40px_rgba(12,24,41,0.06)] sm:p-8 lg:col-span-7"
            >
              <div className="flex items-center justify-between border-b border-sapphire/10 pb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-sapphire sm:text-2xl">
                    {bookingKind === "room"
                      ? "Hotel Room Stay Details"
                      : "Blue Empire Rooftop & Cabana Details"}
                  </h3>
                  <p className="mt-1 text-xs text-sapphire/65">
                    {bookingKind === "room"
                      ? "Check-in from 14:00 · Check-out by 12:00 · 24-Hour Front Desk"
                      : "Open daily 16:00 – 00:00 · Credits applied 100% toward venue bill"}
                  </p>
                </div>
                <span className="hidden rounded-sm bg-alabaster px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal sm:inline-block">
                  Direct XAF Rate
                </span>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="mt-6 space-y-5">
                {/* Selection Dropdown */}
                <div>
                  <label
                    htmlFor="booking-selection"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                  >
                    {bookingKind === "room"
                      ? "Select Room or Suite"
                      : "Select Rooftop Table or Cabana"}
                  </label>
                  <select
                    id="booking-selection"
                    value={
                      bookingKind === "room"
                        ? activeRoom.name
                        : activeRooftop.name
                    }
                    onChange={(e) =>
                      bookingKind === "room"
                        ? onChangeSelectedRoom(e.target.value)
                        : onChangeSelectedRooftop(e.target.value)
                    }
                    className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-3 text-sm font-medium text-sapphire transition-colors focus:border-teal focus:bg-white focus:outline-none"
                  >
                    {bookingKind === "room"
                      ? ROOM_TIERS.map((room) => (
                          <option key={room.id} value={room.name}>
                            {room.name} — {formatXaf(room.priceXaf)} / night
                            (Max {room.maxGuests})
                          </option>
                        ))
                      : ROOFTOP_TIERS.map((tier) => (
                          <option key={tier.id} value={tier.name}>
                            {tier.name} — {tier.priceLabel}
                          </option>
                        ))}
                  </select>
                </div>

                {/* Dates / Time */}
                {bookingKind === "room" ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="check-in"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                      >
                        <Calendar className="h-3.5 w-3.5 text-teal" />
                        Check-In Date
                      </label>
                      <input
                        id="check-in"
                        type="date"
                        min={todayIso}
                        required
                        value={checkIn}
                        onChange={(e) => handleCheckInChange(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire focus:border-teal focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="check-out"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                      >
                        <Calendar className="h-3.5 w-3.5 text-teal" />
                        Check-Out Date
                      </label>
                      <input
                        id="check-out"
                        type="date"
                        min={checkIn}
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire focus:border-teal focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="visit-date"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                      >
                        <Calendar className="h-3.5 w-3.5 text-teal" />
                        Visit Date
                      </label>
                      <input
                        id="visit-date"
                        type="date"
                        min={todayIso}
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire focus:border-teal focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="preferred-time"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                      >
                        <Clock className="h-3.5 w-3.5 text-teal" />
                        Preferred Arrival Time
                      </label>
                      <select
                        id="preferred-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire focus:border-teal focus:bg-white focus:outline-none"
                      >
                        {ROOFTOP_TIME_SLOTS.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {slot.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Guests & Full Name */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="guest-count"
                      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                    >
                      <Users className="h-3.5 w-3.5 text-teal" />
                      Guests (Max {maxGuests})
                    </label>
                    <select
                      id="guest-count"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire focus:border-teal focus:bg-white focus:outline-none"
                    >
                      {Array.from({ length: maxGuests }, (_, i) => i + 1).map(
                        (num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "Guest" : "Guests"}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                    >
                      Full Name *
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      placeholder="e.g. Ndi Emmanuel"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire placeholder:text-sapphire/40 focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      required
                      minLength={6}
                      maxLength={40}
                      placeholder="+237 6XX XX XX XX"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire placeholder:text-sapphire/40 focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      maxLength={160}
                      placeholder="guest@example.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire placeholder:text-sapphire/40 focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label
                    htmlFor="special-requests"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-sapphire/80"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="special-requests"
                    rows={3}
                    maxLength={800}
                    placeholder={
                      bookingKind === "room"
                        ? "Airport/Douala arrival time, spa appointment preference, high-floor balcony request..."
                        : "Birthday setup, poolside preference, preferred grilled platter or bottle request..."
                    }
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-sapphire/20 bg-cream/40 px-3.5 py-2.5 text-sm text-sapphire placeholder:text-sapphire/40 focus:border-teal focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-sapphire px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-cream shadow-md transition-all hover:bg-sapphire-light disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-gold" />
                      Confirming Direct Reservation...
                    </>
                  ) : bookingKind === "room" ? (
                    "Complete Direct Room Reservation"
                  ) : (
                    "Confirm Rooftop Table Reservation"
                  )}
                </button>
              </div>
            </form>

            {/* Live Folio Summary Column */}
            <aside className="lg:col-span-5">
              <div className="sapphire-editorial-bg sticky top-28 rounded-sm border border-gold/30 p-6 text-cream shadow-[0_20px_50px_rgba(12,24,41,0.18)] sm:p-8">
                <div className="flex items-center justify-between border-b border-cream/15 pb-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                      Direct Reservation Folio
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">
                      {bookingKind === "room"
                        ? activeRoom.name
                        : activeRooftop.name}
                    </h3>
                  </div>
                  <Sparkles className="h-5 w-5 text-gold" />
                </div>

                <dl className="mt-5 space-y-3.5 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-cream/70">Booking Mode</dt>
                    <dd className="font-medium text-white">
                      {bookingKind === "room"
                        ? "Hotel Room Stay"
                        : "Rooftop Dining & Lounge"}
                    </dd>
                  </div>

                  {bookingKind === "room" ? (
                    <>
                      <div className="flex items-center justify-between">
                        <dt className="text-cream/70">Stay Dates</dt>
                        <dd className="font-medium text-white">
                          {checkIn} → {checkOut}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-cream/70">Duration</dt>
                        <dd className="font-medium text-white">
                          {nights > 0
                            ? `${nights} ${nights === 1 ? "Night" : "Nights"}`
                            : "Select valid dates"}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-cream/70">Direct Nightly Rate</dt>
                        <dd className="font-medium text-gold-light">
                          {formatXaf(activeRoom.priceXaf)}
                        </dd>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <dt className="text-cream/70">Visit Date</dt>
                        <dd className="font-medium text-white">{checkIn}</dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-cream/70">Preferred Time</dt>
                        <dd className="font-medium text-white">
                          {preferredTime}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-cream/70">Table Credit / Deposit</dt>
                        <dd className="font-medium text-gold-light">
                          {activeRooftop.priceLabel}
                        </dd>
                      </div>
                    </>
                  )}

                  <div className="flex items-center justify-between">
                    <dt className="text-cream/70">Party Size</dt>
                    <dd className="font-medium text-white">
                      {guests} {guests === 1 ? "Guest" : "Guests"}
                    </dd>
                  </div>
                </dl>

                {/* Total Box */}
                <div className="mt-6 rounded-sm border border-gold/35 bg-sapphire-deep/80 p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/75">
                      {bookingKind === "room"
                        ? "Estimated Direct Total"
                        : activeRooftop.priceXaf === 0
                          ? "Upfront Deposit"
                          : "Venue Table Credit"}
                    </span>
                    <span className="font-display text-2xl font-semibold text-gold-light sm:text-3xl">
                      {computedTotalXaf === 0 && bookingKind === "rooftop"
                        ? "0 XAF"
                        : formatXaf(computedTotalXaf)}
                    </span>
                  </div>

                  {bookingKind === "room" && otaSavingsXaf > 0 && (
                    <p className="mt-2 text-xs font-medium text-emerald-300">
                      You save {formatXaf(otaSavingsXaf)} compared to typical
                      online travel agency rates.
                    </p>
                  )}
                  {bookingKind === "rooftop" && (
                    <p className="mt-2 text-xs text-cream/70">
                      {activeRooftop.priceXaf === 0
                        ? "No deposit required. Minimum spend settled at Blue Empire Rooftop."
                        : "100% of your table credit is applied toward bottles, cocktails & grilled platters."}
                    </p>
                  )}
                </div>

                {/* Direct Perks */}
                <ul className="mt-6 space-y-2.5 text-xs text-cream/80">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                    Direct Front Desk Confirmation · Pay on Arrival or Mobile
                    Money
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-gold" />
                    Free Self-Parking, High-Speed Wi-Fi & Pool Access
                  </li>
                  <li className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 shrink-0 text-gold" />
                    1-Click WhatsApp Concierge ({HOTEL_INFO.primaryPhoneDisplay})
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
