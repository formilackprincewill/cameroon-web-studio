import Link from "next/link";
import {
  Star,
  MapPin,
  Waves,
  Dumbbell,
  UtensilsCrossed,
  Sparkles,
  Wifi,
  ShieldCheck,
  ArrowRight,
  Clock,
  Mail,
} from "lucide-react";
import { CharvicHeader } from "@/components/CharvicHeader";
import { HomeClientShell } from "@/components/HomeClientShell";
import { ReservationTracker } from "@/components/ReservationTracker";
import { ConciergeInquiryForm } from "@/components/ConciergeInquiryForm";
import { HOTEL_PROFILE, LUXURY_PILLARS } from "@/lib/hotel-data";

const PILLAR_ICONS = {
  pools: Waves,
  spa: Dumbbell,
  dining: UtensilsCrossed,
  events: Sparkles,
  rooms: Wifi,
  security: ShieldCheck,
} as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F9F7F3] text-[#121417]">
      <CharvicHeader />

      <main>
        {/* Editorial Hero Section */}
        <section className="relative flex min-h-[84vh] items-center overflow-hidden bg-[#121417] text-[#F9F7F3]">
          <img
            src="/images/hero-charvic.jpg"
            alt="Charvic Luxury Hotel exterior and poolside view on Buea Road, Kumba"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121417] via-[#121417]/80 to-[#1E4652]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-[#121417]/40" />

          <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="max-w-3xl">
              {/* Verified Google Rating & Location Pill */}
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C59A45]/45 bg-[#121417]/75 px-4 py-1.5 text-xs font-medium text-[#F9F7F3] backdrop-blur-md">
                <span className="inline-flex items-center gap-1 font-semibold text-[#DEC07D]">
                  <Star className="h-3.5 w-3.5 fill-[#C59A45] text-[#C59A45]" />
                  4.0★
                </span>
                <span className="text-white/40">·</span>
                <span>Opposite Mokube Street, Buea Road, Kumba</span>
                <span className="hidden text-white/40 sm:inline">·</span>
                <span className="hidden text-[#DEC07D] sm:inline">
                  Adult & Kids Pools · Spa
                </span>
              </div>

              <h1 className="font-editorial mt-6 text-5xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Modern Luxury &{" "}
                <span className="italic text-[#DEC07D]">Poolside Serenity</span>{" "}
                in Kumba
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F9F7F3]/80 sm:text-lg">
                Welcome to <strong className="font-semibold text-white">Charvic Luxury Hotel</strong>{" "}
                — South West Cameroon&apos;s refined destination for executive suites,
                sun-drenched adult &amp; kids swimming pools, fitness &amp; spa renewal, fine
                dining, and unforgettable poolside weddings &amp; conferences.
              </p>

              {/* Hero CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#reserve"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#C59A45] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#121417] shadow-lg shadow-[#C59A45]/20 transition-all hover:bg-[#DEC07D]"
                >
                  Reserve Suite or Event
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#suites"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition-colors hover:border-[#C59A45] hover:text-[#DEC07D]"
                >
                  Explore Suites
                </a>
              </div>

              {/* Trust Metrics Bar */}
              <div className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-white/15 pt-7 sm:grid-cols-4">
                <div>
                  <p className="font-editorial text-3xl font-semibold text-[#DEC07D]">
                    4.0 ★
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wider text-white/65">
                    40+ Google Reviews
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl font-semibold text-white">
                    35,000
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wider text-white/65">
                    XAF Starting Night
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl font-semibold text-white">
                    2 Pools
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wider text-white/65">
                    Adult &amp; Kids Deck
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl font-semibold text-white">
                    24/7
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wider text-white/65">
                    Concierge &amp; Security
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Luxury Pillars Strip */}
        <section
          id="pillars"
          className="border-b border-[#121417]/10 bg-[#121417] py-16 text-[#F9F7F3]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C59A45]">
                  Signature Amenities
                </p>
                <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-4xl">
                  The Six Pillars of Charvic Hospitality
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-white/65 sm:text-sm">
                Thoughtfully curated comforts for business travelers, families, wedding
                parties, and long-stay guests in Kumba.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {LUXURY_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id];
                return (
                  <div
                    key={pillar.id}
                    className="group rounded-sm border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#C59A45]/45 hover:bg-white/[0.06]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C59A45]/35 bg-[#1E4652]/40 text-[#DEC07D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-editorial mt-4 text-2xl font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/70">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Suites Showcase + Dual-Mode Booking Engine */}
        <HomeClientShell />

        {/* Live Reservation Tracker */}
        <ReservationTracker />

        {/* Location & Concierge Inquiry Form */}
        <ConciergeInquiryForm />
      </main>

      {/* Editorial Obsidian Footer */}
      <footer className="border-t border-[#C59A45]/25 bg-[#121417] text-[#F9F7F3]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C59A45]/70 text-[#C59A45]">
                  <span className="font-editorial text-2xl font-semibold">C</span>
                </div>
                <div>
                  <span className="font-editorial block text-xl font-semibold tracking-[0.14em] text-white">
                    CHARVIC LUXURY HOTEL
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.24em] text-[#C59A45]">
                    Kumba · South West Region · Cameroon
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/65">
                {HOTEL_PROFILE.tagline}. Rated 4.0★ across 40+ Google Maps reviews for
                impeccable suites, vibrant pools, and attentive hospitality.
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59A45]">
                Contact & Location
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59A45]" />
                  <span>{HOTEL_PROFILE.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#C59A45]" />
                  <a
                    href={`mailto:${HOTEL_PROFILE.email}`}
                    className="hover:text-[#DEC07D]"
                  >
                    {HOTEL_PROFILE.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#C59A45]" />
                  <span>{HOTEL_PROFILE.conciergeHours}</span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59A45]">
                Quick Navigation
              </h3>
              <ul className="mt-4 space-y-2 text-xs text-white/75">
                <li>
                  <a href="#suites" className="hover:text-[#DEC07D]">
                    Rooms &amp; VIP Suites
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="hover:text-[#DEC07D]">
                    Book Stay or Event
                  </a>
                </li>
                <li>
                  <a href="#tracker" className="hover:text-[#DEC07D]">
                    Live Reservation Tracker
                  </a>
                </li>
                <li>
                  <a href="#concierge" className="hover:text-[#DEC07D]">
                    24h Concierge Desk
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="font-semibold text-[#DEC07D] hover:underline"
                  >
                    Hotel Management Portal →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-white/50 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Charvic Luxury Hotel, Kumba. All rights
              reserved.
            </p>
            <p>Buea Road (Opposite Mokube Street) · South West Region, Cameroon</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
