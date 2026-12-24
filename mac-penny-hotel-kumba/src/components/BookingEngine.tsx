"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Loader2,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import {
  calculateNights,
  formatXaf,
  getRoomByIdOrName,
  HOTEL_INFO,
  ROOM_CATALOG,
} from "@/lib/rooms";
import type { HotelBookingRecord } from "@/lib/types";

interface BookingEngineProps {
  selectedRoomId: string;
  checkIn: string;
  checkOut: string;
  onChangeRoom: (roomId: string) => void;
  onChangeCheckIn: (date: string) => void;
  onChangeCheckOut: (date: string) => void;
  onBookingCreated?: (bookingCode: string) => void;
}

interface BookingSuccessState {
  booking_code: string;
  booking: HotelBookingRecord;
  whatsapp_url: string;
}

export function BookingEngine({
  selectedRoomId,
  checkIn,
  checkOut,
  onChangeRoom,
  onChangeCheckIn,
  onChangeCheckOut,
  onBookingCreated,
}: BookingEngineProps) {
  const activeRoom = getRoomByIdOrName(selectedRoomId) ?? ROOM_CATALOG[2];

  const [guests, setGuests] = useState<number>(1);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState<BookingSuccessState | null>(null);
  const [copied, setCopied] = useState(false);

  const nights = calculateNights(checkIn, checkOut);
  const validNights = nights > 0 ? nights : 0;
  const totalXaf = validNights * activeRoom.nightlyRateXaf;

  // Clamp guests if room tier changes to one with smaller maxGuests
  const effectiveGuests = Math.min(guests, activeRoom.maxGuests);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (validNights < 1) {
      setErrorMessage(
        "Check-out date must be at least one night after check-in."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_type: activeRoom.name,
          check_in: checkIn,
          check_out: checkOut,
          guests: effectiveGuests,
          guest_name: guestName.trim(),
          guest_phone: guestPhone.trim(),
          guest_email: guestEmail.trim(),
          special_requests: specialRequests.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(
          data.error ?? "Please review your details and try again."
        );
        return;
      }

      setSuccess(data as BookingSuccessState);
      onBookingCreated?.(data.booking_code);
    } catch {
      setErrorMessage(
        "Network error while submitting your reservation. Please try again or reach reception on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored gracefully
    }
  }

  function handleResetForm() {
    setSuccess(null);
    setErrorMessage(null);
    setGuestName("");
    setGuestPhone("");
    setGuestEmail("");
    setSpecialRequests("");
  }

  return (
    <section
      id="reserve"
      className="border-t border-obsidian/10 bg-parchment/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark">
            Direct Online Reservations
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl">
            Reserve Your Room Directly
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-obsidian/70 sm:text-base">
            Lock in our direct Kumba rate with zero booking fees. Receive an
            instant reservation code and optional 1-click WhatsApp confirmation
            with our 24/7 front desk.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Live Stay Summary Card */}
          <aside className="lg:col-span-5">
            <div className="overflow-hidden rounded-sm border border-obsidian/15 bg-obsidian text-alabaster shadow-xl">
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={activeRoom.image}
                  alt={activeRoom.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-light">
                      Selected Category
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-alabaster">
                      {activeRoom.name}
                    </h3>
                  </div>
                  <span className="rounded-sm bg-gold px-2.5 py-1 text-xs font-bold text-obsidian">
                    {formatXaf(activeRoom.nightlyRateXaf)}/nt
                  </span>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div className="grid grid-cols-2 gap-3 rounded-sm border border-alabaster/10 bg-obsidian-soft p-4 text-xs">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-alabaster/55">
                      Check-In
                    </span>
                    <span className="mt-1 block font-semibold text-alabaster">
                      {checkIn || "Select date"}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-alabaster/55">
                      Check-Out
                    </span>
                    <span className="mt-1 block font-semibold text-alabaster">
                      {checkOut || "Select date"}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-alabaster/55">
                      Duration
                    </span>
                    <span className="mt-1 block font-semibold text-gold-light">
                      {validNights > 0
                        ? `${validNights} Night${validNights > 1 ? "s" : ""}`
                        : "Invalid dates"}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-alabaster/55">
                      Occupancy
                    </span>
                    <span className="mt-1 block font-semibold text-alabaster">
                      {effectiveGuests} Guest{effectiveGuests > 1 ? "s" : ""}{" "}
                      <span className="text-alabaster/50">
                        (Max {activeRoom.maxGuests})
                      </span>
                    </span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2.5 border-b border-alabaster/10 pb-4 text-sm">
                  <div className="flex items-center justify-between text-alabaster/80">
                    <span>
                      {formatXaf(activeRoom.nightlyRateXaf)} ×{" "}
                      {validNights || 0} night{validNights === 1 ? "" : "s"}
                    </span>
                    <span>{formatXaf(totalXaf)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-alabaster/65">
                    <span>24/7 Generator Power, AC &amp; Wi-Fi</span>
                    <span className="text-gold-light">Included</span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-alabaster/80">
                      Total Stay Estimate
                    </span>
                    <span className="font-display text-2xl font-bold text-gold-light">
                      {validNights > 0 ? formatXaf(totalXaf) : "—"}
                    </span>
                  </div>
                </div>

                {/* Payment Flexibility Note */}
                <div className="space-y-3 text-xs leading-relaxed text-alabaster/75">
                  <div className="flex items-start gap-2.5">
                    <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <p>
                      <strong className="text-alabaster">
                        Flexible Payment:
                      </strong>{" "}
                      Pay seamlessly upon arrival at Reception in Cash (XAF),{" "}
                      <strong className="text-alabaster">MTN MoMo</strong>, or{" "}
                      <strong className="text-alabaster">Orange Money</strong>.
                      No credit card required online.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Zap className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                    <p>
                      Every reservation includes continuous 24/7 standby
                      generator electricity and round-the-clock reception
                      check-in.
                    </p>
                  </div>
                </div>

                {/* Instant Desk Help */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-gold/25 bg-forest/40 px-4 py-3 text-xs">
                  <span className="text-alabaster/85">Need immediate help?</span>
                  <a
                    href={HOTEL_INFO.phonePrimaryHref}
                    className="inline-flex items-center gap-1.5 font-semibold text-gold-light hover:underline"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    {HOTEL_INFO.phonePrimaryDisplay}
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Live Reservation Form or Confirmation Receipt */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-obsidian/10 bg-alabaster p-6 shadow-md sm:p-8">
              {success ? (
                <div className="animate-fade-up space-y-6">
                  <div className="flex items-start gap-4 rounded-sm border border-forest/25 bg-forest/5 p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold-light">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-forest">
                        Reservation Received
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-obsidian">
                        We Look Forward to Welcoming You,{" "}
                        {success.booking.guest_name}
                      </h3>
                      <p className="mt-1 text-sm text-obsidian/70">
                        Your reservation has been recorded with our Kumba front
                        desk. Save your booking code below to check your status
                        anytime.
                      </p>
                    </div>
                  </div>

                  {/* Highlighted Booking Code Box */}
                  <div className="flex flex-col items-start justify-between gap-4 rounded-sm border border-gold/50 bg-obsidian p-5 text-alabaster sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-light">
                        Official Booking Code
                      </span>
                      <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-alabaster sm:text-3xl">
                        {success.booking_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(success.booking_code)}
                      className="inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-obsidian-soft px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-light transition-colors hover:bg-gold hover:text-obsidian"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Code
                        </>
                      )}
                    </button>
                  </div>

                  {/* Receipt Summary */}
                  <div className="grid grid-cols-2 gap-4 rounded-sm border border-obsidian/10 bg-white p-5 text-sm sm:grid-cols-3">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-obsidian/55">
                        Room Tier
                      </span>
                      <p className="mt-0.5 font-semibold text-obsidian">
                        {success.booking.room_type}
                      </p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-obsidian/55">
                        Dates
                      </span>
                      <p className="mt-0.5 font-semibold text-obsidian">
                        {success.booking.check_in} → {success.booking.check_out}
                      </p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-obsidian/55">
                        Nights &amp; Guests
                      </span>
                      <p className="mt-0.5 font-semibold text-obsidian">
                        {success.booking.nights} night
                        {success.booking.nights > 1 ? "s" : ""} ·{" "}
                        {success.booking.guests} guest
                        {success.booking.guests > 1 ? "s" : ""}
                      </p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-obsidian/55">
                        Total Estimate
                      </span>
                      <p className="mt-0.5 font-display text-lg font-bold text-forest">
                        {formatXaf(success.booking.total_xaf)}
                      </p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-obsidian/55">
                        Status
                      </span>
                      <p className="mt-1 inline-flex items-center rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-semibold capitalize text-gold-dark">
                        {success.booking.status}
                      </p>
                    </div>
                  </div>

                  {/* Primary WhatsApp Confirmation CTA */}
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={success.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-alabaster shadow-md transition-colors hover:bg-forest-light"
                    >
                      <MessageCircle className="h-4 w-4 text-gold-light" />
                      Send Confirmation via WhatsApp ({HOTEL_INFO.whatsappDisplay})
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center justify-center rounded-sm border border-obsidian/20 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:bg-parchment"
                    >
                      Book Another Room
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="flex items-center justify-between border-b border-obsidian/10 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-obsidian">
                        Guest &amp; Stay Details
                      </h3>
                      <p className="text-xs text-obsidian/65">
                        All rates are calculated automatically in Central
                        African CFA Francs (XAF).
                      </p>
                    </div>
                    <ShieldCheck className="hidden h-6 w-6 text-forest sm:block" />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Room Tier & Guests */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-room-tier"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                      >
                        Room Tier *
                      </label>
                      <select
                        id="booking-room-tier"
                        value={activeRoom.id}
                        onChange={(e) => onChangeRoom(e.target.value)}
                        required
                        className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm font-medium text-obsidian focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      >
                        {ROOM_CATALOG.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} — {formatXaf(room.nightlyRateXaf)}/night
                            (Max {room.maxGuests})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                      >
                        <Users className="h-3.5 w-3.5 text-gold-dark" />
                        Guests *
                      </label>
                      <select
                        id="booking-guests"
                        value={effectiveGuests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        required
                        className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm font-medium text-obsidian focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      >
                        {Array.from(
                          { length: activeRoom.maxGuests },
                          (_, i) => i + 1
                        ).map((n) => (
                          <option key={n} value={n}>
                            {n} Guest{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Check-in & Check-out */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-check-in"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                      >
                        <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                        Check-In Date *
                      </label>
                      <input
                        id="booking-check-in"
                        type="date"
                        value={checkIn}
                        onChange={(e) => onChangeCheckIn(e.target.value)}
                        required
                        className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm font-medium text-obsidian focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-check-out"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                      >
                        <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                        Check-Out Date *
                      </label>
                      <input
                        id="booking-check-out"
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => onChangeCheckOut(e.target.value)}
                        required
                        className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm font-medium text-obsidian focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>

                  {/* Guest Name & Phone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-guest-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-guest-name"
                        type="text"
                        required
                        placeholder="e.g., Ndip Samuel Ashu"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-guest-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="booking-guest-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XXX XXX"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>

                  {/* Optional Email */}
                  <div>
                    <label
                      htmlFor="booking-guest-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                    >
                      Email Address{" "}
                      <span className="font-normal normal-case text-obsidian/50">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="booking-guest-email"
                      type="email"
                      placeholder="guest@example.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label
                      htmlFor="booking-special-requests"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-obsidian/75"
                    >
                      Arrival Time or Special Requests{" "}
                      <span className="font-normal normal-case text-obsidian/50">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="booking-special-requests"
                      rows={3}
                      placeholder="e.g., Late arrival from Buea at 9:30 PM, quiet upper floor preferred..."
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting || validNights < 1}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-obsidian px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-alabaster shadow-md transition-colors hover:bg-forest disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-gold-light" />
                        Confirming with Front Desk...
                      </>
                    ) : (
                      <>
                        Confirm Reservation ·{" "}
                        {validNights > 0 ? formatXaf(totalXaf) : "Select Dates"}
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
