"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Loader2,
  Maximize2,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import {
  AIRPORT_PICKUP_XAF,
  COAST_TOUR_XAF,
  ROOM_TIERS,
  calculateNights,
  calculateStayQuote,
  formatXaf,
} from "@/lib/catalog";

function addDaysIso(daysFromNow: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split("T")[0];
}

interface BookingSuccess {
  reference_code: string;
  status: string;
  room_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  total_xaf: number;
  summary: string;
  whatsapp_url: string;
}

export function BookingSection() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOM_TIERS[1].id);
  const [checkIn, setCheckIn] = useState<string>(() => addDaysIso(1));
  const [checkOut, setCheckOut] = useState<string>(() => addDaysIso(3));
  const [guestCount, setGuestCount] = useState<number>(2);
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [airportPickup, setAirportPickup] = useState<boolean>(false);
  const [coastTour, setCoastTour] = useState<boolean>(false);

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingSuccess | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const selectedRoom = useMemo(
    () => ROOM_TIERS.find((r) => r.id === selectedRoomId) ?? ROOM_TIERS[0],
    [selectedRoomId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const quote = useMemo(
    () => calculateStayQuote(selectedRoom, nights, airportPickup, coastTour),
    [selectedRoom, nights, airportPickup, coastTour]
  );

  function handleSelectRoom(roomId: string) {
    setSelectedRoomId(roomId);
    const room = ROOM_TIERS.find((r) => r.id === roomId);
    if (room && guestCount > room.maxGuests) {
      setGuestCount(room.maxGuests);
    }
    setConfirmation(null);
    setErrorMsg(null);
    const el = document.getElementById("book-direct");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Clipboard not available
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          room_id: selectedRoom.id,
          check_in: checkIn,
          check_out: checkOut,
          guest_count: guestCount,
          arrival_time: arrivalTime,
          airport_pickup: airportPickup,
          coast_tour: coastTour,
          notes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Could not complete reservation. Please check your details."
        );
        return;
      }

      setConfirmation(payload as BookingSuccess);
    } catch {
      setErrorMsg(
        "Network error while submitting your booking. Please try again or reach us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="rooms" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#1B5E4A]">
            Coastal Sanctuaries · Ambas Bay
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-[#0F2537] sm:text-5xl">
            Rooms &amp; Suites Crafted for Rest
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#0F2537]/75">
            Four thoughtfully proportioned room categories with quiet air
            conditioning, 24/7 backup power, high-speed Wi-Fi, and direct booking
            rates in XAF—no OTA markups.
          </p>
        </div>

        {/* 4 Room Cards */}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {ROOM_TIERS.map((room) => {
            const isSelected = room.id === selectedRoom.id;
            return (
              <article
                key={room.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isSelected
                    ? "border-[#C89246] shadow-xl ring-1 ring-[#C89246]/40"
                    : "border-[#0F2537]/10 shadow-sm hover:-translate-y-1 hover:shadow-lg"
                }`}
              >
                <div className="relative h-64 w-full overflow-hidden bg-[#0F2537]">
                  <img
                    src={room.image}
                    alt={`${room.name} at Victoria Guest House Hotel in Limbe`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2537]/75 via-[#0F2537]/15 to-transparent" />

                  {room.badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#FAF7F2]/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B5E4A] shadow-sm">
                      {room.badge}
                    </span>
                  )}

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FAF7F2]">
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold sm:text-3xl">
                        {room.name}
                      </h3>
                      <p className="text-xs text-[#FAF7F2]/85">{room.tagline}</p>
                    </div>
                    <div className="rounded-xl bg-[#0F2537]/85 px-3.5 py-2 text-right backdrop-blur-sm">
                      <p className="text-sm font-bold text-[#DFB16D]">
                        {formatXaf(room.pricePerNightXaf)}
                      </p>
                      <p className="text-[10px] uppercase tracking-wider text-[#FAF7F2]/75">
                        per night
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 border-b border-[#0F2537]/10 pb-4 text-xs font-medium text-[#0F2537]/75">
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-4 w-4 text-[#C89246]" />
                        {room.bedConfig}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-[#C89246]" />
                        Up to {room.maxGuests} Guests
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-4 w-4 text-[#C89246]" />
                        {room.sizeSqm} m²
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#0F2537]/80">
                      {room.description}
                    </p>

                    <ul className="mt-4 grid grid-cols-2 gap-2">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2 text-xs text-[#0F2537]/80"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#1B5E4A]" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      className={`w-full rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                        isSelected
                          ? "bg-[#1B5E4A] text-[#FAF7F2] shadow-sm"
                          : "bg-[#0F2537] text-[#FAF7F2] hover:bg-[#C89246] hover:text-[#0F2537]"
                      }`}
                    >
                      {isSelected ? "Selected for Direct Booking" : "Select Room & Calculate Stay"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Direct Booking Engine */}
        <div
          id="book-direct"
          className="mt-16 scroll-mt-24 overflow-hidden rounded-3xl border border-[#0F2537]/12 bg-[#0F2537] text-[#FAF7F2] shadow-2xl"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Live Quote Column */}
            <div className="flex flex-col justify-between bg-[#091824] p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C89246]/40 bg-[#C89246]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFB16D]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Direct Rate Calculator
                </div>
                <h3 className="mt-4 font-editorial text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
                  Book Direct &amp; Save
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/75">
                  Instant reservation code, flexible check-in at 14:00, and zero
                  booking fees. Pay upon arrival or confirm via Mobile Money /
                  WhatsApp.
                </p>

                {/* Live Itemized Breakdown */}
                <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFB16D]">
                    Stay Summary
                  </p>
                  <p className="mt-1 font-editorial text-2xl font-semibold text-white">
                    {selectedRoom.name}
                  </p>
                  <p className="text-xs text-[#FAF7F2]/70">
                    {checkIn} → {checkOut} · {quote.nights}{" "}
                    {quote.nights === 1 ? "Night" : "Nights"} · {guestCount}{" "}
                    {guestCount === 1 ? "Guest" : "Guests"}
                  </p>

                  <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm">
                    <div className="flex items-center justify-between text-[#FAF7F2]/85">
                      <span>
                        {formatXaf(selectedRoom.pricePerNightXaf)} × {quote.nights}{" "}
                        {quote.nights === 1 ? "night" : "nights"}
                      </span>
                      <span className="font-medium">
                        {formatXaf(quote.roomSubtotalXaf)}
                      </span>
                    </div>

                    {airportPickup && (
                      <div className="flex items-center justify-between text-[#FAF7F2]/85">
                        <span>Douala Airport (DLA) Pickup</span>
                        <span className="font-medium">
                          {formatXaf(quote.airportPickupXaf)}
                        </span>
                      </div>
                    )}

                    {coastTour && (
                      <div className="flex items-center justify-between text-[#FAF7F2]/85">
                        <span>Guided Limbe Coast Tour</span>
                        <span className="font-medium">
                          {formatXaf(quote.coastTourXaf)}
                        </span>
                      </div>
                    )}

                    <div className="flex items-baseline justify-between border-t border-white/15 pt-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/75">
                        Estimated Total
                      </span>
                      <span className="font-editorial text-3xl font-semibold text-[#DFB16D]">
                        {formatXaf(quote.totalXaf)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-[#1B5E4A]/40 bg-[#1B5E4A]/20 p-4 text-xs leading-relaxed text-[#FAF7F2]/85">
                <p className="font-semibold text-[#DFB16D]">
                  24/7 Front Desk &amp; Secure Parking
                </p>
                <p className="mt-1">
                  Check-in from 14:00 · Check-out by 12:00 · Backup generator &amp;
                  guarded compound included with every stay.
                </p>
              </div>
            </div>

            {/* Right Booking Form or Confirmation */}
            <div className="p-7 sm:p-10 lg:col-span-7">
              {confirmation ? (
                <div className="flex h-full flex-col justify-center">
                  <div className="rounded-2xl border border-[#1B5E4A]/40 bg-[#1B5E4A]/20 p-6 sm:p-8">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-8 w-8 text-[#DFB16D]" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFB16D]">
                          Reservation Recorded
                        </p>
                        <h4 className="font-editorial text-3xl font-semibold text-white">
                          We Look Forward to Welcoming You
                        </h4>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/15 bg-[#091824]/80 px-5 py-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#FAF7F2]/65">
                          Confirmation Reference Code
                        </p>
                        <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#DFB16D]">
                          {confirmation.reference_code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(confirmation.reference_code)}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#DFB16D]" />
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

                    <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                      <div className="rounded-lg bg-white/5 p-3">
                        <dt className="text-xs text-[#FAF7F2]/65">Accommodation</dt>
                        <dd className="mt-0.5 font-semibold text-white">
                          {confirmation.room_name}
                        </dd>
                      </div>
                      <div className="rounded-lg bg-white/5 p-3">
                        <dt className="text-xs text-[#FAF7F2]/65">Dates &amp; Duration</dt>
                        <dd className="mt-0.5 font-semibold text-white">
                          {confirmation.check_in} → {confirmation.check_out} ({confirmation.nights}{" "}
                          {confirmation.nights === 1 ? "night" : "nights"})
                        </dd>
                      </div>
                      <div className="rounded-lg bg-white/5 p-3">
                        <dt className="text-xs text-[#FAF7F2]/65">Estimated Total</dt>
                        <dd className="mt-0.5 font-semibold text-[#DFB16D]">
                          {formatXaf(confirmation.total_xaf)}
                        </dd>
                      </div>
                      <div className="rounded-lg bg-white/5 p-3">
                        <dt className="text-xs text-[#FAF7F2]/65">Booking Status</dt>
                        <dd className="mt-0.5 font-semibold capitalize text-white">
                          {confirmation.status}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C89246] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#0F2537] transition-colors hover:bg-[#DFB16D]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Confirmation via WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmation(null);
                          setNotes("");
                        }}
                        className="rounded-full border border-white/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
                      >
                        Book Another Room
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-room"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80"
                      >
                        Room or Suite
                      </label>
                      <select
                        id="booking-room"
                        value={selectedRoomId}
                        onChange={(e) => {
                          const nextId = e.target.value;
                          setSelectedRoomId(nextId);
                          const nextRoom = ROOM_TIERS.find((r) => r.id === nextId);
                          if (nextRoom && guestCount > nextRoom.maxGuests) {
                            setGuestCount(nextRoom.maxGuests);
                          }
                        }}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091824] px-3.5 py-2.5 text-sm text-white focus:border-[#C89246] focus:outline-none"
                      >
                        {ROOM_TIERS.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} ({formatXaf(room.pricePerNightXaf)}/night)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80"
                      >
                        Guests (Max {selectedRoom.maxGuests})
                      </label>
                      <select
                        id="booking-guests"
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091824] px-3.5 py-2.5 text-sm text-white focus:border-[#C89246] focus:outline-none"
                      >
                        {Array.from(
                          { length: selectedRoom.maxGuests },
                          (_, i) => i + 1
                        ).map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-checkin"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#DFB16D]" />
                        Check-In
                      </label>
                      <input
                        id="booking-checkin"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091824] px-3.5 py-2.5 text-sm text-white focus:border-[#C89246] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-checkout"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#DFB16D]" />
                        Check-Out
                      </label>
                      <input
                        id="booking-checkout"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091824] px-3.5 py-2.5 text-sm text-white focus:border-[#C89246] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-arrival"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80"
                      >
                        Est. Arrival
                      </label>
                      <select
                        id="booking-arrival"
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091824] px-3.5 py-2.5 text-sm text-white focus:border-[#C89246] focus:outline-none"
                      >
                        <option value="14:00">14:00 (Standard)</option>
                        <option value="16:00">16:00</option>
                        <option value="18:00">18:00</option>
                        <option value="20:00">20:00 (Evening)</option>
                        <option value="22:00">22:00+ (Late Arrival)</option>
                      </select>
                    </div>
                  </div>

                  {/* Optional Add-ons */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80">
                      Optional Coastal Add-Ons
                    </p>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <label
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                          airportPickup
                            ? "border-[#C89246] bg-[#C89246]/15"
                            : "border-white/15 bg-[#091824]/70 hover:border-white/30"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={airportPickup}
                          onChange={(e) => setAirportPickup(e.target.checked)}
                          className="mt-1 h-4 w-4 accent-[#C89246]"
                        />
                        <div className="text-xs">
                          <p className="flex items-center gap-1.5 font-semibold text-white">
                            <Car className="h-3.5 w-3.5 text-[#DFB16D]" />
                            Douala Airport Pickup
                          </p>
                          <p className="mt-0.5 text-[#FAF7F2]/70">
                            Private A/C transfer from DLA · +{formatXaf(AIRPORT_PICKUP_XAF)}
                          </p>
                        </div>
                      </label>

                      <label
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                          coastTour
                            ? "border-[#C89246] bg-[#C89246]/15"
                            : "border-white/15 bg-[#091824]/70 hover:border-white/30"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={coastTour}
                          onChange={(e) => setCoastTour(e.target.checked)}
                          className="mt-1 h-4 w-4 accent-[#C89246]"
                        />
                        <div className="text-xs">
                          <p className="flex items-center gap-1.5 font-semibold text-white">
                            <Compass className="h-3.5 w-3.5 text-[#DFB16D]" />
                            Limbe Coast Tour
                          </p>
                          <p className="mt-0.5 text-[#FAF7F2]/70">
                            Botanic Garden &amp; Down Beach · +{formatXaf(COAST_TOUR_XAF)}
                          </p>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Guest Contact Details */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="e.g. Ndi Emelda Fominyen"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091824] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#C89246] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091824] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#C89246] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        placeholder="guest@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091824] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#C89246] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]/80"
                      >
                        Special Requests (Optional)
                      </label>
                      <input
                        id="booking-notes"
                        type="text"
                        placeholder="Early check-in, quiet floor, flight number..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#091824] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#C89246] focus:outline-none"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-3 text-sm text-red-200">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C89246] px-6 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0F2537] shadow-lg transition-all hover:bg-[#DFB16D] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming Reservation...
                      </>
                    ) : (
                      <>
                        Confirm Direct Booking · {formatXaf(quote.totalXaf)}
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
