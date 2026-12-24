"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
  AlertCircle,
} from "lucide-react";
import {
  BUSINESS_INFO,
  TIME_SLOTS,
  TREATMENTS,
  formatXaf,
  type Locale,
} from "@/lib/catalog";
import { getCopy } from "@/lib/i18n";

interface CreatedRecordResponse {
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  selection_title: string;
  selection_title_en?: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  status: string;
  urgent?: boolean;
}

interface LookupRecord {
  booking_code?: string;
  customer_name?: string;
  selection_title?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  status?: "pending" | "confirmed" | "completed" | "cancelled" | string;
}

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  // If Sunday, move to Monday
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().slice(0, 10);
}

export default function CabinetHomeClient() {
  const [locale, setLocale] = useState<Locale>("fr");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Booking form state
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(TREATMENTS[0].id);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>("12:15");
  const [urgent, setUrgent] = useState(false);
  const [notes, setNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState<{
    record: CreatedRecordResponse;
    whatsappUrl: string;
  } | null>(null);

  // Live RDV Tracker state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupRecord | null>(null);

  // Contact inquiry form state
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqSubject, setInqSubject] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState(false);

  const t = getCopy(locale);

  const selectedTreatment = useMemo(
    () => TREATMENTS.find((item) => item.id === selectedTreatmentId) ?? TREATMENTS[0],
    [selectedTreatmentId]
  );

  const trustIcons = [Building2, Clock, ShieldCheck, CheckCircle2];

  function handleSelectTreatment(treatmentId: string) {
    setSelectedTreatmentId(treatmentId);
    if (treatmentId === "urgence-journee") {
      setUrgent(true);
    }
    const el = document.getElementById("rdv");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  async function handleBookingSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBookingError(null);
    setBookingLoading(true);

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          treatment_id: selectedTreatmentId,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          urgent,
          preferred_language: locale,
          notes,
        }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        record?: CreatedRecordResponse;
        whatsappUrl?: string;
      };

      if (!res.ok || !payload.ok || !payload.record) {
        setBookingError(
          payload.error ||
            (locale === "fr"
              ? "Impossible d'enregistrer votre rendez-vous. Vérifiez vos informations."
              : "Unable to record your appointment. Please check your details.")
        );
        return;
      }

      setBookingSuccess({
        record: payload.record,
        whatsappUrl: payload.whatsappUrl ?? BUSINESS_INFO.whatsappUrl,
      });
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setNotes("");
      setUrgent(false);
    } catch {
      setBookingError(
        locale === "fr"
          ? "Erreur réseau. Veuillez réessayer ou nous contacter sur WhatsApp."
          : "Network error. Please try again or reach us on WhatsApp."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  async function executeLookup(codeToCheck: string) {
    const trimmed = codeToCheck.trim().toUpperCase();
    if (!trimmed) return;
    setLookupCode(trimmed);
    setLookupError(null);
    setLookupResult(null);
    setLookupLoading(true);

    try {
      const res = await fetch(`/api/records/lookup?code=${encodeURIComponent(trimmed)}`);
      const payload = (await res.json()) as {
        ok?: boolean;
        record?: LookupRecord;
        error?: string;
      };

      if (!res.ok || !payload.ok || !payload.record) {
        setLookupError(t.tracker.notFound);
        return;
      }

      setLookupResult(payload.record);
    } catch {
      setLookupError(t.tracker.notFound);
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleLookupSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await executeLookup(lookupCode);
  }

  async function handleInquirySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setInqError(null);
    setInqLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inqName,
          customer_phone: inqPhone,
          customer_email: inqEmail,
          subject: inqSubject,
          message: inqMessage,
          preferred_language: locale,
        }),
      });

      const payload = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !payload.ok) {
        setInqError(
          payload.error ||
            (locale === "fr"
              ? "Veuillez vérifier les champs du formulaire."
              : "Please verify all required fields.")
        );
        return;
      }

      setInqSuccess(true);
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqSubject("");
      setInqMessage("");
    } catch {
      setInqError(
        locale === "fr"
          ? "Erreur de connexion. Merci de réessayer."
          : "Connection error. Please try again."
      );
    } finally {
      setInqLoading(false);
    }
  }

  function statusBadgeStyle(status?: string) {
    switch (status) {
      case "confirmed":
        return "bg-[#115E67]/12 text-[#115E67] border-[#115E67]/25";
      case "completed":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "cancelled":
        return "bg-rose-50 text-rose-800 border-rose-200";
      default:
        return "bg-[#F5EFE2] text-[#8E6D33] border-[#B89352]/35";
    }
  }

  function statusLabel(status?: string) {
    if (status === "confirmed") return t.tracker.statusLabels.confirmed;
    if (status === "completed") return t.tracker.statusLabels.completed;
    if (status === "cancelled") return t.tracker.statusLabels.cancelled;
    return t.tracker.statusLabels.pending;
  }

  return (
    <div className="min-h-screen bg-[#FAFBF9] text-[#151E28]">
      {/* Sticky Executive Header */}
      <header className="sticky top-0 z-40 border-b border-[#151E28]/10 bg-[#FAFBF9]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B89352]/50 bg-[#151E28] text-[#FAFBF9] transition-colors group-hover:bg-[#115E67]">
              <span className="font-display text-lg font-semibold tracking-wide text-[#E7D4AF]">
                MM
              </span>
            </div>
            <div>
              <p className="font-display text-lg font-semibold leading-tight tracking-tight text-[#151E28] sm:text-xl">
                Dr Myriam Masso
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#115E67]">
                {t.brandSub}
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            <a
              href="#soins"
              className="text-sm font-medium text-[#151E28]/80 transition-colors hover:text-[#115E67]"
            >
              {t.nav.treatments}
            </a>
            <a
              href="#rdv"
              className="text-sm font-medium text-[#151E28]/80 transition-colors hover:text-[#115E67]"
            >
              {t.nav.booking}
            </a>
            <a
              href="#suivi"
              className="text-sm font-medium text-[#151E28]/80 transition-colors hover:text-[#115E67]"
            >
              {t.nav.tracker}
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-[#151E28]/80 transition-colors hover:text-[#115E67]"
            >
              {t.nav.contact}
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#151E28]/70 transition-colors hover:text-[#115E67]"
            >
              <Lock className="h-3.5 w-3.5 text-[#B89352]" />
              {t.nav.admin}
            </Link>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Bilingual FR | EN Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full border border-[#151E28]/15 bg-white p-0.5 text-xs font-semibold shadow-xs"
            >
              <button
                type="button"
                onClick={() => setLocale("fr")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  locale === "fr"
                    ? "bg-[#151E28] text-[#FAFBF9]"
                    : "text-[#151E28]/70 hover:text-[#151E28]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  locale === "en"
                    ? "bg-[#151E28] text-[#FAFBF9]"
                    : "text-[#151E28]/70 hover:text-[#151E28]"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#rdv"
              className="hidden items-center gap-2 rounded-full bg-[#115E67] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-all hover:bg-[#0C474E] sm:inline-flex"
            >
              {t.nav.cta}
              <ArrowRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#151E28]/15 bg-white text-[#151E28] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#151E28]/10 bg-[#FAFBF9] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              <a
                href="#soins"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#151E28] hover:bg-[#F2F4F0]"
              >
                {t.nav.treatments}
              </a>
              <a
                href="#rdv"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#151E28] hover:bg-[#F2F4F0]"
              >
                {t.nav.booking}
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#151E28] hover:bg-[#F2F4F0]"
              >
                {t.nav.tracker}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#151E28] hover:bg-[#F2F4F0]"
              >
                {t.nav.contact}
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#115E67] hover:bg-[#F2F4F0]"
              >
                <Lock className="h-4 w-4 text-[#B89352]" />
                {t.nav.admin}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Editorial Hero */}
      <section id="top" className="relative overflow-hidden bg-[#151E28] text-[#FAFBF9]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-bonanjo-dental.jpg"
            alt="Cabinet Dentaire Dr Myriam Masso à Bonanjo, Douala"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#151E28] via-[#151E28]/88 to-[#151E28]/45" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-8 lg:py-28">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B89352]/45 bg-[#151E28]/70 px-4 py-1.5 text-xs font-medium tracking-wide text-[#E7D4AF] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#B89352]" />
              <span>{t.hero.eyebrow}</span>
            </div>

            <h1 className="font-display mt-6 text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              {t.hero.titleLine1}
              <br />
              <span className="italic text-[#E7D4AF]">{t.hero.titleLine2}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#rdv"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#115E67] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-all hover:bg-[#0C474E]"
              >
                <Calendar className="h-4 w-4" />
                {t.hero.primaryCta}
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#B89352] hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4 text-[#E7D4AF]" />
                {t.hero.whatsappCta} · {BUSINESS_INFO.whatsappDisplay}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#B89352]" />
                {t.hero.hoursBadge}
              </span>
              <a
                href={BUSINESS_INFO.landlineHref}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#B89352]" />
                {BUSINESS_INFO.landlineDisplay}
              </a>
            </div>
          </div>

          {/* Floating Executive Credential Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#B89352]/35 bg-[#FAFBF9]/95 p-6 text-[#151E28] shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[#151E28]/10 pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#115E67]">
                  {t.hero.cardTitle}
                </span>
                <Stethoscope className="h-5 w-5 text-[#B89352]" />
              </div>
              <p className="font-display mt-4 text-4xl font-semibold text-[#151E28]">
                {t.hero.cardPrice}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#151E28]/70">
                {t.hero.cardMeta}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-[#151E28]/10 pt-4 text-xs font-medium text-[#151E28]/80">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#115E67]" />
                  Bonanjo, Douala
                </span>
                <a
                  href="#rdv"
                  className="inline-flex items-center gap-1 font-semibold text-[#115E67] hover:underline"
                >
                  {t.nav.booking}
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Bonanjo Trust Strip */}
      <section className="border-b border-[#151E28]/10 bg-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#151E28]/10 px-4 sm:px-6 md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x lg:px-8">
          {t.trust.map((item, idx) => {
            const Icon = trustIcons[idx];
            return (
              <div key={item.title} className="flex gap-4 py-7 md:px-6 first:md:pl-0 last:md:pr-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F0] text-[#115E67]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#151E28]">{item.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#151E28]/65">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6 Treatments Showcase */}
      <section id="soins" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89352]">
              {t.treatments.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-3xl font-medium leading-tight text-[#151E28] sm:text-5xl">
              {t.treatments.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#151E28]/70">
              {t.treatments.subtitle}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#151E28]/10 bg-[#151E28] shadow-xl">
              <img
                src="/images/dental-suite.jpg"
                alt="Plateau technique du Cabinet Dentaire Dr Myriam Masso à Bonanjo"
                className="h-64 w-full object-cover sm:h-72"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#151E28] via-[#151E28]/75 to-transparent p-5 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7D4AF]">
                  {t.treatments.suiteTag}
                </p>
                <p className="mt-1 text-sm text-white/90">{t.treatments.suiteCaption}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Verified Treatment Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((item) => {
            const isSelected = selectedTreatmentId === item.id;
            const title = locale === "fr" ? item.titleFr : item.titleEn;
            const subtitle = locale === "fr" ? item.subtitleFr : item.subtitleEn;
            const desc = locale === "fr" ? item.descriptionFr : item.descriptionEn;
            const badge = locale === "fr" ? item.badgeFr : item.badgeEn;

            return (
              <div
                key={item.id}
                className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                  isSelected
                    ? "border-[#115E67] bg-white shadow-lg ring-1 ring-[#115E67]/20"
                    : "border-[#151E28]/10 bg-white hover:border-[#B89352]/60 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#151E28]/55">
                      <Clock className="h-3.5 w-3.5 text-[#115E67]" />
                      {item.durationMin} {t.treatments.durationUnit}
                    </span>
                    {badge && (
                      <span className="rounded-full border border-[#B89352]/35 bg-[#F5EFE2] px-2.5 py-0.5 text-[11px] font-semibold text-[#8E6D33]">
                        {badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-semibold leading-snug text-[#151E28]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#115E67]">{subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#151E28]/70">{desc}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#151E28]/10 pt-5">
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#151E28]">
                      {formatXaf(item.priceXaf, locale)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectTreatment(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-[#115E67] text-white"
                        : "border border-[#151E28]/15 bg-[#FAFBF9] text-[#151E28] hover:border-[#115E67] hover:bg-[#115E67] hover:text-white"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        {t.treatments.selectedBtn}
                      </>
                    ) : (
                      <>
                        {t.treatments.selectBtn}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Online Appointment Scheduler (#rdv) */}
      <section id="rdv" className="border-y border-[#151E28]/10 bg-[#F2F4F0]/75 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Editorial Info */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89352]">
                {t.booking.eyebrow}
              </p>
              <h2 className="font-display mt-3 text-3xl font-medium leading-tight text-[#151E28] sm:text-5xl">
                {t.booking.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#151E28]/70">
                {t.booking.subtitle}
              </p>

              <div className="mt-8 rounded-2xl border border-[#151E28]/10 bg-white p-6 shadow-xs">
                <h3 className="font-display text-2xl font-semibold text-[#151E28]">
                  {t.booking.leftTitle}
                </h3>
                <ul className="mt-4 space-y-3">
                  {t.booking.leftPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[#151E28]/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#115E67]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl bg-[#151E28] p-4 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E7D4AF]">
                    {t.booking.summaryLabel}
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-white/90">
                      {locale === "fr" ? selectedTreatment.titleFr : selectedTreatment.titleEn}
                    </span>
                    <span className="font-display text-2xl font-semibold text-[#E7D4AF] shrink-0">
                      {formatXaf(selectedTreatment.priceXaf, locale)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Booking Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#151E28]/10 bg-white p-6 shadow-xl sm:p-8">
                {bookingSuccess ? (
                  <div className="py-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#115E67]/12 text-[#115E67]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="font-display mt-4 text-3xl font-semibold text-[#151E28]">
                      {t.booking.successTitle}
                    </h3>
                    <p className="mt-2 text-sm text-[#151E28]/70">{t.booking.successSubtitle}</p>

                    <div className="mt-6 rounded-2xl border border-[#B89352]/40 bg-[#F5EFE2]/55 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E6D33]">
                            {t.booking.refLabel}
                          </p>
                          <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#151E28]">
                            {bookingSuccess.record.booking_code}
                          </p>
                        </div>
                        <span className="rounded-full border border-[#B89352]/40 bg-white px-3 py-1 text-xs font-semibold text-[#8E6D33]">
                          {formatXaf(bookingSuccess.record.total_xaf, locale)}
                        </span>
                      </div>

                      <div className="mt-4 grid gap-2 border-t border-[#B89352]/25 pt-4 text-sm text-[#151E28]/85 sm:grid-cols-2">
                        <p>
                          <span className="text-[#151E28]/55">{t.tracker.fields.patient}: </span>
                          <strong>{bookingSuccess.record.customer_name}</strong>
                        </p>
                        <p>
                          <span className="text-[#151E28]/55">{t.tracker.fields.schedule}: </span>
                          <strong>
                            {bookingSuccess.record.scheduled_date} ·{" "}
                            {bookingSuccess.record.scheduled_time}
                          </strong>
                        </p>
                        <p className="sm:col-span-2">
                          <span className="text-[#151E28]/55">{t.tracker.fields.treatment}: </span>
                          <strong>
                            {locale === "en" && bookingSuccess.record.selection_title_en
                              ? bookingSuccess.record.selection_title_en
                              : bookingSuccess.record.selection_title}
                          </strong>
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={bookingSuccess.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#115E67] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C474E]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {t.booking.whatsappConfirmBtn}
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          const code = bookingSuccess.record.booking_code;
                          setLookupCode(code);
                          void executeLookup(code);
                          document.getElementById("suivi")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#151E28]/20 px-5 py-3.5 text-sm font-semibold text-[#151E28] hover:bg-[#F2F4F0]"
                      >
                        <Search className="h-4 w-4" />
                        {t.booking.trackNowBtn}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setBookingSuccess(null)}
                      className="mt-5 text-xs font-semibold text-[#115E67] hover:underline"
                    >
                      {t.booking.newBookingBtn}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    {bookingError && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{bookingError}</span>
                      </div>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rdv-name"
                          className="block text-xs font-semibold text-[#151E28]/80"
                        >
                          {t.booking.fields.name}
                        </label>
                        <input
                          id="rdv-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder={t.booking.fields.namePlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#151E28] outline-none transition focus:border-[#115E67] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rdv-phone"
                          className="block text-xs font-semibold text-[#151E28]/80"
                        >
                          {t.booking.fields.phone}
                        </label>
                        <input
                          id="rdv-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder={t.booking.fields.phonePlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#151E28] outline-none transition focus:border-[#115E67] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rdv-email"
                          className="block text-xs font-semibold text-[#151E28]/80"
                        >
                          {t.booking.fields.email}
                        </label>
                        <input
                          id="rdv-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder={t.booking.fields.emailPlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#151E28] outline-none transition focus:border-[#115E67] focus:bg-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rdv-date"
                          className="block text-xs font-semibold text-[#151E28]/80"
                        >
                          {t.booking.fields.date}
                        </label>
                        <input
                          id="rdv-date"
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#151E28] outline-none transition focus:border-[#115E67] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="rdv-treatment"
                        className="block text-xs font-semibold text-[#151E28]/80"
                      >
                        {t.booking.fields.treatment}
                      </label>
                      <select
                        id="rdv-treatment"
                        value={selectedTreatmentId}
                        onChange={(e) => setSelectedTreatmentId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#151E28] outline-none transition focus:border-[#115E67] focus:bg-white"
                      >
                        {TREATMENTS.map((item) => (
                          <option key={item.id} value={item.id}>
                            {locale === "fr" ? item.titleFr : item.titleEn} —{" "}
                            {formatXaf(item.priceXaf, locale)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#151E28]/80">
                          {t.booking.fields.time}
                        </span>
                        <span className="text-[11px] font-medium text-[#B89352]">
                          ★ 12:15 – 13:45 ({t.booking.fields.lunchTag})
                        </span>
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
                        {TIME_SLOTS.map((slot) => {
                          const active = scheduledTime === slot.value;
                          return (
                            <button
                              key={slot.value}
                              type="button"
                              onClick={() => setScheduledTime(slot.value)}
                              className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all ${
                                active
                                  ? "border-[#115E67] bg-[#115E67] text-white shadow-xs"
                                  : slot.lunch
                                  ? "border-[#B89352]/40 bg-[#F5EFE2]/60 text-[#151E28] hover:border-[#115E67]"
                                  : "border-[#151E28]/12 bg-[#FAFBF9] text-[#151E28] hover:border-[#115E67]"
                              }`}
                            >
                              {slot.value}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#151E28]/10 bg-[#FAFBF9] px-4 py-3 text-xs font-medium text-[#151E28]">
                      <input
                        type="checkbox"
                        checked={urgent}
                        onChange={(e) => setUrgent(e.target.checked)}
                        className="h-4 w-4 rounded border-[#151E28]/30 accent-[#115E67]"
                      />
                      <span>{t.booking.fields.urgent}</span>
                    </label>

                    <div>
                      <label
                        htmlFor="rdv-notes"
                        className="block text-xs font-semibold text-[#151E28]/80"
                      >
                        {t.booking.fields.notes}
                      </label>
                      <textarea
                        id="rdv-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t.booking.fields.notesPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#151E28] outline-none transition focus:border-[#115E67] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={bookingLoading}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#115E67] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0C474E] disabled:opacity-60"
                    >
                      <Calendar className="h-4 w-4" />
                      {bookingLoading ? t.booking.submittingBtn : t.booking.submitBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live RDV Tracker (#suivi) */}
      <section id="suivi" className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#151E28]/10 bg-white p-7 shadow-lg sm:p-10">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B89352]">
              {t.tracker.eyebrow}
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium text-[#151E28] sm:text-4xl">
              {t.tracker.title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#151E28]/70">{t.tracker.subtitle}</p>
          </div>

          <form
            onSubmit={handleLookupSubmit}
            className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              placeholder={t.tracker.placeholder}
              className="flex-1 rounded-full border border-[#151E28]/15 bg-[#FAFBF9] px-5 py-3 font-mono text-sm uppercase tracking-wider text-[#151E28] outline-none focus:border-[#115E67] focus:bg-white"
            />
            <button
              type="submit"
              disabled={lookupLoading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#151E28] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115E67] disabled:opacity-60"
            >
              <Search className="h-4 w-4" />
              {lookupLoading ? t.tracker.searchingBtn : t.tracker.searchBtn}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#151E28]/65">
            <span>{t.tracker.demoLabel}</span>
            <button
              type="button"
              onClick={() => void executeLookup(BUSINESS_INFO.demoCode)}
              className="rounded-full border border-[#B89352]/45 bg-[#F5EFE2] px-3 py-1 font-mono font-semibold text-[#8E6D33] transition hover:bg-[#115E67] hover:text-white hover:border-[#115E67]"
            >
              {BUSINESS_INFO.demoCode}
            </button>
          </div>

          {lookupError && (
            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center text-sm text-rose-800">
              {lookupError}
            </div>
          )}

          {lookupResult && (
            <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-[#151E28]/10 bg-[#FAFBF9] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#151E28]/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#151E28]/55">
                    {t.booking.refLabel}
                  </p>
                  <p className="font-mono text-xl font-bold text-[#151E28]">
                    {lookupResult.booking_code ?? lookupCode}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${statusBadgeStyle(
                    lookupResult.status
                  )}`}
                >
                  {statusLabel(lookupResult.status)}
                </span>
              </div>

              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#151E28]/55">{t.tracker.fields.patient}</p>
                  <p className="mt-0.5 font-semibold text-[#151E28]">
                    {lookupResult.customer_name || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#151E28]/55">{t.tracker.fields.schedule}</p>
                  <p className="mt-0.5 font-semibold text-[#151E28]">
                    {lookupResult.scheduled_date || "—"}{" "}
                    {lookupResult.scheduled_time ? `· ${lookupResult.scheduled_time}` : ""}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#151E28]/55">{t.tracker.fields.treatment}</p>
                  <p className="mt-0.5 font-semibold text-[#151E28]">
                    {lookupResult.selection_title || "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#151E28]/55">{t.tracker.fields.tariff}</p>
                  <p className="mt-0.5 font-semibold text-[#115E67]">
                    {typeof lookupResult.total_xaf === "number"
                      ? formatXaf(lookupResult.total_xaf, locale)
                      : "—"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bonanjo Access & Contact Form (#contact) */}
      <section id="contact" className="border-t border-[#151E28]/10 bg-[#151E28] py-20 text-[#FAFBF9]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7D4AF]">
              {t.contact.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-3xl font-medium text-white sm:text-5xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">{t.contact.subtitle}</p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E7D4AF]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    {t.contact.addressLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">{t.contact.addressValue}</p>
                  <p className="mt-0.5 text-xs text-white/65">{t.contact.addressNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E7D4AF]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    {t.contact.whatsappLabel}
                  </p>
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-sm font-semibold text-[#E7D4AF] hover:underline"
                  >
                    {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E7D4AF]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    {t.contact.landlineLabel}
                  </p>
                  <a
                    href={BUSINESS_INFO.landlineHref}
                    className="mt-0.5 inline-block text-sm font-medium text-white hover:text-[#E7D4AF]"
                  >
                    {BUSINESS_INFO.landlineDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#E7D4AF]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="mt-0.5 inline-block text-sm font-medium text-white hover:text-[#E7D4AF]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E7D4AF]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/55">
                    {t.contact.hoursLabel}
                  </p>
                  <p className="mt-0.5 whitespace-pre-line text-sm text-white/85">
                    {t.contact.hoursValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#FAFBF9] p-6 text-[#151E28] shadow-2xl sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#151E28] sm:text-3xl">
                {t.contact.formTitle}
              </h3>

              {inqSuccess ? (
                <div className="mt-6 rounded-2xl border border-[#115E67]/25 bg-[#115E67]/8 p-6">
                  <div className="flex items-center gap-2.5 text-[#115E67]">
                    <CheckCircle2 className="h-5 w-5" />
                    <p className="font-semibold">{t.contact.sentTitle}</p>
                  </div>
                  <p className="mt-2 text-sm text-[#151E28]/75">{t.contact.sentDesc}</p>
                  <button
                    type="button"
                    onClick={() => setInqSuccess(false)}
                    className="mt-4 text-xs font-semibold text-[#115E67] hover:underline"
                  >
                    {locale === "fr" ? "Envoyer un autre message" : "Send another message"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                  {inqError && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
                      {inqError}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold text-[#151E28]/80"
                      >
                        {t.contact.formFields.name}
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#115E67]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-semibold text-[#151E28]/80"
                      >
                        {t.contact.formFields.phone}
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#115E67]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-semibold text-[#151E28]/80"
                      >
                        {t.contact.formFields.email}
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={inqEmail}
                        onChange={(e) => setInqEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#115E67]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-subject"
                        className="block text-xs font-semibold text-[#151E28]/80"
                      >
                        {t.contact.formFields.subject}
                      </label>
                      <input
                        id="inq-subject"
                        type="text"
                        required
                        value={inqSubject}
                        onChange={(e) => setInqSubject(e.target.value)}
                        placeholder={t.contact.formFields.subjectPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#115E67]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-semibold text-[#151E28]/80"
                    >
                      {t.contact.formFields.message}
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                      placeholder={t.contact.formFields.messagePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[#151E28]/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#115E67]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={inqLoading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#151E28] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E67] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {inqLoading ? t.contact.sendingBtn : t.contact.sendBtn}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#101720] py-10 text-white/70">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-xl font-semibold text-white">{BUSINESS_INFO.name}</p>
            <p className="mt-1 text-xs text-white/60">{t.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[#E7D4AF] hover:underline"
            >
              <Lock className="h-3.5 w-3.5" />
              {t.footer.portalLink}
            </Link>
            <span>
              © {new Date().getFullYear()} {BUSINESS_INFO.shortName}. {t.footer.rights}
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Direct Button */}
      <a
        href={BUSINESS_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Cabinet Dentaire Dr Myriam Masso"
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full border border-[#B89352]/40 bg-[#115E67] px-4 py-3 text-xs font-semibold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#0C474E]"
      >
        <MessageCircle className="h-4 w-4 text-[#E7D4AF]" />
        <span className="hidden sm:inline">WhatsApp Bonanjo</span>
      </a>
    </div>
  );
}
