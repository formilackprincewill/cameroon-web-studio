"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Plus,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import {
  APPOINTMENT_TIME_SLOTS,
  SPA_CATEGORIES,
  SPA_SERVICES,
  formatXaf,
  type SpaCategoryId,
} from "@/lib/catalog";
import type { ExperiencePreference } from "@/lib/validation";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

const SUITE_OPTIONS: Array<{
  value: ExperiencePreference;
  label: string;
  hint: string;
}> = [
  {
    value: "private_suite",
    label: "Private Treatment Suite",
    hint: "Quiet solo sanctuary",
  },
  {
    value: "beauty_lounge",
    label: "Sunlit Nails & Hair Lounge",
    hint: "Manicure, pedicure & hair",
  },
  {
    value: "couples_suite",
    label: "Couples Tranquility Suite",
    hint: "Candlelit suite for two",
  },
  {
    value: "bridal_suite",
    label: "Bridal & VIP Sanctuary",
    hint: "Private group celebration",
  },
];

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0] ?? "2026-06-15";
}

export function SpaExperience() {
  const [activeTab, setActiveTab] = useState<SpaCategoryId>("facials");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "facial-rose-quartz",
  ]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("10:30");
  const [guestCount, setGuestCount] = useState(1);
  const [suitePreference, setSuitePreference] =
    useState<ExperiencePreference>("private_suite");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const currentCategory = useMemo(
    () =>
      SPA_CATEGORIES.find((cat) => cat.id === activeTab) ?? SPA_CATEGORIES[0],
    [activeTab]
  );

  const categoryServices = useMemo(
    () => SPA_SERVICES.filter((service) => service.category === activeTab),
    [activeTab]
  );

  const selectedServices = useMemo(
    () => SPA_SERVICES.filter((service) => selectedIds.includes(service.id)),
    [selectedIds]
  );

  const totalXaf = useMemo(
    () => selectedServices.reduce((sum, item) => sum + item.priceXaf, 0),
    [selectedServices]
  );

  function toggleService(id: string) {
    setConfirmation(null);
    setError(null);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (selectedIds.length === 0) {
      setError("Please select at least one spa ritual from the menu above.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          guest_count: guestCount,
          experience_preference: suitePreference,
          service_ids: selectedIds,
          notes,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok || !payload?.ok) {
        setError(
          payload?.error ||
            "Could not complete your booking. Please check your details."
        );
        return;
      }

      setConfirmation({
        reference_code: payload.reference_code,
        status: payload.status,
        total_xaf: payload.total_xaf,
        summary: payload.summary,
        scheduled_date: payload.scheduled_date,
        scheduled_time: payload.scheduled_time,
        whatsapp_url: payload.whatsapp_url,
      });
    } catch {
      setError("Network error while reserving your appointment. Please retry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Interactive 4-Tab Spa Menu */}
      <section
        id="spa-menu"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A96E5E]">
              Curated Wellness Menu
            </p>
            <h2 className="font-editorial mt-2 text-4xl font-semibold text-[#2E1A23] sm:text-5xl">
              Signature Treatments &amp; Rituals
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#634955] sm:text-base">
              Select one or more rituals below to compose your personal spa
              session. All prices are transparent in XAF with complimentary
              herbal tea service.
            </p>
          </div>

          <a
            href="#book-appointment"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#2E1A23]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#2E1A23] shadow-xs transition-colors hover:border-[#C58B7B] md:self-auto"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C58B7B]" />
            <span>
              {selectedServices.length}{" "}
              {selectedServices.length === 1 ? "ritual" : "rituals"} selected ·{" "}
              <strong className="text-[#A96E5E]">{formatXaf(totalXaf)}</strong>
            </span>
          </a>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Spa treatment categories"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {SPA_CATEGORIES.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                  isActive
                    ? "bg-[#2E1A23] text-[#FDF9F7] shadow-sm"
                    : "border border-[#2E1A23]/12 bg-white text-[#634955] hover:border-[#C58B7B]/60 hover:text-[#2E1A23]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Category Editorial Split + Treatments List */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-[#2E1A23]/10 bg-white shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={currentCategory.image}
                  alt={currentCategory.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2E1A23]/80 via-[#2E1A23]/25 to-transparent p-6 text-[#FDF9F7]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8BEB2]">
                    {currentCategory.eyebrow}
                  </p>
                  <h3 className="font-editorial mt-1 text-3xl font-medium">
                    {currentCategory.headline}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-[#634955]">
                  {currentCategory.description}
                </p>
                <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#EDF3EF] px-4 py-3 text-xs text-[#3C584A]">
                  <span className="font-medium">
                    Complimentary hibiscus-rose tea &amp; warm towel welcome
                  </span>
                  <span className="font-semibold uppercase tracking-wider">
                    Included
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3.5 lg:col-span-7">
            {categoryServices.map((service) => {
              const isSelected = selectedIds.includes(service.id);
              return (
                <div
                  key={service.id}
                  className={`group rounded-2xl border p-5 transition-all ${
                    isSelected
                      ? "border-[#C58B7B] bg-[#FBF3EF] shadow-xs"
                      : "border-[#2E1A23]/10 bg-white hover:border-[#C58B7B]/50"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-editorial text-2xl font-semibold text-[#2E1A23]">
                          {service.name}
                        </h4>
                        {service.highlight && (
                          <span className="rounded-full bg-[#EDF3EF] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#466455]">
                            {service.highlight}
                          </span>
                        )}
                      </div>
                      <p className="text-sm leading-relaxed text-[#634955]">
                        {service.description}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6A76]">
                        <Clock className="h-3.5 w-3.5 text-[#C58B7B]" />
                        <span>{service.duration}</span>
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <span className="font-editorial text-2xl font-semibold text-[#2E1A23]">
                        {formatXaf(service.priceXaf)}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleService(service.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                          isSelected
                            ? "bg-[#2E1A23] text-[#FDF9F7]"
                            : "border border-[#2E1A23]/15 bg-[#FDF9F7] text-[#2E1A23] hover:border-[#C58B7B] hover:bg-[#F6ECE7]"
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#E8BEB2]" />
                            <span>Selected</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add to Ritual</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online Spa Appointment Booking Form */}
      <section
        id="book-appointment"
        className="border-y border-[#2E1A23]/8 bg-[#F6ECE7]/65 py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Summary Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A96E5E]">
                Instant Online Reservation
              </p>
              <h2 className="font-editorial mt-2 text-4xl font-semibold text-[#2E1A23] sm:text-5xl">
                Reserve Your Spa Appointment
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#634955]">
                Book directly into our Checkpoint Molyko sanctuary. You will
                receive an instant{" "}
                <span className="font-semibold text-[#2E1A23]">
                  KBS-2026-XXXX
                </span>{" "}
                reference code to track your appointment live or confirm via
                WhatsApp.
              </p>

              {/* Selected Rituals Bag */}
              <div className="mt-8 rounded-3xl border border-[#2E1A23]/10 bg-white p-6 shadow-xs">
                <div className="flex items-center justify-between border-b border-[#2E1A23]/10 pb-4">
                  <h3 className="font-editorial text-2xl font-semibold text-[#2E1A23]">
                    Your Selected Rituals
                  </h3>
                  <span className="rounded-full bg-[#EDF3EF] px-3 py-1 text-xs font-semibold text-[#466455]">
                    {selectedServices.length} item
                    {selectedServices.length === 1 ? "" : "s"}
                  </span>
                </div>

                {selectedServices.length === 0 ? (
                  <p className="py-6 text-sm text-[#634955]">
                    No rituals selected yet. Choose any facial, massage, nail,
                    or bridal treatment from the menu above.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#2E1A23]/8 py-2">
                    {selectedServices.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#2E1A23]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#634955]">
                            {item.duration} · {formatXaf(item.priceXaf)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleService(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-full p-1.5 text-[#8C6A76] hover:bg-[#F6ECE7] hover:text-[#2E1A23]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-3 flex items-center justify-between border-t border-[#2E1A23]/10 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#634955]">
                    Estimated Total
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-[#2E1A23]">
                    {formatXaf(totalXaf)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#8C6A76]">
                  Pay comfortably at the spa via Mobile Money (MTN MoMo / Orange
                  Money) or Cash.
                </p>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#2E1A23]/10 bg-white p-6 shadow-sm sm:p-8">
                {confirmation ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-3.5 rounded-2xl border border-[#5B7B6B]/25 bg-[#EDF3EF] p-5">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#5B7B6B]" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#466455]">
                          Appointment Request Received
                        </p>
                        <h3 className="font-editorial mt-1 text-3xl font-semibold text-[#2E1A23]">
                          We look forward to welcoming you
                        </h3>
                        <p className="mt-1 text-sm text-[#466455]">
                          Keep your reference code below to check your live
                          suite status anytime.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#C58B7B]/40 bg-[#FDF9F7] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6A76]">
                            Reference Code
                          </p>
                          <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#2E1A23]">
                            {confirmation.reference_code}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#F6ECE7] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#A96E5E]">
                          Status: {confirmation.status}
                        </span>
                      </div>
                      <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#2E1A23]/10 pt-4 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-[#8C6A76]">Date &amp; Time</dt>
                          <dd className="font-medium text-[#2E1A23]">
                            {confirmation.scheduled_date} at{" "}
                            {confirmation.scheduled_time}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#8C6A76]">
                            Estimated Total
                          </dt>
                          <dd className="font-semibold text-[#2E1A23]">
                            {formatXaf(confirmation.total_xaf)}
                          </dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-[#8C6A76]">
                            Booked Rituals
                          </dt>
                          <dd className="font-medium text-[#2E1A23]">
                            {confirmation.summary}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#5B7B6B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FDF9F7] transition-colors hover:bg-[#496658]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Send Ref on WhatsApp</span>
                      </a>
                      <a
                        href="#track-appointment"
                        className="rounded-full border border-[#2E1A23]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#2E1A23] hover:bg-[#F6ECE7]"
                      >
                        Track Appointment
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="text-xs font-medium text-[#8C6A76] underline underline-offset-4 hover:text-[#2E1A23]"
                      >
                        Book Another Session
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Clarisse Eyong"
                          className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3 text-sm text-[#2E1A23] placeholder:text-[#8C6A76]/60 focus:border-[#C58B7B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6XX XX XX XX"
                          className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3 text-sm text-[#2E1A23] placeholder:text-[#8C6A76]/60 focus:border-[#C58B7B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#634955]"
                        >
                          <Calendar className="h-3.5 w-3.5 text-[#C58B7B]" />
                          <span>Date *</span>
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-3.5 py-3 text-sm text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-time"
                          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#634955]"
                        >
                          <Clock className="h-3.5 w-3.5 text-[#C58B7B]" />
                          <span>Time Slot *</span>
                        </label>
                        <select
                          id="booking-time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-3.5 py-3 text-sm text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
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
                          htmlFor="booking-guests"
                          className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#634955]"
                        >
                          <Users className="h-3.5 w-3.5 text-[#C58B7B]" />
                          <span>Guests</span>
                        </label>
                        <input
                          id="booking-guests"
                          type="number"
                          min={1}
                          max={12}
                          value={guestCount}
                          onChange={(e) =>
                            setGuestCount(
                              Math.max(1, Math.min(12, Number(e.target.value) || 1))
                            )
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-3.5 py-3 text-sm text-[#2E1A23] focus:border-[#C58B7B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-[#634955]">
                        Suite &amp; Lounge Preference
                      </span>
                      <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {SUITE_OPTIONS.map((option) => {
                          const active = suitePreference === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => setSuitePreference(option.value)}
                              className={`rounded-xl border px-4 py-3 text-left transition-all ${
                                active
                                  ? "border-[#2E1A23] bg-[#2E1A23] text-[#FDF9F7]"
                                  : "border-[#2E1A23]/12 bg-[#FDF9F7] text-[#2E1A23] hover:border-[#C58B7B]"
                              }`}
                            >
                              <p className="text-xs font-semibold">
                                {option.label}
                              </p>
                              <p
                                className={`text-[11px] ${
                                  active ? "text-[#E8BEB2]" : "text-[#8C6A76]"
                                }`}
                              >
                                {option.hint}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
                        >
                          Email (Optional)
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3 text-sm text-[#2E1A23] placeholder:text-[#8C6A76]/60 focus:border-[#C58B7B] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="booking-notes"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#634955]"
                        >
                          Skin Sensitivities / Preferences
                        </label>
                        <input
                          id="booking-notes"
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="e.g. Gentle pressure, sensitive skin"
                          className="mt-1.5 w-full rounded-xl border border-[#2E1A23]/15 bg-[#FDF9F7] px-4 py-3 text-sm text-[#2E1A23] placeholder:text-[#8C6A76]/60 focus:border-[#C58B7B] focus:outline-none"
                        />
                      </div>
                    </div>

                    {error && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2E1A23] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FDF9F7] shadow-sm transition-all hover:bg-[#442634] disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Confirming Your Suite...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 text-[#E8BEB2]" />
                          <span>
                            Confirm Spa Appointment · {formatXaf(totalXaf)}
                          </span>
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
