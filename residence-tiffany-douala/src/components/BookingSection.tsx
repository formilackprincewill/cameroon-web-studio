"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Globe2,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import {
  calculateStayPricing,
  formatEur,
  formatMoney,
  formatXaf,
  RESIDENCE_UNITS,
  type Currency,
  type Language,
} from "@/lib/units";

interface BookingSectionProps {
  lang: Language;
  currency: Currency;
  t: Dictionary;
  selectedUnitId: string;
  onSelectUnit: (unitId: string) => void;
}

interface BookingResult {
  booking_code: string;
  booking: {
    booking_code: string;
    guest_name: string;
    unit_type: string;
    check_in: string;
    check_out: string;
    nights: number;
    guests: number;
    discount_pct: number;
    total_xaf: number;
    total_eur: number;
    airport_transfer: boolean;
    guest_origin: string;
    status: string;
  };
  whatsapp_cm_url: string;
  whatsapp_fr_url: string;
}

function addDaysIso(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function BookingSection({
  lang,
  currency,
  t,
  selectedUnitId,
  onSelectUnit,
}: BookingSectionProps) {
  const [checkIn, setCheckIn] = useState<string>(() => addDaysIso(2));
  const [checkOut, setCheckOut] = useState<string>(() => addDaysIso(9));
  const [guests, setGuests] = useState<number>(2);
  const [guestOrigin, setGuestOrigin] = useState<string>(
    "France / Europe (Diaspora)"
  );
  const [airportTransfer, setAirportTransfer] = useState<boolean>(false);
  const [guestName, setGuestName] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");
  const [guestEmail, setGuestEmail] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);

  const selectedUnit = useMemo(
    () =>
      RESIDENCE_UNITS.find((u) => u.id === selectedUnitId) ??
      RESIDENCE_UNITS[2],
    [selectedUnitId]
  );

  // Clamp guest count whenever user switches to a smaller unit
  useEffect(() => {
    if (guests > selectedUnit.maxGuests) {
      setGuests(selectedUnit.maxGuests);
    }
  }, [guests, selectedUnit.maxGuests]);

  const pricing = useMemo(
    () => calculateStayPricing(selectedUnit.id, checkIn, checkOut),
    [selectedUnit.id, checkIn, checkOut]
  );

  const minCheckIn = useMemo(() => addDaysIso(0), []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (!pricing) {
      setErrorMsg(
        lang === "fr"
          ? "La date de départ doit être postérieure à la date d'arrivée."
          : "Check-out date must be after check-in date."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          unit_type: selectedUnit.unitType,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          guest_origin: guestOrigin,
          airport_transfer: airportTransfer,
          preferred_language: lang,
          guest_name: guestName,
          guest_phone: guestPhone,
          guest_email: guestEmail,
          special_requests: specialRequests,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const firstIssue = data?.issues
          ? Object.values(data.issues as Record<string, string[]>)[0]?.[0]
          : null;
        setErrorMsg(firstIssue ?? data?.error ?? t.booking.errorFallback);
        return;
      }

      setResult(data as BookingResult);
    } catch {
      setErrorMsg(t.booking.errorFallback);
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetForm() {
    setResult(null);
    setErrorMsg(null);
    setGuestName("");
    setGuestPhone("");
    setGuestEmail("");
    setSpecialRequests("");
  }

  return (
    <section
      id="reserver"
      className="relative border-t border-[#E2DDD5] bg-[#EFECE6] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A6814C]">
            {t.booking.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-4xl font-medium tracking-tight text-[#141414] sm:text-5xl">
            {t.booking.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A4640]">
            {t.booking.subtitle}
          </p>
        </div>

        {result ? (
          <div className="rounded-2xl border border-[#D8D0C4] bg-[#F9F8F6] p-8 shadow-sm lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DDD5] pb-6">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-[#F9F8F6]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#D5B582]" />
                  {t.booking.successBadge}
                </span>
                <h3 className="font-display mt-3 text-3xl font-medium text-[#141414] sm:text-4xl">
                  {t.booking.successTitle}
                </h3>
              </div>
              <div className="rounded-xl border border-[#A6814C]/40 bg-[#EFECE6] px-6 py-4 text-left sm:text-right">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A6A53]">
                  {t.booking.successRefLabel}
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#141414]">
                  {result.booking_code}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-[#E2DDD5] bg-white p-5">
                <p className="text-xs uppercase tracking-wider text-[#6F6A62]">
                  {t.tracker.fields.unit}
                </p>
                <p className="mt-1 font-medium text-[#141414]">
                  {result.booking.unit_type}
                </p>
                <p className="mt-2 text-xs text-[#6F6A62]">
                  {result.booking.guest_name} · {result.booking.guest_origin}
                </p>
              </div>

              <div className="rounded-xl border border-[#E2DDD5] bg-white p-5">
                <p className="text-xs uppercase tracking-wider text-[#6F6A62]">
                  {t.tracker.fields.dates}
                </p>
                <p className="mt-1 font-medium text-[#141414]">
                  {result.booking.check_in} → {result.booking.check_out}
                </p>
                <p className="mt-2 text-xs text-[#6F6A62]">
                  {result.booking.nights}{" "}
                  {lang === "fr"
                    ? result.booking.nights > 1
                      ? "nuits"
                      : "nuit"
                    : result.booking.nights > 1
                      ? "nights"
                      : "night"}{" "}
                  · {result.booking.guests} {t.residences.guestsWord}
                </p>
              </div>

              <div className="rounded-xl border border-[#E2DDD5] bg-white p-5">
                <p className="text-xs uppercase tracking-wider text-[#6F6A62]">
                  {t.booking.totalLabel}
                </p>
                <p className="mt-1 text-lg font-semibold text-[#141414]">
                  {formatXaf(result.booking.total_xaf, lang)}
                </p>
                <p className="mt-1 text-xs font-medium text-[#A6814C]">
                  ~{formatEur(result.booking.total_xaf, lang)}
                  {result.booking.discount_pct > 0 &&
                    ` · -${result.booking.discount_pct}%`}
                </p>
              </div>
            </div>

            {result.booking.airport_transfer && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#A6814C]/30 bg-[#A6814C]/10 px-4 py-2 text-xs font-medium text-[#72552B]">
                <Plane className="h-4 w-4" />
                {t.booking.airportIncluded}
              </div>
            )}

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#4A4640]">
              {t.booking.successDesc}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={result.whatsapp_cm_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#141414] px-6 py-3.5 text-sm font-medium text-[#F9F8F6] transition hover:bg-[#2C2A27]"
              >
                <MessageCircle className="h-4 w-4 text-[#D5B582]" />
                {t.booking.whatsappCmBtn}
              </a>
              <a
                href={result.whatsapp_fr_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#A6814C] bg-[#A6814C] px-6 py-3.5 text-sm font-medium text-[#F9F8F6] transition hover:bg-[#8C6A3A]"
              >
                <Globe2 className="h-4 w-4" />
                {t.booking.whatsappFrBtn}
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center rounded-full border border-[#CFC7BA] bg-transparent px-5 py-3.5 text-sm font-medium text-[#141414] transition hover:bg-[#EFECE6]"
              >
                {t.booking.newBookingBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#DDD6CA] bg-[#F9F8F6] p-6 shadow-sm sm:p-8 lg:col-span-7"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-unit"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    {t.booking.unitLabel}
                  </label>
                  <select
                    id="booking-unit"
                    value={selectedUnit.id}
                    onChange={(e) => onSelectUnit(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm font-medium text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  >
                    {RESIDENCE_UNITS.map((unit) => (
                      <option key={unit.id} value={unit.id}>
                        {lang === "fr" ? unit.nameFr : unit.nameEn} —{" "}
                        {formatMoney(unit.nightlyRateXaf, currency, lang)}{" "}
                        {t.residences.perNight}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#A6814C]" />
                    {t.booking.checkInLabel}
                  </label>
                  <input
                    id="booking-checkin"
                    type="date"
                    required
                    min={minCheckIn}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-checkout"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#A6814C]" />
                    {t.booking.checkOutLabel}
                  </label>
                  <input
                    id="booking-checkout"
                    type="date"
                    required
                    min={checkIn}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-guests"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    <Users className="h-3.5 w-3.5 text-[#A6814C]" />
                    {t.booking.guestsLabel}
                  </label>
                  <select
                    id="booking-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  >
                    {Array.from(
                      { length: selectedUnit.maxGuests },
                      (_, i) => i + 1
                    ).map((count) => (
                      <option key={count} value={count}>
                        {count} {t.residences.guestsWord}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-origin"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                  >
                    <Globe2 className="h-3.5 w-3.5 text-[#A6814C]" />
                    {t.booking.originLabel}
                  </label>
                  <select
                    id="booking-origin"
                    value={guestOrigin}
                    onChange={(e) => setGuestOrigin(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                  >
                    <option value="Cameroon">{t.booking.origins.cameroon}</option>
                    <option value="France / Europe (Diaspora)">
                      {t.booking.origins.diaspora}
                    </option>
                    <option value="Other / International">
                      {t.booking.origins.international}
                    </option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#DDD6CA] bg-white p-4 transition hover:border-[#A6814C]">
                    <input
                      type="checkbox"
                      checked={airportTransfer}
                      onChange={(e) => setAirportTransfer(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#A6814C]"
                    />
                    <span className="flex-1">
                      <span className="flex items-center gap-2 text-sm font-medium text-[#141414]">
                        <Plane className="h-4 w-4 text-[#A6814C]" />
                        {t.booking.airportLabel}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#6F6A62]">
                        {t.booking.airportHint}
                      </span>
                    </span>
                  </label>
                </div>

                <div className="sm:col-span-2 border-t border-[#E2DDD5] pt-4">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                      >
                        {t.booking.nameLabel} *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        minLength={2}
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder={t.booking.namePlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                      >
                        {t.booking.phoneLabel} *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        minLength={6}
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder={t.booking.phonePlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                      >
                        {t.booking.emailLabel}
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder={t.booking.emailPlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-requests"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#4A4640]"
                      >
                        {t.booking.requestsLabel}
                      </label>
                      <textarea
                        id="booking-requests"
                        rows={3}
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder={t.booking.requestsPlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#D6CFC3] bg-white px-4 py-3 text-sm text-[#141414] outline-none transition focus:border-[#A6814C] focus:ring-2 focus:ring-[#A6814C]/20"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting || !pricing}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-4 text-sm font-semibold tracking-wide text-[#F9F8F6] transition hover:bg-[#2B2825] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <ShieldCheck className="h-4 w-4 text-[#D5B582]" />
                {isSubmitting ? t.booking.submittingBtn : t.booking.submitBtn}
              </button>
            </form>

            {/* Live Pricing Summary Sidebar */}
            <aside className="rounded-2xl border border-[#2A2825] bg-[#141414] p-7 text-[#F9F8F6] shadow-xl lg:sticky lg:top-24 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D5B582]">
                    {t.booking.summaryTitle}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-medium">
                    {lang === "fr" ? selectedUnit.nameFr : selectedUnit.nameEn}
                  </h3>
                </div>
                <span className="rounded-full border border-[#A6814C]/40 bg-[#A6814C]/15 px-3 py-1 text-xs font-medium text-[#E5C99A]">
                  {selectedUnit.areaSqm} m²
                </span>
              </div>

              <div className="mt-5 overflow-hidden rounded-xl">
                <img
                  src={selectedUnit.image}
                  alt={lang === "fr" ? selectedUnit.nameFr : selectedUnit.nameEn}
                  className="h-44 w-full object-cover"
                />
              </div>

              {pricing ? (
                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between text-white/75">
                    <span>{t.booking.nightsLabel}</span>
                    <span className="font-medium text-white">
                      {pricing.nights}{" "}
                      {lang === "fr"
                        ? pricing.nights > 1
                          ? "nuits"
                          : "nuit"
                        : pricing.nights > 1
                          ? "nights"
                          : "night"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-white/75">
                    <span>{t.booking.nightlyRateLabel}</span>
                    <span className="font-medium text-white">
                      {formatMoney(pricing.nightlyRateXaf, currency, lang)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-white/75">
                    <span>{t.booking.subtotalLabel}</span>
                    <span>
                      {formatMoney(pricing.subtotalXaf, currency, lang)}
                    </span>
                  </div>

                  {pricing.discountPct > 0 ? (
                    <div className="flex items-center justify-between rounded-lg bg-[#A6814C]/20 px-3 py-2 text-[#E8CFA1]">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Sparkles className="h-3.5 w-3.5" />
                        {t.booking.discountLabel} (-{pricing.discountPct}%)
                      </span>
                      <span className="font-semibold">
                        -{formatMoney(pricing.discountXaf, currency, lang)}
                      </span>
                    </div>
                  ) : (
                    <p className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs leading-relaxed text-white/70">
                      {t.booking.longStayHint}
                    </p>
                  )}

                  <div className="mt-4 border-t border-white/15 pt-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs uppercase tracking-[0.18em] text-white/70">
                        {t.booking.totalLabel}
                      </span>
                      <span className="font-display text-3xl font-semibold text-white">
                        {formatXaf(pricing.totalXaf, lang)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs text-[#D5B582]">
                      <span>{t.booking.eurApproxLabel}</span>
                      <span className="font-medium">
                        ~{formatEur(pricing.totalXaf, lang)}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs text-amber-200">
                  {lang === "fr"
                    ? "Sélectionnez des dates valides (départ après l'arrivée) pour afficher le calcul."
                    : "Select valid check-in and check-out dates to see live pricing."}
                </div>
              )}

              <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-xs text-white/75">
                {(lang === "fr"
                  ? selectedUnit.featuresFr
                  : selectedUnit.featuresEn
                )
                  .slice(0, 4)
                  .map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#D5B582]" />
                      <span>{feat}</span>
                    </li>
                  ))}
              </ul>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
