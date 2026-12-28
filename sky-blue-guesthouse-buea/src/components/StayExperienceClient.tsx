"use client";

import { useMemo, useState } from "react";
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
import {
  ROOM_CATALOG,
  SPA_ADDONS,
  calculateNights,
  calculateStayQuote,
  formatXaf,
  getRoomById,
  getSpaAddonById,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  room_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  total_xaf: number;
  long_stay_discount_xaf: number;
  summary: string;
  whatsapp_url: string;
}

function getDefaultDateOffset(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toISOString().split("T")[0];
}

export function StayExperienceClient() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    ROOM_CATALOG[1].id
  );
  const [selectedSpaId, setSelectedSpaId] = useState<string>("none");
  const [checkIn, setCheckIn] = useState<string>(() => getDefaultDateOffset(1));
  const [checkOut, setCheckOut] = useState<string>(() =>
    getDefaultDateOffset(3)
  );
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const selectedRoom = useMemo(
    () => getRoomById(selectedRoomId) ?? ROOM_CATALOG[0],
    [selectedRoomId]
  );

  const selectedSpa = useMemo(
    () => getSpaAddonById(selectedSpaId) ?? SPA_ADDONS[0],
    [selectedSpaId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const quote = useMemo(
    () => calculateStayQuote(selectedRoom, Math.max(1, nights), selectedSpa),
    [selectedRoom, nights, selectedSpa]
  );

  function handleSelectRoom(roomId: string) {
    const room = getRoomById(roomId);
    setSelectedRoomId(roomId);
    if (room && guestCount > room.maxGuests) {
      setGuestCount(room.maxGuests);
    }
    setConfirmation(null);
    setErrorMessage(null);
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSelectSpa(spaId: string) {
    setSelectedSpaId(spaId);
    setConfirmation(null);
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (nights < 1) {
      setErrorMessage("Check-out date must be at least 1 night after check-in.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_id: selectedRoom.id,
          check_in: checkIn,
          check_out: checkOut,
          arrival_time: arrivalTime,
          guest_count: guestCount,
          spa_addon_id: selectedSpa.id,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMessage(
          payload.error || "Could not complete your reservation. Please try again."
        );
        return;
      }

      setConfirmation(payload as BookingConfirmation);
    } catch {
      setErrorMessage(
        "Network error while submitting your booking. Please check your connection or message us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Accommodations Showcase */}
      <section
        id="accommodations"
        className="scroll-mt-20 py-20 sm:py-24 bg-[#F8FAFC]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
                Accommodations & Residences
              </p>
              <h2 className="mt-2 font-serif-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Sunlit Rooms & Kitchenette Apartments
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Thoughtfully proportioned for restful nights in Buea&apos;s cool
                elevation. Every stay includes 24/7 backup power, high-speed
                Wi-Fi, hot water, and secure gated parking.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#38BDF8]/35 bg-sky-50 px-4 py-2 text-xs font-semibold text-[#1E40AF] md:self-auto">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
              Automatic 10% savings on stays of 7+ nights
            </div>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {ROOM_CATALOG.map((room) => {
              const isSelected = room.id === selectedRoomId;
              return (
                <article
                  key={room.id}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                    isSelected
                      ? "border-[#1E40AF] shadow-xl shadow-[#1E40AF]/10 ring-1 ring-[#1E40AF]/20"
                      : "border-slate-200/90 shadow-sm hover:border-[#38BDF8]/60 hover:shadow-lg"
                  }`}
                >
                  <div className="relative h-60 overflow-hidden bg-slate-100">
                    <img
                      src={room.image}
                      alt={`${room.name} at Sky Blue Guest House Buea`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1E40AF] shadow-sm">
                        {room.category}
                      </span>
                      {room.badge && (
                        <span className="rounded-full bg-[#C59B5F] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
                          {room.badge}
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                      <div>
                        <h3 className="font-serif-editorial text-2xl font-semibold leading-tight">
                          {room.name}
                        </h3>
                      </div>
                      <div className="rounded-xl bg-[#0F172A]/80 px-3.5 py-2 text-right backdrop-blur-md">
                        <p className="text-base font-bold leading-none text-white">
                          {formatXaf(room.pricePerNightXaf)}
                        </p>
                        <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#38BDF8]">
                          per night
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-4 text-xs font-medium text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#1E40AF]" />
                        Up to {room.maxGuests} Guests
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-[#1E40AF]" />
                        {room.sizeSqm} m²
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-[#1E40AF]" />
                        {room.bedConfig}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {room.summary}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2 text-xs text-slate-700"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#C59B5F]" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room.id)}
                        className={`w-full rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                          isSelected
                            ? "bg-[#1E40AF] text-white shadow-md shadow-[#1E40AF]/20 hover:bg-[#152D7A]"
                            : "border border-[#1E40AF]/30 bg-sky-50/70 text-[#1E40AF] hover:bg-[#1E40AF] hover:text-white"
                        }`}
                      >
                        {isSelected ? "Selected — Complete Booking Below" : "Book This Stay"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Spa & Wellness Sanctuary */}
      <section
        id="wellness"
        className="scroll-mt-20 border-y border-slate-200/80 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-slate-900/10">
                <img
                  src="/images/spa.jpg"
                  alt="Sky Blue Guest House Spa & Wellness Sanctuary in Buea"
                  className="h-[420px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-white/15 p-4 text-white backdrop-blur-md">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
                    In-House Wellness
                  </p>
                  <p className="mt-1 font-serif-editorial text-lg">
                    Warm Eucalyptus & Herbal Serenity
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
                Spa & Wellness Options
              </p>
              <h2 className="mt-2 font-serif-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Unwind in Buea&apos;s Cool Mountain Air
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                After a long drive from Douala or a busy week in town, restore
                your calm with private in-house wellness treatments inspired by
                Mount Cameroon&apos;s botanicals. Add a ritual directly to your
                stay reservation below.
              </p>

              <div className="mt-8 space-y-4">
                {SPA_ADDONS.filter((addon) => addon.priceXaf > 0).map(
                  (addon) => {
                    const isPicked = selectedSpaId === addon.id;
                    return (
                      <div
                        key={addon.id}
                        className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 transition-all sm:flex-row sm:items-center ${
                          isPicked
                            ? "border-[#1E40AF] bg-sky-50/70"
                            : "border-slate-200 bg-[#F8FAFC] hover:border-[#38BDF8]/60"
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h3 className="font-serif-editorial text-lg font-semibold text-[#0F172A]">
                              {addon.name}
                            </h3>
                            <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200">
                              {addon.duration}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {addon.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                          <span className="text-sm font-bold text-[#1E40AF]">
                            +{formatXaf(addon.priceXaf)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleSelectSpa(addon.id)}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                              isPicked
                                ? "bg-[#1E40AF] text-white"
                                : "border border-[#1E40AF]/30 bg-white text-[#1E40AF] hover:bg-[#1E40AF] hover:text-white"
                            }`}
                          >
                            {isPicked ? "Added to Stay" : "Add to Stay"}
                          </button>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Stay Reservation Form */}
      <section
        id="reserve"
        className="scroll-mt-20 bg-mountain-mist py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
              Commission-Free Direct Booking
            </p>
            <h2 className="mt-2 font-serif-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Reserve Your Stay at Sky Blue Guest House
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Instant multi-night XAF calculation with direct reception
              confirmation. No credit card required online — settle seamlessly
              at check-in or via MTN Mobile Money / Orange Money.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Form Panel */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              {confirmation ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                        Reservation Received
                      </p>
                      <h3 className="mt-1 font-serif-editorial text-2xl font-semibold text-[#0F172A]">
                        Reference: {confirmation.reference_code}
                      </h3>
                      <p className="mt-1 text-sm text-slate-700">
                        {confirmation.summary}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-slate-500">Accommodation</p>
                      <p className="font-semibold text-[#0F172A]">
                        {confirmation.room_name}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Stay Dates</p>
                      <p className="font-semibold text-[#0F172A]">
                        {confirmation.check_in} → {confirmation.check_out} (
                        {confirmation.nights}{" "}
                        {confirmation.nights === 1 ? "night" : "nights"})
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Status</p>
                      <span className="mt-1 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-amber-900">
                        {confirmation.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Estimated Total</p>
                      <p className="text-lg font-bold text-[#1E40AF]">
                        {formatXaf(confirmation.total_xaf)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1E40AF] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#152D7A]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#38BDF8]" />
                      Confirm Fast on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmation(null);
                        setCustomerName("");
                        setCustomerPhone("");
                        setCustomerEmail("");
                        setNotes("");
                      }}
                      className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Make Another Booking
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="room_id"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Room or Residence Apartment
                    </label>
                    <select
                      id="room_id"
                      value={selectedRoomId}
                      onChange={(e) => {
                        const nextRoom = getRoomById(e.target.value);
                        setSelectedRoomId(e.target.value);
                        if (nextRoom && guestCount > nextRoom.maxGuests) {
                          setGuestCount(nextRoom.maxGuests);
                        }
                      }}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                    >
                      {ROOM_CATALOG.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} — {formatXaf(room.pricePerNightXaf)} /
                          night (up to {room.maxGuests} guests)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="check_in"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Check-In Date
                      </label>
                      <input
                        id="check_in"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="check_out"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Check-Out Date
                      </label>
                      <input
                        id="check_out"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guest_count"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Number of Guests (Max {selectedRoom.maxGuests})
                      </label>
                      <select
                        id="guest_count"
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                      >
                        {Array.from(
                          { length: selectedRoom.maxGuests },
                          (_, i) => i + 1
                        ).map((count) => (
                          <option key={count} value={count}>
                            {count} {count === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="arrival_time"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Estimated Arrival Time
                      </label>
                      <select
                        id="arrival_time"
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                      >
                        <option value="12:00">12:00 PM (Early Check-In)</option>
                        <option value="14:00">2:00 PM (Standard Check-In)</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="18:00">6:00 PM (Evening Arrival)</option>
                        <option value="20:00">8:00 PM (Late Arrival)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="spa_addon_id"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Optional Spa & Wellness Add-On
                    </label>
                    <select
                      id="spa_addon_id"
                      value={selectedSpaId}
                      onChange={(e) => setSelectedSpaId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                    >
                      {SPA_ADDONS.map((addon) => (
                        <option key={addon.id} value={addon.id}>
                          {addon.name}
                          {addon.priceXaf > 0
                            ? ` (+${formatXaf(addon.priceXaf)})`
                            : ""}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Full Name *
                      </label>
                      <input
                        id="customer_name"
                        type="text"
                        required
                        placeholder="e.g. Dr. Ngwa Emmanuel"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="customer_phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="customer_phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XXX XXX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="customer_email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="customer_email"
                      type="email"
                      placeholder="guest@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                    >
                      Special Requests (Baby cot, late check-in, Douala pickup)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Let us know how we can make your Buea stay comfortable..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/30"
                    />
                  </div>

                  {errorMessage && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || nights < 1}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E40AF] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#1E40AF]/20 transition-all hover:bg-[#152D7A] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming Reservation...
                      </>
                    ) : (
                      <>Complete Direct Reservation · {formatXaf(quote.totalXaf)}</>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Live Multi-Night XAF Quote Summary */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[#1E40AF]/15 bg-[#0F172A] p-6 text-white shadow-xl sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
                  Live Stay Estimate
                </p>
                <h3 className="mt-2 font-serif-editorial text-2xl font-semibold text-white">
                  {selectedRoom.name}
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  {selectedRoom.category} · {selectedRoom.bedConfig}
                </p>

                <div className="mt-6 space-y-3 rounded-2xl bg-white/5 p-4 text-xs text-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                      Dates
                    </span>
                    <span className="font-semibold text-white">
                      {checkIn} → {checkOut}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-slate-300">
                      <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
                      Duration
                    </span>
                    <span className="font-semibold text-white">
                      {nights > 0
                        ? `${nights} ${nights === 1 ? "Night" : "Nights"}`
                        : "Select valid dates"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-slate-300">
                      <Users className="h-3.5 w-3.5 text-[#38BDF8]" />
                      Guests
                    </span>
                    <span className="font-semibold text-white">
                      {guestCount} {guestCount === 1 ? "Guest" : "Guests"}
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>
                      {formatXaf(selectedRoom.pricePerNightXaf)} ×{" "}
                      {Math.max(1, nights)}{" "}
                      {Math.max(1, nights) === 1 ? "night" : "nights"}
                    </span>
                    <span className="font-medium text-white">
                      {formatXaf(quote.roomSubtotalXaf)}
                    </span>
                  </div>

                  {quote.longStayDiscountXaf > 0 && (
                    <div className="flex items-center justify-between text-emerald-300">
                      <span>Long-Stay Savings (10% off 7+ nights)</span>
                      <span>-{formatXaf(quote.longStayDiscountXaf)}</span>
                    </div>
                  )}

                  {quote.spaAddonXaf > 0 && (
                    <div className="flex items-center justify-between text-sky-200">
                      <span>{selectedSpa.name}</span>
                      <span>+{formatXaf(quote.spaAddonXaf)}</span>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between border-t border-white/15 pt-4">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        Total Direct Rate
                      </p>
                      <p className="text-[11px] text-[#C59B5F]">
                        No online booking fees
                      </p>
                    </div>
                    <p className="font-serif-editorial text-3xl font-bold text-white">
                      {formatXaf(quote.totalXaf)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-[#C59B5F]/30 bg-[#C59B5F]/10 p-4 text-xs leading-relaxed text-amber-100">
                  Booking directly with Sky Blue Guest House guarantees our
                  lowest nightly rate, priority room preference, and flexible
                  pay-at-reception convenience.
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
