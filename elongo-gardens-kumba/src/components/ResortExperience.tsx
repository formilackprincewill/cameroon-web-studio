"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Check,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
  Trophy,
  UtensilsCrossed,
  Waves,
  X,
} from "lucide-react";
import {
  BUSINESS_PROFILE,
  RESORT_PILLARS,
  ROOM_OFFERINGS,
  WEDDING_OFFERINGS,
  formatXaf,
  type RecordKind,
} from "@/lib/catalog";
import ReservationEngine from "@/components/ReservationEngine";
import ReservationTracker from "@/components/ReservationTracker";
import LocationAndQuote from "@/components/LocationAndQuote";

const PILLAR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  pool: Waves,
  tennis: Trophy,
  gardens: Trees,
  weddings: Sparkles,
  suites: BedDouble,
  dining: UtensilsCrossed,
};

const NAV_LINKS = [
  { href: "#pillars", label: "Sanctuary" },
  { href: "#suites", label: "Suites" },
  { href: "#events", label: "Weddings & Events" },
  { href: "#reserve", label: "Reserve" },
  { href: "#tracker", label: "Track Booking" },
  { href: "#contact", label: "Contact" },
];

export default function ResortExperience() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reservationMode, setReservationMode] = useState<RecordKind>("room");
  const [selectedOfferingId, setSelectedOfferingId] = useState<string>(
    ROOM_OFFERINGS[2].id
  );
  const [trackedCode, setTrackedCode] = useState<string | undefined>(undefined);

  function handleSelectAndReserve(kind: RecordKind, offeringId: string) {
    setReservationMode(kind);
    setSelectedOfferingId(offeringId);
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleTrackBooking(code: string) {
    setTrackedCode(code);
    const el = document.getElementById("tracker");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-ivory/92 backdrop-blur-md border-b border-emerald/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4">
            <a
              href="#top"
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="h-11 w-11 rounded-2xl bg-emerald text-gold-soft flex items-center justify-center font-serif text-xl font-bold tracking-tight shadow-md shadow-emerald/15 border border-gold/30 group-hover:bg-emerald-light transition">
                EG
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-semibold text-emerald leading-none tracking-tight">
                  Elongo Gardens
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.24em] text-lagoon">
                  Hotel &amp; Resort · Kumba
                </span>
              </div>
            </a>

            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald/80 hover:text-emerald transition"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald/20 bg-white/80 hover:bg-emerald hover:text-ivory px-3.5 py-2.5 text-xs font-semibold text-emerald transition"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Owner Portal
              </Link>
              <a
                href="#reserve"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald hover:bg-emerald-light text-ivory px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition shadow-md shadow-emerald/15"
              >
                Reserve Now
                <ArrowRight className="h-3.5 w-3.5 text-gold-soft" />
              </a>
            </div>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-emerald/15 bg-white text-emerald cursor-pointer"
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
          <div className="md:hidden border-t border-emerald/10 bg-ivory px-4 py-5 space-y-3 shadow-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-emerald hover:bg-ivory-deep transition"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-emerald/10 flex flex-col gap-2.5">
              <a
                href="#reserve"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald text-ivory px-4 py-3 text-sm font-semibold"
              >
                Reserve Stay or Event
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald/20 bg-white px-4 py-3 text-sm font-semibold text-emerald"
              >
                <ShieldCheck className="h-4 w-4" />
                Resort Admin Portal
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Editorial Full-Bleed Hero */}
        <section className="relative min-h-[86vh] flex items-end lg:items-center overflow-hidden bg-emerald-deep">
          <img
            src="/images/hero-resort.jpg"
            alt="Elongo Gardens Hotel & Resort twilight swimming pool, cabanas, and garden suites in Kumba, Cameroon"
            className="absolute inset-0 h-full w-full object-cover object-center scale-[1.01]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091D13]/92 via-[#0D291C]/72 to-[#0B2418]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091D13]/90 via-transparent to-[#091D13]/35" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full emerald-glass px-4 py-2 text-xs font-medium text-ivory">
                <span className="inline-flex items-center gap-1 text-gold-soft font-bold">
                  <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                  4.1★
                </span>
                <span className="text-white/40">·</span>
                <span>100+ Reviews</span>
                <span className="text-white/40">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-gold-soft" />
                  Alaska Street, Kumba
                </span>
              </div>

              <p className="mt-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-gold-soft">
                &ldquo;{BUSINESS_PROFILE.tagline}&rdquo;
              </p>

              <h1 className="mt-3 font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.04] tracking-tight">
                Kumba&apos;s Lush Resort &amp; Grand Celebration Sanctuary
              </h1>

              <p className="mt-6 max-w-2xl text-base sm:text-lg text-ivory/85 leading-relaxed">
                Tucked in a quiet landscaped oasis away from town noise, Elongo
                Gardens Hotel &amp; Resort pairs king-sized garden suites, a
                year-round outdoor swimming pool, and open-air tennis courts
                with Kumba&apos;s grandest 250+ guest wedding &amp; banquet
                hall.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#reserve"
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-gold hover:bg-gold-soft text-emerald-deep px-7 py-4 text-sm font-bold transition shadow-xl shadow-black/25"
                >
                  Reserve Stay or Event
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={BUSINESS_PROFILE.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-2xl emerald-glass hover:bg-white/15 text-white px-6 py-4 text-sm font-semibold transition"
                >
                  <MessageCircle className="h-4 w-4 text-gold-soft" />
                  WhatsApp {BUSINESS_PROFILE.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Verified Highlight Strip */}
            <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  kicker: "Suites From",
                  value: "25,000 XAF / night",
                  detail: "Garden & Pool-View King Suites",
                },
                {
                  kicker: "Recreation",
                  value: "Pool & Tennis Courts",
                  detail: "Year-round outdoor resort access",
                },
                {
                  kicker: "Grand Celebrations",
                  value: "250+ Guest Hall",
                  detail: "Weddings, banquets & seminars",
                },
                {
                  kicker: "Guest Reputation",
                  value: "4.1 ★ on Google",
                  detail: "100+ verified guest reviews",
                },
              ].map((stat) => (
                <div
                  key={stat.kicker}
                  className="rounded-2xl emerald-glass px-5 py-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                    {stat.kicker}
                  </p>
                  <p className="mt-1 font-serif text-2xl font-semibold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-ivory/75">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Resort Pillars Strip */}
        <section
          id="pillars"
          className="scroll-mt-24 py-20 sm:py-24 bg-ivory border-b border-emerald/10"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-lagoon">
                  Six Pillars of Elongo Gardens
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-emerald leading-tight">
                  Designed for Rest, Recreation &amp; Grand Gatherings
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-base text-muted leading-relaxed">
                Every corner of our Alaska Street sanctuary is landscaped for
                peaceful mornings by the pool, spirited tennis rallies, and
                celebratory evenings under warm lights.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {RESORT_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id] || Sparkles;
                return (
                  <article
                    key={pillar.id}
                    className="ivory-card rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald/25"
                  >
                    <div className="h-12 w-12 rounded-2xl bg-emerald text-gold-soft flex items-center justify-center shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-lagoon">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-emerald">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Suites & Rooms Showcase */}
        <section
          id="suites"
          className="scroll-mt-24 py-20 sm:py-28 bg-ivory-deep/55"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-lagoon">
                  Accommodations · Alaska Street
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-semibold text-emerald">
                  Sunlit Rooms &amp; King Garden Suites
                </h2>
                <p className="mt-3 text-base text-muted leading-relaxed">
                  Unwind in generous, whisper-quiet spaces overlooking tropical
                  greenery and our year-round swimming pool.
                </p>
              </div>
              <a
                href="#reserve"
                onClick={() => setReservationMode("room")}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald hover:text-lagoon transition"
              >
                Compare &amp; Book Direct
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Editorial Photography Pair */}
            <div className="mt-12 grid gap-6 lg:grid-cols-12">
              <figure className="lg:col-span-7 relative rounded-3xl overflow-hidden group shadow-xl border border-emerald/10 min-h-[340px]">
                <img
                  src="/images/garden-suite.jpg"
                  alt="Garden balcony king suite at Elongo Gardens Hotel & Resort overlooking misty lush hills"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/85 via-transparent to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                    Private Balcony Sanctuary
                  </span>
                  <p className="mt-1 font-serif text-2xl sm:text-3xl font-semibold">
                    Wake Up to Tropical Canopy Calm
                  </p>
                </figcaption>
              </figure>

              <figure className="lg:col-span-5 relative rounded-3xl overflow-hidden group shadow-xl border border-emerald/10 min-h-[340px]">
                <img
                  src="/images/king-suite.jpg"
                  alt="Warm walnut King Garden Resort Suite interior at Elongo Gardens Kumba"
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/85 via-transparent to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                    Signature King Craftsmanship
                  </span>
                  <p className="mt-1 font-serif text-2xl sm:text-3xl font-semibold">
                    Warm Timber &amp; Linen Serenity
                  </p>
                </figcaption>
              </figure>
            </div>

            {/* 4 Authoritative Suite Cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {ROOM_OFFERINGS.map((suite) => (
                <article
                  key={suite.id}
                  className="ivory-card rounded-3xl overflow-hidden flex flex-col justify-between transition duration-300 hover:shadow-xl hover:border-emerald/25"
                >
                  <div>
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={suite.image || "/images/garden-suite.jpg"}
                        alt={suite.title}
                        className="h-full w-full object-cover transition duration-700 hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 rounded-full bg-emerald/90 backdrop-blur-sm text-gold-soft px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]">
                        {suite.badge}
                      </div>
                      <div className="absolute bottom-4 right-4 rounded-2xl bg-ivory/95 backdrop-blur-sm px-4 py-2 shadow-md">
                        <span className="font-serif text-2xl font-bold text-emerald tabular-nums">
                          {formatXaf(suite.priceXaf)}
                        </span>
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted text-right">
                          {suite.unitLabel}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7">
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-emerald">
                        {suite.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-lagoon">
                        {suite.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-muted leading-relaxed">
                        {suite.description}
                      </p>
                      <ul className="mt-5 grid grid-cols-2 gap-2 text-xs text-charcoal/85">
                        {suite.highlights.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 text-lagoon shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 flex items-center justify-between gap-4 border-t border-emerald/8">
                    <span className="text-xs text-muted">
                      Up to{" "}
                      <strong className="text-emerald">
                        {suite.maxGuests} guests
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectAndReserve("room", suite.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald hover:bg-emerald-light text-ivory px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
                    >
                      Select &amp; Reserve
                      <ArrowRight className="h-3.5 w-3.5 text-gold-soft" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Grand Weddings, Banquets & Recreation Section */}
        <section
          id="events"
          className="scroll-mt-24 py-20 sm:py-28 bg-emerald text-ivory relative overflow-hidden"
        >
          <div className="pointer-events-none absolute inset-0 botanical-pattern opacity-45" />
          <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-lagoon/30 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-soft">
                Grand Weddings, Seminars &amp; Poolside Recreation
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight">
                Where Kumba Gathers for Milestone Celebrations
              </h2>
              <p className="mt-4 text-base sm:text-lg text-ivory/80 leading-relaxed">
                From 250+ guest wedding banquets framed by manicured tropical
                gardens to executive NGO seminars and sunlit poolside &amp;
                tennis weekend retreats, our grounds and catering team bring
                every occasion to life seamlessly.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {WEDDING_OFFERINGS.map((pkg, index) => {
                const featured = index === 0;
                return (
                  <article
                    key={pkg.id}
                    className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between border transition duration-300 hover:-translate-y-1 ${
                      featured
                        ? "bg-gradient-to-b from-white/14 to-white/6 border-gold/55 shadow-2xl"
                        : "bg-white/6 border-white/14 hover:border-gold/35"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full bg-gold/20 border border-gold/40 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                          {pkg.badge}
                        </span>
                        <span className="text-xs text-ivory/70">
                          Up to {pkg.maxGuests} guests
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug">
                        {pkg.title}
                      </h3>

                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="font-serif text-3xl sm:text-4xl font-bold text-gold-soft tabular-nums">
                          {formatXaf(pkg.priceXaf)}
                        </span>
                        <span className="text-xs uppercase tracking-wider text-ivory/70">
                          / {pkg.unitLabel}
                        </span>
                      </div>

                      <p className="mt-4 text-sm text-ivory/80 leading-relaxed">
                        {pkg.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-white/12 pt-5 text-xs sm:text-sm text-ivory/85">
                        {pkg.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <Check className="h-4 w-4 text-gold-soft shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectAndReserve("wedding", pkg.id)
                        }
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                          featured
                            ? "bg-gold hover:bg-gold-soft text-emerald-deep shadow-lg"
                            : "bg-white/12 hover:bg-gold hover:text-emerald-deep text-white border border-white/20"
                        }`}
                      >
                        Book This Package
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Dual-Mode Reservation Engine */}
        <ReservationEngine
          mode={reservationMode}
          onModeChange={setReservationMode}
          selectedOfferingId={selectedOfferingId}
          onSelectOfferingId={setSelectedOfferingId}
          onTrackBooking={handleTrackBooking}
        />

        {/* Live Reservation Tracker */}
        <ReservationTracker externalCode={trackedCode} />

        {/* Alaska Street Location & Event Quote Form */}
        <LocationAndQuote />
      </main>

      {/* Editorial Footer */}
      <footer className="bg-emerald-deep text-ivory/85 border-t border-gold/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-emerald border border-gold/40 text-gold-soft flex items-center justify-center font-serif text-lg font-bold">
                  EG
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-white leading-none">
                    Elongo Gardens
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold-soft mt-1">
                    {BUSINESS_PROFILE.tagline}
                  </p>
                </div>
              </div>
              <p className="text-sm text-ivory/75 max-w-sm leading-relaxed">
                Kumba&apos;s premier tropical hotel, landscaped resort, outdoor
                swimming pool, tennis club, and 250+ guest wedding &amp; banquet
                sanctuary on Alaska Street.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-soft">
                Explore
              </p>
              <ul className="space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-white transition"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href="/admin"
                    className="text-gold-soft hover:text-white transition font-medium"
                  >
                    Resort Owner Portal (/admin)
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-soft">
                Visit &amp; Contact
              </p>
              <p className="flex items-start gap-2.5 text-ivory/80">
                <MapPin className="h-4 w-4 text-gold-soft shrink-0 mt-0.5" />
                <span>{BUSINESS_PROFILE.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold-soft shrink-0" />
                <a
                  href={BUSINESS_PROFILE.phoneHref}
                  className="hover:text-white font-medium"
                >
                  {BUSINESS_PROFILE.phoneDisplay}
                </a>
              </p>
              <a
                href={BUSINESS_PROFILE.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-gold hover:text-emerald-deep px-4 py-2.5 text-xs font-semibold text-white transition mt-1"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Reservations Desk
              </a>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/60">
            <p>
              © {new Date().getFullYear()} {BUSINESS_PROFILE.name}. All rights
              reserved.
            </p>
            <p>Alaska Street, P.O. Box 585, Kumba · South West Region, Cameroon</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Pill */}
      <a
        href={BUSINESS_PROFILE.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Elongo Gardens on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald hover:bg-lagoon text-white px-5 py-3.5 text-xs font-bold uppercase tracking-wider shadow-2xl shadow-emerald/35 border border-gold/40 transition-all hover:scale-105"
      >
        <MessageCircle className="h-4 w-4 text-gold-soft" />
        <span className="hidden sm:inline">WhatsApp Desk</span>
      </a>
    </div>
  );
}
