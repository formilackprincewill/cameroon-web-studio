"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Check,
  ChefHat,
  Droplets,
  Globe2,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
  Sparkles,
  Tv,
  Users,
  X,
  Zap,
} from "lucide-react";
import { BUSINESS, DICTIONARY } from "@/lib/i18n";
import {
  formatEur,
  formatMoney,
  formatXaf,
  RESIDENCE_UNITS,
  type Currency,
  type Language,
} from "@/lib/units";
import BookingSection from "./BookingSection";
import ContactSection from "./ContactSection";
import TrackerSection from "./TrackerSection";

const STANDARD_ICONS: Record<string, React.ReactNode> = {
  generator: <Zap className="h-5 w-5" />,
  water: <Droplets className="h-5 w-5" />,
  media: <Tv className="h-5 w-5" />,
  security: <ShieldCheck className="h-5 w-5" />,
  bedding: <BedDouble className="h-5 w-5" />,
  kitchen: <ChefHat className="h-5 w-5" />,
};

export default function ResidenceLanding() {
  const [lang, setLang] = useState<Language>("fr");
  const [currency, setCurrency] = useState<Currency>("XAF");
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    "appartement-1-chambre"
  );
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [whatsappMenuOpen, setWhatsappMenuOpen] = useState<boolean>(false);

  const t = DICTIONARY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function handleSelectUnit(unitId: string) {
    setSelectedUnitId(unitId);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#141414]">
      {/* 1. Sticky Minimalist Luxury Header */}
      <header className="sticky top-0 z-40 border-b border-[#E2DDD5]/90 bg-[#F9F8F6]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <a href="#" className="group flex flex-col">
            <span className="font-display text-xl font-semibold tracking-[0.14em] text-[#141414] sm:text-2xl">
              RÉSIDENCE TIFFANY
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#A6814C]">
              Makepe · Douala
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 text-xs font-medium uppercase tracking-[0.14em] text-[#4A4640] xl:flex"
          >
            <a href="#standards" className="transition hover:text-[#141414]">
              {t.nav.standards}
            </a>
            <a href="#residences" className="transition hover:text-[#141414]">
              {t.nav.residences}
            </a>
            <a href="#diaspora" className="transition hover:text-[#141414]">
              {t.nav.diaspora}
            </a>
            <a href="#suivi" className="transition hover:text-[#141414]">
              {t.nav.track}
            </a>
            <a href="#contact" className="transition hover:text-[#141414]">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Bilingual FR / EN Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex rounded-full border border-[#D8D0C4] bg-[#EFECE6] p-0.5 text-[11px] font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "fr"
                    ? "bg-[#141414] text-[#F9F8F6]"
                    : "text-[#5A554E] hover:text-[#141414]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "en"
                    ? "bg-[#141414] text-[#F9F8F6]"
                    : "text-[#5A554E] hover:text-[#141414]"
                }`}
              >
                EN
              </button>
            </div>

            {/* Currency XAF / EUR Switcher */}
            <div
              role="group"
              aria-label="Currency switcher"
              className="hidden rounded-full border border-[#D8D0C4] bg-[#EFECE6] p-0.5 text-[11px] font-semibold sm:inline-flex"
            >
              <button
                type="button"
                onClick={() => setCurrency("XAF")}
                className={`rounded-full px-2.5 py-1 transition ${
                  currency === "XAF"
                    ? "bg-[#A6814C] text-[#F9F8F6]"
                    : "text-[#5A554E] hover:text-[#141414]"
                }`}
              >
                XAF
              </button>
              <button
                type="button"
                onClick={() => setCurrency("EUR")}
                className={`rounded-full px-2.5 py-1 transition ${
                  currency === "EUR"
                    ? "bg-[#A6814C] text-[#F9F8F6]"
                    : "text-[#5A554E] hover:text-[#141414]"
                }`}
              >
                EUR
              </button>
            </div>

            <Link
              href="/admin"
              className="hidden items-center gap-1 rounded-full border border-[#DDD6CA] px-3 py-1.5 text-[11px] font-medium text-[#5A554E] transition hover:border-[#141414] hover:text-[#141414] md:inline-flex"
            >
              <Lock className="h-3 w-3" />
              {t.nav.admin}
            </Link>

            <a
              href="#reserver"
              className="hidden rounded-full bg-[#141414] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F9F8F6] transition hover:bg-[#2C2A27] sm:inline-flex"
            >
              {t.nav.bookCta}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D8D0C4] text-[#141414] xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E2DDD5] bg-[#F9F8F6] px-6 py-5 xl:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#141414]">
              <a
                href="#standards"
                onClick={() => setMobileOpen(false)}
                className="py-1"
              >
                {t.nav.standards}
              </a>
              <a
                href="#residences"
                onClick={() => setMobileOpen(false)}
                className="py-1"
              >
                {t.nav.residences}
              </a>
              <a
                href="#diaspora"
                onClick={() => setMobileOpen(false)}
                className="py-1"
              >
                {t.nav.diaspora}
              </a>
              <a
                href="#reserver"
                onClick={() => setMobileOpen(false)}
                className="py-1"
              >
                {t.nav.reserve}
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileOpen(false)}
                className="py-1"
              >
                {t.nav.track}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="py-1"
              >
                {t.nav.contact}
              </a>

              <div className="mt-2 flex items-center justify-between border-t border-[#E2DDD5] pt-4">
                <div className="inline-flex rounded-full border border-[#D8D0C4] bg-[#EFECE6] p-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setCurrency("XAF")}
                    className={`rounded-full px-3 py-1 ${
                      currency === "XAF"
                        ? "bg-[#A6814C] text-white"
                        : "text-[#5A554E]"
                    }`}
                  >
                    XAF
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency("EUR")}
                    className={`rounded-full px-3 py-1 ${
                      currency === "EUR"
                        ? "bg-[#A6814C] text-white"
                        : "text-[#5A554E]"
                    }`}
                  >
                    EUR
                  </button>
                </div>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A554E]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  {t.nav.admin}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 2. Full-Bleed Architectural Hero */}
        <section className="relative isolate overflow-hidden bg-[#141414]">
          <img
            src="/images/hero-living.jpg"
            alt="Salon lumineux Résidence Tiffany Makepe Douala"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#141414]/90 via-[#141414]/65 to-[#141414]/30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/30" />

          <div className="mx-auto max-w-7xl px-6 pb-16 pt-20 sm:pt-28 lg:px-10 lg:pb-24 lg:pt-32">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D5B582]/40 bg-[#141414]/70 px-4 py-1.5 text-xs font-medium tracking-wide text-[#EFECE6] backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#D5B582]" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="font-display mt-6 text-5xl font-medium leading-[1.05] tracking-tight text-[#F9F8F6] sm:text-6xl lg:text-7xl">
                {t.hero.titleLine1}
                <span className="mt-1 block italic text-[#E5C99A]">
                  {t.hero.titleLine2}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#EFECE6]/90 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#reserver"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#A6814C] px-7 py-4 text-sm font-semibold tracking-wide text-[#F9F8F6] shadow-lg transition hover:bg-[#8C6A3A]"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#diaspora"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm font-semibold tracking-wide text-[#F9F8F6] backdrop-blur-sm transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#E5C99A]" />
                  {t.hero.secondaryCta}
                </a>
              </div>

              <p className="mt-5 text-xs tracking-wide text-white/70">
                {t.hero.trustCaption}
              </p>
            </div>

            {/* Architectural Proof Bar */}
            <div className="mt-14 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-display text-2xl font-medium text-[#E5C99A] sm:text-3xl">
                  {t.hero.stats.autonomy}
                </p>
                <p className="mt-1 text-xs tracking-wide text-white/75">
                  {t.hero.stats.autonomySub}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-[#E5C99A] sm:text-3xl">
                  {t.hero.stats.discount}
                </p>
                <p className="mt-1 text-xs tracking-wide text-white/75">
                  {t.hero.stats.discountSub}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-medium text-[#E5C99A] sm:text-3xl">
                  {t.hero.stats.lines}
                </p>
                <p className="mt-1 text-xs tracking-wide text-white/75">
                  {t.hero.stats.linesSub}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Douala Zero-Stress Standards Strip */}
        <section
          id="standards"
          className="border-b border-[#E2DDD5] bg-[#EFECE6] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A6814C]">
                  {t.standards.eyebrow}
                </p>
                <h2 className="font-display mt-3 text-4xl font-medium text-[#141414] sm:text-5xl">
                  {t.standards.title}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4A4640]">
                {t.standards.subtitle}
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.standards.items.map((item) => (
                <div
                  key={item.key}
                  className="group rounded-2xl border border-[#DDD6CA] bg-[#F9F8F6] p-6 transition hover:border-[#A6814C]/70 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#141414] text-[#E5C99A] transition group-hover:bg-[#A6814C] group-hover:text-white">
                    {STANDARD_ICONS[item.key]}
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-semibold text-[#141414]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555049]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Résidences & Tarifs Showcase */}
        <section id="residences" className="bg-[#F9F8F6] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A6814C]">
                  {t.residences.eyebrow}
                </p>
                <h2 className="font-display mt-3 text-4xl font-medium text-[#141414] sm:text-5xl">
                  {t.residences.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4A4640]">
                  {t.residences.subtitle}
                </p>
              </div>

              <div className="flex flex-col items-start gap-2.5 lg:items-end">
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A6814C]/40 bg-[#A6814C]/10 px-3.5 py-1.5 text-xs font-semibold text-[#7A592A]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.residences.weeklyBadge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-3.5 py-1.5 text-xs font-semibold text-[#E5C99A]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {t.residences.monthlyBadge}
                  </span>
                </div>
                <p className="text-[11px] text-[#7A746B]">
                  {t.residences.rateNote}
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {RESIDENCE_UNITS.map((unit) => {
                const isSelected = selectedUnitId === unit.id;
                const badge = lang === "fr" ? unit.badgeFr : unit.badgeEn;
                const features =
                  lang === "fr" ? unit.featuresFr : unit.featuresEn;

                return (
                  <article
                    key={unit.id}
                    className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition duration-300 ${
                      isSelected
                        ? "border-[#A6814C] ring-2 ring-[#A6814C]/25 shadow-lg"
                        : "border-[#E2DDD5] hover:border-[#C9BFA9] hover:shadow-md"
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#EFECE6]">
                      <img
                        src={unit.image}
                        alt={lang === "fr" ? unit.nameFr : unit.nameEn}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/60 via-transparent to-transparent" />

                      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                        {badge && (
                          <span className="rounded-full bg-[#141414]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E5C99A] backdrop-blur-sm">
                            {badge}
                          </span>
                        )}
                        <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#141414] backdrop-blur-sm">
                          {unit.areaSqm} m²
                        </span>
                      </div>

                      {unit.secondaryImage && (
                        <div className="absolute bottom-4 right-4 hidden overflow-hidden rounded-lg border-2 border-white/80 shadow-md sm:block">
                          <img
                            src={unit.secondaryImage}
                            alt=""
                            className="h-14 w-20 object-cover"
                          />
                        </div>
                      )}

                      <div className="absolute bottom-4 left-4 text-white">
                        <p className="text-xs font-medium text-white/85">
                          {lang === "fr" ? unit.bedroomsFr : unit.bedroomsEn}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-3xl font-semibold text-[#141414]">
                            {lang === "fr" ? unit.nameFr : unit.nameEn}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#8C6A3A]">
                            {lang === "fr" ? unit.taglineFr : unit.taglineEn}
                          </p>
                        </div>

                        <div className="text-left sm:text-right">
                          <p className="font-display text-3xl font-semibold text-[#141414]">
                            {formatMoney(unit.nightlyRateXaf, currency, lang)}
                          </p>
                          <p className="text-xs text-[#6F6A62]">
                            {t.residences.perNight} ·{" "}
                            {currency === "XAF"
                              ? `~${formatEur(unit.nightlyRateXaf, lang)}`
                              : formatXaf(unit.nightlyRateXaf, lang)}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#4A4640]">
                        {lang === "fr"
                          ? unit.descriptionFr
                          : unit.descriptionEn}
                      </p>

                      <div className="mt-5 flex items-center gap-4 border-y border-[#EFECE6] py-3 text-xs font-medium text-[#5A554E]">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-[#A6814C]" />
                          {t.residences.upTo} {unit.maxGuests}{" "}
                          {t.residences.guestsWord}
                        </span>
                        <span>·</span>
                        <span>{unit.areaSqm} m²</span>
                      </div>

                      <ul className="mt-5 grid grid-cols-1 gap-2 text-xs text-[#4A4640] sm:grid-cols-2">
                        {features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#A6814C]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 pt-2">
                        <button
                          type="button"
                          onClick={() => handleSelectUnit(unit.id)}
                          className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${
                            isSelected
                              ? "bg-[#A6814C] text-white hover:bg-[#8C6A3A]"
                              : "bg-[#141414] text-[#F9F8F6] hover:bg-[#2C2A27]"
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-4 w-4" />
                              {t.residences.selectedBtn}
                            </>
                          ) : (
                            <>
                              {t.residences.selectBtn}
                              <ArrowRight className="h-4 w-4" />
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

        {/* 5. Diaspora & Corporate Concierge Section */}
        <section
          id="diaspora"
          className="bg-[#141414] py-20 text-[#F9F8F6] lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D5B582]">
                  {t.diaspora.eyebrow}
                </p>
                <h2 className="font-display mt-3 text-4xl font-medium leading-tight sm:text-5xl">
                  {t.diaspora.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/75">
                  {t.diaspora.subtitle}
                </p>

                <div className="mt-8 rounded-2xl border border-[#A6814C]/40 bg-[#A6814C]/10 p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A6814C] text-white">
                      <Plane className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F9F8F6]">
                        {t.diaspora.airportTitle}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {t.diaspora.airportDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                {/* France / Europe Diaspora Card */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#A6814C]/50 bg-[#1D1B18] p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#A6814C]/20 text-[#E5C99A]">
                        <Globe2 className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-[#A6814C]/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#E5C99A]">
                        France · Europe
                      </span>
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-medium">
                      {t.diaspora.frCardTitle}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#D5B582]">
                      {t.diaspora.frCardRole}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {t.diaspora.frCardDesc}
                    </p>
                    <p className="mt-5 font-mono text-lg font-semibold tracking-wide text-white">
                      {BUSINESS.frPhone}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <a
                      href={BUSINESS.frWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#A6814C] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#8C6A3A]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.diaspora.whatsappBtn}
                    </a>
                    <a
                      href="tel:+33671739239"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-4 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {t.diaspora.callBtn}
                    </a>
                  </div>
                </div>

                {/* Cameroon Reception Card */}
                <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#1D1B18] p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#E5C99A]">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/80">
                        Douala · 24/7
                      </span>
                    </div>
                    <h3 className="font-display mt-5 text-2xl font-medium">
                      {t.diaspora.cmCardTitle}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#D5B582]">
                      {t.diaspora.cmCardRole}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {t.diaspora.cmCardDesc}
                    </p>
                    <div className="mt-5 space-y-1 font-mono text-base font-semibold text-white">
                      <p>{BUSINESS.cmPhonePrimary}</p>
                      <p className="text-sm font-normal text-white/70">
                        {BUSINESS.cmPhoneSecondary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <a
                      href={BUSINESS.cmWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-xs font-semibold text-[#141414] transition hover:bg-[#EFECE6]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#A6814C]" />
                      {t.diaspora.whatsappBtn}
                    </a>
                    <a
                      href="tel:+237674880927"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-4 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {t.diaspora.callBtn}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Real Short & Long-Stay Reservation Engine */}
        <BookingSection
          lang={lang}
          currency={currency}
          t={t}
          selectedUnitId={selectedUnitId}
          onSelectUnit={setSelectedUnitId}
        />

        {/* 7. Reservation Status Tracker */}
        <TrackerSection lang={lang} t={t} />

        {/* 8. Location & Direct Inquiry Form */}
        <ContactSection lang={lang} t={t} />
      </main>

      {/* Luxury Architectural Footer */}
      <footer className="border-t border-white/10 bg-[#141414] text-[#F9F8F6]">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-semibold tracking-[0.14em]">
                RÉSIDENCE TIFFANY
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D5B582]">
                {lang === "fr"
                  ? BUSINESS.locationShortFr
                  : BUSINESS.locationShortEn}
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
                {t.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5B582]">
                {t.footer.quickLinks}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a href="#standards" className="hover:text-white">
                    {t.nav.standards}
                  </a>
                </li>
                <li>
                  <a href="#residences" className="hover:text-white">
                    {t.nav.residences}
                  </a>
                </li>
                <li>
                  <a href="#reserver" className="hover:text-white">
                    {t.nav.reserve}
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-white">
                    {t.nav.track}
                  </a>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-[#E5C99A]">
                    {t.footer.adminPortal}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D5B582]">
                {t.footer.directLines}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <span className="text-white/50">Cameroun :</span>{" "}
                  <a href="tel:+237674880927" className="hover:text-white">
                    {BUSINESS.cmPhonePrimary}
                  </a>
                </li>
                <li>
                  <span className="text-white/50">Cameroun 2 :</span>{" "}
                  <a href="tel:+237677966455" className="hover:text-white">
                    {BUSINESS.cmPhoneSecondary}
                  </a>
                </li>
                <li>
                  <span className="text-white/50">France / Diaspora :</span>{" "}
                  <a href="tel:+33671739239" className="hover:text-white">
                    {BUSINESS.frPhone}
                  </a>
                </li>
                <li className="pt-1 text-xs text-white/55">
                  {lang === "fr" ? BUSINESS.hoursFr : BUSINESS.hoursEn}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50">
            <p>
              © {new Date().getFullYear()} Résidence Tiffany — Makepe, Douala.{" "}
              {t.footer.rights}
            </p>
            <p>Makepe Centre · Face Tradex Rhône-Poulenc</p>
          </div>
        </div>
      </footer>

      {/* Floating Dual-Line WhatsApp Concierge Action */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
        {whatsappMenuOpen && (
          <div className="w-64 rounded-2xl border border-[#D8D0C4] bg-[#F9F8F6] p-3 shadow-2xl">
            <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6A3A]">
              WhatsApp Conciergerie
            </p>
            <a
              href={BUSINESS.cmWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold text-[#141414] transition hover:bg-[#EFECE6]"
            >
              <span>Douala (Cameroun)</span>
              <span className="font-mono text-[11px] text-[#8C6A3A]">+237</span>
            </a>
            <a
              href={BUSINESS.frWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold text-[#141414] transition hover:bg-[#EFECE6]"
            >
              <span>France / Diaspora</span>
              <span className="font-mono text-[11px] text-[#8C6A3A]">+33</span>
            </a>
          </div>
        )}

        <button
          type="button"
          onClick={() => setWhatsappMenuOpen((prev) => !prev)}
          aria-label="WhatsApp Concierge"
          className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-3.5 text-xs font-semibold text-[#F9F8F6] shadow-xl ring-1 ring-[#A6814C]/50 transition hover:bg-[#2B2825]"
        >
          <MessageCircle className="h-4 w-4 text-[#D5B582]" />
          <span>WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
