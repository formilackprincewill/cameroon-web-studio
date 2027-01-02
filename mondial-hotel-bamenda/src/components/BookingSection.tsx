"use client";

import {
  BedDouble,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  Maximize2,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  ADDON_PRICES,
  calculateNights,
  formatXaf,
  getDefaultStayDates,
  HOTEL_INFO,
  ROOM_TIERS,
} from "@/lib/hotel-data";

interface BookingReceipt {
  booking_code: string;
  whatsapp_url: string;
  record: {
    customer_name: string;
    customer_phone: string;
    selection_title: string;
    scheduled_date: string;
    end_date: string;
    quantity_or_guests: number;
    total_xaf: number;
    status: string;
  };
  breakdown: {
    nights: number;
    room_subtotal_xaf: number;
    breakfast_subtotal_xaf: number;
    conference_subtotal_xaf: number;
    total_xaf: number;
  };
}

export default function BookingSection() {
  const defaultDates = useMemo(() => getDefaultStayDates(), []);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOM_TIERS[1].id);
  const [checkIn, setCheckIn] = useState<string>(defaultDates.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaultDates.checkOut);
  const [guests, setGuests] = useState<number>(1);
  const [includeBreakfast, setIncludeBreakfast] = useState<boolean>(true);
  const [includeConference, setIncludeConference] = useState<boolean>(false);

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const selectedRoom = useMemo(
    () => ROOM_TIERS.find((r) => r.id === selectedRoomId) ?? ROOM_TIERS[0],
    [selectedRoomId]
  );

  const nights = useMemo(
    () => Math.max(0, calculateNights(checkIn, checkOut)),
    [checkIn, checkOut]
  );

  const validNights = nights >= 1 ? nights : 1;
  const roomSubtotal = selectedRoom.priceXaf * validNights;
  const breakfastSubtotal = includeBreakfast
    ? ADDON_PRICES.breakfastBuffetPerNightXaf * validNights
    : 0;
  const conferenceSubtotal = includeConference
    ? ADDON_PRICES.conferenceHallFlatXaf
    : 0;
  const totalXaf = roomSubtotal + breakfastSubtotal + conferenceSubtotal;

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setErrorMsg(null);
    const bookingEl = document.getElementById("book-direct");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (nights < 1) {
      setErrorMsg("Check-out date must be at least 1 night after check-in.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_id: selectedRoom.id,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          include_breakfast: includeBreakfast,
          include_conference: includeConference,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error || "Unable to complete your reservation. Please try again."
        );
        return;
      }

      setReceipt(data as BookingReceipt);
    } catch {
      setErrorMsg(
        `Network error while submitting your reservation. Please call ${HOTEL_INFO.phonePrimary}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <section id="rooms" className="border-b border-[#0F1D33]/10 bg-[#FAF9F6] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0F6E56]">
              Rooms & Suites · Direct Best-Rate Guarantee
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0F1D33] sm:text-5xl">
              Refined Mankon Accommodations
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#0F1D33]/70">
              Four executive accommodation tiers tailored for business travelers,
              NGO delegations, and discerning guests visiting Bamenda. Reserve
              directly with zero commission fees.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-sm border border-[#C99A49]/40 bg-[#F3F0E8] px-4 py-2.5 text-xs font-medium text-[#0F1D33]">
            <Sparkles className="h-4 w-4 text-[#C99A49]" />
            <span>Check-in {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}</span>
          </div>
        </div>

        {/* 4 Room Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ROOM_TIERS.map((room) => {
            const isSelected = room.id === selectedRoomId;
            return (
              <article
                key={room.id}
                className={`group flex flex-col overflow-hidden rounded-sm border transition-all duration-300 ${
                  isSelected
                    ? "border-[#C99A49] bg-white shadow-lg ring-1 ring-[#C99A49]/40"
                    : "border-[#0F1D33]/12 bg-white hover:border-[#0F1D33]/30 hover:shadow-md"
                }`}
              >
                <div className="relative h-52 overflow-hidden bg-[#0F1D33]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D33]/75 via-[#0F1D33]/15 to-transparent" />
                  {room.badge && (
                    <span className="absolute left-3 top-3 rounded-xs bg-[#C99A49] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0F1D33]">
                      {room.badge}
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-[#FAF9F6]">
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF9F6]/85">
                      {room.category}
                    </span>
                    <span className="font-display text-2xl font-semibold text-[#FAF9F6]">
                      {room.priceXaf.toLocaleString("en-US")}
                      <span className="ml-1 font-sans text-[11px] font-normal text-[#FAF9F6]/80">
                        XAF/nt
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl font-semibold text-[#0F1D33]">
                    {room.name}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#0F1D33]/65">
                    <span className="inline-flex items-center gap-1">
                      <BedDouble className="h-3.5 w-3.5 text-[#0F6E56]" />
                      {room.bedding}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 className="h-3.5 w-3.5 text-[#0F6E56]" />
                      {room.sizeSqm}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-[#0F6E56]" />
                      Up to {room.maxGuests}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#0F1D33]/75">
                    {room.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#0F1D33]/10 pt-3">
                    {room.amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="flex items-center gap-2 text-xs text-[#0F1D33]/80"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#0F6E56]" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleSelectRoom(room.id)}
                    className={`mt-5 w-full rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                      isSelected
                        ? "bg-[#0F6E56] text-[#FAF9F6]"
                        : "border border-[#0F1D33] bg-transparent text-[#0F1D33] hover:bg-[#0F1D33] hover:text-[#FAF9F6]"
                    }`}
                  >
                    {isSelected ? "Selected for Booking" : "Select Room"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Direct Booking Engine */}
        <div
          id="book-direct"
          className="mt-16 scroll-mt-24 overflow-hidden rounded-sm border border-[#0F1D33]/15 bg-white shadow-xl"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Panel: Live Stay Calculator Summary */}
            <div className="flex flex-col justify-between bg-[#0F1D33] p-8 text-[#FAF9F6] lg:col-span-5 lg:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C99A49]">
                  Direct Booking Engine
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#FAF9F6] sm:text-4xl">
                  Reserve Your Stay Instantly
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FAF9F6]/75">
                  Lock in direct Mankon rates with instant booking reference
                  generation and priority reception confirmation.
                </p>

                {/* Selected Room Preview */}
                <div className="mt-6 rounded-sm border border-[#FAF9F6]/15 bg-[#1A2D4D]/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C99A49]">
                        Selected Tier
                      </p>
                      <p className="mt-1 font-display text-2xl font-semibold text-[#FAF9F6]">
                        {selectedRoom.name}
                      </p>
                      <p className="text-xs text-[#FAF9F6]/70">
                        {selectedRoom.bedding} · {selectedRoom.sizeSqm}
                      </p>
                    </div>
                    <p className="text-right text-sm font-semibold text-[#C99A49]">
                      {formatXaf(selectedRoom.priceXaf)}
                      <span className="block text-[10px] font-normal text-[#FAF9F6]/70">
                        per night
                      </span>
                    </p>
                  </div>
                </div>

                {/* Live XAF Breakdown */}
                <div className="mt-6 space-y-3 border-t border-[#FAF9F6]/15 pt-5 text-sm">
                  <div className="flex items-center justify-between text-[#FAF9F6]/85">
                    <span>
                      Accommodation ({validNights} night{validNights > 1 ? "s" : ""})
                    </span>
                    <span className="font-medium">{formatXaf(roomSubtotal)}</span>
                  </div>

                  {includeBreakfast && (
                    <div className="flex items-center justify-between text-[#FAF9F6]/85">
                      <span>
                        Breakfast Buffet ({validNights} × 5,000 XAF)
                      </span>
                      <span className="font-medium">
                        {formatXaf(breakfastSubtotal)}
                      </span>
                    </div>
                  )}

                  {includeConference && (
                    <div className="flex items-center justify-between text-[#FAF9F6]/85">
                      <span>Event / Conference Hall Access</span>
                      <span className="font-medium">
                        {formatXaf(conferenceSubtotal)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between border-t border-[#FAF9F6]/20 pt-4">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C99A49]">
                        Estimated Total
                      </span>
                      <p className="text-[11px] text-[#FAF9F6]/60">
                        Pay upon arrival or mobile money on confirmation
                      </p>
                    </div>
                    <span className="font-display text-3xl font-semibold text-[#FAF9F6]">
                      {formatXaf(totalXaf)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#FAF9F6]/15 pt-5 text-xs text-[#FAF9F6]/70">
                <p>
                  Need immediate assistance? Call our 24/7 Mankon Front Desk at{" "}
                  <a
                    href={HOTEL_INFO.phonePrimaryHref}
                    className="font-semibold text-[#C99A49] underline-offset-2 hover:underline"
                  >
                    {HOTEL_INFO.phonePrimary}
                  </a>{" "}
                  or{" "}
                  <a
                    href={HOTEL_INFO.phoneSecondaryHref}
                    className="font-semibold text-[#C99A49] underline-offset-2 hover:underline"
                  >
                    {HOTEL_INFO.phoneSecondary}
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Right Panel: Booking Form or Confirmation Receipt */}
            <div className="p-8 lg:col-span-7 lg:p-10">
              {receipt ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-sm border border-[#0F6E56]/30 bg-[#0F6E56]/8 p-5">
                    <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#0F6E56]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                        Direct Reservation Received
                      </p>
                      <h4 className="mt-1 font-display text-3xl font-semibold text-[#0F1D33]">
                        Thank you, {receipt.record.customer_name}
                      </h4>
                      <p className="mt-1 text-sm text-[#0F1D33]/75">
                        Your stay at {HOTEL_INFO.fullName} is logged in our
                        reception system. Save your booking code below to track
                        your confirmation status anytime.
                      </p>
                    </div>
                  </div>

                  {/* Booking Reference Box */}
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#C99A49]/50 bg-[#F3F0E8] px-5 py-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0F1D33]/65">
                        Booking Reference Code
                      </p>
                      <p className="mt-0.5 font-mono text-2xl font-bold tracking-wider text-[#0F1D33]">
                        {receipt.booking_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.booking_code)}
                      className="inline-flex items-center gap-2 rounded-sm border border-[#0F1D33]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F1D33] transition-colors hover:border-[#0F1D33]"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0F6E56]" />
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

                  {/* Receipt Details */}
                  <dl className="grid gap-3 rounded-sm border border-[#0F1D33]/10 bg-[#FAF9F6] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#0F1D33]/60">Room & Stay</dt>
                      <dd className="font-semibold text-[#0F1D33]">
                        {receipt.record.selection_title}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#0F1D33]/60">Dates</dt>
                      <dd className="font-semibold text-[#0F1D33]">
                        {receipt.record.scheduled_date} → {receipt.record.end_date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#0F1D33]/60">Guests</dt>
                      <dd className="font-semibold text-[#0F1D33]">
                        {receipt.record.quantity_or_guests} Guest
                        {receipt.record.quantity_or_guests > 1 ? "s" : ""}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#0F1D33]/60">
                        Total Estimate
                      </dt>
                      <dd className="font-semibold text-[#0F6E56]">
                        {formatXaf(receipt.breakdown.total_xaf)}
                      </dd>
                    </div>
                  </dl>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#0F6E56] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF9F6] transition-colors hover:bg-[#0B5542]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Receipt on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setCustomerName("");
                        setCustomerPhone("");
                        setCustomerEmail("");
                        setNotes("");
                      }}
                      className="rounded-sm border border-[#0F1D33]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F1D33] transition-colors hover:bg-[#0F1D33]/5"
                    >
                      New Reservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Room Selector */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-room"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#0F1D33]/75"
                      >
                        Room / Suite Category
                      </label>
                      <select
                        id="booking-room"
                        value={selectedRoomId}
                        onChange={(e) => setSelectedRoomId(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
                      >
                        {ROOM_TIERS.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} — {formatXaf(room.priceXaf)} / night
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-checkin"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0F1D33]/75"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#0F6E56]" />
                        Check-in Date
                      </label>
                      <input
                        id="booking-checkin"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-checkout"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0F1D33]/75"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#0F6E56]" />
                        Check-out Date
                      </label>
                      <input
                        id="booking-checkout"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Optional Add-ons */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="flex cursor-pointer items-start gap-3 rounded-sm border border-[#0F1D33]/15 bg-[#FAF9F6] p-3.5 transition-colors hover:border-[#C99A49]">
                      <input
                        type="checkbox"
                        checked={includeBreakfast}
                        onChange={(e) => setIncludeBreakfast(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#0F6E56]"
                      />
                      <div className="text-xs">
                        <span className="flex items-center gap-1.5 font-semibold text-[#0F1D33]">
                          <Coffee className="h-3.5 w-3.5 text-[#C99A49]" />
                          Breakfast Buffet
                        </span>
                        <span className="mt-0.5 block text-[#0F1D33]/65">
                          +5,000 XAF / night · Fresh continental & highland hot breakfast
                        </span>
                      </div>
                    </label>

                    <label className="flex cursor-pointer items-start gap-3 rounded-sm border border-[#0F1D33]/15 bg-[#FAF9F6] p-3.5 transition-colors hover:border-[#C99A49]">
                      <input
                        type="checkbox"
                        checked={includeConference}
                        onChange={(e) => setIncludeConference(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#0F6E56]"
                      />
                      <div className="text-xs">
                        <span className="flex items-center gap-1.5 font-semibold text-[#0F1D33]">
                          <Building2 className="h-3.5 w-3.5 text-[#C99A49]" />
                          Event / Conference Hall Access
                        </span>
                        <span className="mt-0.5 block text-[#0F1D33]/65">
                          +35,000 XAF flat · Meeting hall & projector setup
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* Guest Information */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#0F1D33]/75"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="e.g. Dr. Ngwa Emmanuel"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] placeholder:text-[#0F1D33]/40 focus:border-[#0F6E56] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#0F1D33]/75"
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
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] placeholder:text-[#0F1D33]/40 focus:border-[#0F6E56] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#0F1D33]/75"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        placeholder="guest@organization.org"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] placeholder:text-[#0F1D33]/40 focus:border-[#0F6E56] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#0F1D33]/75"
                      >
                        Number of Guests
                      </label>
                      <select
                        id="booking-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0F1D33] focus:border-[#0F6E56] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} Guest{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#0F1D33]/75"
                    >
                      Arrival Time or Special Requests
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      placeholder="Late arrival, airport pickup coordination, extra bedding, or NGO invoice details..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-sm border border-[#0F1D33]/20 bg-[#FAF9F6] px-3.5 py-2 text-sm text-[#0F1D33] placeholder:text-[#0F1D33]/40 focus:border-[#0F6E56] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-sm bg-[#C99A49] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0F1D33] shadow-sm transition-all hover:bg-[#DFBA72] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting
                      ? "Confirming Reservation..."
                      : `Confirm Direct Reservation · ${formatXaf(totalXaf)}`}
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
