"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Maximize2,
  MessageCircle,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ROOM_TIERS,
  SAMPLE_BOOKING_CODE,
  calculateNights,
  formatXaf,
  getDefaultDates,
  getRoomById,
  type RoomCategory,
} from "@/lib/hotel";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  room_name: string;
  nightly_rate_xaf: number;
  check_in: string;
  check_out: string;
  nights: number;
  guests: number;
  total_xaf: number;
  summary: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_BADGE: Record<string, string> = {
  pending: "border-amber-300 bg-amber-50 text-amber-900",
  confirmed: "border-emerald-300 bg-emerald-50 text-emerald-900",
  in_progress: "border-sky-300 bg-sky-50 text-sky-900",
  ready: "border-indigo-300 bg-indigo-50 text-indigo-900",
  completed: "border-[#14213D]/30 bg-[#14213D] text-[#F9F7F3]",
  cancelled: "border-red-200 bg-red-50 text-red-800",
};

function formatStatusLabel(status?: string): string {
  if (!status) return "Pending";
  return status
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function HotelExperienceClient() {
  const defaults = useMemo(() => getDefaultDates(), []);

  // Room showcase state
  const [category, setCategory] = useState<RoomCategory>("all");

  // Booking form state
  const [roomId, setRoomId] = useState<string>(ROOM_TIERS[1].id);
  const [checkIn, setCheckIn] = useState<string>(defaults.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaults.checkOut);
  const [guests, setGuests] = useState<number>(2);
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string>("");
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Lookup state
  const [lookupCode, setLookupCode] = useState<string>("");
  const [lookupLoading, setLookupLoading] = useState<boolean>(false);
  const [lookupError, setLookupError] = useState<string>("");
  const [lookupRecord, setLookupRecord] = useState<LookupRecord | null>(null);

  const visibleRooms = useMemo(() => {
    if (category === "all") return ROOM_TIERS;
    return ROOM_TIERS.filter((room) => room.category === category);
  }, [category]);

  const selectedRoom = useMemo(
    () => getRoomById(roomId) ?? ROOM_TIERS[0],
    [roomId]
  );

  const nights = useMemo(
    () => Math.max(0, calculateNights(checkIn, checkOut)),
    [checkIn, checkOut]
  );

  const estimatedTotal = useMemo(
    () => nights * selectedRoom.rateXaf,
    [nights, selectedRoom.rateXaf]
  );

  function handleSelectRoom(id: string) {
    const picked = getRoomById(id);
    if (!picked) return;
    setRoomId(picked.id);
    if (guests > picked.maxGuests) {
      setGuests(picked.maxGuests);
    }
    setConfirmation(null);
    setBookingError("");
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleBookingSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBookingError("");

    if (nights < 1) {
      setBookingError("Check-out date must be at least 1 night after check-in.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_id: roomId,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          arrival_time: arrivalTime,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setBookingError(
          payload.error || "Could not complete your reservation."
        );
        return;
      }

      setConfirmation(payload as BookingConfirmation);
      setLookupCode(payload.reference_code);
    } catch {
      setBookingError("Network error while submitting reservation. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function runLookup(codeToCheck: string) {
    const clean = codeToCheck.trim().toUpperCase();
    if (!clean) {
      setLookupError("Please enter a reservation code.");
      return;
    }
    setLookupError("");
    setLookupRecord(null);
    setLookupLoading(true);
    try {
      const res = await fetch(`/api/lookup?code=${encodeURIComponent(clean)}`);
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setLookupError(payload.error || "Reservation not found.");
        return;
      }
      setLookupRecord(payload.record as LookupRecord);
    } catch {
      setLookupError("Unable to reach reservation lookup service right now.");
    } finally {
      setLookupLoading(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  }

  return (
    <>
      {/* 1. ROOM & SUITE SHOWCASE */}
      <section id="rooms" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67E45]">
                Accommodations
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14213D] sm:text-4xl">
                Rooms & Suites Crafted for Restful Nights
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A6577] sm:text-base">
                Every room includes split air-conditioning, 24/7 standby power,
                en-suite hot shower, and Wi-Fi. Select any category to pre-fill
                your online reservation.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="inline-flex self-start rounded-sm border border-[#14213D]/15 bg-white p-1">
              {(
                [
                  { id: "all", label: "All Accommodations" },
                  { id: "rooms", label: "Rooms" },
                  { id: "suites", label: "Suites" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors ${
                    category === tab.id
                      ? "bg-[#14213D] text-[#F9F7F3]"
                      : "text-[#1F2937]/75 hover:text-[#14213D]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleRooms.map((room) => {
              const isSelected = room.id === roomId;
              return (
                <article
                  key={room.id}
                  className={`group flex flex-col overflow-hidden rounded-sm border bg-white transition-all ${
                    isSelected
                      ? "border-[#C59B5F] ring-1 ring-[#C59B5F]/50 shadow-lg"
                      : "border-[#14213D]/10 shadow-xs hover:border-[#C59B5F]/60 hover:shadow-md"
                  }`}
                >
                  {/* Room Image */}
                  <div className="relative h-64 overflow-hidden bg-[#14213D]">
                    <img
                      src={room.image}
                      alt={`${room.name} at Kanton Hotel Kumba`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1629]/70 via-transparent to-transparent" />
                    {room.badge && (
                      <span className="absolute left-4 top-4 rounded-sm bg-[#14213D]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#C59B5F] backdrop-blur-xs">
                        {room.badge}
                      </span>
                    )}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-[#C59B5F]">
                          {room.category === "suites" ? "Signature Suite" : "Guest Room"}
                        </p>
                        <h3 className="font-serif text-2xl font-semibold">
                          {room.name}
                        </h3>
                      </div>
                      <div className="rounded-sm bg-[#0D1629]/85 px-3 py-1.5 text-right backdrop-blur-xs">
                        <p className="font-serif text-lg font-semibold text-[#C59B5F]">
                          {formatXaf(room.rateXaf)}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-white/75">
                          per night
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[#A67E45]">
                        {room.tagline}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5A6577]">
                        {room.description}
                      </p>

                      {/* Specs */}
                      <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-[#14213D]/10 py-3 text-xs font-medium text-[#14213D]">
                        <span className="inline-flex items-center gap-1.5">
                          <BedDouble className="h-4 w-4 text-[#C59B5F]" />
                          {room.bedConfig}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-4 w-4 text-[#C59B5F]" />
                          Up to {room.maxGuests} Guests
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Maximize2 className="h-3.5 w-3.5 text-[#C59B5F]" />
                          {room.sizeSqm} m²
                        </span>
                      </div>

                      {/* Amenities */}
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {room.amenities.map((amenity) => (
                          <li
                            key={amenity}
                            className="rounded-sm bg-[#F9F7F3] px-2.5 py-1 text-xs text-[#1F2937]/85 border border-[#14213D]/8"
                          >
                            {amenity}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-2">
                      <span className="text-xs text-[#5A6577]">
                        Free cancellation up to 24h prior
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room.id)}
                        className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                          isSelected
                            ? "bg-[#C59B5F] text-[#14213D]"
                            : "bg-[#14213D] text-[#F9F7F3] hover:bg-[#0D1629]"
                        }`}
                      >
                        {isSelected ? "Selected — Book Now" : "Book This Room"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ONLINE ROOM RESERVATION FORM */}
      <section
        id="reserve"
        className="border-t border-[#14213D]/10 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67E45]">
                Direct Hotel Booking
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14213D] sm:text-4xl">
                Reserve Your Stay at Kanton Hotel
              </h2>
              <p className="mt-2 text-sm text-[#5A6577]">
                Book directly with our Kumba front desk — instant confirmation
                reference code, transparent XAF rates, and pay upon arrival or
                via Mobile Money.
              </p>

              {confirmation ? (
                <div className="mt-8 rounded-sm border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
                        Reservation Received
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#14213D]">
                        We Look Forward to Welcoming You
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#14213D]/15 bg-white p-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#5A6577]">
                        Reservation Reference Code
                      </p>
                      <p className="mt-0.5 font-mono text-xl font-bold tracking-wider text-[#14213D]">
                        {confirmation.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(confirmation.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#14213D]/15 bg-[#F9F7F3] px-3 py-2 text-xs font-semibold text-[#14213D] hover:bg-[#F2EFE9]"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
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

                  <dl className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                    <div className="rounded-sm bg-white/80 p-3 border border-[#14213D]/10">
                      <dt className="text-xs text-[#5A6577]">Room Category</dt>
                      <dd className="font-semibold text-[#14213D]">
                        {confirmation.room_name}
                      </dd>
                    </div>
                    <div className="rounded-sm bg-white/80 p-3 border border-[#14213D]/10">
                      <dt className="text-xs text-[#5A6577]">Stay Dates</dt>
                      <dd className="font-semibold text-[#14213D]">
                        {confirmation.check_in} → {confirmation.check_out} (
                        {confirmation.nights} night
                        {confirmation.nights > 1 ? "s" : ""})
                      </dd>
                    </div>
                    <div className="rounded-sm bg-white/80 p-3 border border-[#14213D]/10">
                      <dt className="text-xs text-[#5A6577]">Guests</dt>
                      <dd className="font-semibold text-[#14213D]">
                        {confirmation.guests} Guest
                        {confirmation.guests > 1 ? "s" : ""}
                      </dd>
                    </div>
                    <div className="rounded-sm bg-white/80 p-3 border border-[#14213D]/10">
                      <dt className="text-xs text-[#5A6577]">Estimated Total</dt>
                      <dd className="font-serif text-lg font-bold text-[#14213D]">
                        {formatXaf(confirmation.total_xaf)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#14213D] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F9F7F3] hover:bg-[#0D1629]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
                      Send Confirmation on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="rounded-sm border border-[#14213D]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#14213D] hover:bg-[#F9F7F3]"
                    >
                      Book Another Room
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleBookingSubmit}
                  className="mt-8 space-y-5 rounded-sm border border-[#14213D]/10 bg-[#F9F7F3] p-6 sm:p-8"
                >
                  {/* Room Tier */}
                  <div>
                    <label
                      htmlFor="room_id"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                    >
                      Select Room or Suite
                    </label>
                    <select
                      id="room_id"
                      value={roomId}
                      onChange={(e) => {
                        const nextId = e.target.value;
                        setRoomId(nextId);
                        const nextRoom = getRoomById(nextId);
                        if (nextRoom && guests > nextRoom.maxGuests) {
                          setGuests(nextRoom.maxGuests);
                        }
                      }}
                      className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                    >
                      {ROOM_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.name} — {formatXaf(tier.rateXaf)} / night (up to{" "}
                          {tier.maxGuests} guests)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Check-in / Check-out / Guests */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="check_in"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                      >
                        Check-In Date
                      </label>
                      <input
                        id="check_in"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="check_out"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                      >
                        Check-Out Date
                      </label>
                      <input
                        id="check_out"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                      >
                        Guests (Max {selectedRoom.maxGuests})
                      </label>
                      <select
                        id="guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                      >
                        {Array.from(
                          { length: selectedRoom.maxGuests },
                          (_, i) => i + 1
                        ).map((count) => (
                          <option key={count} value={count}>
                            {count} Guest{count > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Guest Name & Phone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="customer_name"
                        type="text"
                        required
                        placeholder="e.g. Samuel Ashu"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="customer_phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="customer_phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Email & Arrival Time */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="customer_email"
                        type="email"
                        placeholder="guest@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="arrival_time"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                      >
                        Estimated Arrival Time
                      </label>
                      <select
                        id="arrival_time"
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                      >
                        <option value="12:00">12:00 (Early Check-In Request)</option>
                        <option value="14:00">14:00 (Standard Check-In)</option>
                        <option value="16:00">16:00 (Afternoon Arrival)</option>
                        <option value="18:00">18:00 (Evening Arrival)</option>
                        <option value="20:00">20:00 (Late Arrival)</option>
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14213D]"
                    >
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={2}
                      placeholder="Airport/town pickup, quiet upper floor, extra pillow, dietary preference..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#14213D]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#C59B5F] focus:outline-none"
                    />
                  </div>

                  {bookingError && (
                    <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                      {bookingError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || nights < 1}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#14213D] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#F9F7F3] transition-colors hover:bg-[#0D1629] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming Reservation...
                      </>
                    ) : (
                      <>
                        Confirm Room Reservation
                        <ArrowRight className="h-4 w-4 text-[#C59B5F]" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Live Stay Summary Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-sm bg-[#14213D] p-6 text-[#F9F7F3] shadow-xl sm:p-8">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
                      Live Stay Summary
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                      {selectedRoom.name}
                    </h3>
                  </div>
                  <Sparkles className="h-5 w-5 text-[#C59B5F]" />
                </div>

                <div className="mt-5 overflow-hidden rounded-sm border border-white/10">
                  <img
                    src={selectedRoom.image}
                    alt={selectedRoom.name}
                    className="h-44 w-full object-cover"
                  />
                </div>

                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <dt className="flex items-center gap-2 text-[#F9F7F3]/75">
                      <Calendar className="h-4 w-4 text-[#C59B5F]" />
                      Check-In / Check-Out
                    </dt>
                    <dd className="font-medium text-white">
                      {checkIn} → {checkOut}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <dt className="flex items-center gap-2 text-[#F9F7F3]/75">
                      <Clock className="h-4 w-4 text-[#C59B5F]" />
                      Duration
                    </dt>
                    <dd className="font-medium text-white">
                      {nights > 0
                        ? `${nights} Night${nights > 1 ? "s" : ""}`
                        : "Select valid dates"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <dt className="flex items-center gap-2 text-[#F9F7F3]/75">
                      <Users className="h-4 w-4 text-[#C59B5F]" />
                      Guests
                    </dt>
                    <dd className="font-medium text-white">
                      {guests} Guest{guests > 1 ? "s" : ""}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <dt className="text-[#F9F7F3]/75">Nightly Rate</dt>
                    <dd className="font-medium text-white">
                      {formatXaf(selectedRoom.rateXaf)} × {nights}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between pt-2">
                    <dt className="text-xs font-semibold uppercase tracking-widest text-[#C59B5F]">
                      Estimated Total
                    </dt>
                    <dd className="font-serif text-3xl font-semibold text-[#C59B5F]">
                      {formatXaf(estimatedTotal)}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 rounded-sm bg-white/5 p-3.5 text-xs leading-relaxed text-[#F9F7F3]/75">
                  No prepayment required online. Pay seamlessly at our Central
                  Kumba front desk in Cash (XAF), MTN Mobile Money, or Orange
                  Money.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LIVE RESERVATION LOOKUP */}
      <section
        id="lookup"
        className="border-t border-[#14213D]/10 bg-[#F9F7F3] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67E45]">
              Live Front-Desk Status
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14213D] sm:text-4xl">
              Check Your Reservation Status
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#5A6577]">
              Enter your Kanton Hotel booking code to view real-time front desk
              confirmation status, room assignment details, and stay total.
            </p>
          </div>

          <div className="mt-8 rounded-sm border border-[#14213D]/12 bg-white p-6 shadow-xs sm:p-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runLookup(lookupCode);
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A6577]" />
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value.toUpperCase())}
                  placeholder={`Enter booking code (e.g. ${SAMPLE_BOOKING_CODE})`}
                  className="w-full rounded-sm border border-[#14213D]/20 bg-[#F9F7F3] py-3 pl-10 pr-4 font-mono text-sm uppercase tracking-wider text-[#14213D] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={lookupLoading}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#14213D] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F9F7F3] transition-colors hover:bg-[#0D1629] disabled:opacity-60"
              >
                {lookupLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  "Track Reservation"
                )}
              </button>
            </form>

            {/* Quick Sample Button */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#5A6577]">
              <span>Try a live sample reservation:</span>
              <button
                type="button"
                onClick={() => {
                  setLookupCode(SAMPLE_BOOKING_CODE);
                  runLookup(SAMPLE_BOOKING_CODE);
                }}
                className="rounded-sm border border-[#C59B5F]/50 bg-[#F9F7F3] px-2.5 py-1 font-mono font-semibold text-[#14213D] transition-colors hover:bg-[#C59B5F]/15"
              >
                {SAMPLE_BOOKING_CODE}
              </button>
            </div>

            {lookupError && (
              <div className="mt-5 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                {lookupError}
              </div>
            )}

            {lookupRecord && (
              <div className="mt-6 rounded-sm border border-[#14213D]/15 bg-[#F9F7F3] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#14213D]/10 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#5A6577]">
                      Reservation Code
                    </p>
                    <p className="font-mono text-lg font-bold text-[#14213D]">
                      {lookupRecord.reference_code || lookupCode}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
                      STATUS_BADGE[lookupRecord.status || "pending"] ||
                      STATUS_BADGE.pending
                    }`}
                  >
                    {formatStatusLabel(lookupRecord.status)}
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#5A6577]">Primary Guest</dt>
                    <dd className="font-semibold text-[#14213D]">
                      {lookupRecord.customer_name || "Registered Guest"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5A6577]">Check-In Date</dt>
                    <dd className="font-semibold text-[#14213D]">
                      {lookupRecord.scheduled_date || "—"}{" "}
                      {lookupRecord.scheduled_time
                        ? `at ${lookupRecord.scheduled_time}`
                        : ""}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#5A6577]">Stay Summary</dt>
                    <dd className="font-medium text-[#1F2937]">
                      {lookupRecord.summary || "Room reservation at Kanton Hotel"}
                    </dd>
                  </div>
                  {typeof lookupRecord.total_xaf === "number" && (
                    <div>
                      <dt className="text-xs text-[#5A6577]">Total Amount</dt>
                      <dd className="font-serif text-xl font-bold text-[#14213D]">
                        {formatXaf(lookupRecord.total_xaf)}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
