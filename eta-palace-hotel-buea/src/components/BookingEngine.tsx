"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BedDouble,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  MessageCircle,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import {
  buildWhatsAppConfirmationUrl,
  CONFERENCE_CATALOG,
  formatXaf,
  ROOM_CATALOG,
  type BookingKind,
  type Language,
} from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import type { BookingRecord } from "@/lib/validation";

interface BookingEngineProps {
  lang: Language;
  selectedKind: BookingKind;
  selectedItemName: string;
  onChangeKind: (kind: BookingKind) => void;
  onChangeSelection: (name: string) => void;
  onTrackCode: (code: string) => void;
}

function getTodayIso(offsetDays = 0): string {
  const now = new Date();
  now.setDate(now.getDate() + offsetDays);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function diffDays(startIso: string, endIso: string): number {
  const start = new Date(`${startIso}T00:00:00Z`).getTime();
  const end = new Date(`${endIso}T00:00:00Z`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end)) return 1;
  return Math.round((end - start) / 86400000);
}

export function BookingEngine({
  lang,
  selectedKind,
  selectedItemName,
  onChangeKind,
  onChangeSelection,
  onTrackCode,
}: BookingEngineProps) {
  const t = getDictionary(lang).booking;
  const catalogList =
    selectedKind === "room" ? ROOM_CATALOG : CONFERENCE_CATALOG;

  const activeItem = useMemo(() => {
    return (
      catalogList.find((item) => item.name === selectedItemName) ??
      catalogList[0]
    );
  }, [catalogList, selectedItemName]);

  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [checkIn, setCheckIn] = useState(() => getTodayIso(1));
  const [checkOut, setCheckOut] = useState(() => getTodayIso(3));
  const [eventDays, setEventDays] = useState(1);
  const [guests, setGuests] = useState(activeItem.defaultGuests);
  const [preferredLanguage, setPreferredLanguage] = useState<Language>(lang);
  const [specialRequests, setSpecialRequests] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync preferred language with header toggle unless user manually changed later
  useEffect(() => {
    setPreferredLanguage(lang);
  }, [lang]);

  // Keep guests within valid bounds whenever package/tier changes
  useEffect(() => {
    setGuests((prev) => {
      if (selectedKind === "conference") {
        if (prev < 10 || prev > activeItem.maxGuests) {
          return activeItem.defaultGuests;
        }
        return prev;
      }
      if (prev > activeItem.maxGuests) {
        return activeItem.maxGuests;
      }
      return Math.max(1, prev);
    });
  }, [activeItem, selectedKind]);

  // Ensure checkOut is always after checkIn for rooms
  useEffect(() => {
    if (selectedKind === "room") {
      const diff = diffDays(checkIn, checkOut);
      if (diff < 1) {
        const nextDate = new Date(`${checkIn}T00:00:00Z`);
        nextDate.setUTCDate(nextDate.getUTCDate() + 1);
        setCheckOut(nextDate.toISOString().slice(0, 10));
      }
    }
  }, [checkIn, checkOut, selectedKind]);

  const computedUnits = useMemo(() => {
    if (selectedKind === "room") {
      return Math.min(90, Math.max(1, diffDays(checkIn, checkOut)));
    }
    return Math.min(90, Math.max(1, eventDays));
  }, [selectedKind, checkIn, checkOut, eventDays]);

  const estimatedTotalXaf = activeItem.unitPriceXaf * computedUnits;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const payload = {
        booking_kind: selectedKind,
        guest_name: guestName.trim(),
        guest_phone: guestPhone.trim(),
        guest_email: guestEmail.trim(),
        organization: organization.trim(),
        selection_name: activeItem.name,
        check_in: checkIn,
        check_out: selectedKind === "room" ? checkOut : null,
        nights_or_days: computedUnits,
        guests: Number(guests),
        preferred_language: preferredLanguage,
        special_requests: specialRequests.trim(),
      };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        const firstFieldError =
          data?.details && typeof data.details === "object"
            ? Object.values(data.details).flat()[0]
            : null;
        setErrorMsg(
          String(
            firstFieldError ||
              data?.error ||
              "Could not complete reservation. Please review your details."
          )
        );
        return;
      }

      setConfirmedBooking(data.booking as BookingRecord);
    } catch {
      setErrorMsg(
        lang === "fr"
          ? "Erreur réseau. Veuillez réessayer ou contacter la réception sur WhatsApp."
          : "Network error. Please retry or contact our bilingual Front Desk on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => undefined);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  }

  function handleReset() {
    setConfirmedBooking(null);
    setErrorMsg(null);
    setSpecialRequests("");
  }

  return (
    <section
      id="book"
      className="relative py-20 lg:py-28 bg-[#EFECE6] border-y border-[#1D1417]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#B68938] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1D1417] tracking-tight leading-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5C5350] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Confirmed Folio Card */}
        {confirmedBooking ? (
          <div className="bg-[#1D1417] text-[#F8F6F2] rounded-2xl p-6 sm:p-10 shadow-2xl border border-[#B68938]/40 imperial-grain">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#B68938]/20 border border-[#B68938]/50 text-[#D4AA5A] text-xs font-semibold uppercase tracking-widest">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.successBadge}
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F6F2]">
                  {t.successTitle}
                </h3>
                <p className="text-[#F8F6F2]/75 text-sm sm:text-base leading-relaxed">
                  {confirmedBooking.guest_name}
                  {confirmedBooking.organization
                    ? ` · ${confirmedBooking.organization}`
                    : ""}{" "}
                  — {confirmedBooking.selection_name}
                </p>

                {/* Folio Code Box */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <div className="px-5 py-3 rounded-xl bg-white/5 border border-[#B68938]/60 font-mono text-2xl sm:text-3xl font-bold tracking-wider text-[#D4AA5A]">
                    {confirmedBooking.booking_code}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(confirmedBooking.booking_code)}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium text-[#F8F6F2] transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        {t.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        {t.copyCode}
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Financial Summary */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 min-w-[270px] space-y-3">
                <div className="flex justify-between text-sm text-[#F8F6F2]/70">
                  <span>{t.duration}</span>
                  <span className="font-semibold text-[#F8F6F2]">
                    {confirmedBooking.nights_or_days}{" "}
                    {confirmedBooking.booking_kind === "room"
                      ? t.nightsUnit
                      : t.daysUnit}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-[#F8F6F2]/70">
                  <span>{t.attendees}</span>
                  <span className="font-semibold text-[#F8F6F2]">
                    {confirmedBooking.guests}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-[#F8F6F2]/70">
                  <span>
                    {confirmedBooking.booking_kind === "room"
                      ? t.checkInRoom
                      : t.eventStartDate}
                  </span>
                  <span className="font-semibold text-[#F8F6F2]">
                    {confirmedBooking.check_in}
                    {confirmedBooking.check_out
                      ? ` → ${confirmedBooking.check_out}`
                      : ""}
                  </span>
                </div>
                <div className="h-px bg-[#B68938]/30 my-2" />
                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase tracking-widest text-[#D4AA5A]">
                    {t.estimatedTotal}
                  </span>
                  <span className="font-display text-2xl font-bold text-[#F8F6F2]">
                    {formatXaf(confirmedBooking.total_xaf, lang)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppConfirmationUrl({
                  bookingCode: confirmedBooking.booking_code,
                  bookingKind: confirmedBooking.booking_kind,
                  guestName: confirmedBooking.guest_name,
                  organization: confirmedBooking.organization,
                  selectionName: confirmedBooking.selection_name,
                  checkIn: confirmedBooking.check_in,
                  checkOut: confirmedBooking.check_out,
                  nightsOrDays: confirmedBooking.nights_or_days,
                  guests: confirmedBooking.guests,
                  totalXaf: confirmedBooking.total_xaf,
                  lang,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#0b2514] font-semibold text-sm shadow-lg transition"
              >
                <MessageCircle className="w-5 h-5" />
                {t.whatsappBtn}
              </a>
              <button
                type="button"
                onClick={() => onTrackCode(confirmedBooking.booking_code)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#B68938] hover:bg-[#a0762d] text-[#1D1417] font-semibold text-sm transition cursor-pointer"
              >
                <Search className="w-4 h-4" />
                {t.trackThisBtn}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-[#F8F6F2] font-medium text-sm transition cursor-pointer"
              >
                {t.newBookingBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 bg-[#F8F6F2] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl border border-[#1D1417]/10 space-y-6"
            >
              {/* Dual Mode Switcher */}
              <div
                className="grid grid-cols-2 p-1.5 rounded-xl bg-[#EFECE6] border border-[#1D1417]/10"
                role="tablist"
                aria-label="Reservation Mode"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedKind === "room"}
                  onClick={() => {
                    onChangeKind("room");
                    onChangeSelection(ROOM_CATALOG[1].name);
                  }}
                  className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-lg text-sm font-semibold transition cursor-pointer ${
                    selectedKind === "room"
                      ? "bg-[#1D1417] text-[#F8F6F2] shadow-md"
                      : "text-[#5C5350] hover:text-[#1D1417]"
                  }`}
                >
                  <BedDouble className="w-4 h-4 text-[#B68938]" />
                  <span>{t.modeRoom}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedKind === "conference"}
                  onClick={() => {
                    onChangeKind("conference");
                    onChangeSelection(CONFERENCE_CATALOG[1].name);
                  }}
                  className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-lg text-sm font-semibold transition cursor-pointer ${
                    selectedKind === "conference"
                      ? "bg-[#1D1417] text-[#F8F6F2] shadow-md"
                      : "text-[#5C5350] hover:text-[#1D1417]"
                  }`}
                >
                  <Building2 className="w-4 h-4 text-[#B68938]" />
                  <span>{t.modeConference}</span>
                </button>
              </div>

              {/* Tier / Package Selector */}
              <div>
                <label
                  htmlFor="booking-selection"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                >
                  {selectedKind === "room"
                    ? t.selectionLabelRoom
                    : t.selectionLabelConference}
                </label>
                <select
                  id="booking-selection"
                  value={activeItem.name}
                  onChange={(e) => onChangeSelection(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-4 py-3.5 text-sm font-medium text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                >
                  {catalogList.map((item) => (
                    <option key={item.id} value={item.name}>
                      {lang === "fr" ? item.nameFr : item.name} —{" "}
                      {formatXaf(item.unitPriceXaf, lang)}{" "}
                      {selectedKind === "room"
                        ? lang === "fr"
                          ? "/ nuit"
                          : "/ night"
                        : lang === "fr"
                          ? "/ jour"
                          : "/ day"}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates & Guests Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#B68938]" />
                      {selectedKind === "room"
                        ? t.checkInRoom
                        : t.eventStartDate}
                    </span>
                  </label>
                  <input
                    id="booking-checkin"
                    type="date"
                    required
                    min={getTodayIso(0)}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-3.5 py-3 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                  />
                </div>

                {selectedKind === "room" ? (
                  <div>
                    <label
                      htmlFor="booking-checkout"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#B68938]" />
                        {t.checkOutRoom}
                      </span>
                    </label>
                    <input
                      id="booking-checkout"
                      type="date"
                      required
                      min={checkIn}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-3.5 py-3 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                    />
                  </div>
                ) : (
                  <div>
                    <label
                      htmlFor="booking-days"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                    >
                      {t.eventDays}
                    </label>
                    <input
                      id="booking-days"
                      type="number"
                      min={1}
                      max={30}
                      required
                      value={eventDays}
                      onChange={(e) =>
                        setEventDays(
                          Math.min(30, Math.max(1, Number(e.target.value) || 1))
                        )
                      }
                      className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-3.5 py-3 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="booking-guests"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#B68938]" />
                      {selectedKind === "room"
                        ? t.guestsRoom
                        : t.guestsConference}{" "}
                      (Max {activeItem.maxGuests})
                    </span>
                  </label>
                  <input
                    id="booking-guests"
                    type="number"
                    min={1}
                    max={activeItem.maxGuests}
                    required
                    value={guests}
                    onChange={(e) =>
                      setGuests(
                        Math.min(
                          activeItem.maxGuests,
                          Math.max(1, Number(e.target.value) || 1)
                        )
                      )
                    }
                    className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-3.5 py-3 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                  />
                </div>
              </div>

              {/* Guest Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                  >
                    {t.guestName} *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    placeholder={t.guestNamePlaceholder}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-4 py-3 text-sm text-[#1D1417] placeholder:text-[#5C5350]/50 focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                  >
                    {t.guestPhone} *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    minLength={6}
                    maxLength={40}
                    placeholder={t.guestPhonePlaceholder}
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-4 py-3 text-sm text-[#1D1417] placeholder:text-[#5C5350]/50 focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-org"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                  >
                    {t.organization}
                  </label>
                  <input
                    id="booking-org"
                    type="text"
                    maxLength={160}
                    placeholder={t.organizationPlaceholder}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-4 py-3 text-sm text-[#1D1417] placeholder:text-[#5C5350]/50 focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                  >
                    {t.guestEmail}
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    maxLength={160}
                    placeholder={t.guestEmailPlaceholder}
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-4 py-3 text-sm text-[#1D1417] placeholder:text-[#5C5350]/50 focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                  />
                </div>
              </div>

              {/* Language & Special Requests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                <div>
                  <label
                    htmlFor="booking-lang"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                  >
                    {t.preferredLanguage}
                  </label>
                  <select
                    id="booking-lang"
                    value={preferredLanguage}
                    onChange={(e) =>
                      setPreferredLanguage(e.target.value as Language)
                    }
                    className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-4 py-3 text-sm text-[#1D1417] focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                  >
                    <option value="en">English (EN)</option>
                    <option value="fr">Français (FR)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2E3B4E] mb-2"
                  >
                    {t.specialRequests}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    maxLength={1000}
                    placeholder={t.specialRequestsPlaceholder}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#1D1417]/15 px-4 py-2.5 text-sm text-[#1D1417] placeholder:text-[#5C5350]/50 focus:outline-none focus:ring-2 focus:ring-[#B68938]/50 focus:border-[#B68938]"
                  />
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium"
                >
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1D1417] hover:bg-[#2A1E22] disabled:opacity-60 text-[#F8F6F2] font-semibold text-base py-4 px-6 shadow-lg transition cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-[#D4AA5A]" />
                    {t.submitting}
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-[#D4AA5A]" />
                    {selectedKind === "room"
                      ? t.submitRoom
                      : t.submitConference}
                  </>
                )}
              </button>
            </form>

            {/* Live Folio Summary Panel */}
            <aside className="lg:col-span-4 bg-[#1D1417] text-[#F8F6F2] rounded-2xl p-6 sm:p-8 shadow-xl border border-[#B68938]/30 imperial-grain sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AA5A]">
                  {t.summaryTitle}
                </p>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#B68938]/20 text-[#D4AA5A] border border-[#B68938]/40">
                  {selectedKind === "room" ? "ROOM" : "EVENT HALL"}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#F8F6F2] leading-snug">
                {lang === "fr" ? activeItem.nameFr : activeItem.name}
              </h3>
              <p className="mt-2 text-xs text-[#F8F6F2]/70 leading-relaxed">
                {lang === "fr" ? activeItem.summaryFr : activeItem.summaryEn}
              </p>

              <div className="h-px bg-[#B68938]/30 my-6" />

              <dl className="space-y-3.5 text-sm">
                <div className="flex justify-between items-center">
                  <dt className="text-[#F8F6F2]/70">{t.unitRate}</dt>
                  <dd className="font-semibold text-[#F8F6F2]">
                    {formatXaf(activeItem.unitPriceXaf, lang)}
                  </dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="text-[#F8F6F2]/70">{t.duration}</dt>
                  <dd className="font-semibold text-[#F8F6F2]">
                    {computedUnits}{" "}
                    {selectedKind === "room" ? t.nightsUnit : t.daysUnit}
                  </dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="text-[#F8F6F2]/70">{t.attendees}</dt>
                  <dd className="font-semibold text-[#F8F6F2]">{guests}</dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="text-[#F8F6F2]/70">
                    {selectedKind === "room"
                      ? t.checkInRoom
                      : t.eventStartDate}
                  </dt>
                  <dd className="font-mono text-xs font-semibold text-[#D4AA5A]">
                    {checkIn}
                    {selectedKind === "room" ? ` → ${checkOut}` : ""}
                  </dd>
                </div>
              </dl>

              <div className="h-px bg-[#B68938]/30 my-6" />

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#D4AA5A]">
                  {t.estimatedTotal}
                </p>
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#F8F6F2] mt-1">
                  {formatXaf(estimatedTotalXaf, lang)}
                </p>
                <p className="mt-3 text-xs text-[#F8F6F2]/65 leading-relaxed">
                  {t.payNote}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
