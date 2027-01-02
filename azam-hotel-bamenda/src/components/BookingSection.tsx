"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  BedDouble,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Coffee,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ADDON_PRICES,
  calculateNights,
  formatXaf,
  HOTEL_INFO,
  ROOM_TIERS,
} from "@/lib/hotel-data";

function getIsoDateOffset(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface BookingReceipt {
  booking_code: string;
  whatsapp_url: string;
  record: {
    customer_name: string;
    customer_phone: string;
    selection_title: string;
    scheduled_date: string;
    end_date?: string | null;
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
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    ROOM_TIERS[1].id
  );
  const [checkIn, setCheckIn] = useState<string>(() => getIsoDateOffset(1));
  const [checkOut, setCheckOut] = useState<string>(() => getIsoDateOffset(3));
  const [guests, setGuests] = useState<number>(2);
  const [includeBreakfast, setIncludeBreakfast] = useState<boolean>(true);
  const [includeConference, setIncludeConference] = useState<boolean>(false);

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const selectedRoom = useMemo(
    () =>
      ROOM_TIERS.find((room) => room.id === selectedRoomId) ?? ROOM_TIERS[0],
    [selectedRoomId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const pricing = useMemo(() => {
    const validNights = nights > 0 ? nights : 0;
    const roomSubtotal = selectedRoom.priceXaf * validNights;
    const breakfastSubtotal = includeBreakfast
      ? ADDON_PRICES.buffetBreakfastPerNightXaf * validNights
      : 0;
    const conferenceSubtotal = includeConference
      ? ADDON_PRICES.conferenceRoomFlatXaf
      : 0;
    const totalXaf = roomSubtotal + breakfastSubtotal + conferenceSubtotal;
    return {
      validNights,
      roomSubtotal,
      breakfastSubtotal,
      conferenceSubtotal,
      totalXaf,
    };
  }, [selectedRoom, nights, includeBreakfast, includeConference]);

  function handleSelectRoom(roomId: string) {
    setSelectedRoomId(roomId);
    setReceipt(null);
    setErrorMessage(null);
    const el = document.getElementById("book-direct");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (pricing.validNights < 1) {
      setErrorMessage("Please select a check-out date after your check-in date.");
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
        setErrorMessage(
          data.error || "Unable to complete reservation. Please try again."
        );
        return;
      }

      setReceipt(data as BookingReceipt);
    } catch {
      setErrorMessage(
        "Network error while submitting your reservation. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="rooms" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-terracotta">
              Accommodations · Direct Rates
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-emerald-deep sm:text-5xl">
              Rooms &amp; Suites Crafted for Restful Highland Stays
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every room at Azam Hotel pairs Grassfields warmth with reliable
              essentials — 24/7 backup power, high-speed Wi-Fi, hot-water
              baths, and attentive front-desk security.
            </p>
          </div>
          <div className="rounded-2xl border border-gold/40 bg-ivory-soft px-5 py-3.5 text-sm text-emerald-deep">
            <p className="font-semibold">Direct Booking Advantage</p>
            <p className="text-xs text-muted">
              Instant confirmation code · Pay at reception or confirm via
              WhatsApp
            </p>
          </div>
        </div>

        {/* 4 Room Cards */}
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {ROOM_TIERS.map((room) => {
            const isSelected = room.id === selectedRoomId;
            return (
              <article
                key={room.id}
                className={`group overflow-hidden rounded-3xl border bg-white transition duration-300 ${
                  isSelected
                    ? "border-gold ring-2 ring-gold/30 shadow-xl shadow-emerald-deep/10"
                    : "border-emerald-deep/10 hover:border-gold/60 hover:shadow-lg"
                }`}
              >
                <div className="relative h-64 overflow-hidden bg-emerald-deep/10">
                  <img
                    src={room.image}
                    alt={`${room.name} at Azam Hotel Bamenda`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/75 via-emerald-deep/15 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    {room.badge && (
                      <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-emerald-deep shadow-sm">
                        {room.badge}
                      </span>
                    )}
                    <span className="rounded-full bg-emerald-deep/85 px-3 py-1 text-xs font-medium text-ivory backdrop-blur-sm">
                      {room.sizeSqm} · Up to {room.maxGuests} guests
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-ivory">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-gold-light">
                        {room.bedding}
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold sm:text-3xl">
                        {room.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-ivory/80">Direct rate</p>
                      <p className="text-lg font-bold text-gold-light">
                        {formatXaf(room.priceXaf)}
                        <span className="text-xs font-normal text-ivory/80">
                          {" "}
                          / night
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
                    {room.subtitle}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {room.description}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {room.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 text-xs font-medium text-emerald-deep/85"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-emerald-deep/10 pt-5">
                    <span className="text-xs text-muted">
                      Check-in {HOTEL_INFO.checkInTime} · Check-out{" "}
                      {HOTEL_INFO.checkOutTime}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                        isSelected
                          ? "bg-terracotta text-ivory"
                          : "bg-emerald-deep text-ivory hover:bg-emerald-mid"
                      }`}
                    >
                      {isSelected ? "Selected for Booking" : "Select This Room"}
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
          className="mt-16 scroll-mt-28 overflow-hidden rounded-3xl border border-emerald-deep/15 bg-white shadow-xl shadow-emerald-deep/5"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left: Booking Form */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
                <Sparkles className="h-4 w-4 text-gold" />
                <span>Direct Reservation Engine</span>
              </div>
              <h3 className="mt-2 font-editorial text-3xl font-semibold text-emerald-deep sm:text-4xl">
                Reserve Your Stay in Bamenda
              </h3>
              <p className="mt-2 text-sm text-muted">
                Calculate your exact multi-night stay in XAF, add optional
                buffet breakfast or conference access, and receive an instant{" "}
                <span className="font-semibold text-emerald-deep">
                  AZH-2027
                </span>{" "}
                confirmation receipt.
              </p>

              {receipt ? (
                <div className="mt-8 rounded-2xl border border-emerald-deep/20 bg-ivory p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-deep" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                        Reservation Received
                      </p>
                      <h4 className="mt-1 font-editorial text-3xl font-semibold text-emerald-deep">
                        Confirmation #{receipt.booking_code}
                      </h4>
                      <p className="mt-1 text-sm text-muted">
                        Thank you, {receipt.record.customer_name}. Your direct
                        reservation is logged with our 24/7 Bamenda reception
                        desk.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 rounded-xl bg-white p-4 text-sm sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-muted">Room &amp; Duration</p>
                      <p className="font-semibold text-emerald-deep">
                        {receipt.record.selection_title}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">Stay Dates</p>
                      <p className="font-semibold text-emerald-deep">
                        {receipt.record.scheduled_date} →{" "}
                        {receipt.record.end_date}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">Guests</p>
                      <p className="font-semibold text-emerald-deep">
                        {receipt.record.quantity_or_guests} guest(s)
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted">Estimated Total</p>
                      <p className="font-bold text-terracotta">
                        {formatXaf(receipt.record.total_xaf)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-deep px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-emerald-mid"
                    >
                      <MessageCircle className="h-4 w-4 text-gold-light" />
                      Share Receipt on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setNotes("");
                      }}
                      className="rounded-full border border-emerald-deep/20 px-5 py-3 text-sm font-semibold text-emerald-deep transition hover:bg-ivory-soft"
                    >
                      Make Another Booking
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="room-select"
                      className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                    >
                      Room or Suite Tier
                    </label>
                    <select
                      id="room-select"
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-3 text-sm font-medium text-emerald-deep focus:border-gold focus:outline-none"
                    >
                      {ROOM_TIERS.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} — {formatXaf(room.priceXaf)} / night
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="check-in"
                        className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                      >
                        Check-In
                      </label>
                      <input
                        id="check-in"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-3.5 py-2.5 text-sm text-emerald-deep focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="check-out"
                        className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                      >
                        Check-Out
                      </label>
                      <input
                        id="check-out"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-3.5 py-2.5 text-sm text-emerald-deep focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                      >
                        Guests
                      </label>
                      <select
                        id="guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-3.5 py-2.5 text-sm text-emerald-deep focus:border-gold focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6].map((count) => (
                          <option key={count} value={count}>
                            {count} Guest{count > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Optional Add-ons */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                        includeBreakfast
                          ? "border-gold bg-ivory"
                          : "border-emerald-deep/15 bg-white hover:border-gold/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={includeBreakfast}
                        onChange={(e) => setIncludeBreakfast(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-emerald-deep"
                      />
                      <div>
                        <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-deep">
                          <Coffee className="h-4 w-4 text-terracotta" />
                          Buffet Breakfast
                        </p>
                        <p className="mt-0.5 text-xs text-muted">
                          + {formatXaf(ADDON_PRICES.buffetBreakfastPerNightXaf)}{" "}
                          / night · Hot highland &amp; continental spread
                        </p>
                      </div>
                    </label>

                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                        includeConference
                          ? "border-gold bg-ivory"
                          : "border-emerald-deep/15 bg-white hover:border-gold/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={includeConference}
                        onChange={(e) => setIncludeConference(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-emerald-deep"
                      />
                      <div>
                        <p className="flex items-center gap-1.5 text-sm font-semibold text-emerald-deep">
                          <Briefcase className="h-4 w-4 text-terracotta" />
                          Conference Room Access
                        </p>
                        <p className="mt-0.5 text-xs text-muted">
                          + {formatXaf(ADDON_PRICES.conferenceRoomFlatXaf)} flat
                          · NGO briefings &amp; private workshops
                        </p>
                      </div>
                    </label>
                  </div>

                  {/* Guest Contact */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guest-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                      >
                        Full Name *
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        required
                        placeholder="e.g. Dr. Ngufor Elvis"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-emerald-deep placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guest-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="guest-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XXX XXX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-emerald-deep placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guest-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="guest-email"
                        type="email"
                        placeholder="guest@organization.org"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-emerald-deep placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guest-notes"
                        className="block text-xs font-semibold uppercase tracking-wider text-emerald-deep"
                      >
                        Arrival Time / Special Requests
                      </label>
                      <input
                        id="guest-notes"
                        type="text"
                        placeholder="Late arrival, airport pickup, quiet wing..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-deep/20 bg-ivory px-4 py-2.5 text-sm text-emerald-deep placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  {errorMessage && (
                    <div className="rounded-xl border border-terracotta/30 bg-terracotta/10 px-4 py-3 text-sm font-medium text-terracotta">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || pricing.validNights < 1}
                    className="w-full rounded-full bg-emerald-deep px-6 py-3.5 text-sm font-semibold text-ivory shadow-md transition hover:bg-emerald-mid disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting
                      ? "Confirming Reservation..."
                      : `Confirm Direct Reservation · ${formatXaf(pricing.totalXaf)}`}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Live XAF Calculator Summary */}
            <div className="flex flex-col justify-between bg-emerald-deep p-6 text-ivory sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Live Stay Summary
                </p>
                <h4 className="mt-2 font-editorial text-3xl font-semibold text-ivory">
                  {selectedRoom.name}
                </h4>
                <p className="mt-1 text-sm text-ivory/75">
                  {selectedRoom.bedding} · {selectedRoom.sizeSqm}
                </p>

                <div className="mt-6 space-y-3 rounded-2xl border border-ivory/15 bg-emerald-mid/50 p-5 text-sm">
                  <div className="flex items-center justify-between text-ivory/85">
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gold" />
                      Stay Duration
                    </span>
                    <span className="font-semibold text-ivory">
                      {pricing.validNights > 0
                        ? `${pricing.validNights} night${pricing.validNights > 1 ? "s" : ""}`
                        : "Select valid dates"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-ivory/85">
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4 text-gold" />
                      Guests
                    </span>
                    <span className="font-semibold text-ivory">
                      {guests} guest{guests > 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-ivory/85">
                    <span className="inline-flex items-center gap-2">
                      <BedDouble className="h-4 w-4 text-gold" />
                      Nightly Rate
                    </span>
                    <span className="font-semibold text-ivory">
                      {formatXaf(selectedRoom.priceXaf)}
                    </span>
                  </div>
                </div>

                {/* Itemized Breakdown */}
                <div className="mt-6 space-y-3 border-t border-ivory/15 pt-5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-ivory/80">
                      Room ({pricing.validNights} ×{" "}
                      {formatXaf(selectedRoom.priceXaf)})
                    </span>
                    <span className="font-medium">
                      {formatXaf(pricing.roomSubtotal)}
                    </span>
                  </div>

                  {includeBreakfast && (
                    <div className="flex items-center justify-between">
                      <span className="text-ivory/80">
                        Buffet Breakfast ({pricing.validNights} ×{" "}
                        {formatXaf(ADDON_PRICES.buffetBreakfastPerNightXaf)})
                      </span>
                      <span className="font-medium">
                        {formatXaf(pricing.breakfastSubtotal)}
                      </span>
                    </div>
                  )}

                  {includeConference && (
                    <div className="flex items-center justify-between">
                      <span className="text-ivory/80">
                        Conference Room Access
                      </span>
                      <span className="font-medium">
                        {formatXaf(pricing.conferenceSubtotal)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between border-t border-ivory/15 pt-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-gold-light">
                        Estimated Total
                      </p>
                      <p className="text-xs text-ivory/65">
                        Taxes included · No online prepayment required
                      </p>
                    </div>
                    <p className="font-editorial text-3xl font-bold text-gold-light">
                      {formatXaf(pricing.totalXaf)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-gold/30 bg-emerald-deep/60 p-4 text-xs leading-relaxed text-ivory/80">
                <p className="font-semibold text-gold-light">
                  Direct Reception Desk Guarantee
                </p>
                <p className="mt-1">
                  Check-in from {HOTEL_INFO.checkInTime}, check-out by{" "}
                  {HOTEL_INFO.checkOutTime}. Need an official pro-forma invoice
                  for an NGO mission? Mention your organization in the notes or
                  use our Missions form below.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
