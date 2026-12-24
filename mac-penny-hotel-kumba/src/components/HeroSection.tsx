"use client";

import {
  ArrowRight,
  CalendarDays,
  MapPin,
  PhoneCall,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  calculateNights,
  formatXaf,
  getRoomByIdOrName,
  HOTEL_INFO,
  ROOM_CATALOG,
} from "@/lib/rooms";

interface HeroSectionProps {
  selectedRoomId: string;
  checkIn: string;
  checkOut: string;
  onChangeRoom: (roomId: string) => void;
  onChangeCheckIn: (date: string) => void;
  onChangeCheckOut: (date: string) => void;
  onProceedToReserve: () => void;
}

export function HeroSection({
  selectedRoomId,
  checkIn,
  checkOut,
  onChangeRoom,
  onChangeCheckIn,
  onChangeCheckOut,
  onProceedToReserve,
}: HeroSectionProps) {
  const activeRoom = getRoomByIdOrName(selectedRoomId) ?? ROOM_CATALOG[2];
  const nights = calculateNights(checkIn, checkOut);
  const validNights = nights > 0 ? nights : 0;
  const estimatedTotal = validNights * activeRoom.nightlyRateXaf;

  return (
    <section className="relative overflow-hidden bg-obsidian text-alabaster">
      {/* Full-bleed background photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-hotel.jpg"
          alt="Mac Penny Hotel welcoming walnut and travertine lobby in Kumba"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/75 to-obsidian/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-24 lg:pt-28">
        <div className="max-w-3xl animate-fade-up">
          {/* Landmark Badge */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-gold/40 bg-obsidian/70 px-4 py-1.5 text-xs font-medium tracking-wide text-alabaster/95 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-gold-light" />
            <span>{HOTEL_INFO.landmark}</span>
            <span className="text-gold/60">·</span>
            <span className="font-mono text-[11px] text-gold-light">
              Plus Code {HOTEL_INFO.plusCode}
            </span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-alabaster sm:text-5xl lg:text-6xl">
            Clean, Classic &amp; Affordable Lodging with{" "}
            <span className="italic text-gold-light">24/7 Backup Power</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-alabaster/80 sm:text-lg">
            {HOTEL_INFO.tagline}. Thoughtfully appointed air-conditioned rooms
            and suites from{" "}
            <strong className="font-semibold text-alabaster">
              15,000 XAF / night
            </strong>
            , steps from Kumba&apos;s Buea Road transit hub with round-the-clock
            reception and continuous generator electricity.
          </p>

          {/* Hero Trust Pills & Secondary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#rooms"
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian shadow-md transition-colors hover:bg-gold-light"
            >
              Explore 5 Room Tiers
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={HOTEL_INFO.phonePrimaryHref}
              className="inline-flex items-center gap-2 rounded-sm border border-alabaster/30 bg-obsidian/50 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-alabaster backdrop-blur-sm transition-colors hover:border-gold hover:text-gold-light"
            >
              <PhoneCall className="h-3.5 w-3.5 text-gold-light" />
              Call Reception: {HOTEL_INFO.phonePrimaryDisplay}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-alabaster/75">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-gold-light" />
              24/7 Standby Generator
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-gold-light" />
              Spotless AC Rooms &amp; High-Speed Wi-Fi
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-gold-light" />
              Pay at Reception or Mobile Money
            </span>
          </div>
        </div>

        {/* Integrated Quick Stay Estimator Bar */}
        <div className="mt-12 rounded-sm border border-gold/30 bg-alabaster p-5 text-obsidian shadow-2xl sm:p-6 lg:mt-16">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-obsidian/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-gold" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-obsidian">
                Quick Stay Estimator
              </p>
            </div>
            <p className="text-xs text-obsidian/65">
              Transparent nightly rates · Instant online reservation
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            {/* Check-in */}
            <div className="md:col-span-3">
              <label
                htmlFor="hero-check-in"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-obsidian/70"
              >
                Check-In Date
              </label>
              <input
                id="hero-check-in"
                type="date"
                value={checkIn}
                onChange={(e) => onChangeCheckIn(e.target.value)}
                className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm font-medium text-obsidian focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            {/* Check-out */}
            <div className="md:col-span-3">
              <label
                htmlFor="hero-check-out"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-obsidian/70"
              >
                Check-Out Date
              </label>
              <input
                id="hero-check-out"
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => onChangeCheckOut(e.target.value)}
                className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm font-medium text-obsidian focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>

            {/* Room Type */}
            <div className="md:col-span-3">
              <label
                htmlFor="hero-room-tier"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-obsidian/70"
              >
                Room Category
              </label>
              <select
                id="hero-room-tier"
                value={activeRoom.id}
                onChange={(e) => onChangeRoom(e.target.value)}
                className="w-full rounded-sm border border-obsidian/20 bg-white px-3.5 py-2.5 text-sm font-medium text-obsidian focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              >
                {ROOM_CATALOG.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} — {formatXaf(room.nightlyRateXaf)}/nt
                  </option>
                ))}
              </select>
            </div>

            {/* Live Estimate & CTA */}
            <div className="flex flex-col justify-between gap-2 md:col-span-3">
              <div className="flex items-baseline justify-between text-xs">
                <span className="font-medium text-obsidian/65">
                  {validNights > 0
                    ? `${validNights} night${validNights > 1 ? "s" : ""} estimate:`
                    : "Select valid dates"}
                </span>
                <span className="font-display text-lg font-bold text-forest">
                  {validNights > 0 ? formatXaf(estimatedTotal) : "—"}
                </span>
              </div>
              <button
                type="button"
                onClick={onProceedToReserve}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-obsidian px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-forest"
              >
                Reserve This Stay
                <ArrowRight className="h-3.5 w-3.5 text-gold-light" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
