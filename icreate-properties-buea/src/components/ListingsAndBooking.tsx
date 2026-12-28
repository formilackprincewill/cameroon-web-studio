"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  Calendar,
  CarFront,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  KeyRound,
  Loader2,
  MapPin,
  MessageCircle,
  Sparkles,
  UserCheck,
  Video,
} from "lucide-react";
import {
  CATALOG_ITEMS,
  CATEGORY_TABS,
  CHAUFFEUR_DAILY_FEE_XAF,
  formatXaf,
  type CatalogItem,
  type ListingCategory,
} from "@/lib/catalog";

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

function getDefaultDate(): string {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return tomorrow.toISOString().split("T")[0];
}

export function ListingsAndBooking() {
  const [activeCategory, setActiveCategory] =
    useState<ListingCategory>("apartments");

  // Booking form state
  const [bookingType, setBookingType] = useState<"viewing" | "rental">(
    "viewing"
  );
  const [selectedItemId, setSelectedItemId] = useState<string>(
    "apt-molyko-exec-2br"
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("10:00");
  const [visitMode, setVisitMode] = useState<"in_person" | "whatsapp_video">(
    "in_person"
  );
  const [rentalDays, setRentalDays] = useState<number>(3);
  const [driverOption, setDriverOption] = useState<
    "with_chauffeur" | "self_drive"
  >("with_chauffeur");
  const [pickupLocation, setPickupLocation] = useState(
    "Molyko–Buea Town Office"
  );
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(
    () => CATALOG_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const propertyItems = useMemo(
    () => CATALOG_ITEMS.filter((item) => item.bookingType === "viewing"),
    []
  );

  const vehicleItems = useMemo(
    () => CATALOG_ITEMS.filter((item) => item.bookingType === "rental"),
    []
  );

  const activeTabInfo = useMemo(
    () => CATEGORY_TABS.find((t) => t.id === activeCategory)!,
    [activeCategory]
  );

  const selectedItem = useMemo(
    () => CATALOG_ITEMS.find((item) => item.id === selectedItemId),
    [selectedItemId]
  );

  const estimatedRentalTotal = useMemo(() => {
    if (bookingType !== "rental" || !selectedItem) return 0;
    const chauffeurIncluded = selectedItem.id === "car-hiace-14-van";
    const daily =
      selectedItem.priceXaf +
      (driverOption === "with_chauffeur" && !chauffeurIncluded
        ? CHAUFFEUR_DAILY_FEE_XAF
        : 0);
    return daily * Math.max(1, rentalDays);
  }, [bookingType, selectedItem, driverOption, rentalDays]);

  function handleSelectFromCatalog(item: CatalogItem) {
    setBookingType(item.bookingType);
    setSelectedItemId(item.id);
    setConfirmation(null);
    setError(null);
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSwitchBookingType(nextType: "viewing" | "rental") {
    setBookingType(nextType);
    setConfirmation(null);
    setError(null);
    if (nextType === "rental") {
      if (!vehicleItems.some((v) => v.id === selectedItemId)) {
        setSelectedItemId(vehicleItems[0].id);
      }
    } else {
      if (!propertyItems.some((p) => p.id === selectedItemId)) {
        setSelectedItemId(propertyItems[0].id);
      }
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setConfirmation(null);

    try {
      const payload =
        bookingType === "rental"
          ? {
              booking_type: "rental" as const,
              item_id: selectedItemId,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              rental_days: rentalDays,
              driver_option: driverOption,
              pickup_location: pickupLocation,
              notes,
            }
          : {
              booking_type: "viewing" as const,
              item_id: selectedItemId,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              visit_mode: visitMode,
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error || "Could not submit your booking.");
        return;
      }

      setConfirmation(json as BookingConfirmation);
      setNotes("");
    } catch {
      setError(
        "Network error while submitting your booking. Please try again or contact us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <>
      {/* SECTION 1: INTERACTIVE LISTINGS & FLEET SHOWCASE */}
      <section id="listings" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#D97706] uppercase">
                Verified Portfolio &amp; Fleet
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Curated Buea Properties &amp; Executive Vehicles
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/70 sm:text-base">
                {activeTabInfo.tagline}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-[#047857]/20 bg-[#047857]/5 px-4 py-2.5 text-xs font-medium text-[#047857]">
              <Sparkles className="h-4 w-4 shrink-0" />
              Click any listing or vehicle to pre-fill your instant booking
              below.
            </div>
          </div>

          {/* 4 Category Tabs */}
          <div className="mt-8 flex flex-wrap gap-2.5 border-b border-[#0F172A]/10 pb-5">
            {CATEGORY_TABS.map((tab) => {
              const isActive = tab.id === activeCategory;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#0F172A] text-white shadow-md shadow-[#0F172A]/15"
                      : "border border-[#0F172A]/12 bg-white text-[#0F172A]/80 hover:border-[#D97706] hover:text-[#0F172A]"
                  }`}
                >
                  {tab.id === "fleet" ? (
                    <CarFront className="h-4 w-4 text-[#F59E0B]" />
                  ) : (
                    <Building2
                      className={`h-4 w-4 ${isActive ? "text-[#F59E0B]" : "text-[#047857]"}`}
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const isSelected = selectedItemId === item.id;
              return (
                <article
                  key={item.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-0.5 hover:shadow-xl ${
                    isSelected
                      ? "border-[#D97706] ring-2 ring-[#D97706]/25"
                      : "border-[#0F172A]/10"
                  }`}
                >
                  <div className="relative h-56 w-full overflow-hidden bg-[#0F172A]">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.neighborhood}`}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#0F172A]/85 px-3 py-1 text-[11px] font-semibold text-[#FDE68A] backdrop-blur-sm">
                        {item.badge}
                      </span>
                    </div>
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between text-white">
                      <div>
                        <p className="text-[11px] font-medium text-slate-200">
                          {item.bookingType === "rental"
                            ? "Daily Rental Rate"
                            : "Listed Rate"}
                        </p>
                        <p className="font-editorial text-xl font-semibold text-white">
                          {formatXaf(item.priceXaf)}{" "}
                          <span className="font-sans text-xs font-normal text-slate-200">
                            {item.priceUnit}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#047857]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.neighborhood}</span>
                    </div>

                    <h3 className="font-editorial mt-1.5 text-xl font-semibold text-[#0F172A]">
                      {item.title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#0F172A]/70">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-md bg-[#F8F7F4] px-2.5 py-1 text-[11px] font-medium text-[#0F172A]/80 ring-1 ring-[#0F172A]/8"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectFromCatalog(item)}
                      className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                        item.bookingType === "rental"
                          ? "bg-[#D97706] text-white hover:bg-[#B45309]"
                          : "bg-[#0F172A] text-white hover:bg-[#1E293B]"
                      }`}
                    >
                      {item.bookingType === "rental" ? (
                        <>
                          <CarFront className="h-4 w-4" />
                          Reserve This Vehicle
                        </>
                      ) : (
                        <>
                          <KeyRound className="h-4 w-4" />
                          Book Guided Viewing
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: ONLINE PROPERTY VIEWING & VEHICLE RENTAL BOOKING DESK */}
      <section
        id="booking"
        className="scroll-mt-20 border-y border-[#0F172A]/10 bg-white py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left summary panel */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#047857] uppercase">
                Instant Online Desk
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Schedule a Property Viewing or Reserve Your Vehicle
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/70">
                Receive an instant{" "}
                <span className="font-semibold text-[#0F172A]">
                  ICP-2026-XXXX
                </span>{" "}
                reference code saved directly to our Molyko–Buea Town dispatch
                desk, plus a one-click WhatsApp confirmation.
              </p>

              {/* Selected item summary card */}
              {selectedItem && (
                <div className="mt-7 overflow-hidden rounded-2xl border border-[#0F172A]/12 bg-[#F8F7F4]">
                  <div className="relative h-40 w-full">
                    <img
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-[11px] font-semibold tracking-wider text-[#FDE68A] uppercase">
                        Selected{" "}
                        {selectedItem.bookingType === "rental"
                          ? "Vehicle"
                          : "Property"}
                      </span>
                      <p className="font-editorial text-lg font-semibold">
                        {selectedItem.title}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2.5 p-5 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[#0F172A]/65">Location / Zone</span>
                      <span className="font-medium text-[#0F172A]">
                        {selectedItem.neighborhood}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#0F172A]/65">Listed Rate</span>
                      <span className="font-semibold text-[#0F172A]">
                        {formatXaf(selectedItem.priceXaf)}{" "}
                        {selectedItem.priceUnit}
                      </span>
                    </div>

                    {bookingType === "rental" ? (
                      <div className="mt-3 rounded-xl bg-[#0F172A] p-4 text-white">
                        <div className="flex items-center justify-between text-xs text-slate-300">
                          <span>
                            {rentalDays} day{rentalDays > 1 ? "s" : ""} ·{" "}
                            {driverOption === "with_chauffeur" ||
                            selectedItem.id === "car-hiace-14-van"
                              ? "With Chauffeur"
                              : "Self-Drive"}
                          </span>
                          <span className="text-[#F59E0B]">Est. Total</span>
                        </div>
                        <p className="font-editorial mt-1 text-2xl font-semibold text-white">
                          {formatXaf(estimatedRentalTotal)}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-3 rounded-xl bg-[#047857]/10 p-4 text-[#047857]">
                        <p className="text-xs font-semibold uppercase tracking-wide">
                          Complimentary Guided Inspection
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#047857]/90">
                          Meet our agent in person along Molyko–Buea Town Road
                          or request a live WhatsApp video tour from abroad.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right booking form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#0F172A]/12 bg-[#F8F7F4] p-6 sm:p-8">
                {/* Mode Toggle */}
                <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-white p-1.5 ring-1 ring-[#0F172A]/10">
                  <button
                    type="button"
                    onClick={() => handleSwitchBookingType("viewing")}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                      bookingType === "viewing"
                        ? "bg-[#0F172A] text-white shadow-sm"
                        : "text-[#0F172A]/70 hover:text-[#0F172A]"
                    }`}
                  >
                    <KeyRound className="h-4 w-4 text-[#F59E0B]" />
                    Property Viewing
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchBookingType("rental")}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                      bookingType === "rental"
                        ? "bg-[#D97706] text-white shadow-sm"
                        : "text-[#0F172A]/70 hover:text-[#0F172A]"
                    }`}
                  >
                    <CarFront className="h-4 w-4" />
                    Car Rental
                  </button>
                </div>

                {confirmation ? (
                  <div className="mt-6 rounded-2xl border border-[#047857]/30 bg-white p-6 shadow-sm">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#047857]" />
                      <div>
                        <h3 className="font-editorial text-xl font-semibold text-[#0F172A]">
                          Booking Received &amp; Logged!
                        </h3>
                        <p className="mt-1 text-sm text-[#0F172A]/70">
                          Save your tracking code below to check confirmation
                          status anytime in our live tracker.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0F172A] px-5 py-4 text-white">
                      <div>
                        <p className="text-[11px] font-semibold tracking-widest text-[#F59E0B] uppercase">
                          Reference Code
                        </p>
                        <p className="font-mono text-2xl font-bold tracking-wider">
                          {confirmation.reference_code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyCode(confirmation.reference_code)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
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

                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex justify-between gap-4 border-b border-[#0F172A]/8 py-2">
                        <dt className="text-[#0F172A]/60">Summary</dt>
                        <dd className="text-right font-medium text-[#0F172A]">
                          {confirmation.summary}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#0F172A]/8 py-2">
                        <dt className="text-[#0F172A]/60">Scheduled</dt>
                        <dd className="font-medium text-[#0F172A]">
                          {confirmation.scheduled_date} at{" "}
                          {confirmation.scheduled_time}
                        </dd>
                      </div>
                      {confirmation.total_xaf > 0 && (
                        <div className="flex justify-between gap-4 py-2">
                          <dt className="text-[#0F172A]/60">Estimated Total</dt>
                          <dd className="font-semibold text-[#047857]">
                            {formatXaf(confirmation.total_xaf)}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#047857] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#065F46]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Confirm on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="rounded-xl border border-[#0F172A]/15 bg-[#F8F7F4] px-5 py-3 text-sm font-semibold text-[#0F172A] hover:bg-white"
                      >
                        New Booking
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="booking-item"
                        className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                      >
                        {bookingType === "rental"
                          ? "Select Vehicle"
                          : "Select Property Listing"}
                      </label>
                      <select
                        id="booking-item"
                        value={selectedItemId}
                        onChange={(e) => setSelectedItemId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm font-medium text-[#0F172A] focus:border-[#D97706] focus:outline-none"
                      >
                        {(bookingType === "rental"
                          ? vehicleItems
                          : propertyItems
                        ).map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.title} — {formatXaf(item.priceXaf)}{" "}
                            {item.priceUnit}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                        >
                          Full Name *
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Ndi Emmanuel"
                          className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#D97706] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6XX XXX XXX"
                          className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#D97706] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="customer-email"
                          className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="customer-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#D97706] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="scheduled-date"
                          className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                        >
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                            Preferred Date *
                          </span>
                        </label>
                        <input
                          id="scheduled-date"
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#D97706] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="scheduled-time"
                          className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                        >
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#D97706]" />
                            Time *
                          </span>
                        </label>
                        <input
                          id="scheduled-time"
                          type="time"
                          required
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#D97706] focus:outline-none"
                        />
                      </div>
                    </div>

                    {bookingType === "viewing" ? (
                      <div>
                        <span className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase">
                          Inspection Format
                        </span>
                        <div className="mt-1.5 grid gap-2.5 sm:grid-cols-2">
                          <button
                            type="button"
                            onClick={() => setVisitMode("in_person")}
                            className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                              visitMode === "in_person"
                                ? "border-[#0F172A] bg-[#0F172A] text-white"
                                : "border-[#0F172A]/15 bg-white text-[#0F172A]"
                            }`}
                          >
                            <UserCheck className="h-4 w-4 text-[#F59E0B]" />
                            In-Person Guided Viewing
                          </button>
                          <button
                            type="button"
                            onClick={() => setVisitMode("whatsapp_video")}
                            className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                              visitMode === "whatsapp_video"
                                ? "border-[#047857] bg-[#047857] text-white"
                                : "border-[#0F172A]/15 bg-white text-[#0F172A]"
                            }`}
                          >
                            <Video className="h-4 w-4" />
                            Live WhatsApp Video Tour
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label
                            htmlFor="rental-days"
                            className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                          >
                            Rental Days *
                          </label>
                          <input
                            id="rental-days"
                            type="number"
                            min={1}
                            max={60}
                            required
                            value={rentalDays}
                            onChange={(e) =>
                              setRentalDays(
                                Math.max(1, Number(e.target.value) || 1)
                              )
                            }
                            className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#D97706] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="driver-option"
                            className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                          >
                            Driver Option
                          </label>
                          <select
                            id="driver-option"
                            value={driverOption}
                            onChange={(e) =>
                              setDriverOption(
                                e.target.value as
                                  | "with_chauffeur"
                                  | "self_drive"
                              )
                            }
                            className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#D97706] focus:outline-none"
                          >
                            <option value="with_chauffeur">
                              With Chauffeur (+10,000 XAF/day)
                            </option>
                            <option value="self_drive">
                              Self-Drive (Valid License)
                            </option>
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="pickup-location"
                            className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                          >
                            Pickup Point
                          </label>
                          <input
                            id="pickup-location"
                            type="text"
                            required
                            value={pickupLocation}
                            onChange={(e) => setPickupLocation(e.target.value)}
                            placeholder="Molyko Office / Douala Airport"
                            className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#D97706] focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold tracking-wide text-[#0F172A]/80 uppercase"
                      >
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          bookingType === "rental"
                            ? "e.g. Flight arrival time at Douala, destination Limbe/Buea, baby seat..."
                            : "e.g. Preferred move-in month, budget flexibility, parking needs..."
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:border-[#D97706] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#1E293B] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting to iCreate Desk...
                        </>
                      ) : bookingType === "rental" ? (
                        <>
                          <CarFront className="h-4 w-4 text-[#F59E0B]" />
                          Confirm Vehicle Reservation (
                          {formatXaf(estimatedRentalTotal)})
                        </>
                      ) : (
                        <>
                          <KeyRound className="h-4 w-4 text-[#F59E0B]" />
                          Confirm Property Viewing Appointment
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
