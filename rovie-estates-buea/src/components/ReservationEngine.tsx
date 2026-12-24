"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Dumbbell,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  APARTMENT_TIERS,
  GUEST_ORIGINS,
  calculateStayPricing,
  formatMoney,
  formatSecondaryMoney,
  getApartmentByName,
  type Currency,
  type GuestOrigin,
  type Language,
} from "@/lib/apartments";
import type { Dictionary } from "@/lib/i18n";

interface ReservationEngineProps {
  lang: Language;
  currency: Currency;
  dict: Dictionary["booking"];
  selectedApartment: string;
  onSelectApartment: (name: string) => void;
}

interface ConfirmedBookingResponse {
  booking: {
    booking_code: string;
    guest_name: string;
    guest_phone: string;
    guest_origin: string;
    apartment_type: string;
    nightly_rate_xaf: number;
    check_in: string;
    check_out: string;
    nights: number;
    guests: number;
    discount_pct: number;
    total_xaf: number;
    spa_or_gym_addon: boolean;
    preferred_language: Language;
    status: string;
  };
  whatsapp_url: string;
}

function getDefaultDate(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return date.toISOString().slice(0, 10);
}

export default function ReservationEngine({
  lang,
  currency,
  dict,
  selectedApartment,
  onSelectApartment,
}: ReservationEngineProps) {
  const [checkIn, setCheckIn] = useState<string>(() => getDefaultDate(1));
  const [checkOut, setCheckOut] = useState<string>(() => getDefaultDate(4));
  const [guests, setGuests] = useState<number>(2);
  const [guestOrigin, setGuestOrigin] = useState<GuestOrigin>(
    "Diaspora / International"
  );
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [spaOrGymAddon, setSpaOrGymAddon] = useState(false);
  const [specialRequests, setSpecialRequests] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBookingResponse | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const activeTier = useMemo(
    () => getApartmentByName(selectedApartment) ?? APARTMENT_TIERS[1],
    [selectedApartment]
  );

  // Clamp guests if user switches to a smaller residence
  const safeGuests = Math.min(guests, activeTier.maxGuests);

  const pricing = useMemo(
    () => calculateStayPricing(activeTier.name, checkIn, checkOut),
    [activeTier.name, checkIn, checkOut]
  );

  const todayIso = useMemo(() => getDefaultDate(0), []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (!pricing) {
      setErrorMsg(dict.invalidDates);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guest_name: guestName,
          guest_phone: guestPhone,
          guest_email: guestEmail,
          guest_origin: guestOrigin,
          apartment_type: activeTier.name,
          check_in: checkIn,
          check_out: checkOut,
          guests: safeGuests,
          spa_or_gym_addon: spaOrGymAddon,
          preferred_language: lang,
          special_requests: specialRequests,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const firstFieldError = data?.details
          ? Object.values(data.details as Record<string, string[]>)
              .flat()
              .find(Boolean)
          : null;
        setErrorMsg(firstFieldError || data?.error || "Booking failed.");
        return;
      }

      setConfirmed(data as ConfirmedBookingResponse);
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Erreur réseau lors de l'enregistrement. Veuillez réessayer ou nous contacter sur WhatsApp."
          : "Network error while saving your reservation. Please retry or reach us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleReset() {
    setConfirmed(null);
    setGuestName("");
    setGuestPhone("");
    setGuestEmail("");
    setSpecialRequests("");
    setErrorMsg(null);
  }

  return (
    <section
      id="reserve"
      className="scroll-mt-24 border-y border-travertine bg-ivory-soft py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-bronze uppercase">
            {dict.eyebrow}
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
            {dict.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
            {dict.subtitle}
          </p>
        </div>

        {confirmed ? (
          <div className="mt-12 overflow-hidden rounded-3xl border border-emerald-mt/20 bg-white shadow-[0_24px_60px_-24px_rgba(23,28,27,0.18)]">
            <div className="bg-emerald-mt px-6 py-8 text-ivory sm:px-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-emerald-deep/70 px-3.5 py-1 text-xs font-semibold tracking-wider text-bronze-light uppercase">
                <CheckCircle2 className="h-4 w-4" />
                {dict.confirmedBadge}
              </div>
              <h3 className="mt-4 font-editorial text-3xl font-semibold sm:text-4xl">
                {dict.confirmedTitle}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ivory/80">
                {dict.confirmedSubtitle}
              </p>
            </div>

            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="rounded-2xl border border-travertine bg-ivory p-5">
                  <p className="text-xs font-semibold tracking-[0.18em] text-charcoal-muted uppercase">
                    {dict.bookingCodeLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-2xl font-bold tracking-wider text-emerald-mt sm:text-3xl">
                      {confirmed.booking.booking_code}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyCode(confirmed.booking.booking_code)
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-white px-4 py-2 text-xs font-semibold text-charcoal transition hover:border-emerald-mt hover:text-emerald-mt"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-mt" />
                          {dict.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {dict.copyCode}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                  <div className="rounded-xl border border-travertine/80 bg-ivory-soft p-4">
                    <dt className="text-xs font-medium text-charcoal-muted">
                      {dict.fullNameLabel}
                    </dt>
                    <dd className="mt-1 font-semibold text-charcoal">
                      {confirmed.booking.guest_name}
                    </dd>
                    <p className="mt-0.5 text-xs text-charcoal-muted">
                      {confirmed.booking.guest_origin}
                    </p>
                  </div>
                  <div className="rounded-xl border border-travertine/80 bg-ivory-soft p-4">
                    <dt className="text-xs font-medium text-charcoal-muted">
                      {dict.apartmentLabel}
                    </dt>
                    <dd className="mt-1 font-semibold text-charcoal">
                      {confirmed.booking.apartment_type}
                    </dd>
                    <p className="mt-0.5 text-xs text-charcoal-muted">
                      {confirmed.booking.guests}{" "}
                      {confirmed.booking.guests === 1
                        ? dict.guestSingular
                        : dict.guestPlural}
                    </p>
                  </div>
                  <div className="rounded-xl border border-travertine/80 bg-ivory-soft p-4">
                    <dt className="text-xs font-medium text-charcoal-muted">
                      {dict.checkInLabel} → {dict.checkOutLabel}
                    </dt>
                    <dd className="mt-1 font-semibold text-charcoal">
                      {confirmed.booking.check_in} →{" "}
                      {confirmed.booking.check_out}
                    </dd>
                    <p className="mt-0.5 text-xs text-charcoal-muted">
                      {confirmed.booking.nights}{" "}
                      {lang === "fr" ? "nuits" : "nights"}
                      {confirmed.booking.discount_pct > 0
                        ? ` · -${confirmed.booking.discount_pct}%`
                        : ""}
                    </p>
                  </div>
                  <div className="rounded-xl border border-travertine/80 bg-ivory-soft p-4">
                    <dt className="text-xs font-medium text-charcoal-muted">
                      {dict.totalLabel}
                    </dt>
                    <dd className="mt-1 text-lg font-bold text-emerald-mt">
                      {formatMoney(confirmed.booking.total_xaf, currency, lang)}
                    </dd>
                    <p className="text-xs text-charcoal-muted">
                      {formatSecondaryMoney(
                        confirmed.booking.total_xaf,
                        currency,
                        lang
                      )}
                    </p>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-2xl border border-travertine bg-ivory p-6 lg:col-span-5">
                <div>
                  <h4 className="font-editorial text-2xl font-semibold text-charcoal">
                    {lang === "fr"
                      ? "Finalisez par WhatsApp"
                      : "Instant Concierge Handoff"}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {lang === "fr"
                      ? "Cliquez ci-dessous pour envoyer automatiquement votre code et les détails de séjour à notre réception de Molyko (+237 6 77 13 63 30)."
                      : "Tap below to send your pre-filled booking reference and stay details straight to our Molyko front desk (+237 6 77 13 63 30)."}
                  </p>
                  {confirmed.booking.spa_or_gym_addon && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-bronze/15 px-3 py-1 text-xs font-semibold text-bronze">
                      <Sparkles className="h-3.5 w-3.5" />
                      {dict.spaIncludedNote}
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <a
                    href={confirmed.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1E7E4C] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#17683E]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {dict.whatsappCta}
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full rounded-full border border-charcoal/20 bg-white px-6 py-3 text-sm font-semibold text-charcoal transition hover:border-charcoal"
                  >
                    {dict.bookAnother}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
            {/* Booking Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-3xl border border-travertine bg-white p-6 shadow-[0_18px_45px_-28px_rgba(23,28,27,0.16)] sm:p-8 lg:col-span-7"
            >
              {/* Apartment Selector */}
              <div>
                <label
                  htmlFor="booking-apartment"
                  className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                >
                  {dict.apartmentLabel}
                </label>
                <select
                  id="booking-apartment"
                  value={activeTier.name}
                  onChange={(e) => onSelectApartment(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm font-medium text-charcoal outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                >
                  {APARTMENT_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.name}>
                      {lang === "fr" ? tier.nameFr : tier.name} —{" "}
                      {formatMoney(tier.nightlyRateXaf, currency, lang)}/
                      {lang === "fr" ? "nuit" : "night"} (max {tier.maxGuests})
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates & Guests */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                  >
                    {dict.checkInLabel}
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="booking-checkin"
                      type="date"
                      min={todayIso}
                      value={checkIn}
                      onChange={(e) => {
                        const next = e.target.value;
                        setCheckIn(next);
                        if (next >= checkOut) {
                          const dt = new Date(`${next}T00:00:00Z`);
                          dt.setUTCDate(dt.getUTCDate() + 1);
                          setCheckOut(dt.toISOString().slice(0, 10));
                        }
                      }}
                      required
                      className="w-full rounded-xl border border-travertine-strong bg-ivory-soft px-3.5 py-3 text-sm font-medium text-charcoal outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-checkout"
                    className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                  >
                    {dict.checkOutLabel}
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="booking-checkout"
                      type="date"
                      min={checkIn}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                      className="w-full rounded-xl border border-travertine-strong bg-ivory-soft px-3.5 py-3 text-sm font-medium text-charcoal outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-guests"
                    className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                  >
                    {dict.guestsLabel}
                  </label>
                  <select
                    id="booking-guests"
                    value={safeGuests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-2 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-3.5 py-3 text-sm font-medium text-charcoal outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                  >
                    {Array.from(
                      { length: activeTier.maxGuests },
                      (_, i) => i + 1
                    ).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? dict.guestSingular : dict.guestPlural}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guest Origin */}
              <div>
                <span className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase">
                  {dict.originLabel}
                </span>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                  {GUEST_ORIGINS.map((origin) => {
                    const active = guestOrigin === origin;
                    return (
                      <button
                        key={origin}
                        type="button"
                        onClick={() => setGuestOrigin(origin)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                          active
                            ? "border-emerald-mt bg-emerald-mt text-ivory shadow-sm"
                            : "border-travertine-strong bg-ivory-soft text-charcoal hover:border-emerald-mt/50"
                        }`}
                      >
                        {dict.originLabels[origin]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Contact Info */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                  >
                    {dict.fullNameLabel} *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={dict.fullNamePlaceholder}
                    className="mt-2 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                  >
                    {dict.phoneLabel} *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder={dict.phonePlaceholder}
                    className="mt-2 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                >
                  {dict.emailLabel}
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder={dict.emailPlaceholder}
                  className="mt-2 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                />
              </div>

              {/* Spa & Gym Add-on Toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={spaOrGymAddon}
                onClick={() => setSpaOrGymAddon((prev) => !prev)}
                className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition ${
                  spaOrGymAddon
                    ? "border-bronze bg-bronze/10"
                    : "border-travertine bg-ivory-soft hover:border-bronze/50"
                }`}
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                    spaOrGymAddon
                      ? "bg-bronze text-white"
                      : "bg-white text-emerald-mt border border-travertine"
                  }`}
                >
                  <Dumbbell className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-charcoal">
                      {dict.spaAddonTitle}
                    </span>
                    <span
                      className={`inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition ${
                        spaOrGymAddon ? "bg-emerald-mt" : "bg-travertine-strong"
                      }`}
                    >
                      <span
                        className={`h-4 w-4 rounded-full bg-white shadow transition ${
                          spaOrGymAddon ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                    {dict.spaAddonDesc}
                  </p>
                </div>
              </button>

              {/* Special Requests */}
              <div>
                <label
                  htmlFor="booking-requests"
                  className="block text-xs font-semibold tracking-[0.14em] text-charcoal-muted uppercase"
                >
                  {dict.specialRequestsLabel}
                </label>
                <textarea
                  id="booking-requests"
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder={dict.specialRequestsPlaceholder}
                  className="mt-2 w-full rounded-xl border border-travertine-strong bg-ivory-soft px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/60 outline-none transition focus:border-emerald-mt focus:bg-white focus:ring-2 focus:ring-emerald-mt/15"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || !pricing}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-mt px-7 py-4 text-sm font-semibold text-ivory shadow-lg shadow-emerald-mt/20 transition hover:bg-emerald-deep disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Calendar className="h-4 w-4" />
                {submitting ? dict.submittingCta : dict.submitCta}
              </button>
            </form>

            {/* Live Pricing Summary Card */}
            <aside className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-travertine bg-charcoal text-ivory shadow-[0_24px_60px_-24px_rgba(23,28,27,0.45)]">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={activeTier.image}
                    alt={
                      lang === "fr"
                        ? activeTier.imageAltFr
                        : activeTier.imageAltEn
                    }
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
                  <div className="absolute right-5 bottom-4 left-5">
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-bronze-light uppercase">
                      {dict.summaryTitle}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold text-white">
                      {lang === "fr" ? activeTier.nameFr : activeTier.name}
                    </h3>
                  </div>
                </div>

                <div className="space-y-5 p-6">
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs">
                    <div className="flex items-center gap-2 text-ivory/90">
                      <Calendar className="h-4 w-4 text-bronze-light" />
                      <span>
                        {checkIn} → {checkOut}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-ivory/80">
                      <Users className="h-3.5 w-3.5 text-bronze-light" />
                      <span>
                        {safeGuests}{" "}
                        {safeGuests === 1
                          ? dict.guestSingular
                          : dict.guestPlural}
                      </span>
                    </div>
                  </div>

                  {pricing ? (
                    <>
                      <dl className="space-y-3 text-sm">
                        <div className="flex items-center justify-between text-ivory/80">
                          <dt>{dict.nightlyRateLabel}</dt>
                          <dd className="font-medium text-white">
                            {formatMoney(
                              pricing.nightlyRateXaf,
                              currency,
                              lang
                            )}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between text-ivory/80">
                          <dt>{dict.nightsLabel}</dt>
                          <dd className="font-medium text-white">
                            {pricing.nights}{" "}
                            {lang === "fr" ? "nuits" : "nights"}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between text-ivory/80">
                          <dt>{dict.subtotalLabel}</dt>
                          <dd className="font-medium text-white">
                            {formatMoney(pricing.subtotalXaf, currency, lang)}
                          </dd>
                        </div>

                        {pricing.discountPct > 0 && (
                          <div className="flex items-center justify-between rounded-xl bg-emerald-mt/60 px-3 py-2 text-emerald-100">
                            <dt className="flex items-center gap-1.5 font-medium">
                              <Sparkles className="h-3.5 w-3.5 text-bronze-light" />
                              {dict.discountLabel} (-{pricing.discountPct}%)
                            </dt>
                            <dd className="font-semibold">
                              -
                              {formatMoney(
                                pricing.discountAmountXaf,
                                currency,
                                lang
                              )}
                            </dd>
                          </div>
                        )}
                      </dl>

                      {/* Smart Extended-Stay Upsell / Badge */}
                      <div className="rounded-xl border border-bronze/30 bg-bronze/10 px-4 py-3 text-xs leading-relaxed text-bronze-light">
                        {pricing.nights < 7
                          ? dict.unlockTip7.replace(
                              "{n}",
                              String(7 - pricing.nights)
                            )
                          : pricing.nights < 21
                            ? dict.unlockTip21.replace(
                                "{n}",
                                String(21 - pricing.nights)
                              )
                            : dict.unlockedSavings}
                      </div>

                      {spaOrGymAddon && (
                        <div className="flex items-center gap-2 text-xs text-bronze-light">
                          <Dumbbell className="h-3.5 w-3.5 shrink-0" />
                          <span>{dict.spaIncludedNote}</span>
                        </div>
                      )}

                      <div className="border-t border-white/10 pt-4">
                        <div className="flex items-baseline justify-between">
                          <span className="text-sm font-medium text-ivory/80">
                            {dict.totalLabel}
                          </span>
                          <div className="text-right">
                            <p className="font-editorial text-3xl font-semibold text-white">
                              {formatMoney(pricing.totalXaf, currency, lang)}
                            </p>
                            <p className="text-xs text-ivory/65">
                              {formatSecondaryMoney(
                                pricing.totalXaf,
                                currency,
                                lang
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <p className="rounded-xl bg-red-950/60 p-3 text-xs text-red-200">
                      {dict.invalidDates}
                    </p>
                  )}

                  <div className="flex items-start gap-2.5 border-t border-white/10 pt-4 text-xs leading-relaxed text-ivory/70">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-bronze-light" />
                    <span>{dict.directAssurance}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
