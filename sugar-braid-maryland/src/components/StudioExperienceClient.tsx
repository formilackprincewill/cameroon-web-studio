"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MapPin,
  Phone,
  Scissors,
  Sparkles,
} from "lucide-react";
import {
  APPOINTMENT_TIME_SLOTS,
  BRAIDING_SERVICES,
  LENGTH_UPGRADES,
  SERVICE_CATEGORIES,
  STUDIO_LOCATIONS,
  formatUsd,
  type BraidingService,
  type ServiceCategoryId,
  type StudioLocationId,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  total_usd: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  studio: {
    id: string;
    name: string;
    address: string;
    phone: string;
  };
}

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toISOString().slice(0, 10);
}

export function StudioExperienceClient() {
  const [selectedLocation, setSelectedLocation] =
    useState<StudioLocationId>("silver-spring");
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategoryId>("knotless-boho");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    BRAIDING_SERVICES[0].id
  );
  const [selectedUpgradeId, setSelectedUpgradeId] = useState<string>("standard");
  const [hairColor, setHairColor] = useState<string>("1B (Natural Black)");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>(
    APPOINTMENT_TIME_SLOTS[1]
  );
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const activeStudio = useMemo(
    () =>
      STUDIO_LOCATIONS.find((s) => s.id === selectedLocation) ??
      STUDIO_LOCATIONS[0],
    [selectedLocation]
  );

  const categoryServices = useMemo(
    () => BRAIDING_SERVICES.filter((s) => s.categoryId === activeCategory),
    [activeCategory]
  );

  const selectedService = useMemo(
    () =>
      BRAIDING_SERVICES.find((s) => s.id === selectedServiceId) ??
      BRAIDING_SERVICES[0],
    [selectedServiceId]
  );

  const selectedUpgrade = useMemo(
    () =>
      LENGTH_UPGRADES.find((u) => u.id === selectedUpgradeId) ??
      LENGTH_UPGRADES[0],
    [selectedUpgradeId]
  );

  const estimatedTotalUsd =
    selectedService.priceUsd + selectedUpgrade.addUsd;

  function handleSelectServiceForBooking(service: BraidingService) {
    setSelectedServiceId(service.id);
    setConfirmation(null);
    setErrorMsg(null);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  }

  async function handleBookingSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location_id: selectedLocation,
          service_id: selectedServiceId,
          upgrade_id: selectedUpgradeId,
          hair_color: hairColor,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(
          json.error || "Unable to reserve your appointment. Please try again."
        );
        return;
      }

      setConfirmation({
        reference_code: json.reference_code,
        status: json.status,
        total_usd: json.total_usd,
        summary: json.summary,
        scheduled_date: json.scheduled_date,
        scheduled_time: json.scheduled_time,
        studio: json.studio,
      });
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setNotes("");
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
      {/* SECTION 1: INTERACTIVE MULTI-LOCATION STUDIO SELECTOR */}
      <section
        id="studios"
        className="border-t border-[#241618]/10 bg-[#F4EAE3]/55 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C58B65]">
                Two Maryland Sanctuaries
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-semibold tracking-tight text-[#241618] sm:text-5xl">
                Choose Your Sugar Braid Studio
              </h2>
              <p className="mt-3 text-base text-[#644F52]">
                Select either our flagship Silver Spring studio or our intimate
                Bowie lounge. Your chosen location automatically syncs with our
                online booking calendar below.
              </p>
            </div>

            {/* Interactive Location Switcher */}
            <div className="inline-flex rounded-full border border-[#241618]/15 bg-[#FDFBF8] p-1.5 shadow-xs">
              {STUDIO_LOCATIONS.map((loc) => {
                const isActive = loc.id === selectedLocation;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedLocation(loc.id)}
                    className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                      isActive
                        ? "bg-[#241618] text-[#FDFBF8] shadow-sm"
                        : "text-[#241618]/70 hover:text-[#241618]"
                    }`}
                  >
                    {loc.shortName}, MD
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
            {/* Editorial Studio Photography */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-[2rem] border border-[#241618]/10 bg-[#241618] shadow-xl">
                <img
                  src="/images/studio.jpg"
                  alt={`${activeStudio.name} luxury interior`}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241618]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#241618]/70 p-4 text-[#FDFBF8] backdrop-blur-md">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C58B65]">
                    Active Studio Selection
                  </p>
                  <p className="font-editorial mt-0.5 text-2xl font-medium">
                    {activeStudio.name}
                  </p>
                </div>
              </div>
            </div>

            {/* Studio Details Card */}
            <div className="flex flex-col justify-between rounded-[2rem] border border-[#241618]/10 bg-[#FDFBF8] p-7 shadow-sm sm:p-9 lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EAE3] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#241618]">
                  <MapPin className="h-3.5 w-3.5 text-[#C58B65]" />
                  {activeStudio.neighborhood}
                </span>

                <h3 className="font-editorial mt-4 text-3xl font-semibold text-[#241618]">
                  {activeStudio.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#644F52]">
                  {activeStudio.vibeNote}
                </p>

                <div className="mt-6 space-y-3 border-y border-[#241618]/10 py-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B65]" />
                    <div>
                      <p className="font-semibold text-[#241618]">
                        {activeStudio.address}
                      </p>
                      <p className="text-xs text-[#644F52]">
                        {activeStudio.cityStateZip} · {activeStudio.parkingNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#C58B65]" />
                    <a
                      href={activeStudio.phoneHref}
                      className="font-semibold text-[#241618] hover:text-[#C58B65]"
                    >
                      {activeStudio.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B65]" />
                    <div className="text-xs text-[#644F52]">
                      <p className="font-medium text-[#241618]">
                        {activeStudio.hours}
                      </p>
                      <p>{activeStudio.sundayHours}</p>
                    </div>
                  </div>
                </div>

                <ul className="mt-5 space-y-2">
                  {activeStudio.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#241618]"
                    >
                      <Check className="h-4 w-4 text-[#C58B65]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#book"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#241618] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FDFBF8] transition-colors hover:bg-[#3A2427]"
                >
                  Book at {activeStudio.shortName}
                </a>
                <a
                  href={activeStudio.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#241618]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#241618] transition-colors hover:border-[#C58B65] hover:bg-[#F4EAE3]/60"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C58B65]" />
                  Call Studio
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EDITORIAL SERVICE MENU (4 TABS + USD PRICING) */}
      <section id="services" className="bg-[#FDFBF8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C58B65]">
              Curated Braiding Menu · Transparent USD Pricing
            </p>
            <h2 className="font-editorial mt-2 text-4xl font-semibold tracking-tight text-[#241618] sm:text-5xl">
              Signature Styles &amp; Care
            </h2>
            <p className="mt-3 text-base text-[#644F52]">
              Available at both our Silver Spring and Bowie studios. Every
              appointment includes scalp-protecting parting and lightweight
              finish.
            </p>
          </div>

          {/* 4 Category Tabs */}
          <div
            role="tablist"
            aria-label="Sugar Braid service categories"
            className="mt-10 flex flex-wrap justify-center gap-2.5"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.13em] transition-all ${
                    isActive
                      ? "bg-[#241618] text-[#FDFBF8] shadow-md"
                      : "border border-[#241618]/15 bg-white text-[#241618]/80 hover:border-[#C58B65] hover:bg-[#F4EAE3]/60"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Category Subtitle */}
          <p className="mx-auto mt-5 max-w-xl text-center text-sm text-[#644F52]">
            {
              SERVICE_CATEGORIES.find((c) => c.id === activeCategory)
                ?.subtitle
            }
          </p>

          {/* Service Cards Grid */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {categoryServices.map((service) => {
              const isSelected = service.id === selectedServiceId;
              return (
                <article
                  key={service.id}
                  className={`group flex flex-col justify-between rounded-3xl border p-6 transition-all sm:p-7 ${
                    isSelected
                      ? "border-[#C58B65] bg-[#F4EAE3]/50 shadow-md"
                      : "border-[#241618]/10 bg-white hover:border-[#C58B65]/60 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          {service.badge && (
                            <span className="rounded-full bg-[#C58B65]/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A6340]">
                              {service.badge}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EAE3] px-2.5 py-0.5 text-[11px] font-medium text-[#241618]">
                            <Clock className="h-3 w-3 text-[#C58B65]" />
                            {service.duration}
                          </span>
                          {service.hairIncluded && (
                            <span className="rounded-full border border-[#241618]/10 bg-[#FDFBF8] px-2.5 py-0.5 text-[11px] font-medium text-[#644F52]">
                              Hair Included
                            </span>
                          )}
                        </div>
                        <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#241618]">
                          {service.name}
                        </h3>
                      </div>

                      <div className="text-right">
                        <span className="font-editorial text-3xl font-semibold text-[#241618]">
                          {formatUsd(service.priceUsd)}
                        </span>
                        <span className="block text-[10px] uppercase tracking-[0.15em] text-[#644F52]">
                          USD
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#644F52]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#241618]/10 pt-4">
                    <span className="text-xs font-medium text-[#644F52]">
                      Available in {activeStudio.shortName} &amp;{" "}
                      {activeStudio.id === "silver-spring"
                        ? "Bowie"
                        : "Silver Spring"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectServiceForBooking(service)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#241618] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FDFBF8] transition-colors hover:bg-[#C58B65] hover:text-[#241618]"
                    >
                      <Scissors className="h-3.5 w-3.5" />
                      Book This Style
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: ONLINE APPOINTMENT BOOKING FORM */}
      <section
        id="book"
        className="border-t border-[#241618]/10 bg-[#241618] py-16 text-[#FDFBF8] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Booking Summary */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C58B65]">
                Instant Online Reservation
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                Reserve Your Braiding Chair
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FDFBF8]/75">
                Pick your preferred Maryland studio, braiding style, length
                upgrade, and time slot. You&apos;ll receive an instant{" "}
                <span className="font-semibold text-[#C58B65]">
                  SGB-2026-XXXX
                </span>{" "}
                booking code to track your appointment live.
              </p>

              {/* Live Selection Preview Card */}
              <div className="mt-8 rounded-3xl border border-[#C58B65]/30 bg-white/5 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C58B65]">
                  Appointment Summary
                </p>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#FDFBF8]/65">Studio</span>
                    <span className="font-semibold text-[#FDFBF8]">
                      {activeStudio.shortName}, MD
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[#FDFBF8]/65">Style</span>
                    <span className="text-right font-semibold text-[#FDFBF8]">
                      {selectedService.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#FDFBF8]/65">Est. Duration</span>
                    <span className="font-medium text-[#FDFBF8]">
                      {selectedService.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#FDFBF8]/65">Add-On / Length</span>
                    <span className="text-right font-medium text-[#FDFBF8]">
                      {selectedUpgrade.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#FDFBF8]/65">Date &amp; Time</span>
                    <span className="font-medium text-[#FDFBF8]">
                      {scheduledDate} · {scheduledTime}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between border-t border-white/10 pt-4">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#FDFBF8]/70">
                    Estimated Total
                  </span>
                  <span className="font-editorial text-4xl font-semibold text-[#C58B65]">
                    {formatUsd(estimatedTotalUsd)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#FDFBF8]/55">
                  No online prepayment required today. Pay seamlessly in-studio
                  at your appointment.
                </p>
              </div>
            </div>

            {/* Right Booking Form or Confirmation */}
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-[#241618]/10 bg-[#FDFBF8] p-6 text-[#241618] shadow-2xl sm:p-9">
                {confirmation ? (
                  <div className="py-4 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#C58B65]">
                      Appointment Request Confirmed
                    </p>
                    <h3 className="font-editorial mt-2 text-3xl font-semibold text-[#241618]">
                      We Can&apos;t Wait to Style You
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm text-[#644F52]">
                      Save your Sugar Braid reference code below to check your
                      chair confirmation status anytime.
                    </p>

                    <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#C58B65]/40 bg-[#F4EAE3]/70 p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#644F52]">
                        Your Booking Code
                      </p>
                      <div className="mt-1.5 flex items-center justify-center gap-3">
                        <span className="font-mono text-2xl font-bold tracking-wider text-[#241618]">
                          {confirmation.reference_code}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyCode(confirmation.reference_code)
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-[#241618]/15 bg-white px-3 py-1 text-xs font-semibold text-[#241618] hover:border-[#C58B65]"
                        >
                          {copiedCode ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#C58B65]" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>

                      <div className="mt-4 space-y-1.5 border-t border-[#241618]/10 pt-4 text-left text-xs text-[#241618]">
                        <p>
                          <strong className="text-[#644F52]">Summary:</strong>{" "}
                          {confirmation.summary}
                        </p>
                        <p>
                          <strong className="text-[#644F52]">Studio:</strong>{" "}
                          {confirmation.studio.name} (
                          {confirmation.studio.phone})
                        </p>
                        <p>
                          <strong className="text-[#644F52]">When:</strong>{" "}
                          {confirmation.scheduled_date} at{" "}
                          {confirmation.scheduled_time}
                        </p>
                        <p>
                          <strong className="text-[#644F52]">
                            Estimated Total:
                          </strong>{" "}
                          {formatUsd(confirmation.total_usd)} USD
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      <a
                        href="#tracker"
                        className="rounded-full bg-[#241618] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FDFBF8] hover:bg-[#3A2427]"
                      >
                        Track Appointment Status
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="rounded-full border border-[#241618]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#241618] hover:bg-[#F4EAE3]"
                      >
                        Book Another Appointment
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    {/* Studio Picker */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]">
                        1. Select Maryland Studio
                      </label>
                      <div className="mt-2 grid grid-cols-2 gap-3">
                        {STUDIO_LOCATIONS.map((loc) => {
                          const active = loc.id === selectedLocation;
                          return (
                            <button
                              key={loc.id}
                              type="button"
                              onClick={() => setSelectedLocation(loc.id)}
                              className={`rounded-2xl border p-3.5 text-left transition-all ${
                                active
                                  ? "border-[#241618] bg-[#241618] text-[#FDFBF8] shadow-sm"
                                  : "border-[#241618]/15 bg-white text-[#241618] hover:border-[#C58B65]"
                              }`}
                            >
                              <p className="text-xs font-semibold uppercase tracking-[0.12em]">
                                {loc.shortName}
                              </p>
                              <p
                                className={`mt-0.5 text-[11px] ${
                                  active ? "text-[#FDFBF8]/75" : "text-[#644F52]"
                                }`}
                              >
                                {loc.phoneDisplay}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Style & Upgrade */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-service"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
                        >
                          2. Braiding Style
                        </label>
                        <select
                          id="booking-service"
                          value={selectedServiceId}
                          onChange={(e) => setSelectedServiceId(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                        >
                          {SERVICE_CATEGORIES.map((cat) => (
                            <optgroup key={cat.id} label={cat.label}>
                              {BRAIDING_SERVICES.filter(
                                (s) => s.categoryId === cat.id
                              ).map((service) => (
                                <option key={service.id} value={service.id}>
                                  {service.name} — {formatUsd(service.priceUsd)}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-upgrade"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
                        >
                          Length / Care Add-On
                        </label>
                        <select
                          id="booking-upgrade"
                          value={selectedUpgradeId}
                          onChange={(e) => setSelectedUpgradeId(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                        >
                          {LENGTH_UPGRADES.map((u) => (
                            <option key={u.id} value={u.id}>
                              {u.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Date, Time & Hair Color */}
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
                        >
                          Date
                        </label>
                        <div className="relative mt-2">
                          <input
                            id="booking-date"
                            type="date"
                            required
                            value={scheduledDate}
                            onChange={(e) => setScheduledDate(e.target.value)}
                            className="w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-time"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
                        >
                          Time Slot
                        </label>
                        <select
                          id="booking-time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                        >
                          {APPOINTMENT_TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-color"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
                        >
                          Hair Color
                        </label>
                        <input
                          id="booking-color"
                          type="text"
                          value={hairColor}
                          onChange={(e) => setHairColor(e.target.value)}
                          placeholder="e.g. 1B, #4, Honey Blonde"
                          className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Client Details */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Maya Robinson"
                          className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
                        >
                          Mobile Phone (US) *
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="(301) 555-0194"
                          className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="maya@example.com"
                          className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-notes"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#644F52]"
                        >
                          Styling Notes
                        </label>
                        <input
                          id="booking-notes"
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Sensitive scalp, curly ends, etc."
                          className="mt-2 w-full rounded-xl border border-[#241618]/15 bg-white px-3.5 py-3 text-sm text-[#241618] focus:border-[#C58B65] focus:outline-none"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#241618] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FDFBF8] shadow-md transition-all hover:bg-[#3A2427] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#C58B65]" />
                          Confirming Your Chair...
                        </>
                      ) : (
                        <>
                          <Calendar className="h-4 w-4 text-[#C58B65]" />
                          Confirm Appointment · {formatUsd(estimatedTotalUsd)}
                        </>
                      )}
                    </button>

                    <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#644F52]">
                      <Sparkles className="h-3.5 w-3.5 text-[#C58B65]" />
                      Instant reference code generated · Free rescheduling up to
                      24 hrs prior
                    </p>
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
