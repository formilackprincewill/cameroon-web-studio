"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  CarFront,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Fuel,
  Gauge,
  Loader2,
  MessageCircle,
  Settings2,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  VEHICLE_CATEGORIES,
  VEHICLE_INVENTORY,
  formatXaf,
  getVehicleById,
  type VehicleCategoryId,
  type VehicleListing,
} from "@/lib/inventory";

interface BookingConfirmation {
  reference_code: string;
  record_kind: string;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

const TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "02:00 PM",
  "03:30 PM",
  "05:00 PM",
];

function getDefaultDate(): string {
  const tomorrow = new Date(Date.now() + 86400000);
  return tomorrow.toISOString().split("T")[0];
}

export function ShowroomExperience() {
  const [activeCategory, setActiveCategory] =
    useState<VehicleCategoryId>("suvs");
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    VEHICLE_INVENTORY[0].id
  );
  const [recordKind, setRecordKind] = useState<
    "inspection" | "test_drive" | "pre_order"
  >("test_drive");

  // Booking form fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("10:30 AM");
  const [paymentPreference, setPaymentPreference] = useState<
    "cash_bank" | "installment_plan" | "trade_in_topup" | "undecided"
  >("cash_bank");
  const [bringMechanic, setBringMechanic] = useState(false);
  const [sourcingMarket, setSourcingMarket] = useState<
    | "USA / Canada"
    | "Dubai (Gulf Spec)"
    | "Europe (Belgium / Germany)"
    | "Any Best Value"
  >("USA / Canada");
  const [targetBudget, setTargetBudget] = useState("15500000");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const visibleVehicles = useMemo(
    () => VEHICLE_INVENTORY.filter((v) => v.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () =>
      VEHICLE_CATEGORIES.find((c) => c.id === activeCategory) ??
      VEHICLE_CATEGORIES[0],
    [activeCategory]
  );

  const selectedVehicle = useMemo(
    () => getVehicleById(selectedVehicleId) ?? VEHICLE_INVENTORY[0],
    [selectedVehicleId]
  );

  function handleSelectVehicle(vehicle: VehicleListing) {
    setSelectedVehicleId(vehicle.id);
    setRecordKind(vehicle.bookingKind);
    if (vehicle.category === "imports") {
      setTargetBudget(String(vehicle.priceXaf));
    }
    setConfirmation(null);
    setError(null);
    const el = document.getElementById("book-inspection");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const payload =
        recordKind === "pre_order"
          ? {
              record_kind: "pre_order" as const,
              vehicle_id: selectedVehicleId,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              payment_preference: paymentPreference,
              sourcing_market: sourcingMarket,
              target_budget_xaf: Number(targetBudget) || selectedVehicle.priceXaf,
              notes,
            }
          : {
              record_kind: recordKind,
              vehicle_id: selectedVehicleId,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              payment_preference: paymentPreference,
              bring_mechanic: bringMechanic,
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not complete your booking. Please retry.");
        return;
      }

      setConfirmation(data as BookingConfirmation);
    } catch {
      setError("Network error while booking. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <>
      {/* SECTION 1: INTERACTIVE VEHICLE INVENTORY SHOWCASE */}
      <section
        id="inventory"
        className="titanium-grid relative scroll-mt-20 bg-[#F8FAFC] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header + Showroom Spotlight Banner */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                <CarFront className="h-3.5 w-3.5" />
                Live Buea Showroom Stock
              </div>
              <h2 className="font-editorial mt-4 text-3xl font-extrabold tracking-tight text-[#0C1118] sm:text-4xl">
                Curated Vehicles Ready for{" "}
                <span className="text-[#DC2626]">Inspection</span>
              </h2>
              <p className="mt-3 max-w-2xl text-base text-slate-600">
                Every vehicle listed below is vetted for South West road
                durability, genuine mileage, and clean Cameroon customs
                documentation. Select any unit to lock in your showroom
                inspection or test drive.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0C1118] shadow-xl">
                <img
                  src="/images/showroom.jpg"
                  alt="Miky Auto Buea showroom vehicle bay"
                  className="h-52 w-full object-cover object-center opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1118] via-[#0C1118]/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#F59E0B]">
                      Miky Auto Yard · Buea
                    </div>
                    <div className="font-display text-sm font-bold text-white">
                      Mon – Sat · 08:30 AM – 06:30 PM
                    </div>
                  </div>
                  <span className="rounded-lg bg-[#DC2626] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {VEHICLE_INVENTORY.length} Listings
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Category Tabs */}
          <div className="mt-10 flex flex-wrap gap-2.5 border-b border-slate-200 pb-5">
            {VEHICLE_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                    isActive
                      ? "bg-[#0C1118] text-white shadow-lg shadow-slate-900/15"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-[#0C1118]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Active Category Description */}
          <p className="mt-4 text-sm font-medium text-slate-600">
            {activeCategoryMeta.tagline}
          </p>

          {/* Vehicle Cards Grid */}
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleVehicles.map((vehicle) => {
              const isSelected = vehicle.id === selectedVehicleId;
              return (
                <article
                  key={vehicle.id}
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-1 hover:shadow-xl ${
                    isSelected
                      ? "border-[#DC2626] ring-2 ring-[#DC2626]/20"
                      : "border-slate-200"
                  }`}
                >
                  {/* Top visual header */}
                  <div>
                    <div className="relative h-44 overflow-hidden bg-[#0C1118]">
                      <img
                        src="/images/showroom.jpg"
                        alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
                        className="h-full w-full object-cover object-center opacity-70 transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C1118] via-[#0C1118]/45 to-transparent" />

                      {/* Top badges */}
                      <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-[#0C1118]/85 px-2.5 py-1 text-[11px] font-bold text-slate-100 backdrop-blur-md">
                          {vehicle.originBadge}
                        </span>
                        {vehicle.featuredTag && (
                          <span className="rounded-lg bg-[#D97706] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                            {vehicle.featuredTag}
                          </span>
                        )}
                      </div>

                      {/* Bottom Title Overlay */}
                      <div className="absolute bottom-3.5 left-3.5 right-3.5">
                        <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                          {vehicle.year} · {vehicle.make}
                        </div>
                        <h3 className="font-display text-xl font-extrabold text-white">
                          {vehicle.model}{" "}
                          <span className="font-semibold text-slate-300">
                            {vehicle.trim}
                          </span>
                        </h3>
                      </div>
                    </div>

                    {/* Price & Spec Matrix */}
                    <div className="p-5">
                      <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            {vehicle.category === "imports"
                              ? "Estimated Landed From"
                              : "Showroom Price"}
                          </div>
                          <div className="font-editorial text-2xl font-extrabold text-[#0C1118]">
                            {formatXaf(vehicle.priceXaf)}
                          </div>
                        </div>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                          {vehicle.drivetrain}
                        </span>
                      </div>

                      {/* 4-Spec Grid */}
                      <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-slate-700">
                          <Calendar className="h-3.5 w-3.5 text-[#DC2626]" />
                          <span className="font-semibold">{vehicle.year}</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-slate-700">
                          <Settings2 className="h-3.5 w-3.5 text-[#DC2626]" />
                          <span className="font-semibold">
                            {vehicle.transmission}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-slate-700">
                          <Fuel className="h-3.5 w-3.5 text-[#D97706]" />
                          <span className="font-semibold">{vehicle.fuel}</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-slate-700">
                          <Gauge className="h-3.5 w-3.5 text-[#D97706]" />
                          <span className="font-semibold">
                            {vehicle.mileage}
                          </span>
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className="mt-4 space-y-1.5">
                        {vehicle.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-slate-600"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer Action */}
                  <div className="border-t border-slate-100 bg-slate-50/70 p-4">
                    <button
                      type="button"
                      onClick={() => handleSelectVehicle(vehicle)}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition ${
                        isSelected
                          ? "bg-[#DC2626] text-white shadow-md shadow-red-900/20"
                          : "bg-[#0C1118] text-white hover:bg-[#DC2626]"
                      }`}
                    >
                      {vehicle.category === "imports"
                        ? "Start Custom Pre-Order"
                        : "Book Inspection / Test Drive"}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: ONLINE INSPECTION / TEST DRIVE & PRE-ORDER BOOKING FORM */}
      <section
        id="book-inspection"
        className="relative scroll-mt-20 bg-[#0C1118] py-20 text-white sm:py-24"
      >
        <div className="showroom-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info & Selected Vehicle Summary */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                <Sparkles className="h-3.5 w-3.5" />
                Instant Showroom Scheduling
              </div>
              <h2 className="font-editorial mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Reserve Your Inspection or{" "}
                <span className="text-[#DC2626]">Pre-Order</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Lock in a private appointment at Miky Auto Buea. We prepare the
                vehicle, pull out the full customs &amp; VIN folder, and welcome
                your personal mechanic for a full diagnostic review.
              </p>

              {/* Selected Vehicle Card */}
              <div className="mt-7 rounded-2xl border border-white/10 bg-[#141C27] p-5">
                <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Selected Vehicle / Package
                </div>
                <div className="font-display mt-1.5 text-xl font-extrabold text-white">
                  {selectedVehicle.year} {selectedVehicle.make}{" "}
                  {selectedVehicle.model} {selectedVehicle.trim}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                  <span className="rounded-md bg-white/10 px-2 py-0.5 font-semibold">
                    {selectedVehicle.transmission}
                  </span>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 font-semibold">
                    {selectedVehicle.fuel}
                  </span>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 font-semibold">
                    {selectedVehicle.mileage}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between border-t border-white/10 pt-4">
                  <span className="text-xs font-semibold text-slate-400">
                    Reference Price
                  </span>
                  <span className="font-editorial text-2xl font-extrabold text-[#F59E0B]">
                    {formatXaf(selectedVehicle.priceXaf)}
                  </span>
                </div>
              </div>

              {/* Assurance Points */}
              <div className="mt-6 space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#DC2626]" />
                  <span>
                    Instant reference code (<strong className="text-white">MKA-2026-XXXX</strong>) saved live to our Buea desk.
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-[#F59E0B]" />
                  <span>
                    Zero obligation—inspect chassis, engine &amp; customs dossier in person.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Form / Confirmation */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-white p-6 text-[#0C1118] shadow-2xl sm:p-8">
                {confirmation ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                      <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-600" />
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-emerald-950">
                          Appointment Locked In!
                        </h3>
                        <p className="mt-1 text-sm text-emerald-800">
                          Your Miky Auto booking is now registered in our Buea
                          showroom system. Save your reference code below to
                          track status anytime.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                            Booking Reference Code
                          </div>
                          <div className="font-editorial mt-1 text-2xl font-extrabold tracking-wide text-[#DC2626]">
                            {confirmation.reference_code}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyCode(confirmation.reference_code)
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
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

                      <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs font-semibold text-slate-400">
                            Vehicle / Summary
                          </dt>
                          <dd className="mt-0.5 font-bold text-[#0C1118]">
                            {confirmation.summary}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-slate-400">
                            Scheduled Slot
                          </dt>
                          <dd className="mt-0.5 font-bold text-[#0C1118]">
                            {confirmation.scheduled_date} ·{" "}
                            {confirmation.scheduled_time}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-slate-400">
                            Estimated Value
                          </dt>
                          <dd className="mt-0.5 font-bold text-[#0C1118]">
                            {formatXaf(confirmation.total_xaf)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-slate-400">
                            Current Status
                          </dt>
                          <dd className="mt-0.5 inline-flex rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold uppercase text-amber-900">
                            {confirmation.status}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#15803D]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Booking to WhatsApp Desk
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="rounded-xl border border-slate-300 px-5 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-100"
                      >
                        Book Another Vehicle
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Booking Type Tabs */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                        Appointment Type
                      </label>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {(
                          [
                            { id: "test_drive", label: "Test Drive" },
                            { id: "inspection", label: "Full Inspection" },
                            { id: "pre_order", label: "Custom Pre-Order" },
                          ] as const
                        ).map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setRecordKind(tab.id)}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                              recordKind === tab.id
                                ? "border-[#DC2626] bg-[#DC2626] text-white"
                                : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Vehicle Selector */}
                    <div>
                      <label
                        htmlFor="vehicle-select"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                      >
                        Select Vehicle / Import Package
                      </label>
                      <select
                        id="vehicle-select"
                        value={selectedVehicleId}
                        onChange={(e) => setSelectedVehicleId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm font-semibold text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                      >
                        {VEHICLE_INVENTORY.map((v) => (
                          <option key={v.id} value={v.id}>
                            {v.year} {v.make} {v.model} {v.trim} —{" "}
                            {formatXaf(v.priceXaf)}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Conditional Pre-Order Fields */}
                    {recordKind === "pre_order" && (
                      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="sourcing-market"
                            className="block text-xs font-bold uppercase tracking-wider text-amber-950"
                          >
                            Preferred Export Market
                          </label>
                          <select
                            id="sourcing-market"
                            value={sourcingMarket}
                            onChange={(e) =>
                              setSourcingMarket(
                                e.target.value as typeof sourcingMarket
                              )
                            }
                            className="mt-1.5 w-full rounded-xl border border-amber-300 bg-white px-3 py-2.5 text-sm font-medium text-[#0C1118]"
                          >
                            <option value="USA / Canada">USA / Canada</option>
                            <option value="Dubai (Gulf Spec)">
                              Dubai (Gulf Spec)
                            </option>
                            <option value="Europe (Belgium / Germany)">
                              Europe (Belgium / Germany)
                            </option>
                            <option value="Any Best Value">
                              Any Best Value
                            </option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="target-budget"
                            className="block text-xs font-bold uppercase tracking-wider text-amber-950"
                          >
                            Target Landed Budget (XAF)
                          </label>
                          <input
                            id="target-budget"
                            type="number"
                            min={4000000}
                            step={500000}
                            value={targetBudget}
                            onChange={(e) => setTargetBudget(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-amber-300 bg-white px-3 py-2.5 text-sm font-semibold text-[#0C1118]"
                          />
                        </div>
                      </div>
                    )}

                    {/* Date & Time */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                        >
                          Preferred Date *
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="booking-time"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                        >
                          Time Slot *
                        </label>
                        <div className="relative mt-1.5">
                          <Clock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                          <select
                            id="booking-time"
                            value={scheduledTime}
                            onChange={(e) => setScheduledTime(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm font-medium text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                          >
                            {TIME_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Customer Contact */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                        >
                          Full Name *
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          required
                          placeholder="e.g. Ndi Elvis Fon"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          required
                          placeholder="+237 6XX XXX XXX"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customer-email"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="customer-email"
                          type="email"
                          placeholder="name@example.com"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="payment-pref"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                        >
                          Payment Plan
                        </label>
                        <select
                          id="payment-pref"
                          value={paymentPreference}
                          onChange={(e) =>
                            setPaymentPreference(
                              e.target.value as typeof paymentPreference
                            )
                          }
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0C1118]"
                        >
                          <option value="cash_bank">
                            Cash / Bank Transfer
                          </option>
                          <option value="trade_in_topup">
                            Trade-In + Top-Up
                          </option>
                          <option value="installment_plan">
                            Milestone / Installment Plan
                          </option>
                          <option value="undecided">Discuss at Showroom</option>
                        </select>
                      </div>
                    </div>

                    {recordKind !== "pre_order" && (
                      <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700">
                        <input
                          type="checkbox"
                          checked={bringMechanic}
                          onChange={(e) => setBringMechanic(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 accent-[#DC2626]"
                        />
                        I will bring my personal mechanic for OBD &amp; engine
                        inspection
                      </label>
                    )}

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-500"
                      >
                        Special Requests / Color / Trim Notes
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={2}
                        placeholder="e.g. Prefer pearl white interior, want to verify Douala D3 papers..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0C1118] focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-[#DC2626]/20"
                      />
                    </div>

                    {error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-red-900/25 transition hover:bg-[#B91C1C] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Confirming Appointment...
                        </>
                      ) : (
                        <>
                          Confirm Showroom Booking
                          <ArrowRight className="h-4 w-4" />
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
