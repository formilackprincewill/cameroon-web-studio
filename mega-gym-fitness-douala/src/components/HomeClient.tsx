"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  Clock,
  MapPin,
  Check,
  Sparkles,
  Droplets,
  Award,
  MessageCircle,
  ShieldCheck,
  Phone,
} from "lucide-react";
import {
  CLUB_PROFILE,
  PLAN_TIERS,
  type BillingCycle,
  type PlanTier,
} from "@/lib/catalog";
import { useLanguage } from "./LanguageContext";
import { Navbar } from "./Navbar";
import { PricingSection } from "./PricingSection";
import { ScheduleSection } from "./ScheduleSection";
import { EnrollmentSection } from "./EnrollmentSection";
import { LookupSection } from "./LookupSection";
import { ContactSection } from "./ContactSection";

export function HomeClient() {
  const { lang, t } = useLanguage();

  const [selectedPlan, setSelectedPlan] = useState<PlanTier>(PLAN_TIERS.PLUS);
  const [selectedCycle, setSelectedCycle] = useState<BillingCycle>("annual");
  const [selectedGoal, setSelectedGoal] = useState<string>(
    "Remise en forme & Hammam"
  );
  const [selectionPulse, setSelectionPulse] = useState<number>(0);

  const scrollToEnrollment = useCallback(() => {
    const el = document.getElementById("inscrire");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectPlan = useCallback(
    (planTier: PlanTier, billingCycle: BillingCycle) => {
      setSelectedPlan(planTier);
      setSelectedCycle(billingCycle);
      setSelectionPulse((n) => n + 1);
      scrollToEnrollment();
    },
    [scrollToEnrollment]
  );

  const handleSelectGoalFromSchedule = useCallback(
    (goal: string) => {
      setSelectedGoal(goal);
      setSelectionPulse((n) => n + 1);
      scrollToEnrollment();
    },
    [scrollToEnrollment]
  );

  return (
    <div className="min-h-screen bg-[#0B0C0E] text-[#F6F7F9]">
      <Navbar />

      <main>
        {/* 1. FULL-BLEED LUXURY ATHLETIC HERO */}
        <section className="relative flex min-h-[88vh] items-center overflow-hidden">
          {/* Background Architectural Photography */}
          <div className="absolute inset-0">
            <img
              src="/images/hero-club.jpg"
              alt="Mega Gym Fitness Douala — Plateau Technogym à B'ssadi Galleries, Bonamoussadi"
              className="h-full w-full object-cover object-[60%_48%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/95 via-[#0B0C0E]/75 to-[#0B0C0E]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-[#0B0C0E]/55" />
          </div>

          <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
            <div className="max-w-3xl">
              {/* Verified Rating & Location Pill */}
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4A44A]/45 bg-[#0B0C0E]/80 px-4 py-1.5 backdrop-blur-md">
                <Star className="h-3.5 w-3.5 fill-[#D4A44A] text-[#D4A44A]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C57B] sm:text-xs">
                  {t.hero.badge}
                </span>
              </div>

              {/* Headline */}
              <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.98] tracking-tight text-[#F6F7F9] sm:text-6xl lg:text-7xl">
                {t.hero.titleLine1}{" "}
                <span className="bg-gradient-to-r from-[#E8C57B] via-[#D4A44A] to-[#C28F34] bg-clip-text text-transparent">
                  {t.hero.titleAccent}
                </span>
                <br />
                {t.hero.titleLine2}
              </h1>

              {/* Subtitle */}
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D5DAE2] sm:text-lg">
                {t.hero.subtitle}
              </p>

              {/* Dual CTAs */}
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#tarifs"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#D4A44A] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#0B0C0E] shadow-[0_14px_40px_rgba(212,164,74,0.3)] transition hover:bg-[#E8C57B]"
                >
                  <span>{t.hero.ctaMember}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectPlan(PLAN_TIERS.DISCOVERY_PASS, "single_pass")
                  }
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#F6F7F9]/25 bg-[#14161A]/80 px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#F6F7F9] backdrop-blur-md transition hover:border-[#D4A44A] hover:text-[#E8C57B]"
                >
                  <span>{t.hero.ctaTrial}</span>
                </button>
              </div>

              {/* Bottom Hero Meta Strip */}
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#F6F7F9]/15 pt-6 text-xs text-[#C8CDD6]">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#D4A44A]" />
                  <span>{t.hero.hoursTag}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#D4A44A]" />
                  <span>{t.hero.floorTag}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Award className="h-4 w-4 text-[#D4A44A]" />
                  <span>{t.hero.trustCaption}</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CLUB PERFORMANCE METRICS STRIP */}
        <section className="relative z-10 border-y border-[#262A32] bg-[#111317]">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {t.metrics.items.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-[#262A32]/80 bg-[#14161A]/90 p-4 transition hover:border-[#D4A44A]/45"
                >
                  <div className="font-display text-2xl font-bold uppercase tracking-wide text-[#D4A44A] tabular-nums sm:text-3xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-wider text-[#F6F7F9]">
                    {metric.label}
                  </div>
                  <div className="mt-1 text-[11px] leading-snug text-[#A5ACB8]">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CLUB & TECHNOGYM 3-FLOOR SHOWCASE */}
        <section
          id="club"
          className="scroll-mt-20 bg-[#0B0C0E] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A44A]">
                  <Sparkles className="h-4 w-4" />
                  <span>{t.club.eyebrow}</span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-wide text-[#F6F7F9] sm:text-5xl">
                  {t.club.title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A5ACB8] sm:text-base">
                  {t.club.subtitle}
                </p>
              </div>

              {/* Founder Quote Card */}
              <div className="rounded-2xl border border-[#D4A44A]/35 bg-gradient-to-br from-[#191713] to-[#121418] p-6 lg:col-span-5">
                <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#D4A44A]">
                  {t.club.founderBadge}
                </div>
                <blockquote className="mt-2.5 text-sm italic leading-relaxed text-[#E2E6ED]">
                  {t.club.founderQuote}
                </blockquote>
                <div className="mt-3.5 border-t border-[#262A32] pt-3 text-xs font-semibold text-[#D4A44A]">
                  {t.club.founderRole}
                </div>
              </div>
            </div>

            {/* 3 Floors Art-Directed Crops */}
            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {t.club.spaces.map((space) => (
                <article
                  key={space.floor}
                  className="club-card group overflow-hidden rounded-3xl"
                >
                  <div className="relative h-56 overflow-hidden border-b border-[#262A32]">
                    <img
                      src="/images/hero-club.jpg"
                      alt={`${space.floor} — ${space.title}`}
                      className={`h-full w-full object-cover transition duration-700 group-hover:scale-105 ${space.cropClass}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14161A] via-[#0B0C0E]/25 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-[#D4A44A]/50 bg-[#0B0C0E]/85 px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#D4A44A] backdrop-blur-md">
                      {space.floor}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F6F7F9]">
                      {space.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A5ACB8]">
                      {space.desc}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#262A32] pt-4">
                      {space.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-xs text-[#D5DAE2]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4A44A]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. TWO MOROCCAN HAMMAMS & ESSENTIAL OILS SANCTUARY */}
        <section
          id="hammams"
          className="scroll-mt-20 border-t border-[#262A32] bg-[#0F1115] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="hammam-pattern relative overflow-hidden rounded-3xl border border-[#D4A44A]/40 bg-[#14161A] p-7 sm:p-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A44A]/40 bg-[#0B0C0E]/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E8C57B]">
                    <Droplets className="h-3.5 w-3.5 text-[#D4A44A]" />
                    <span>{t.hammam.eyebrow}</span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-wide text-[#F6F7F9] sm:text-5xl">
                    {t.hammam.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#D5DAE2] sm:text-base">
                    {t.hammam.subtitle}
                  </p>

                  <div className="mt-6 rounded-2xl border border-[#D4A44A]/30 bg-[#0B0C0E]/75 p-5 backdrop-blur-sm">
                    <div className="font-display text-lg font-bold uppercase tracking-wider text-[#D4A44A]">
                      {t.hammam.ritualTitle}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#C8CDD6]">
                      {t.hammam.ritualDesc}
                    </p>
                    <div className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#E8C57B]">
                      {t.hammam.oilsTag}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() =>
                        handleSelectPlan(
                          PLAN_TIERS.HAMMAM_SESSION,
                          "single_pass"
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4A44A] px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#0B0C0E] shadow-[0_12px_32px_rgba(212,164,74,0.28)] transition hover:bg-[#E8C57B]"
                    >
                      <span>{t.hammam.ctaBook}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <span className="text-xs font-medium text-[#A5ACB8]">
                      {t.hammam.priceNote}
                    </span>
                  </div>
                </div>

                {/* 3 Hammam Pillars */}
                <div className="space-y-4 lg:col-span-5">
                  {t.hammam.cards.map((card, idx) => (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-[#262A32] bg-[#0B0C0E]/85 p-5 backdrop-blur-sm transition hover:border-[#D4A44A]/50"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4A44A]/40 bg-[#D4A44A]/12 font-display text-sm font-bold text-[#D4A44A]">
                          0{idx + 1}
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold uppercase tracking-wide text-[#F6F7F9]">
                            {card.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#A5ACB8] sm:text-sm">
                            {card.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE MEMBERSHIP & HAMMAM PRICING MATRIX */}
        <PricingSection onSelectPlan={handleSelectPlan} />

        {/* 6. WEEKLY GROUP CLASSES & BOXING SCHEDULE */}
        <ScheduleSection onSelectGoal={handleSelectGoalFromSchedule} />

        {/* 7. REAL ONLINE MEMBERSHIP & PASS ENROLLMENT ENGINE */}
        <EnrollmentSection
          selectedPlan={selectedPlan}
          selectedCycle={selectedCycle}
          selectedGoal={selectedGoal}
          selectionPulse={selectionPulse}
          onPlanChange={(plan, cycle) => {
            setSelectedPlan(plan);
            setSelectedCycle(cycle);
          }}
          onGoalChange={setSelectedGoal}
        />

        {/* 8. MEMBER PASS LOOKUP */}
        <LookupSection />

        {/* 9. LOCATION, HOURS & CORPORATE INQUIRY */}
        <ContactSection />
      </main>

      {/* 10. SLEEK FOOTER */}
      <footer className="border-t border-[#262A32] bg-[#08090B]">
        <div className="gold-hairline h-px w-full" />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4A44A]/50 bg-[#14161A]">
                  <span className="font-display text-base font-bold tracking-wider text-[#D4A44A]">
                    MGF
                  </span>
                </div>
                <div>
                  <div className="font-display text-lg font-bold uppercase tracking-[0.08em] text-[#F6F7F9]">
                    Mega Gym <span className="text-[#D4A44A]">Fitness</span>
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#A5ACB8]">
                    B&apos;ssadi Galleries · Bonamoussadi
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#A5ACB8] sm:text-sm">
                {t.footer.tagline}
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#D4A44A]">
                {t.footer.navTitle}
              </h3>
              <ul className="mt-4 space-y-2 text-xs text-[#C8CDD6]">
                <li>
                  <a href="#club" className="hover:text-[#D4A44A]">
                    {t.nav.club}
                  </a>
                </li>
                <li>
                  <a href="#hammams" className="hover:text-[#D4A44A]">
                    {t.nav.hammams}
                  </a>
                </li>
                <li>
                  <a href="#tarifs" className="hover:text-[#D4A44A]">
                    {t.nav.pricing}
                  </a>
                </li>
                <li>
                  <a href="#planning" className="hover:text-[#D4A44A]">
                    {t.nav.schedule}
                  </a>
                </li>
                <li>
                  <a href="#inscrire" className="hover:text-[#D4A44A]">
                    {t.nav.enroll}
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-[#D4A44A]">
                    {t.nav.lookup}
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#D4A44A]">
                {t.footer.hoursTitle}
              </h3>
              <ul className="mt-4 space-y-2 text-xs text-[#C8CDD6]">
                {CLUB_PROFILE.hours.map((h) => (
                  <li key={h.daysEn} className="flex justify-between gap-2">
                    <span className="text-[#A5ACB8]">
                      {lang === "fr" ? h.daysFr : h.daysEn}
                    </span>
                    <span className="font-semibold text-[#F6F7F9] tabular-nums">
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#D4A44A]">
                {t.footer.contactTitle}
              </h3>
              <div className="mt-4 space-y-2.5 text-xs text-[#C8CDD6]">
                <p>
                  {lang === "fr"
                    ? CLUB_PROFILE.addressFr
                    : CLUB_PROFILE.addressEn}
                </p>
                <a
                  href={CLUB_PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#F6F7F9] hover:text-[#D4A44A]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4A44A]" />
                  <span>{CLUB_PROFILE.phoneDisplay}</span>
                </a>
                <div>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4A44A] hover:text-[#E8C57B]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{t.footer.adminPortal}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#262A32] pt-6 text-xs text-[#8C93A0] sm:flex-row">
            <span>© {new Date().getFullYear()} {t.footer.rights}</span>
            <span>
              {CLUB_PROFILE.founder} ·{" "}
              {lang === "fr"
                ? CLUB_PROFILE.founderCredentialFr
                : CLUB_PROFILE.founderCredentialEn}
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={CLUB_PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Mega Gym Fitness Douala"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#D4A44A]/60 bg-[#0B0C0E]/92 px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#F6F7F9] shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md transition hover:scale-105 hover:border-[#D4A44A] hover:bg-[#D4A44A] hover:text-[#0B0C0E]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-[#0B0C0E]">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="hidden sm:inline">{CLUB_PROFILE.phoneDisplay}</span>
      </a>
    </div>
  );
}
