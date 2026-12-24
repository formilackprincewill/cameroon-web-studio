"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  BedDouble,
  Check,
  ChefHat,
  Dumbbell,
  Lock,
  Maximize2,
  Menu,
  MessageCircle,
  Mountain,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  UtensilsCrossed,
  Wine,
  X,
} from "lucide-react";
import {
  APARTMENT_TIERS,
  BUSINESS_CONTACT,
  formatMoney,
  formatSecondaryMoney,
  type Currency,
  type Language,
} from "@/lib/apartments";
import { DICTIONARIES } from "@/lib/i18n";
import ReservationEngine from "./ReservationEngine";
import BookingTracker from "./BookingTracker";
import InquirySection from "./InquirySection";

const LIFESTYLE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  kitchen: ChefHat,
  rooftop: Wine,
  pool: Dumbbell,
  spa: UtensilsCrossed,
  security: ShieldCheck,
  direct: BadgePercent,
};

export default function RovieLanding() {
  const [lang, setLang] = useState<Language>("en");
  const [currency, setCurrency] = useState<Currency>("XAF");
  const [selectedApartment, setSelectedApartment] = useState<string>(
    APARTMENT_TIERS[1].name
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const dict = DICTIONARIES[lang];

  function handleSelectApartment(apartmentName: string) {
    setSelectedApartment(apartmentName);
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      {/* Sticky Architectural Header */}
      <header className="sticky top-0 z-50 border-b border-travertine/90 bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand Wordmark */}
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-mt text-bronze-light shadow-sm">
              <Mountain className="h-5 w-5" />
            </span>
            <div>
              <span className="block font-editorial text-xl font-semibold tracking-[0.06em] text-charcoal uppercase">
                Rovie Estates
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.22em] text-charcoal-muted uppercase">
                Apart Hotel · Buea
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-xs font-semibold tracking-[0.08em] text-charcoal-muted uppercase xl:flex"
          >
            <a href="#residences" className="transition hover:text-emerald-mt">
              {dict.nav.residences}
            </a>
            <a href="#lifestyle" className="transition hover:text-emerald-mt">
              {dict.nav.lifestyle}
            </a>
            <a
              href="#extended-stay"
              className="transition hover:text-emerald-mt"
            >
              {dict.nav.extendedStay}
            </a>
            <a href="#track" className="transition hover:text-emerald-mt">
              {dict.nav.track}
            </a>
            <a href="#contact" className="transition hover:text-emerald-mt">
              {dict.nav.location}
            </a>
          </nav>

          {/* Toggles & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Toggle: EN | FR */}
            <div
              role="group"
              aria-label="Language toggle"
              className="inline-flex rounded-full border border-travertine-strong bg-white p-0.5 text-[11px] font-bold"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "en"
                    ? "bg-emerald-mt text-ivory"
                    : "text-charcoal-muted hover:text-charcoal"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "fr"
                    ? "bg-emerald-mt text-ivory"
                    : "text-charcoal-muted hover:text-charcoal"
                }`}
              >
                FR
              </button>
            </div>

            {/* Currency Toggle: XAF | EUR */}
            <div
              role="group"
              aria-label="Currency display toggle"
              className="inline-flex rounded-full border border-travertine-strong bg-white p-0.5 text-[11px] font-bold"
            >
              <button
                type="button"
                onClick={() => setCurrency("XAF")}
                className={`rounded-full px-2.5 py-1 transition ${
                  currency === "XAF"
                    ? "bg-charcoal text-ivory"
                    : "text-charcoal-muted hover:text-charcoal"
                }`}
              >
                XAF
              </button>
              <button
                type="button"
                onClick={() => setCurrency("EUR")}
                className={`rounded-full px-2.5 py-1 transition ${
                  currency === "EUR"
                    ? "bg-charcoal text-ivory"
                    : "text-charcoal-muted hover:text-charcoal"
                }`}
              >
                EUR
              </button>
            </div>

            <Link
              href="/admin"
              className="hidden items-center gap-1.5 rounded-full border border-travertine-strong bg-white px-3.5 py-2 text-xs font-semibold text-charcoal transition hover:border-emerald-mt hover:text-emerald-mt md:inline-flex"
            >
              <Lock className="h-3.5 w-3.5 text-bronze" />
              {dict.nav.adminPortal}
            </Link>

            <a
              href="#reserve"
              className="hidden rounded-full bg-emerald-mt px-4 py-2 text-xs font-semibold text-ivory shadow-sm transition hover:bg-emerald-deep sm:inline-flex"
            >
              {dict.nav.reserveCta}
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-travertine-strong bg-white text-charcoal xl:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="border-t border-travertine bg-ivory px-4 py-5 xl:hidden">
            <nav className="flex flex-col gap-3 text-sm font-semibold text-charcoal">
              <a
                href="#residences"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-white"
              >
                {dict.nav.residences}
              </a>
              <a
                href="#lifestyle"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-white"
              >
                {dict.nav.lifestyle}
              </a>
              <a
                href="#extended-stay"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-white"
              >
                {dict.nav.extendedStay}
              </a>
              <a
                href="#track"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-white"
              >
                {dict.nav.track}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-xl px-3 py-2 hover:bg-white"
              >
                {dict.nav.location}
              </a>
              <div className="mt-2 flex flex-wrap gap-2 border-t border-travertine pt-4">
                <Link
                  href="/admin"
                  onClick={() => setMobileNavOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-travertine-strong bg-white px-4 py-2.5 text-xs font-semibold text-charcoal"
                >
                  <Lock className="h-3.5 w-3.5 text-bronze" />
                  {dict.nav.adminPortal}
                </Link>
                <a
                  href="#reserve"
                  onClick={() => setMobileNavOpen(false)}
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-emerald-mt px-4 py-2.5 text-xs font-semibold text-ivory"
                >
                  {dict.nav.reserveCta}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Full-Bleed Architectural Hero */}
        <section className="relative overflow-hidden bg-charcoal text-ivory">
          <div className="absolute inset-0">
            <img
              src="/images/hero-apartments.jpg"
              alt="Rovie Estates Apart Hotel living room in Molyko, Buea"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal/92 via-charcoal/76 to-charcoal/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/30" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8 lg:pt-32 lg:pb-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-bronze/50 bg-charcoal/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-ivory backdrop-blur-md">
                <Star className="h-3.5 w-3.5 fill-bronze-light text-bronze-light" />
                <span>{dict.hero.badge}</span>
              </div>

              <h1 className="mt-7 font-editorial text-5xl leading-[1.06] font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                {dict.hero.titleLine1}
                <span className="mt-1 block font-normal italic text-bronze-light">
                  {dict.hero.titleLine2}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
                {dict.hero.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#reserve"
                  className="inline-flex items-center gap-2.5 rounded-full bg-bronze px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-charcoal/40 transition hover:bg-bronze-light hover:text-charcoal"
                >
                  {dict.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#residences"
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/30 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:border-ivory hover:bg-white/20"
                >
                  {dict.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Hero Editorial Key Metrics Strip */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/15 bg-charcoal/65 p-5 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <span className="font-editorial text-3xl font-semibold text-white">
                    {BUSINESS_CONTACT.rating} ★
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold tracking-wide text-bronze-light uppercase">
                  {dict.hero.statRatingLabel}
                </p>
                <p className="mt-0.5 text-xs text-ivory/70">
                  {dict.hero.statRatingSub}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-charcoal/65 p-5 backdrop-blur-md">
                <p className="font-editorial text-3xl font-semibold text-white">
                  {dict.hero.statSavingsValue}
                </p>
                <p className="mt-1 text-xs font-semibold tracking-wide text-bronze-light uppercase">
                  {dict.hero.statSavingsLabel}
                </p>
                <p className="mt-0.5 text-xs text-ivory/70">
                  7–20 nights (-10%) · 21+ nights (-20%)
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-charcoal/65 p-5 backdrop-blur-md">
                <p className="font-editorial text-3xl font-semibold text-white">
                  {dict.hero.statSecurityValue}
                </p>
                <p className="mt-1 text-xs font-semibold tracking-wide text-bronze-light uppercase">
                  {dict.hero.statSecurityLabel}
                </p>
                <p className="mt-0.5 text-xs text-ivory/70">
                  Behind Molyko Police Station
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-charcoal/65 p-5 backdrop-blur-md">
                <p className="font-editorial text-3xl font-semibold text-white">
                  {dict.hero.statDirectValue}
                </p>
                <p className="mt-1 text-xs font-semibold tracking-wide text-bronze-light uppercase">
                  {dict.hero.statDirectLabel}
                </p>
                <p className="mt-0.5 text-xs text-ivory/70">
                  {formatMoney(APARTMENT_TIERS[0].nightlyRateXaf, currency, lang)}{" "}
                  –{" "}
                  {formatMoney(APARTMENT_TIERS[3].nightlyRateXaf, currency, lang)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Complete Apart-Hotel Lifestyle Strip */}
        <section id="lifestyle" className="scroll-mt-24 bg-ivory py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.22em] text-bronze uppercase">
                  {dict.lifestyle.eyebrow}
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                  {dict.lifestyle.title}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-charcoal-muted">
                {dict.lifestyle.subtitle}
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {dict.lifestyle.items.map((item) => {
                const Icon = LIFESTYLE_ICONS[item.key] ?? Sparkles;
                return (
                  <article
                    key={item.key}
                    className="group rounded-3xl border border-travertine bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-mt/35 hover:shadow-[0_18px_40px_-28px_rgba(29,59,50,0.3)]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-mt/10 text-emerald-mt transition group-hover:bg-emerald-mt group-hover:text-ivory">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-editorial text-2xl font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <div className="editorial-rule mx-auto max-w-7xl" />

        {/* 4 Apartment Tiers Showcase */}
        <section
          id="residences"
          className="scroll-mt-24 bg-ivory-soft py-20 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.22em] text-bronze uppercase">
                  {dict.residences.eyebrow}
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
                  {dict.residences.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                  {dict.residences.subtitle}
                </p>
              </div>

              {/* Inline Currency Switcher for Residence Comparison */}
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <div className="inline-flex items-center gap-1 rounded-full border border-travertine-strong bg-white p-1 text-xs font-semibold shadow-xs">
                  <button
                    type="button"
                    onClick={() => setCurrency("XAF")}
                    className={`rounded-full px-4 py-1.5 transition ${
                      currency === "XAF"
                        ? "bg-emerald-mt text-ivory"
                        : "text-charcoal-muted hover:text-charcoal"
                    }`}
                  >
                    XAF (FCFA)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency("EUR")}
                    className={`rounded-full px-4 py-1.5 transition ${
                      currency === "EUR"
                        ? "bg-emerald-mt text-ivory"
                        : "text-charcoal-muted hover:text-charcoal"
                    }`}
                  >
                    EUR (€)
                  </button>
                </div>
                <p className="text-xs text-charcoal-muted">
                  {dict.residences.longStayNote}
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {APARTMENT_TIERS.map((tier) => {
                const isSelected = selectedApartment === tier.name;
                const badge =
                  lang === "fr" ? tier.featuredBadgeFr : tier.featuredBadgeEn;
                const highlights =
                  lang === "fr" ? tier.highlightsFr : tier.highlightsEn;

                return (
                  <article
                    key={tier.id}
                    className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition ${
                      isSelected
                        ? "border-emerald-mt ring-2 ring-emerald-mt/15 shadow-[0_24px_60px_-28px_rgba(29,59,50,0.32)]"
                        : "border-travertine shadow-[0_14px_38px_-28px_rgba(23,28,27,0.2)] hover:border-travertine-strong"
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                      <img
                        src={tier.image}
                        alt={
                          lang === "fr" ? tier.imageAltFr : tier.imageAltEn
                        }
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
                      {badge && (
                        <span className="absolute top-4 left-4 rounded-full bg-charcoal/85 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-bronze-light uppercase backdrop-blur-sm">
                          {badge}
                        </span>
                      )}
                      <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-white">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal/75 px-3 py-1 backdrop-blur-sm">
                          <BedDouble className="h-3.5 w-3.5 text-bronze-light" />
                          {lang === "fr" ? tier.bedroomsFr : tier.bedroomsEn}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-charcoal/75 px-3 py-1 backdrop-blur-sm">
                            <Users className="h-3.5 w-3.5 text-bronze-light" />
                            {dict.residences.maxGuests.replace(
                              "{count}",
                              String(tier.maxGuests)
                            )}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-charcoal/75 px-3 py-1 backdrop-blur-sm">
                            <Maximize2 className="h-3 w-3 text-bronze-light" />
                            {tier.areaSqm} m²
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.14em] text-bronze uppercase">
                          {lang === "fr" ? tier.taglineFr : tier.taglineEn}
                        </p>
                        <h3 className="mt-2 font-editorial text-3xl font-semibold text-charcoal">
                          {lang === "fr" ? tier.nameFr : tier.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                          {lang === "fr"
                            ? tier.descriptionFr
                            : tier.descriptionEn}
                        </p>

                        <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs font-medium text-charcoal"
                            >
                              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-mt" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-travertine pt-6">
                        <div>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-editorial text-3xl font-semibold text-emerald-mt">
                              {formatMoney(tier.nightlyRateXaf, currency, lang)}
                            </span>
                            <span className="text-xs font-medium text-charcoal-muted">
                              {dict.residences.perNight}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-charcoal-muted">
                            {formatSecondaryMoney(
                              tier.nightlyRateXaf,
                              currency,
                              lang
                            )}{" "}
                            · {dict.residences.rateNote}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectApartment(tier.name)}
                          className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition ${
                            isSelected
                              ? "bg-emerald-mt text-ivory shadow-md"
                              : "bg-charcoal text-ivory hover:bg-emerald-mt"
                          }`}
                        >
                          {isSelected
                            ? dict.residences.selectedLabel
                            : dict.residences.selectCta}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Extended-Stay & Diaspora / NGO Section */}
        <section
          id="extended-stay"
          className="scroll-mt-24 bg-emerald-mt py-20 text-ivory lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.22em] text-bronze-light uppercase">
                  {dict.extendedStay.eyebrow}
                </p>
                <h2 className="font-editorial text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  {dict.extendedStay.title}
                </h2>
                <p className="text-base leading-relaxed text-ivory/80">
                  {dict.extendedStay.subtitle}
                </p>

                <div className="space-y-4 pt-2">
                  {dict.extendedStay.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-white/12 bg-emerald-deep/60 p-5"
                    >
                      <h3 className="font-editorial text-xl font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ivory/75">
                        {pillar.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href="#reserve"
                    className="inline-flex items-center gap-2.5 rounded-full bg-bronze px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-bronze-light hover:text-charcoal"
                  >
                    {dict.extendedStay.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="overflow-hidden rounded-3xl border border-white/15">
                    <img
                      src="/images/mountain-balcony.jpg"
                      alt="Mount Cameroon morning view from Rovie Estates balcony"
                      className="h-60 w-full object-cover sm:h-72"
                    />
                  </div>
                  <div className="overflow-hidden rounded-3xl border border-white/15 sm:mt-8">
                    <img
                      src="/images/equipped-kitchen.jpg"
                      alt="Equipped kitchen for extended stays in Buea"
                      className="h-60 w-full object-cover sm:h-72"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {dict.extendedStay.tiers.map((t) => (
                    <div
                      key={t.range}
                      className="rounded-2xl border border-white/15 bg-white/8 p-5 backdrop-blur-xs"
                    >
                      <span className="inline-block rounded-full bg-bronze/25 px-2.5 py-0.5 text-[11px] font-semibold text-bronze-light">
                        {t.badge}
                      </span>
                      <p className="mt-3 font-editorial text-2xl font-semibold text-white">
                        {t.range}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-ivory">
                        {t.title}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-ivory/75">
                        {t.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Reservation Engine (#reserve) */}
        <ReservationEngine
          lang={lang}
          currency={currency}
          dict={dict.booking}
          selectedApartment={selectedApartment}
          onSelectApartment={setSelectedApartment}
        />

        {/* Live Reservation Tracker (#track) */}
        <BookingTracker
          lang={lang}
          currency={currency}
          dict={dict.tracker}
        />

        {/* Location, Verified Contacts & Direct Inquiry Form (#contact) */}
        <InquirySection lang={lang} dict={dict.location} />
      </main>

      {/* Architectural Footer */}
      <footer className="border-t border-white/10 bg-charcoal text-ivory">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-mt text-bronze-light">
                  <Mountain className="h-5 w-5" />
                </span>
                <div>
                  <span className="block font-editorial text-2xl font-semibold tracking-wide text-white uppercase">
                    Rovie Estates
                  </span>
                  <span className="block text-[10px] font-semibold tracking-[0.22em] text-bronze-light uppercase">
                    Rovie Estate Apart Hotel · Buea
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/75">
                {dict.footer.tagline}
              </p>
              <p className="mt-4 text-xs text-ivory/60">
                {BUSINESS_CONTACT.address}
              </p>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-xs font-semibold tracking-[0.2em] text-bronze-light uppercase">
                {dict.footer.quickLinks}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
                <li>
                  <a href="#residences" className="hover:text-white">
                    {dict.nav.residences}
                  </a>
                </li>
                <li>
                  <a href="#lifestyle" className="hover:text-white">
                    {dict.nav.lifestyle}
                  </a>
                </li>
                <li>
                  <a href="#extended-stay" className="hover:text-white">
                    {dict.nav.extendedStay}
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="hover:text-white">
                    {dict.nav.reserveCta}
                  </a>
                </li>
                <li>
                  <a href="#track" className="hover:text-white">
                    {dict.nav.track}
                  </a>
                </li>
                <li>
                  <Link href="/admin" className="text-bronze-light hover:text-white">
                    {dict.nav.adminPortal}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h4 className="text-xs font-semibold tracking-[0.2em] text-bronze-light uppercase">
                {dict.footer.directDesk}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
                <li>
                  <a
                    href={BUSINESS_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-bronze-light"
                  >
                    WhatsApp: {BUSINESS_CONTACT.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${BUSINESS_CONTACT.secondaryPhoneTel}`}
                    className="hover:text-bronze-light"
                  >
                    Tel: {BUSINESS_CONTACT.secondaryPhoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BUSINESS_CONTACT.email}`}
                    className="hover:text-bronze-light"
                  >
                    Email: {BUSINESS_CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ivory/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_CONTACT.brandName} (
              {BUSINESS_CONTACT.legalSubtitle}). {dict.footer.rights}
            </p>
            <p>Molyko, Buea · South West Region · Cameroon</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={BUSINESS_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${BUSINESS_CONTACT.whatsappDisplay}`}
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1E7E4C] px-4 py-3 text-xs font-semibold text-white shadow-xl shadow-charcoal/30 transition hover:-translate-y-0.5 hover:bg-[#17683E]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">{dict.footer.whatsappFloat}</span>
      </a>
    </div>
  );
}
