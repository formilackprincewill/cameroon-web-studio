"use client";

import {
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Maximize2,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  ROOM_TIERS,
  calculateNights,
  formatXaf,
  getRoomById,
} from "@/lib/hotel";

function getDefaultDates() {
  const today = new Date();
  const checkIn = new Date(today.getTime() + 24 * 60 * 60 * 1000);
  const checkOut = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000);
  const toIso = (d: Date) => d.toISOString().slice(0, 10);
  return { checkIn: toIso(checkIn), checkOut: toIso(checkOut) };
}

interface BookingConfirmation {
  reference_code: string;
  status: string;
  room_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  guest_count: number;
  nightly_rate_xaf: number;
  total_xaf: number;
  summary: string;
  whatsapp_url: string;
}

export default function HotelExperienceClient() {
  const defaults = useMemo(() => getDefaultDates(), []);

  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOM_TIERS[1].id);
  const [checkIn, setCheckIn] = useState<string>(defaults.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaults.checkOut);
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const selectedRoom = getRoomById(selectedRoomId) ?? ROOM_TIERS[0];
  const nights = calculateNights(checkIn, checkOut);
  const validNights = nights > 0 ? nights : 0;
  const estimatedTotal = validNights * selectedRoom.rateXaf;

  function handleSelectRoom(roomId: string) {
    const room = getRoomById(roomId);
    setSelectedRoomId(roomId);
    if (room && guestCount > room.maxGuests) {
      setGuestCount(room.maxGuests);
    }
    setConfirmation(null);
    setErrorMsg(null);
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (validNights < 1) {
      setErrorMsg("Check-out date must be at least 1 night after check-in.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_id: selectedRoomId,
          check_in: checkIn,
          check_out: checkOut,
          arrival_time: arrivalTime,
          guest_count: guestCount,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          special_requests: specialRequests,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Could not complete your reservation. Please verify your details."
        );
        return;
      }

      setConfirmation(payload as BookingConfirmation);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setSpecialRequests("");
    } catch {
      setErrorMsg(
        "Network error while submitting your reservation. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Rooms & Suites Showcase */}
      <section id="rooms" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                <Sparkles className="h-3.5 w-3.5" />
                Accommodations
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-shamrock sm:text-4xl">
                Air-Conditioned Rooms &amp; Suites
              </h2>
              <p className="mt-3 text-base text-slate-muted">
                Every room at Shamrock Hotel is thoughtfully styled in warm
                natural tones with split-unit cooling, crisp linens, and 24/7
                power. Select any category below to pre-fill your instant
                booking.
              </p>
            </div>
            <div className="rounded-xl border border-shamrock/15 bg-ivory-warm px-4 py-3 text-xs text-charcoal">
              <span className="font-semibold text-shamrock">
                Transparent Direct Pricing:
              </span>{" "}
              All rates are in Central African CFA Francs (XAF) per night.
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {ROOM_TIERS.map((room) => {
              const isSelected = room.id === selectedRoomId;
              return (
                <article
                  key={room.id}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition-all duration-300 hover:shadow-xl ${
                    isSelected
                      ? "border-gold ring-2 ring-gold/30"
                      : "border-shamrock/12 hover:border-shamrock/30"
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden bg-shamrock-deep sm:h-72">
                    <img
                      src={room.image}
                      alt={`${room.name} at Shamrock Hotel Kumba`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />

                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-shamrock/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ivory backdrop-blur-sm">
                        {room.category}
                      </span>
                      {room.badge && (
                        <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-semibold text-charcoal shadow-sm">
                          {room.badge}
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-ivory">
                      <div>
                        <p className="text-xs font-medium text-ivory/80">
                          Nightly Rate
                        </p>
                        <p className="font-editorial text-2xl font-semibold">
                          {formatXaf(room.rateXaf)}
                        </p>
                      </div>
                      <span className="rounded-full border border-ivory/30 bg-charcoal/40 px-3 py-1 text-xs backdrop-blur-sm">
                        Up to {room.maxGuests} Guests
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-editorial text-2xl font-semibold text-shamrock">
                      {room.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-gold">
                      {room.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                      {room.description}
                    </p>

                    {/* Specs */}
                    <div className="mt-5 flex flex-wrap gap-4 border-y border-shamrock/10 py-3.5 text-xs font-medium text-charcoal/80">
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-4 w-4 text-gold" />
                        {room.bedConfig}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-gold" />
                        {room.sizeSqm} m²
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-gold" />
                        Max {room.maxGuests} Guests
                      </span>
                    </div>

                    {/* Amenities */}
                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2 text-xs text-slate-muted"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-shamrock" />
                          {amenity}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room.id)}
                        className={`w-full cursor-pointer rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                          isSelected
                            ? "bg-gold text-charcoal shadow-sm hover:bg-gold-light"
                            : "bg-shamrock text-ivory hover:bg-shamrock-deep"
                        }`}
                      >
                        {isSelected
                          ? "Selected · Complete Booking Below"
                          : "Book This Room"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online Room Reservation Form */}
      <section
        id="reserve"
        className="relative bg-shamrock-deep py-20 text-ivory sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Summary Column */}
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Instant Online Reservation
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-ivory sm:text-4xl">
                Reserve Your Stay at Shamrock Hotel
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                Book directly with our Kumba front desk. Your reservation is
                recorded immediately with a unique{" "}
                <span className="font-semibold text-gold-light">
                  SHK-2026-XXXX
                </span>{" "}
                reference code that you can track online at any time.
              </p>

              {/* Live Price Calculator Card */}
              <div className="mt-8 rounded-2xl border border-gold/30 bg-shamrock/65 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Live Stay Estimate
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-ivory">
                  {selectedRoom.name}
                </h3>
                <p className="mt-1 text-xs text-ivory/75">
                  {selectedRoom.bedConfig} · Up to {selectedRoom.maxGuests}{" "}
                  guests
                </p>

                <dl className="mt-5 space-y-3 border-y border-ivory/15 py-4 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-ivory/75">Nightly Rate</dt>
                    <dd className="font-semibold text-ivory">
                      {formatXaf(selectedRoom.rateXaf)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ivory/75">Stay Duration</dt>
                    <dd className="font-semibold text-ivory">
                      {validNights > 0
                        ? `${validNights} ${validNights === 1 ? "Night" : "Nights"}`
                        : "Select valid dates"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-ivory/75">Guests</dt>
                    <dd className="font-semibold text-ivory">
                      {guestCount} {guestCount === 1 ? "Guest" : "Guests"}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                    Estimated Total
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-gold-light">
                    {validNights > 0 ? formatXaf(estimatedTotal) : "—"}
                  </span>
                </div>
                <p className="mt-2 text-xs text-ivory/65">
                  No online prepayment required. Settle at check-in via Cash,
                  MTN MoMo, or Orange Money.
                </p>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-gold/25 bg-ivory p-6 text-charcoal shadow-2xl sm:p-8">
                {confirmation ? (
                  <div className="space-y-6 py-2">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-shamrock text-gold-light">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                          Reservation Recorded
                        </p>
                        <h3 className="font-editorial mt-1 text-2xl font-semibold text-shamrock">
                          We Look Forward to Welcoming You!
                        </h3>
                        <p className="mt-1 text-sm text-slate-muted">
                          Save your reference code below to check your booking
                          status anytime.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-shamrock/15 bg-ivory-warm p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-shamrock/10 pb-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-muted">
                          Reference Code
                        </span>
                        <span className="rounded-full bg-shamrock px-3.5 py-1 font-mono text-sm font-bold tracking-wider text-gold-light">
                          {confirmation.reference_code}
                        </span>
                      </div>
                      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-slate-muted">Room</dt>
                          <dd className="font-semibold text-charcoal">
                            {confirmation.room_name}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-muted">Dates</dt>
                          <dd className="font-semibold text-charcoal">
                            {confirmation.check_in} → {confirmation.check_out} (
                            {confirmation.nights}{" "}
                            {confirmation.nights === 1 ? "night" : "nights"})
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-muted">Guests</dt>
                          <dd className="font-semibold text-charcoal">
                            {confirmation.guest_count}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-muted">
                            Estimated Total
                          </dt>
                          <dd className="font-semibold text-shamrock">
                            {formatXaf(confirmation.total_xaf)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-shamrock px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-shamrock-deep"
                      >
                        <MessageCircle className="h-4 w-4 text-gold-light" />
                        Confirm on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="cursor-pointer rounded-full border border-shamrock/20 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-shamrock transition-colors hover:bg-shamrock/5"
                      >
                        Book Another Room
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="room_id"
                          className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          Room Category
                        </label>
                        <select
                          id="room_id"
                          value={selectedRoomId}
                          onChange={(e) => {
                            const nextId = e.target.value;
                            setSelectedRoomId(nextId);
                            const room = getRoomById(nextId);
                            if (room && guestCount > room.maxGuests) {
                              setGuestCount(room.maxGuests);
                            }
                          }}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-white px-4 py-3 text-sm font-medium text-charcoal outline-none transition-colors focus:border-shamrock"
                        >
                          {ROOM_TIERS.map((room) => (
                            <option key={room.id} value={room.id}>
                              {room.name} — {formatXaf(room.rateXaf)} / night
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="check_in"
                          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          <Calendar className="h-3.5 w-3.5 text-gold" />
                          Check-In Date
                        </label>
                        <input
                          id="check_in"
                          type="date"
                          required
                          value={checkIn}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="check_out"
                          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          <Calendar className="h-3.5 w-3.5 text-gold" />
                          Check-Out Date
                        </label>
                        <input
                          id="check_out"
                          type="date"
                          required
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="guest_count"
                          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          <Users className="h-3.5 w-3.5 text-gold" />
                          Number of Guests (Max {selectedRoom.maxGuests})
                        </label>
                        <select
                          id="guest_count"
                          value={guestCount}
                          onChange={(e) =>
                            setGuestCount(Number(e.target.value))
                          }
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        >
                          {Array.from(
                            { length: selectedRoom.maxGuests },
                            (_, idx) => idx + 1
                          ).map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="arrival_time"
                          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          <Clock className="h-3.5 w-3.5 text-gold" />
                          Expected Arrival
                        </label>
                        <select
                          id="arrival_time"
                          value={arrivalTime}
                          onChange={(e) => setArrivalTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        >
                          <option value="12:00">12:00 PM (Early Check-In)</option>
                          <option value="14:00">2:00 PM (Standard Check-In)</option>
                          <option value="16:00">4:00 PM</option>
                          <option value="18:00">6:00 PM</option>
                          <option value="20:00">8:00 PM (Evening Arrival)</option>
                          <option value="22:00">10:00 PM (Late Night)</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="customer_name"
                          className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          Full Name *
                        </label>
                        <input
                          id="customer_name"
                          type="text"
                          required
                          placeholder="e.g. Dr. Ndikum Emmanuel"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="customer_phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="customer_phone"
                          type="tel"
                          required
                          placeholder="e.g. +237 677 00 00 00"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="customer_email"
                          className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          Email Address (Optional)
                        </label>
                        <input
                          id="customer_email"
                          type="email"
                          placeholder="guest@example.com"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="special_requests"
                          className="block text-xs font-semibold uppercase tracking-wider text-shamrock"
                        >
                          Special Requests (Optional)
                        </label>
                        <textarea
                          id="special_requests"
                          rows={2}
                          placeholder="Airport/town directions, extra pillows, dietary notes, or quiet upper floor preference..."
                          value={specialRequests}
                          onChange={(e) => setSpecialRequests(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-shamrock/20 bg-white px-4 py-3 text-sm text-charcoal outline-none focus:border-shamrock"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-shamrock px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ivory shadow-md transition-all hover:bg-shamrock-deep disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Confirming Reservation...
                        </>
                      ) : (
                        <>
                          Complete Room Reservation ·{" "}
                          {validNights > 0 ? formatXaf(estimatedTotal) : ""}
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
    </>
  );
}
