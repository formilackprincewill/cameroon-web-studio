"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Baby,
  Calendar,
  Check,
  Clock,
  HeartHandshake,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  X,
} from "lucide-react";
import {
  buildWhatsAppQuickLink,
  CLINIC_INFO,
  DENTAL_TREATMENTS,
  formatXaf,
  type DentalTreatment,
  type PatientType,
} from "@/lib/clinic-data";
import { AccessAndInquiry } from "./AccessAndInquiry";
import { AppointmentScheduler } from "./AppointmentScheduler";
import { BookingLookup } from "./BookingLookup";
import { ClinicLogo } from "./ClinicLogo";
import { useLanguage } from "./LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";

export function ClinicHomeClient() {
  const { lang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Synced state between Treatments Showcase, Pediatric Spotlight, and Scheduler
  const [selectedTreatmentName, setSelectedTreatmentName] = useState<string>(
    DENTAL_TREATMENTS[0].name
  );
  const [patientType, setPatientType] = useState<PatientType>("adult");
  const [isUrgent, setIsUrgent] = useState<boolean>(false);
  const [trackedCode, setTrackedCode] = useState<string | null>(null);

  const handleSelectTreatment = (treatment: DentalTreatment) => {
    setSelectedTreatmentName(treatment.name);
    setPatientType(treatment.recommendedPatientType);
    setIsUrgent(Boolean(treatment.suggestUrgent));
    const el = document.getElementById("rdv");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleBookPediatric = () => {
    const pediatricTreatment = DENTAL_TREATMENTS[1];
    setSelectedTreatmentName(pediatricTreatment.name);
    setPatientType("child");
    setIsUrgent(false);
    const el = document.getElementById("rdv");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleTrackFromSlip = (code: string) => {
    setTrackedCode(code);
    const el = document.getElementById("suivi");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const trustIcons = [Star, Baby, ShieldCheck, Clock, MapPin];

  return (
    <div className="min-h-screen bg-[#FAFBFC] text-[#13222E]">
      {/* 1. Sticky Clinical Header */}
      <header className="sticky top-0 z-40 border-b border-[#13222E]/8 bg-[#FAFBFC]/92 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#accueil" className="shrink-0" aria-label={CLINIC_INFO.name}>
            <ClinicLogo />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#4E606E] xl:flex"
          >
            <a href="#soins" className="transition hover:text-[#0E6B6B]">
              {t.nav.treatments}
            </a>
            <a href="#pediatrie" className="transition hover:text-[#0E6B6B]">
              {t.nav.pediatrics}
            </a>
            <a href="#rdv" className="transition hover:text-[#0E6B6B]">
              {t.nav.book}
            </a>
            <a href="#suivi" className="transition hover:text-[#0E6B6B]">
              {t.nav.lookup}
            </a>
            <a href="#acces" className="transition hover:text-[#0E6B6B]">
              {t.nav.access}
            </a>
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <LanguageToggle />
            <a
              href={buildWhatsAppQuickLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0E6B6B] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#094E4E]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {t.nav.whatsapp}
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#13222E]/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#13222E] transition hover:border-[#0E6B6B] hover:text-[#0E6B6B]"
            >
              <Lock className="h-3.5 w-3.5 text-[#B79056]" />
              {t.nav.admin}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.close : t.nav.menu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#13222E]/12 bg-white text-[#13222E] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#13222E]/8 bg-white px-4 py-5 shadow-lg lg:hidden">
            <div className="flex flex-col space-y-3 text-sm font-medium text-[#13222E]">
              <a
                href="#soins"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-[#ECF5F3]"
              >
                {t.nav.treatments}
              </a>
              <a
                href="#pediatrie"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-[#ECF5F3]"
              >
                {t.nav.pediatrics}
              </a>
              <a
                href="#rdv"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-[#ECF5F3]"
              >
                {t.nav.book}
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-[#ECF5F3]"
              >
                {t.nav.lookup}
              </a>
              <a
                href="#acces"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-[#ECF5F3]"
              >
                {t.nav.access}
              </a>
              <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[#13222E]/8">
                <a
                  href={buildWhatsAppQuickLink(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0E6B6B] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  {t.nav.whatsapp}
                </a>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#13222E]/15 bg-[#FAFBFC] px-4 py-2.5 text-xs font-semibold text-[#13222E]"
                >
                  <Lock className="h-3.5 w-3.5 text-[#B79056]" />
                  {t.nav.admin}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 2. Full-Bleed Calm Sunlit Hero */}
        <section
          id="accueil"
          className="relative isolate overflow-hidden bg-[#13222E]"
        >
          <img
            src="/images/hero-clinic.jpg"
            alt="Cabinet Dentaire d'Akwa — Hall lumineux et accueil clinique du Dr Tatiana Tayou à Douala"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          {/* Refined Swiss editorial gradient preserving sunlit depth while ensuring high legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#13222E]/92 via-[#13222E]/74 to-[#13222E]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#13222E]/70 to-transparent"
          />

          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                {/* Verified Rating & Location Badge */}
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  <Star className="h-3.5 w-3.5 fill-[#B79056] text-[#B79056]" />
                  <span>{t.hero.badge}</span>
                </div>

                <h1 className="font-editorial mt-6 text-5xl leading-[1.06] font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                  {t.hero.titleLine1}{" "}
                  <span className="italic text-[#E9D3AD]">
                    {t.hero.titleAccent}
                  </span>{" "}
                  {t.hero.titleLine2}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                  {t.hero.subtitle}
                </p>

                {/* Dual CTAs */}
                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#rdv"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0E6B6B] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#0E6B6B]/25 transition hover:bg-[#128181]"
                  >
                    <Calendar className="h-4 w-4" />
                    {t.hero.ctaBook}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={buildWhatsAppQuickLink(lang, true)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/12 px-6 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/22"
                  >
                    <MessageCircle className="h-4 w-4 text-[#F6DFB7]" />
                    {t.hero.ctaEmergency}
                  </a>
                </div>
              </div>

              {/* Clinical Quick-Info Glass Panel */}
              <div className="lg:col-span-4">
                <div className="rounded-3xl border border-white/18 bg-[#13222E]/70 p-6 text-white backdrop-blur-xl shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/12 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B79056] uppercase">
                        {t.hero.cardRatingLabel}
                      </p>
                      <p className="mt-1 text-xs text-white/75">
                        {t.hero.cardRatingDetail}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-2xl bg-[#B79056]/20 px-3 py-2 text-[#F6DFB7]">
                      <Star className="h-4 w-4 fill-[#B79056] text-[#B79056]" />
                      <span className="font-editorial text-2xl font-bold leading-none">
                        4.7
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3 text-xs text-white/85">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                        {t.hero.cardHoursLabel}
                      </p>
                      <p className="mt-1 font-medium text-white">
                        {t.hero.cardWeekdays}
                      </p>
                      <p className="mt-0.5 text-white/80">{t.hero.cardSaturday}</p>
                    </div>
                    <div className="pt-2 border-t border-white/10">
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                        {t.hero.cardDirectLabel}
                      </p>
                      <a
                        href={`tel:+${CLINIC_INFO.whatsappRaw}`}
                        className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#8FD4CC] hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {CLINIC_INFO.whatsappNumber}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Patient Trust Strip */}
        <section
          aria-label="Patient trust indicators"
          className="border-b border-[#13222E]/8 bg-white"
        >
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {t.trust.map((item, index) => {
                const Icon = trustIcons[index] ?? ShieldCheck;
                const isRating = index === 0;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#13222E]/6 bg-[#FAFBFC] p-4 transition hover:border-[#0E6B6B]/25 hover:bg-[#ECF5F3]/35"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isRating
                          ? "bg-[#FBF6EE] text-[#B79056]"
                          : "bg-[#ECF5F3] text-[#0E6B6B]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${isRating ? "fill-[#B79056]" : ""}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm font-semibold text-[#13222E]">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[#4E606E]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Soins & Spécialités Showcase */}
        <section
          id="soins"
          className="scroll-mt-24 bg-[#FAFBFC] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#0E6B6B] uppercase">
                  <span className="h-px w-6 bg-[#B79056]" />
                  {t.treatments.eyebrow}
                </p>
                <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#13222E] sm:text-5xl">
                  {t.treatments.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4E606E]">
                  {t.treatments.subtitle}
                </p>
              </div>
              <p className="max-w-sm rounded-2xl border border-[#B79056]/25 bg-[#FBF6EE] px-4 py-3 text-xs leading-relaxed text-[#5E4A28]">
                {t.treatments.note}
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {DENTAL_TREATMENTS.map((treatment) => {
                const isSelected = selectedTreatmentName === treatment.name;
                const isPediatric = treatment.category === "pediatric";
                const isEmergency = treatment.category === "emergency";

                return (
                  <article
                    key={treatment.id}
                    className={`group flex flex-col justify-between rounded-3xl border bg-white p-6 transition-all sm:p-7 ${
                      isSelected
                        ? "border-[#0E6B6B] ring-1 ring-[#0E6B6B] shadow-[0_20px_50px_-25px_rgba(14,107,107,0.3)]"
                        : "border-[#13222E]/10 hover:-translate-y-0.5 hover:border-[#0E6B6B]/40 hover:shadow-[0_18px_45px_-28px_rgba(19,34,46,0.22)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
                            isPediatric
                              ? "bg-[#ECF5F3] text-[#0E6B6B]"
                              : isEmergency
                                ? "bg-[#FDF2F2] text-[#B8383B]"
                                : "bg-[#FAFBFC] text-[#4E606E] border border-[#13222E]/10"
                          }`}
                        >
                          {isPediatric && <Baby className="h-3.5 w-3.5" />}
                          {isEmergency && <AlertTriangle className="h-3.5 w-3.5" />}
                          {!isPediatric && !isEmergency && (
                            <Stethoscope className="h-3.5 w-3.5 text-[#0E6B6B]" />
                          )}
                          {lang === "fr" ? treatment.badgeFr : treatment.badgeEn}
                        </span>
                        <span className="text-xs font-medium text-[#4E606E]">
                          ~{treatment.durationMin} {t.treatments.durationUnit}
                        </span>
                      </div>

                      <h3 className="font-editorial mt-4 text-2xl font-semibold leading-snug text-[#13222E]">
                        {lang === "fr" ? treatment.name : treatment.nameEn}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#4E606E]">
                        {lang === "fr"
                          ? treatment.descriptionFr
                          : treatment.descriptionEn}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#13222E]/8 pt-5">
                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-medium text-[#4E606E]">
                            {t.treatments.indicativeLabel}
                          </p>
                          <p className="font-editorial mt-0.5 text-3xl font-semibold text-[#13222E]">
                            {formatXaf(treatment.feeXaf, lang)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSelectTreatment(treatment)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
                            isSelected
                              ? "bg-[#0E6B6B] text-white"
                              : "border border-[#0E6B6B]/25 bg-[#ECF5F3]/75 text-[#0E6B6B] hover:bg-[#0E6B6B] hover:text-white"
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              {t.treatments.selectButton}
                            </>
                          ) : (
                            <>
                              {t.treatments.selectButton}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Espace Enfants & Familles — Approche Pédiatrique Douce */}
        <section
          id="pediatrie"
          className="scroll-mt-24 border-t border-[#13222E]/8 bg-[#ECF5F3]/65 py-20 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              {/* Photo Showcase */}
              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-3 shadow-[0_26px_70px_-32px_rgba(19,34,46,0.28)]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                    <img
                      src="/images/care-suite.jpg"
                      alt="Espace de soins apaisant et lumineux — Approche pédiatrique douce du Cabinet Dentaire d'Akwa"
                      className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#13222E]/75 via-[#13222E]/25 to-transparent"
                    />
                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-[#13222E]/70 px-4 py-3 text-white backdrop-blur-md">
                      <div>
                        <p className="text-sm font-semibold">
                          {t.pediatrics.imageCaptionTitle}
                        </p>
                        <p className="text-xs text-white/80">
                          {t.pediatrics.imageCaptionSub}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B79056]/25 text-[#F6DFB7]">
                        <HeartHandshake className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Editorial Pillars */}
              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#0E6B6B] uppercase">
                  <span className="h-px w-6 bg-[#B79056]" />
                  {t.pediatrics.eyebrow}
                </p>
                <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#13222E] sm:text-5xl">
                  {t.pediatrics.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4E606E]">
                  {t.pediatrics.lead}
                </p>

                <div className="mt-8 space-y-4">
                  {t.pediatrics.pillars.map((pillar, idx) => (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-4 rounded-2xl border border-[#0E6B6B]/12 bg-white p-5 shadow-xs"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECF5F3] font-editorial text-lg font-bold text-[#0E6B6B]">
                        0{idx + 1}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#13222E]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#4E606E]">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={handleBookPediatric}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0E6B6B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#094E4E] cursor-pointer"
                  >
                    <Baby className="h-4 w-4" />
                    {t.pediatrics.ctaChild}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#acces"
                    className="inline-flex items-center gap-2 rounded-full border border-[#13222E]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#13222E] transition hover:border-[#0E6B6B] hover:text-[#0E6B6B]"
                  >
                    <Sparkles className="h-4 w-4 text-[#B79056]" />
                    {t.pediatrics.ctaQuestion}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Online Dental Appointment Scheduler */}
        <AppointmentScheduler
          selectedTreatmentName={selectedTreatmentName}
          onTreatmentChange={setSelectedTreatmentName}
          patientType={patientType}
          onPatientTypeChange={setPatientType}
          isUrgent={isUrgent}
          onUrgentChange={setIsUrgent}
          onTrackCode={handleTrackFromSlip}
        />

        {/* 7. Suivi de Rendez-Vous */}
        <BookingLookup externalCode={trackedCode} />

        {/* 8. Accès Akwa, Horaires & Formulaire de Question */}
        <AccessAndInquiry />
      </main>

      {/* Polished Deep Slate Footer */}
      <footer className="border-t border-white/10 bg-[#13222E] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ClinicLogo dark />
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
                {t.footer.tagline}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5 text-xs font-medium text-[#F6DFB7]">
                <Star className="h-3.5 w-3.5 fill-[#B79056] text-[#B79056]" />
                <span>4.7 ★ · {CLINIC_INFO.addressLine1}, Akwa, Douala</span>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#B79056] uppercase">
                {t.footer.quickLinks}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a href="#soins" className="hover:text-white">
                    {t.nav.treatments}
                  </a>
                </li>
                <li>
                  <a href="#pediatrie" className="hover:text-white">
                    {t.nav.pediatrics}
                  </a>
                </li>
                <li>
                  <a href="#rdv" className="hover:text-white">
                    {t.nav.book}
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-white">
                    {t.nav.lookup}
                  </a>
                </li>
                <li>
                  <a href="#acces" className="hover:text-white">
                    {t.nav.access}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#B79056] uppercase">
                {t.footer.contactHeading}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                <li>
                  <a
                    href={CLINIC_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#8FD4CC] hover:text-white"
                  >
                    WhatsApp : {CLINIC_INFO.whatsappNumber}
                  </a>
                </li>
                <li>Mobile : {CLINIC_INFO.secondaryMobile}</li>
                <li>Fixe : {CLINIC_INFO.landline1}</li>
                <li>Fixe : {CLINIC_INFO.landline2}</li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.18em] text-[#B79056] uppercase">
                {t.footer.hoursHeading}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                <li>
                  {t.access.monFri}
                  <span className="block font-medium text-white">
                    {CLINIC_INFO.hours.weekdays}
                  </span>
                </li>
                <li>
                  {t.access.saturday}
                  <span className="block font-medium text-white">
                    {CLINIC_INFO.hours.saturday}
                  </span>
                </li>
                <li className="text-white/55">
                  {t.access.sunday} : {t.access.closed}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {CLINIC_INFO.name} —{" "}
              {CLINIC_INFO.doctor}. {t.footer.rights}
            </p>
            <div className="flex items-center gap-4">
              <LanguageToggle dark />
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-white/70 transition hover:text-white"
              >
                <Lock className="h-3.5 w-3.5 text-[#B79056]" />
                {t.footer.adminLink}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppQuickLink(lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter le Cabinet Dentaire d'Akwa sur WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#0E6B6B] px-4 py-3.5 text-xs font-semibold text-white shadow-xl shadow-[#13222E]/25 ring-2 ring-white/80 transition hover:-translate-y-0.5 hover:bg-[#094E4E]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp · {CLINIC_INFO.whatsappNumber}</span>
      </a>
    </div>
  );
}
