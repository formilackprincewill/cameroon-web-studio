"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Car,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Waves,
  Wifi,
  Wine,
} from "lucide-react";
import {
  HOTEL_INFO,
  ROOFTOP_TIERS,
  ROOM_TIERS,
  type BookingKind,
  type RooftopTier,
  type RoomTier,
} from "@/lib/hotel-data";
import { Header } from "./Header";
import { RoomsShowcase } from "./RoomsShowcase";
import { RooftopPoolSection } from "./RooftopPoolSection";
import { ReservationEngine } from "./ReservationEngine";
import { BookingTracker } from "./BookingTracker";
import { LocationAndInquiry } from "./LocationAndInquiry";

const RESORT_PILLARS = [
  {
    icon: BedDouble,
    title: "40 Air-Conditioned Rooms",
    detail: "Private balconies, Smart TVs & serene mountain-air comfort",
  },
  {
    icon: Waves,
    title: "Outdoor Swimming Pool",
    detail: "Illuminated pool deck with sun loungers & draped cabanas",
  },
  {
    icon: Wine,
    title: "Blue Empire Rooftop",
    detail: "Elevated cocktail bar, evening grill & on-site restaurant",
  },
  {
    icon: Sparkles,
    title: "Memory-Foam & Rainfall",
    detail: "Down comforters, rainfall & hydromassage shower suites",
  },
  {
    icon: ShieldCheck,
    title: "Spa & Daily Receptions",
    detail: "Relaxing spa therapies & welcoming daily manager's receptions",
  },
  {
    icon: Wifi,
    title: "Free Wi-Fi & Self-Parking",
    detail: "24-hour front desk, high-speed internet & secure parking",
  },
];

export function HotelExperience() {
  const [bookingKind, setBookingKind] = useState<BookingKind>("room");
  const [selectedRoomName, setSelectedRoomName] = useState<string>(
    ROOM_TIERS[1].name
  );
  const [selectedRooftopName, setSelectedRooftopName] = useState<string>(
    ROOFTOP_TIERS[0].name
  );
  const [trackedCode, setTrackedCode] = useState<string | null>(null);

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleQuickReserve(kind: BookingKind) {
    setBookingKind(kind);
    scrollToSection("reserve");
  }

  function handleSelectRoom(room: RoomTier) {
    setBookingKind("room");
    setSelectedRoomName(room.name);
    scrollToSection("reserve");
  }

  function handleSelectRooftop(tier: RooftopTier) {
    setBookingKind("rooftop");
    setSelectedRooftopName(tier.name);
    scrollToSection("reserve");
  }

  function handleTrackCreatedCode(code: string) {
    setTrackedCode(code);
    scrollToSection("track");
  }

  return (
    <div id="top" className="min-h-screen bg-cream text-sapphire">
      <Header onQuickReserve={handleQuickReserve} />

      {/* 1. Full-Bleed Twilight Resort Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-sapphire-deep pt-28 pb-14 sm:pb-20">
        {/* Background Photo */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-pool.jpg"
            alt="Blue Empire Hotel twilight outdoor swimming pool and rooftop lounge in Molyko, Buea"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sapphire-deep/92 via-sapphire/72 to-sapphire/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-sapphire-deep via-sapphire-deep/30 to-sapphire-deep/40" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            {/* Rating & Location Badge */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-gold/40 bg-sapphire-deep/75 px-4 py-1.5 text-xs font-medium text-cream backdrop-blur-md">
              <span className="inline-flex items-center gap-1 font-semibold text-gold-light">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                {HOTEL_INFO.rating}★
              </span>
              <span className="text-cream/40">·</span>
              <span>{HOTEL_INFO.roomCount} Rooms</span>
              <span className="text-cream/40">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-gold-light" />
                Behind Molyko Stadium, Buea
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[4rem] lg:leading-[1.06]">
              Molyko&apos;s Premier Boutique Resort, Pool &amp;{" "}
              <span className="italic text-gold-light">Rooftop Sanctuary</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
              Unwind beneath the cool foothills of Mount Cameroon. Forty
              air-conditioned rooms with private balconies and memory-foam beds,
              an illuminated outdoor swimming pool, tranquil spa, and the iconic{" "}
              <strong className="font-semibold text-white">
                Blue Empire Rooftop
              </strong>{" "}
              lounge.
            </p>

            {/* Book Direct Value Banner */}
            <div className="mt-7 rounded-sm border border-gold/35 bg-sapphire-deep/78 p-4 backdrop-blur-md sm:px-5 sm:py-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-gold text-sapphire-deep">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-light">
                      Book Direct &amp; Save vs. Booking Platforms
                    </p>
                    <p className="text-xs text-cream/80">
                      Guaranteed direct XAF rates from 40,000 XAF · Instant
                      front-desk confirmation · Free Wi-Fi &amp; self-parking
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                  0% Platform Fees
                </span>
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => handleQuickReserve("room")}
                className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-sapphire-deep shadow-[0_12px_30px_rgba(198,155,75,0.3)] transition-all hover:bg-gold-light"
              >
                <BedDouble className="h-4 w-4" />
                Book a Room
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => handleQuickReserve("rooftop")}
                className="inline-flex items-center justify-center gap-2.5 rounded-sm border border-cream/35 bg-sapphire/65 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-cream backdrop-blur-md transition-all hover:border-gold hover:bg-sapphire"
              >
                <Wine className="h-4 w-4 text-gold-light" />
                Reserve Rooftop Table
              </button>

              <a
                href={`tel:${HOTEL_INFO.primaryPhoneTel}`}
                className="inline-flex items-center justify-center gap-2 px-3 py-3 text-xs font-medium tracking-wide text-cream/85 transition-colors hover:text-gold-light"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                {HOTEL_INFO.primaryPhoneDisplay}
              </a>
            </div>
          </div>

          {/* Bottom Resort Quick-Facts Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-cream/15 pt-6 sm:grid-cols-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Direct Rooms From
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-white">
                40,000 XAF / night
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Front Desk
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-white">
                24-Hour Reception
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Rooftop &amp; Pool
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-white">
                Open Daily · Twilight Bar
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                Complimentary
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-white">
                Wi-Fi &amp; Self-Parking
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Resort Pillars Strip */}
      <section className="border-b border-sapphire/10 bg-alabaster py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {RESORT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-sm border border-sapphire/10 bg-white/80 p-4 shadow-[0_4px_16px_rgba(12,24,41,0.03)]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-sapphire text-gold">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-xs font-semibold tracking-wide text-sapphire">
                      {pillar.title}
                    </h2>
                    <p className="mt-1 text-[11px] leading-relaxed text-sapphire/65">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Rooms & Suites Showcase */}
      <RoomsShowcase
        selectedRoomName={selectedRoomName}
        onSelectRoom={handleSelectRoom}
      />

      {/* 4. Blue Empire Rooftop & Pool Experience */}
      <RooftopPoolSection
        selectedRooftopName={selectedRooftopName}
        onSelectRooftop={handleSelectRooftop}
      />

      {/* 5. Dual-Mode Reservation Engine */}
      <ReservationEngine
        bookingKind={bookingKind}
        onChangeBookingKind={setBookingKind}
        selectedRoomName={selectedRoomName}
        onChangeSelectedRoom={setSelectedRoomName}
        selectedRooftopName={selectedRooftopName}
        onChangeSelectedRooftop={setSelectedRooftopName}
        onTrackCreatedCode={handleTrackCreatedCode}
      />

      {/* 6. Live Reservation Status Tracker */}
      <BookingTracker externalCode={trackedCode} />

      {/* 7. Location, Directions & Group Inquiry */}
      <LocationAndInquiry />

      {/* 8. Footer */}
      <footer className="sapphire-editorial-bg border-t border-gold/25 text-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center rounded-sm border border-gold/70 bg-sapphire-deep">
                  <span className="font-display text-lg font-semibold text-gold">
                    BE
                  </span>
                </div>
                <div>
                  <p className="font-display text-xl font-semibold text-white">
                    Blue Empire Hotel
                  </p>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-light">
                    Boutique Resort · Molyko, Buea
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-xs leading-relaxed text-cream/70">
                3-Star Boutique Resort Hotel featuring ~40 air-conditioned rooms
                with memory-foam beds &amp; private balconies, outdoor swimming
                pool, spa services, daily manager&apos;s receptions, and Blue
                Empire Rooftop bar &amp; restaurant.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs text-cream/80">
                <Car className="h-4 w-4 text-gold" />
                Free Self-Parking · Free High-Speed Wi-Fi · 24-Hour Front Desk
              </div>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-cream/75">
                <li>
                  <a href="#rooms" className="hover:text-gold-light">
                    Rooms &amp; Direct XAF Rates
                  </a>
                </li>
                <li>
                  <a href="#rooftop" className="hover:text-gold-light">
                    Blue Empire Rooftop &amp; Pool
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="hover:text-gold-light">
                    Reserve Room or Table
                  </a>
                </li>
                <li>
                  <a href="#track" className="hover:text-gold-light">
                    Track Booking Status
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-gold-light">
                    Directions &amp; Group Inquiries
                  </a>
                </li>
                <li>
                  <Link href="/admin" className="text-gold-light hover:underline">
                    Hotel Management Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                Direct Reception &amp; Location
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-cream/80">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                  <span>
                    {HOTEL_INFO.addressLine1}, {HOTEL_INFO.addressLine2}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-gold" />
                  <a
                    href={`tel:${HOTEL_INFO.primaryPhoneTel}`}
                    className="font-semibold text-white hover:text-gold-light"
                  >
                    {HOTEL_INFO.primaryPhoneDisplay}
                  </a>
                  <span className="text-[10px] text-gold-light">
                    (WhatsApp)
                  </span>
                </li>
                <li className="pl-5 text-cream/65">
                  Secondary:{" "}
                  {HOTEL_INFO.secondaryPhones.map((p) => p.display).join(" / ")}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 text-[11px] text-cream/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Blue Empire Hotel, Molyko, Buea,
              Cameroon. All rights reserved.
            </p>
            <p>Direct Reservations · Zero OTA Commission</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={`${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
          "Hello Blue Empire Hotel Buea, I would like to book a room or reserve a rooftop table."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Blue Empire Hotel on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-[#167A51] px-4 py-3 text-xs font-semibold text-white shadow-[0_12px_32px_rgba(7,16,29,0.38)] transition-transform duration-200 hover:scale-[1.04] hover:bg-[#126443]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Reception</span>
      </a>
    </div>
  );
}
