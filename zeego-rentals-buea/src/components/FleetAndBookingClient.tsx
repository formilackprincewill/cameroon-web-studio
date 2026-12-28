"use client";

import { useMemo, useState } from "react";
import {
  Briefcase,
  Calendar,
  CarFront,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Fuel,
  Gauge,
  Loader2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import {
  CHAUFFEUR_DAILY_FEE_XAF,
  FLEET_CATEGORIES,
  FLEET_ITEMS,
  PICKUP_LOCATIONS,
  calculateBookingTotal,
  calculateRentalDays,
  formatXaf,
  type FleetCategoryId,
  type FleetItem,
} from "@/lib/fleet";

interface BookingConfirmation {
  reference_code: string;
  record_kind: string;
  status: string;
  total_xaf: number;
  days: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultDates(): { pickup: string; returnDate: string } {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const twoDaysLater = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { pickup: fmt(tomorrow), returnDate: fmt(twoDaysLater) };
}

export function FleetAndBookingClient() {
  const defaults = useMemo(() => getDefaultDates(), []);
  const [activeTab, setActiveTab] = useState<FleetCategoryId>("sedans");
  const [selectedId, setSelectedId] = useState<string>(FLEET_ITEMS[0].id);

  // Booking form state
  const [pickupDate, setPickupDate] = useState(defaults.pickup);
  const [returnDate, setReturnDate] = useState(defaults.returnDate);
  const [pickupTime, setPickupTime] = useState("08:30");
  const [pickupLocation, setPickupLocation] = useState(PICKUP_LOCATIONS[0]);
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [withChauffeur, setWithChauffeur] = useState(true);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const visibleFleet = useMemo(
    () => FLEET_ITEMS.filter((item) => item.category === activeTab),
    [activeTab]
  );

  const activeCategory = useMemo(
    () =>
      FLEET_CATEGORIES.find((cat) => cat.id === activeTab) ??
      FLEET_CATEGORIES[0],
    [activeTab]
  );

  const selectedItem: FleetItem = useMemo(
    () =>
      FLEET_ITEMS.find((item) => item.id === selectedId) ?? FLEET_ITEMS[0],
    [selectedId]
  );

  const rentalDays = useMemo(
    () => calculateRentalDays(pickupDate, returnDate),
    [pickupDate, returnDate]
  );

  const effectiveChauffeur = selectedItem.chauffeurIncluded
    ? true
    : withChauffeur;

  const pricing = useMemo(
    () =>
      calculateBookingTotal({
        item: selectedItem,
        days: rentalDays,
        withChauffeur: effectiveChauffeur,
      }),
    [selectedItem, rentalDays, effectiveChauffeur]
  );

  function handleSelectVehicle(item: FleetItem) {
    setSelectedId(item.id);
    if (item.chauffeurIncluded) {
      setWithChauffeur(true);
    }
    setConfirmation(null);
    setErrorMsg(null);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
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
          vehicle_id: selectedItem.id,
          pickup_date: pickupDate,
          return_date:
            selectedItem.pricingModel === "per_day" ? returnDate : pickupDate,
          pickup_time: pickupTime,
          pickup_location: pickupLocation,
          dropoff_location: dropoffLocation,
          with_chauffeur: effectiveChauffeur,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Could not complete your reservation. Please review the form."
        );
        return;
      }

      setConfirmation(payload as BookingConfirmation);
    } catch {
      setErrorMsg(
        "Network error while submitting your booking. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* FLEET & TRANSFER CATALOG */}
      <section id="fleet" className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669]">
                Transparent XAF Fleet &amp; Transfer Rates
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F141E] sm:text-4xl">
                Choose Your Vehicle or Airport Transfer
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Every vehicle in our Mayor Street, Molyko fleet undergoes a
                multi-point safety, AC, and tire audit before dispatch. Select
                any option below to calculate your exact XAF total.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0F141E] shadow-lg">
                <img
                  src="/images/fleet.jpg"
                  alt="ZeeGo Transport and Rentals maintained fleet lineup in Buea"
                  className="h-44 w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F141E] via-[#0F141E]/30 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <p className="font-display text-sm font-bold">
                      Inspected Daily in Molyko, Buea
                    </p>
                    <p className="text-xs text-slate-300">
                      Sedans · 4x4 Prado · Hilux · DLA Transfers
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F59E0B] px-2.5 py-1 text-[11px] font-bold text-[#0F141E]">
                    AC Guaranteed
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 CATEGORY TABS */}
          <div className="mt-10 flex flex-wrap gap-2.5 border-b border-slate-200 pb-4">
            {FLEET_CATEGORIES.map((category) => {
              const active = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveTab(category.id)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    active
                      ? "bg-[#0F141E] text-white shadow-md shadow-slate-900/15"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-[#059669]/50 hover:text-[#0F141E]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm text-slate-600">
            {activeCategory.description}
          </p>

          {/* VEHICLE CARDS */}
          <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleFleet.map((item) => {
              const isSelected = item.id === selectedItem.id;
              return (
                <div
                  key={item.id}
                  className={`group flex flex-col justify-between rounded-2xl border bg-white p-6 transition ${
                    isSelected
                      ? "border-[#059669] ring-2 ring-[#059669]/20 shadow-xl"
                      : "border-slate-200 shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#0F141E]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs font-medium text-slate-500">
                          {item.subtitle}
                        </p>
                      </div>
                      {item.badge && (
                        <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#059669] border border-emerald-200">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-baseline gap-1.5 border-y border-slate-100 py-4">
                      <span className="font-display text-3xl font-extrabold text-[#0F141E]">
                        {formatXaf(item.rateXaf)}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {item.rateLabel}
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs text-slate-600">
                      <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
                        <Users className="h-3.5 w-3.5 text-[#059669]" />
                        <span>{item.seats} Seats</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
                        <Gauge className="h-3.5 w-3.5 text-[#059669]" />
                        <span>{item.transmission}</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
                        <Briefcase className="h-3.5 w-3.5 text-[#F59E0B]" />
                        <span>{item.luggage}</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
                        <Fuel className="h-3.5 w-3.5 text-[#F59E0B]" />
                        <span className="truncate">{item.fuelPolicy}</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs text-slate-600"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectVehicle(item)}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                      isSelected
                        ? "bg-[#059669] text-white shadow-md shadow-[#059669]/25"
                        : "bg-[#0F141E] text-white hover:bg-[#059669]"
                    }`}
                  >
                    {isSelected ? "Selected — Complete Booking" : "Reserve Vehicle"}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ONLINE BOOKING & LIVE XAF CALCULATOR */}
      <section id="book" className="bg-obsidian-grid py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
              Instant Online Reservation
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Book Your Rental or DLA Airport Transfer
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Lock in your vehicle with zero hidden fees. You will immediately
              receive a <strong className="text-white">ZGR-2026-XXXX</strong>{" "}
              tracking reference and direct WhatsApp confirmation from our
              Molyko desk.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* LEFT: BOOKING FORM */}
            <div className="lg:col-span-7">
              {confirmation ? (
                <div className="rounded-2xl border border-[#059669]/40 bg-[#171F2E] p-7 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#059669]/20 text-[#10B981]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                        Reservation Saved
                      </p>
                      <h3 className="font-display text-2xl font-extrabold text-white">
                        Reference: {confirmation.reference_code}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-slate-300">
                    Your booking has been logged with our Mayor Street, Molyko
                    dispatch team. Save your code above to check driver
                    assignment anytime in the Live Tracker below.
                  </p>

                  <div className="mt-6 space-y-3 rounded-xl border border-white/10 bg-[#0F141E] p-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Summary</span>
                      <span className="text-right font-semibold text-white">
                        {confirmation.summary}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-slate-400">Scheduled Pickup</span>
                      <span className="font-semibold text-white">
                        {confirmation.scheduled_date} at{" "}
                        {confirmation.scheduled_time}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-white/10 pt-3">
                      <span className="text-slate-400">Estimated Total</span>
                      <span className="font-display text-lg font-extrabold text-[#10B981]">
                        {formatXaf(confirmation.total_xaf)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#059669] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#059669]/30 transition hover:bg-[#047857]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Reference on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmation(null);
                        setNotes("");
                      }}
                      className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                    >
                      Book Another Vehicle
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-white/10 bg-white p-6 text-[#0F172A] shadow-2xl sm:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Vehicle or Transfer Package
                      </label>
                      <select
                        value={selectedItem.id}
                        onChange={(e) => {
                          const found = FLEET_ITEMS.find(
                            (i) => i.id === e.target.value
                          );
                          if (found) {
                            setSelectedId(found.id);
                            if (found.chauffeurIncluded) {
                              setWithChauffeur(true);
                            }
                          }
                        }}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm font-semibold text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
                      >
                        {FLEET_CATEGORIES.map((cat) => (
                          <optgroup key={cat.id} label={cat.label}>
                            {FLEET_ITEMS.filter(
                              (item) => item.category === cat.id
                            ).map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name} — {formatXaf(item.rateXaf)}{" "}
                                {item.rateLabel}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-[#059669]" />
                        Pickup Date
                      </label>
                      <input
                        type="date"
                        required
                        value={pickupDate}
                        onChange={(e) => {
                          const next = e.target.value;
                          setPickupDate(next);
                          if (returnDate < next) setReturnDate(next);
                        }}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-[#F59E0B]" />
                        {selectedItem.pricingModel === "per_day"
                          ? "Return Date"
                          : "Return / End Date"}
                      </label>
                      <input
                        type="date"
                        required
                        min={pickupDate}
                        value={
                          selectedItem.pricingModel === "per_day"
                            ? returnDate
                            : pickupDate
                        }
                        disabled={selectedItem.pricingModel !== "per_day"}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0F141E] disabled:opacity-60 focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <Clock className="h-3.5 w-3.5 text-[#059669]" />
                        Pickup Time
                      </label>
                      <input
                        type="time"
                        required
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                        <MapPin className="h-3.5 w-3.5 text-[#059669]" />
                        Pickup Location
                      </label>
                      <select
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      >
                        {PICKUP_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* CHAUFFEUR TOGGLE */}
                    <div className="sm:col-span-2">
                      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-start gap-3">
                          <UserCheck className="mt-0.5 h-5 w-5 text-[#059669]" />
                          <div>
                            <p className="text-sm font-bold text-[#0F141E]">
                              Professional ZeeGo Chauffeur
                            </p>
                            <p className="text-xs text-slate-500">
                              {selectedItem.chauffeurIncluded
                                ? "Uniformed bilingual chauffeur is already included in this transfer/charter."
                                : `Add a vetted Buea/Douala driver for +${formatXaf(CHAUFFEUR_DAILY_FEE_XAF)} / day (recommended for DLA & Kumba).`}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={effectiveChauffeur}
                          disabled={selectedItem.chauffeurIncluded}
                          onClick={() => setWithChauffeur((v) => !v)}
                          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                            effectiveChauffeur ? "bg-[#059669]" : "bg-slate-300"
                          } ${selectedItem.chauffeurIncluded ? "opacity-75 cursor-not-allowed" : "cursor-pointer"}`}
                        >
                          <span
                            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                              effectiveChauffeur
                                ? "translate-x-6"
                                : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ndi Emmanuel"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        WhatsApp / Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Drop-off / Destination
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Douala Airport DLA / Limbe"
                        value={dropoffLocation}
                        onChange={(e) => setDropoffLocation(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Flight Number or Special Instructions
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Share DLA flight number (e.g. AF 958 / ET 925), child seat request, or corporate invoice details..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-[#0F141E] focus:border-[#059669] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#059669] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#059669]/25 transition hover:bg-[#047857] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirming Reservation...
                      </>
                    ) : (
                      <>
                        Confirm Reservation ({formatXaf(pricing.totalXaf)})
                        <ChevronRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* RIGHT: LIVE XAF CALCULATOR SUMMARY */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-2xl border border-white/15 bg-[#171F2E]/95 p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#059669]/20 text-[#10B981]">
                      <CarFront className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                        Live XAF Estimate
                      </p>
                      <h3 className="font-display text-lg font-bold text-white">
                        {selectedItem.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Base Rate</span>
                    <span className="font-semibold text-white">
                      {formatXaf(selectedItem.rateXaf)} {selectedItem.rateLabel}
                    </span>
                  </div>

                  {selectedItem.pricingModel === "per_day" && (
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Duration</span>
                      <span className="font-semibold text-white">
                        {pricing.days} day{pricing.days > 1 ? "s" : ""}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-slate-300">
                    <span>Driver Option</span>
                    <span className="font-semibold text-white">
                      {selectedItem.chauffeurIncluded
                        ? "Chauffeur Included"
                        : effectiveChauffeur
                          ? `Chauffeur (+${formatXaf(pricing.chauffeurTotalXaf)})`
                          : "Self-Drive (0 XAF)"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-300">
                    <span>Pickup Hub</span>
                    <span className="max-w-[200px] truncate text-right font-semibold text-white">
                      {pickupLocation}
                    </span>
                  </div>

                  <div className="mt-4 border-t border-white/15 pt-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Total Estimate
                      </span>
                      <span className="font-display text-3xl font-extrabold text-[#10B981]">
                        {formatXaf(pricing.totalXaf)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400">
                      Payable via MTN Mobile Money, Orange Money, cash at Mayor
                      Street Molyko, or corporate bank transfer.
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 rounded-xl border border-white/10 bg-[#0F141E] p-4 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#059669]" />
                    <span>
                      Free cancellation up to 12 hours before pickup
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#F59E0B]" />
                    <span>
                      24/7 replacement guarantee across Buea, Limbe &amp; Douala
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
