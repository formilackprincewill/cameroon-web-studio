"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Scissors,
  Sparkles,
  Smartphone,
} from "lucide-react";
import {
  ADD_ON_OPTIONS,
  APPOINTMENT_TIME_SLOTS,
  BRAIDING_SERVICES,
  HAIR_COLOR_CHOICES,
  LENGTH_OPTIONS,
  STYLE_CATEGORIES,
  formatUsd,
  type BraidingService,
  type LengthOption,
  type StyleCategoryId,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  total_usd: number;
  summary: string;
  hair_color: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
  sms_url: string;
}

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().split("T")[0] ?? "2026-06-15";
}

export function SalonExperienceClient() {
  const [activeTab, setActiveTab] = useState<StyleCategoryId>("knotless-boho");
  const [selectedStyleId, setSelectedStyleId] =
    useState<string>("medium-knotless");
  const [lengthOptionId, setLengthOptionId] =
    useState<LengthOption["id"]>("mid-back");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [hairColor, setHairColor] = useState<string>(HAIR_COLOR_CHOICES[0]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>("09:00 AM");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const visibleServices = useMemo(
    () => BRAIDING_SERVICES.filter((item) => item.category === activeTab),
    [activeTab]
  );

  const activeCategory = useMemo(
    () =>
      STYLE_CATEGORIES.find((cat) => cat.id === activeTab) ??
      STYLE_CATEGORIES[0],
    [activeTab]
  );

  const selectedService = useMemo(
    () =>
      BRAIDING_SERVICES.find((s) => s.id === selectedStyleId) ??
      BRAIDING_SERVICES[0],
    [selectedStyleId]
  );

  const supportsLengthUpgrade = useMemo(() => {
    const nonLengthIds = new Set([
      "mens-precision-cornrows",
      "braid-touchup-perimeter",
      "gentle-braid-takedown",
      "scalp-detox-steam",
    ]);
    return !nonLengthIds.has(selectedService.id);
  }, [selectedService.id]);

  const selectedLength = useMemo(
    () =>
      LENGTH_OPTIONS.find((opt) => opt.id === lengthOptionId) ??
      LENGTH_OPTIONS[0],
    [lengthOptionId]
  );

  const addOnTotalUsd = useMemo(() => {
    return selectedAddOns.reduce((sum, id) => {
      const found = ADD_ON_OPTIONS.find((a) => a.id === id);
      return sum + (found?.priceUsd ?? 0);
    }, 0);
  }, [selectedAddOns]);

  const estimatedTotalUsd =
    selectedService.priceUsd +
    (supportsLengthUpgrade ? selectedLength.extraUsd : 0) +
    addOnTotalUsd;

  function handleSelectStyleForBooking(service: BraidingService) {
    setSelectedStyleId(service.id);
    setConfirmation(null);
    setErrorMessage(null);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function toggleAddOn(id: string) {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          style_id: selectedStyleId,
          length_option: supportsLengthUpgrade ? lengthOptionId : "mid-back",
          add_on_ids: selectedAddOns,
          hair_color: hairColor,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          notes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMessage(
          payload.error || "Unable to confirm your booking. Please try again."
        );
        return;
      }

      setConfirmation({
        reference_code: payload.reference_code,
        status: payload.status,
        total_usd: payload.total_usd,
        summary: payload.summary,
        hair_color: payload.hair_color,
        scheduled_date: payload.scheduled_date,
        scheduled_time: payload.scheduled_time,
        whatsapp_url: payload.whatsapp_url,
        sms_url: payload.sms_url,
      });
    } catch {
      setErrorMessage(
        "Network error while submitting your booking. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* SECTION 1: STYLE & PRICING CATALOG */}
      <section id="styles" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header + Editorial Photo Feature */}
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#3D6B59]">
                <Scissors className="h-3.5 w-3.5 text-[#C89B4F]" />
                Curated Style Menu · USD Pricing
              </span>
              <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#1F1523] sm:text-4xl">
                Transparent Studio Pricing,{" "}
                <span className="italic text-[#3D6B59]">Hair Included.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-base text-[#5C4E63]">
                Browse our four core specialties below. Every full braid & twist
                appointment includes pre-stretched braiding hair in shades 1,
                1B, 2, or 4, neat brick-layer parting, and a soothing scalp
                finish.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden rounded-2xl border border-[#1F1523]/10 bg-[#1F1523] shadow-lg">
                <img
                  src="/images/braids.jpg"
                  alt="Signature knotless, Fulani, and bohemian braid artistry at TG Hair Braiding Silver Spring"
                  className="h-44 w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 sm:h-48"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1F1523]/80 via-[#1F1523]/30 to-transparent" />
                <div className="absolute inset-y-0 left-0 flex flex-col justify-end p-5 text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8D5B0]">
                    Fenton Street Craftsmanship
                  </span>
                  <p className="font-editorial mt-1 text-lg font-medium">
                    Select any style to pre-fill your booking
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Interactive Category Tabs */}
          <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#1F1523]/10 pb-5">
            {STYLE_CATEGORIES.map((category) => {
              const isActive = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveTab(category.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#1F1523] text-[#FAF9F7] shadow-sm"
                      : "border border-[#1F1523]/12 bg-white text-[#1F1523]/80 hover:border-[#C89B4F] hover:text-[#1F1523]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm text-[#5C4E63]">
            {activeCategory.description}
          </p>

          {/* Style Cards Grid */}
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => {
              const isSelected = service.id === selectedStyleId;
              return (
                <div
                  key={service.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                    isSelected
                      ? "border-[#C89B4F] bg-white shadow-lg ring-1 ring-[#C89B4F]/40"
                      : "border-[#1F1523]/10 bg-white hover:border-[#C89B4F]/60 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {service.badge && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF2EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#3D6B59]">
                            <Sparkles className="h-3 w-3" />
                            {service.badge}
                          </span>
                        )}
                        {service.hairIncluded && (
                          <span className="rounded-full bg-[#F3EFE9] px-2.5 py-0.5 text-[11px] font-medium text-[#5C4E63]">
                            Hair Included
                          </span>
                        )}
                      </div>
                      <span className="font-editorial shrink-0 text-2xl font-semibold text-[#1F1523]">
                        {formatUsd(service.priceUsd)}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3.5 text-xl font-semibold text-[#1F1523]">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C4E63]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#1F1523]/8 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C4E63]">
                      <Clock className="h-3.5 w-3.5 text-[#C89B4F]" />
                      {service.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectStyleForBooking(service)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-[#3D6B59] text-white"
                          : "bg-[#1F1523] text-[#FAF9F7] hover:bg-[#2E2034]"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Selected
                        </>
                      ) : (
                        "Book This Style"
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: ONLINE APPOINTMENT BOOKING FORM */}
      <section
        id="book"
        className="border-y border-[#1F1523]/10 bg-[#F3EFE9]/75 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#3D6B59]">
              <Calendar className="h-3.5 w-3.5 text-[#C89B4F]" />
              Instant Online Reservation
            </span>
            <h2 className="font-editorial mt-2.5 text-3xl font-semibold text-[#1F1523] sm:text-4xl">
              Reserve Your Chair at Suite #4
            </h2>
            <p className="mt-2.5 text-sm text-[#5C4E63] sm:text-base">
              Pick your braiding style, length, hair color, and preferred start
              time. Receive an instant{" "}
              <strong className="font-semibold text-[#1F1523]">
                TGH-2026-XXXX
              </strong>{" "}
              confirmation code to track your appointment live.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Booking Form Card */}
            <div className="rounded-3xl border border-[#1F1523]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
              {confirmation ? (
                <div className="rounded-2xl border border-[#3D6B59]/25 bg-[#EAF2EE]/60 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3D6B59] text-white">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3D6B59]">
                        Appointment Request Saved
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold text-[#1F1523]">
                        We Can&apos;t Wait to Braid You!
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1F1523]/10 bg-white p-4">
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#5C4E63]">
                        Your Confirmation Code
                      </span>
                      <span className="font-editorial text-2xl font-bold tracking-wide text-[#1F1523]">
                        {confirmation.reference_code}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(confirmation.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1F1523]/15 px-4 py-2 text-xs font-semibold text-[#1F1523] hover:bg-[#F3EFE9]"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#3D6B59]" />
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
                    <div className="rounded-xl bg-white/80 p-3.5">
                      <dt className="text-xs text-[#5C4E63]">Style & Options</dt>
                      <dd className="mt-0.5 font-semibold text-[#1F1523]">
                        {confirmation.summary}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/80 p-3.5">
                      <dt className="text-xs text-[#5C4E63]">Date & Time</dt>
                      <dd className="mt-0.5 font-semibold text-[#1F1523]">
                        {confirmation.scheduled_date} at{" "}
                        {confirmation.scheduled_time}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/80 p-3.5">
                      <dt className="text-xs text-[#5C4E63]">Hair Color</dt>
                      <dd className="mt-0.5 font-semibold text-[#1F1523]">
                        {confirmation.hair_color}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white/80 p-3.5">
                      <dt className="text-xs text-[#5C4E63]">
                        Estimated Total (USD)
                      </dt>
                      <dd className="font-editorial mt-0.5 text-xl font-bold text-[#3D6B59]">
                        {formatUsd(confirmation.total_usd)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#1F1523] px-5 py-3 text-xs font-semibold text-[#FAF9F7] hover:bg-[#2E2034]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C89B4F]" />
                      Confirm via WhatsApp
                    </a>
                    <a
                      href={confirmation.sms_url}
                      className="inline-flex items-center gap-2 rounded-full border border-[#1F1523]/20 bg-white px-5 py-3 text-xs font-semibold text-[#1F1523] hover:bg-[#F3EFE9]"
                    >
                      <Smartphone className="h-4 w-4 text-[#3D6B59]" />
                      Send SMS Confirmation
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
                      className="ml-auto text-xs font-semibold text-[#5C4E63] underline underline-offset-4 hover:text-[#1F1523]"
                    >
                      Book Another Appointment
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Style Selector */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-style"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                      >
                        1. Selected Braiding Style
                      </label>
                      <select
                        id="booking-style"
                        value={selectedStyleId}
                        onChange={(e) => setSelectedStyleId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm font-medium text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
                      >
                        {STYLE_CATEGORIES.map((cat) => (
                          <optgroup key={cat.id} label={cat.label}>
                            {BRAIDING_SERVICES.filter(
                              (s) => s.category === cat.id
                            ).map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.name} — {formatUsd(s.priceUsd)} ({s.duration})
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    {/* Length Selector */}
                    {supportsLengthUpgrade && (
                      <div className="sm:col-span-2">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]">
                          2. Braid Length
                        </span>
                        <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                          {LENGTH_OPTIONS.map((opt) => {
                            const active = opt.id === lengthOptionId;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setLengthOptionId(opt.id)}
                                className={`rounded-xl border p-3 text-left transition-all ${
                                  active
                                    ? "border-[#1F1523] bg-[#1F1523] text-[#FAF9F7]"
                                    : "border-[#1F1523]/12 bg-[#FAF9F7] text-[#1F1523] hover:border-[#C89B4F]"
                                }`}
                              >
                                <span className="block text-sm font-semibold">
                                  {opt.label}
                                </span>
                                <span
                                  className={`mt-0.5 block text-xs ${
                                    active
                                      ? "text-[#E8D5B0]"
                                      : "text-[#5C4E63]"
                                  }`}
                                >
                                  {opt.note}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Hair Color */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-color"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                      >
                        3. Preferred Hair Color
                      </label>
                      <select
                        id="booking-color"
                        value={hairColor}
                        onChange={(e) => setHairColor(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
                      >
                        {HAIR_COLOR_CHOICES.map((color) => (
                          <option key={color} value={color}>
                            {color}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Optional Add-Ons */}
                    <div className="sm:col-span-2">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]">
                        4. Optional Studio Add-Ons
                      </span>
                      <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                        {ADD_ON_OPTIONS.map((addon) => {
                          const checked = selectedAddOns.includes(addon.id);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => toggleAddOn(addon.id)}
                              className={`flex items-start justify-between gap-3 rounded-xl border p-3 text-left transition-all ${
                                checked
                                  ? "border-[#3D6B59] bg-[#EAF2EE]/70"
                                  : "border-[#1F1523]/12 bg-[#FAF9F7] hover:border-[#C89B4F]"
                              }`}
                            >
                              <div>
                                <span className="block text-xs font-semibold text-[#1F1523]">
                                  {addon.label}
                                </span>
                                <span className="mt-0.5 block text-[11px] text-[#5C4E63]">
                                  {addon.description}
                                </span>
                              </div>
                              <span className="shrink-0 text-xs font-bold text-[#3D6B59]">
                                +{formatUsd(addon.priceUsd)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                      >
                        5. Appointment Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                      >
                        Preferred Start Time
                      </label>
                      <select
                        id="booking-time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] focus:border-[#C89B4F] focus:outline-none"
                      >
                        {APPOINTMENT_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Client Details */}
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                      >
                        Your Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="e.g. Maya Johnson"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] placeholder:text-[#5C4E63]/50 focus:border-[#C89B4F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                      >
                        US Mobile Number (SMS/WhatsApp) *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        placeholder="e.g. (240) 555-0194"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] placeholder:text-[#5C4E63]/50 focus:border-[#C89B4F] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        placeholder="maya@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] placeholder:text-[#5C4E63]/50 focus:border-[#C89B4F] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5C4E63]"
                      >
                        Style Notes / Hair Texture / Curl Preference (Optional)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        placeholder="Share any tender scalp notes, custom ombré blend requests, or inspiration details..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1F1523]/15 bg-[#FAF9F7] px-4 py-3 text-sm text-[#1F1523] placeholder:text-[#5C4E63]/50 focus:border-[#C89B4F] focus:outline-none"
                      />
                    </div>
                  </div>

                  {errorMessage && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1523] px-6 py-4 text-sm font-semibold text-[#FAF9F7] shadow-md transition-all hover:bg-[#2E2034] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting
                      ? "Reserving Your Chair..."
                      : `Confirm Appointment · ${formatUsd(estimatedTotalUsd)}`}
                  </button>
                </form>
              )}
            </div>

            {/* Live Estimate Summary Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-[#1F1523]/12 bg-[#1F1523] p-6 text-[#FAF9F7] shadow-xl sm:p-7">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C89B4F]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Appointment Summary
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-white">
                  {selectedService.name}
                </h3>
                <p className="mt-1 text-xs text-white/70">
                  Est. session time: {selectedService.duration}
                </p>

                <div className="mt-6 space-y-3 border-y border-white/12 py-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Base Style</span>
                    <span className="font-semibold text-white">
                      {formatUsd(selectedService.priceUsd)}
                    </span>
                  </div>
                  {supportsLengthUpgrade && (
                    <div className="flex items-center justify-between">
                      <span className="text-white/80">
                        Length: {selectedLength.label}
                      </span>
                      <span className="font-semibold text-white">
                        {selectedLength.extraUsd > 0
                          ? `+${formatUsd(selectedLength.extraUsd)}`
                          : "Included"}
                      </span>
                    </div>
                  )}
                  {selectedAddOns.map((id) => {
                    const addon = ADD_ON_OPTIONS.find((a) => a.id === id);
                    if (!addon) return null;
                    return (
                      <div
                        key={id}
                        className="flex items-center justify-between gap-2"
                      >
                        <span className="text-white/80">{addon.label}</span>
                        <span className="shrink-0 font-semibold text-[#E8D5B0]">
                          +{formatUsd(addon.priceUsd)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
                    Estimated Total
                  </span>
                  <span className="font-editorial text-3xl font-bold text-[#E8D5B0]">
                    {formatUsd(estimatedTotalUsd)}
                  </span>
                </div>

                <div className="mt-6 space-y-2.5 rounded-2xl bg-white/8 p-4 text-xs leading-relaxed text-white/80">
                  <p>
                    <strong className="text-white">Prep Policy:</strong> Please
                    arrive with clean, detangled, product-free hair—or select
                    our Clarifying Wash & Blow-Dry add-on above.
                  </p>
                  <p>
                    <strong className="text-white">Payment:</strong> Pay in
                    studio at Suite #4 via Zelle, Cash App, Card, or Cash. No
                    surprise fees.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
