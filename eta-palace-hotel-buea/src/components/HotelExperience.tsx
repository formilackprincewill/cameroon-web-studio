"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Building2,
  Car,
  Check,
  Compass,
  Globe,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Utensils,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import {
  CONFERENCE_CATALOG,
  formatXaf,
  HOTEL_PROFILE,
  ROOM_CATALOG,
  type BookingKind,
  type Language,
} from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import { PalaceCrest } from "./PalaceCrest";
import { BookingEngine } from "./BookingEngine";
import { ReservationTracker } from "./ReservationTracker";
import { CorporateInquiryForm } from "./CorporateInquiryForm";

const GUARANTEE_ICONS = [
  MapPin,
  Building2,
  Globe,
  Zap,
  Car,
  Utensils,
] as const;

export function HotelExperience() {
  const [lang, setLang] = useState<Language>("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingKind, setBookingKind] = useState<BookingKind>("room");
  const [selectedItemName, setSelectedItemName] = useState<string>(
    ROOM_CATALOG[1].name
  );
  const [trackedCode, setTrackedCode] = useState<string | null>(null);

  const t = getDictionary(lang);

  function scrollToSection(id: string) {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSelectRoom(name: string) {
    setBookingKind("room");
    setSelectedItemName(name);
    scrollToSection("book");
  }

  function handleSelectHall(name: string) {
    setBookingKind("conference");
    setSelectedItemName(name);
    scrollToSection("book");
  }

  function handleTrackFromSuccess(code: string) {
    setTrackedCode(code);
    scrollToSection("track");
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F2] text-[#1D1417]">
      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 bg-[#1D1417]/95 backdrop-blur-md border-b border-[#B68938]/25 text-[#F8F6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Crest */}
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <PalaceCrest size={42} variant="dark" />
            <div className="leading-tight">
              <p className="font-display text-lg sm:text-xl font-semibold tracking-wide text-[#F8F6F2] group-hover:text-[#D4AA5A] transition">
                Eta Palace Hotel
              </p>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4AA5A] font-semibold">
                EPH · Molyko, Buea
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-7 text-sm font-medium text-[#F8F6F2]/85"
          >
            <a href="#rooms" className="hover:text-[#D4AA5A] transition">
              {t.nav.rooms}
            </a>
            <a href="#hall" className="hover:text-[#D4AA5A] transition">
              {t.nav.hall}
            </a>
            <a href="#dining" className="hover:text-[#D4AA5A] transition">
              {t.nav.dining}
            </a>
            <a href="#book" className="hover:text-[#D4AA5A] transition">
              {t.nav.book}
            </a>
            <a href="#track" className="hover:text-[#D4AA5A] transition">
              {t.nav.track}
            </a>
            <a href="#contact" className="hover:text-[#D4AA5A] transition">
              {t.nav.contact}
            </a>
          </nav>

          {/* Actions: EN|FR Toggle, WhatsApp, Front Desk */}
          <div className="hidden md:flex items-center gap-3">
            <div
              className="inline-flex items-center rounded-full bg-white/10 p-1 border border-white/15"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wider transition cursor-pointer ${
                  lang === "en"
                    ? "bg-[#B68938] text-[#1D1417]"
                    : "text-[#F8F6F2]/75 hover:text-[#F8F6F2]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wider transition cursor-pointer ${
                  lang === "fr"
                    ? "bg-[#B68938] text-[#1D1417]"
                    : "text-[#F8F6F2]/75 hover:text-[#F8F6F2]"
                }`}
              >
                FR
              </button>
            </div>

            <a
              href={HOTEL_PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#8ff5b3] text-xs font-semibold transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {t.nav.whatsapp}
            </a>

            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#B68938]/15 hover:bg-[#B68938] border border-[#B68938]/50 text-[#D4AA5A] hover:text-[#1D1417] text-xs font-semibold transition"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.nav.frontDesk}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "fr" : "en")}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-bold text-[#D4AA5A] cursor-pointer"
            >
              {lang === "en" ? "FR" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="p-2 rounded-lg bg-white/10 text-[#F8F6F2] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-white/10 bg-[#1D1417] px-4 py-5 space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="#rooms"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-white/5 text-[#F8F6F2] font-medium"
              >
                {t.nav.rooms}
              </a>
              <a
                href="#hall"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-white/5 text-[#F8F6F2] font-medium"
              >
                {t.nav.hall}
              </a>
              <a
                href="#dining"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-white/5 text-[#F8F6F2] font-medium"
              >
                {t.nav.dining}
              </a>
              <a
                href="#book"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-white/5 text-[#F8F6F2] font-medium"
              >
                {t.nav.book}
              </a>
              <a
                href="#track"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-white/5 text-[#F8F6F2] font-medium"
              >
                {t.nav.track}
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg bg-white/5 text-[#F8F6F2] font-medium"
              >
                {t.nav.contact}
              </a>
            </div>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={HOTEL_PROFILE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#25D366] text-[#0b2514] font-semibold text-xs"
              >
                <MessageCircle className="w-4 h-4" />
                {t.nav.whatsapp}
              </a>
              <Link
                href="/admin"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#B68938] text-[#1D1417] font-semibold text-xs"
              >
                <ShieldCheck className="w-4 h-4" />
                {t.nav.frontDesk}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 1. Full-Bleed Editorial Hero */}
        <section className="relative min-h-[82vh] flex items-center bg-[#1D1417] text-[#F8F6F2] overflow-hidden">
          <img
            src="/images/hero-palace.jpg"
            alt="Eta Palace Hotel (EPH) Buea exterior and welcoming facade"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-50 scale-[1.01]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1D1417] via-[#1D1417]/82 to-[#1D1417]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D1417] via-transparent to-[#1D1417]/30" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
            <div className="max-w-3xl">
              {/* Strategic Transit Badge */}
              <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full bg-[#1D1417]/80 backdrop-blur-sm border border-[#B68938]/55 text-[#D4AA5A] text-xs font-semibold tracking-wide mb-6 shadow-lg">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>{t.hero.badge}</span>
              </div>

              <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F8F6F2]/75 mb-3">
                {t.hero.eyebrow}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-semibold tracking-tight leading-[1.08] text-[#F8F6F2]">
                {t.hero.titleLine1}{" "}
                <span className="italic text-[#D4AA5A]">
                  {t.hero.titleLine2}
                </span>{" "}
                {t.hero.titleLine3}
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#F8F6F2]/85 leading-relaxed max-w-2xl">
                {t.hero.subtitle}
              </p>

              {/* Rating + Verified Phones */}
              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#F8F6F2]/85">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 font-semibold text-[#D4AA5A]">
                  <Star className="w-3.5 h-3.5 fill-[#D4AA5A] text-[#D4AA5A]" />
                  {t.hero.ratingLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F8F6F2]/80">
                  <Phone className="w-3.5 h-3.5 text-[#D4AA5A]" />
                  {HOTEL_PROFILE.whatsappNumber}
                </span>
              </div>

              {/* Dual Primary CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleSelectRoom(ROOM_CATALOG[1].name)}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#B68938] hover:bg-[#c89a45] text-[#1D1417] font-bold text-sm sm:text-base shadow-xl transition cursor-pointer"
                >
                  <BedDouble className="w-5 h-5" />
                  {t.hero.ctaRoom}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectHall(CONFERENCE_CATALOG[1].name)}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-[#F8F6F2]/30 text-[#F8F6F2] font-semibold text-sm sm:text-base transition cursor-pointer"
                >
                  <Building2 className="w-5 h-5 text-[#D4AA5A]" />
                  {t.hero.ctaHall}
                </button>
              </div>
            </div>

            {/* Architectural Quick-Facts Bar */}
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl">
              {[
                { val: t.hero.metric1Value, lbl: t.hero.metric1Label },
                { val: t.hero.metric2Value, lbl: t.hero.metric2Label },
                { val: t.hero.metric3Value, lbl: t.hero.metric3Label },
                { val: t.hero.metric4Value, lbl: t.hero.metric4Label },
              ].map((m) => (
                <div
                  key={m.lbl}
                  className="rounded-xl bg-[#1D1417]/75 backdrop-blur-md border border-[#B68938]/30 px-5 py-4"
                >
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#D4AA5A]">
                    {m.val}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-[#F8F6F2]/75 mt-1">
                    {m.lbl}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Buea Business & Transit Guarantee Strip */}
        <section className="py-16 lg:py-20 bg-[#EFECE6] border-b border-[#1D1417]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#B68938] mb-2">
                {t.guarantees.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1D1417]">
                {t.guarantees.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.guarantees.items.map((item, idx) => {
                const Icon = GUARANTEE_ICONS[idx % GUARANTEE_ICONS.length];
                return (
                  <div
                    key={item.title}
                    className="bg-[#F8F6F2] rounded-2xl p-6 border border-[#1D1417]/10 hover:border-[#B68938]/55 transition shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#1D1417] text-[#D4AA5A] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#1D1417]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C5350] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Rooms & Presidential Suites Showcase */}
        <section id="rooms" className="py-20 lg:py-28 bg-[#F8F6F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#B68938] mb-3">
                  {t.rooms.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1D1417] tracking-tight">
                  {t.rooms.title}
                </h2>
                <p className="mt-4 text-base text-[#5C5350] leading-relaxed">
                  {t.rooms.subtitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#2E3B4E] bg-[#EFECE6] px-4 py-2.5 rounded-full border border-[#1D1417]/10">
                <Wifi className="w-4 h-4 text-[#B68938]" />
                AC · Satellite TV · Hot/Cold Bath · Wi-Fi
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {ROOM_CATALOG.map((room, idx) => {
                const isSelected =
                  bookingKind === "room" && selectedItemName === room.name;
                const isFlagship = room.id === "presidential-suite";
                const amenities =
                  lang === "fr" ? room.amenitiesFr : room.amenitiesEn;

                return (
                  <article
                    key={room.id}
                    className={`group rounded-2xl overflow-hidden bg-white border transition flex flex-col shadow-sm hover:shadow-xl ${
                      isFlagship
                        ? "md:col-span-2 lg:col-span-2 border-[#B68938]/55 ring-1 ring-[#B68938]/20"
                        : "border-[#1D1417]/10"
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden ${
                        isFlagship ? "h-64 sm:h-72" : "h-56"
                      }`}
                    >
                      <img
                        src={room.image}
                        alt={`${room.name} at Eta Palace Hotel Buea`}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1D1417]/80 via-[#1D1417]/15 to-transparent" />
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#1D1417]/85 text-[#D4AA5A] border border-[#B68938]/50 backdrop-blur-sm">
                          {lang === "fr" ? room.badgeFr : room.badgeEn}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#F8F6F2]">
                        <div>
                          <p className="text-[11px] uppercase tracking-widest text-[#F8F6F2]/75">
                            0{idx + 1} · {room.sizeLabel}
                          </p>
                          <h3 className="font-display text-2xl font-semibold">
                            {lang === "fr" ? room.nameFr : room.name}
                          </h3>
                        </div>
                        <div className="text-right">
                          <p className="font-display text-xl sm:text-2xl font-bold text-[#D4AA5A]">
                            {formatXaf(room.unitPriceXaf, lang)}
                          </p>
                          <p className="text-[11px] text-[#F8F6F2]/80">
                            {t.rooms.perNight}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-sm text-[#5C5350] leading-relaxed">
                          {lang === "fr" ? room.summaryFr : room.summaryEn}
                        </p>

                        <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {amenities.map((a) => (
                            <li
                              key={a}
                              className="flex items-center gap-2 text-xs text-[#2E3B4E] font-medium"
                            >
                              <Check className="w-3.5 h-3.5 text-[#B68938] shrink-0" />
                              <span>{a}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-[#1D1417]/10 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5350]">
                          <Users className="w-4 h-4 text-[#B68938]" />
                          {t.rooms.maxGuests} {room.maxGuests}{" "}
                          {t.rooms.guestsLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSelectRoom(room.name)}
                          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                            isSelected
                              ? "bg-[#B68938] text-[#1D1417]"
                              : "bg-[#1D1417] hover:bg-[#2E3B4E] text-[#F8F6F2]"
                          }`}
                        >
                          {isSelected
                            ? t.rooms.selectedLabel
                            : t.rooms.selectRoom}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. 250-Seat Multipurpose Conference & Wedding Hall Spotlight */}
        <section
          id="hall"
          className="relative py-20 lg:py-28 bg-[#1D1417] text-[#F8F6F2] imperial-grain overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AA5A] mb-3">
                  {t.hall.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F6F2] leading-tight">
                  {t.hall.title}
                </h2>
                <p className="mt-4 text-base text-[#F8F6F2]/75 leading-relaxed max-w-2xl">
                  {t.hall.subtitle}
                </p>

                <ul className="mt-7 space-y-3">
                  {t.hall.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-3 text-sm text-[#F8F6F2]/85"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#B68938]/20 border border-[#B68938]/60 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[#D4AA5A]" />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-[#B68938]/40 shadow-2xl">
                  <img
                    src="/images/hero-palace.jpg"
                    alt="Eta Palace Hotel 250-seat Conference and Wedding Banquet Venue in Buea"
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D1417] via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#D4AA5A] font-semibold">
                        EPH GRAND HALL
                      </p>
                      <p className="font-display text-2xl font-semibold text-[#F8F6F2]">
                        250+ Air-Conditioned Seats
                      </p>
                    </div>
                    <Sparkles className="w-7 h-7 text-[#D4AA5A]" />
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Verified Conference / Event Packages */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CONFERENCE_CATALOG.map((pkg) => {
                const isSelected =
                  bookingKind === "conference" &&
                  selectedItemName === pkg.name;
                const amenities =
                  lang === "fr" ? pkg.amenitiesFr : pkg.amenitiesEn;

                return (
                  <article
                    key={pkg.id}
                    className={`rounded-2xl p-6 sm:p-7 border flex flex-col justify-between transition ${
                      pkg.id === "grand-conference-hall"
                        ? "bg-white/[0.08] border-[#B68938]/70 shadow-2xl"
                        : "bg-white/[0.04] border-white/15 hover:border-[#B68938]/45"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#B68938]/20 text-[#D4AA5A] border border-[#B68938]/40">
                          {lang === "fr" ? pkg.badgeFr : pkg.badgeEn}
                        </span>
                        <span className="text-xs font-mono text-[#F8F6F2]/70">
                          {pkg.sizeLabel}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-semibold text-[#F8F6F2] leading-snug">
                        {lang === "fr" ? pkg.nameFr : pkg.name}
                      </h3>

                      <div className="mt-4 flex items-baseline gap-1.5">
                        <span className="font-display text-3xl font-bold text-[#D4AA5A]">
                          {formatXaf(pkg.unitPriceXaf, lang)}
                        </span>
                        <span className="text-xs text-[#F8F6F2]/65">
                          {t.hall.perDay}
                        </span>
                      </div>

                      <p className="mt-4 text-sm text-[#F8F6F2]/75 leading-relaxed">
                        {lang === "fr" ? pkg.summaryFr : pkg.summaryEn}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                        {amenities.map((a) => (
                          <li
                            key={a}
                            className="flex items-center gap-2.5 text-xs text-[#F8F6F2]/85"
                          >
                            <Check className="w-3.5 h-3.5 text-[#D4AA5A] shrink-0" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectHall(pkg.name)}
                      className={`mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-semibold text-sm transition cursor-pointer ${
                        isSelected
                          ? "bg-[#D4AA5A] text-[#1D1417]"
                          : "bg-[#B68938] hover:bg-[#c99b46] text-[#1D1417]"
                      }`}
                    >
                      {isSelected ? t.hall.selectedLabel : t.hall.bookHall}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Dining, Facilities & Hospitality Standards */}
        <section id="dining" className="py-20 bg-[#F8F6F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#B68938] mb-3">
                {t.dining.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1D1417]">
                {t.dining.title}
              </h2>
              <p className="mt-3 text-base text-[#5C5350] leading-relaxed">
                {t.dining.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
              {t.dining.cards.map((card, i) => (
                <div
                  key={card.title}
                  className="rounded-2xl bg-[#EFECE6] border border-[#1D1417]/10 p-7 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#B68938]">
                      0{i + 1} · {card.tag}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#1D1417] mt-3">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#5C5350] leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                  <div className="mt-6 h-px palace-hairline" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Dual-Mode Reservation Engine */}
        <BookingEngine
          lang={lang}
          selectedKind={bookingKind}
          selectedItemName={selectedItemName}
          onChangeKind={setBookingKind}
          onChangeSelection={setSelectedItemName}
          onTrackCode={handleTrackFromSuccess}
        />

        {/* 7. Live Reservation Tracker */}
        <ReservationTracker lang={lang} externalCode={trackedCode} />

        {/* 8. Location, Directions & Corporate Inquiry Form */}
        <section
          id="contact"
          className="py-20 lg:py-24 bg-[#EFECE6] border-t border-[#1D1417]/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#B68938] mb-3">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1D1417]">
                {t.contact.title}
              </h2>
              <p className="mt-3 text-base text-[#5C5350] leading-relaxed">
                {t.contact.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Verified Contact & Directions Card */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-[#1D1417] text-[#F8F6F2] rounded-2xl p-7 shadow-xl border border-[#B68938]/30 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#D4AA5A] shrink-0 mt-1" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#D4AA5A] font-semibold">
                        {lang === "fr" ? "Adresse Exacte" : "Exact Address"}
                      </p>
                      <p className="text-sm text-[#F8F6F2]/90 mt-1 leading-relaxed">
                        {lang === "fr"
                          ? HOTEL_PROFILE.addressFr
                          : HOTEL_PROFILE.addressEn}
                      </p>
                    </div>
                  </div>

                  <div className="h-px bg-white/10" />

                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 mt-1" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#F8F6F2]/60">
                          WhatsApp & Reservations
                        </p>
                        <a
                          href={HOTEL_PROFILE.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#D4AA5A] hover:underline"
                        >
                          {HOTEL_PROFILE.whatsappNumber}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#D4AA5A] shrink-0 mt-1" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#F8F6F2]/60">
                          {lang === "fr"
                            ? "Mobiles & Lignes Fixes"
                            : "Secondary Mobiles & Landlines"}
                        </p>
                        <p className="text-[#F8F6F2]/90 font-medium">
                          {HOTEL_PROFILE.secondaryMobiles.join(" / ")}
                        </p>
                        <p className="text-[#F8F6F2]/75 text-xs mt-0.5">
                          {HOTEL_PROFILE.landlines.join(" / ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#D4AA5A] shrink-0 mt-1" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-[#F8F6F2]/60">
                          Email
                        </p>
                        <a
                          href={`mailto:${HOTEL_PROFILE.email}`}
                          className="text-[#F8F6F2]/90 hover:text-[#D4AA5A] font-medium"
                        >
                          {HOTEL_PROFILE.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrival Directions */}
                <div className="bg-white rounded-2xl p-6 border border-[#1D1417]/10 shadow-sm">
                  <h3 className="font-display text-xl font-semibold text-[#1D1417] flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-[#B68938]" />
                    {t.contact.directionsTitle}
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-[#5C5350]">
                    {t.contact.directionsItems.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B68938] mt-2 shrink-0" />
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Corporate Inquiry Form */}
              <div className="lg:col-span-7">
                <CorporateInquiryForm lang={lang} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Dignified Imperial Footer */}
      <footer className="bg-[#1D1417] text-[#F8F6F2] border-t border-[#B68938]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <PalaceCrest size={40} variant="dark" />
              <div>
                <p className="font-display text-lg font-semibold">
                  Eta Palace Hotel
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4AA5A]">
                  Molyko · Mile 17 · Buea
                </p>
              </div>
            </div>
            <p className="text-xs text-[#F8F6F2]/70 leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AA5A] mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F8F6F2]/75">
              <li>
                <a href="#rooms" className="hover:text-[#D4AA5A] transition">
                  {t.nav.rooms}
                </a>
              </li>
              <li>
                <a href="#hall" className="hover:text-[#D4AA5A] transition">
                  {t.nav.hall}
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-[#D4AA5A] transition">
                  {t.nav.book}
                </a>
              </li>
              <li>
                <a href="#track" className="hover:text-[#D4AA5A] transition">
                  {t.nav.track}
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#D4AA5A] transition">
                  {t.nav.frontDesk} Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AA5A] mb-4">
              {t.footer.directLines}
            </h4>
            <ul className="space-y-2 text-xs text-[#F8F6F2]/80">
              <li>WhatsApp: {HOTEL_PROFILE.whatsappNumber}</li>
              <li>Mobile: {HOTEL_PROFILE.secondaryMobiles.join(" / ")}</li>
              <li>Tel: {HOTEL_PROFILE.landlines.join(" / ")}</li>
              <li>Email: {HOTEL_PROFILE.email}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AA5A] mb-4">
              {t.footer.hoursTitle}
            </h4>
            <p className="text-xs text-[#F8F6F2]/75 leading-relaxed">
              {t.footer.hoursBody}
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-[#F8F6F2]/55">
          © {new Date().getFullYear()} {t.footer.rights}
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={HOTEL_PROFILE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Reservations Eta Palace Hotel"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-[#0b2514] font-bold text-xs sm:text-sm shadow-2xl border border-white/40 transition"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp EPH</span>
      </a>
    </div>
  );
}
