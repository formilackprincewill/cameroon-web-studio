import {
  ArrowRight,
  Building2,
  MapPin,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import Link from "next/link";
import BookingSection from "@/components/BookingSection";
import BookingTracker from "@/components/BookingTracker";
import ConferenceInquirySection from "@/components/ConferenceInquirySection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Navbar from "@/components/Navbar";
import { HERO_HIGHLIGHTS, HOTEL_INFO } from "@/lib/hotel-data";

const HIGHLIGHT_ICONS = [
  ShieldCheck,
  Building2,
  UtensilsCrossed,
  Wifi,
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F1D33]">
      <Navbar />

      <main>
        {/* 1. Editorial Hotel Hero */}
        <section className="relative overflow-hidden bg-[#0F1D33] text-[#FAF9F6]">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Mondial Hotel Bamenda at Veterinary Junction, Mankon"
              className="h-full w-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F1D33] via-[#0F1D33]/85 to-[#0F1D33]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D33] via-transparent to-[#0F1D33]/35" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pb-24 lg:pt-28">
            <div className="max-w-3xl">
              {/* Veterinary Junction / Mankon Bamenda Badge */}
              <div className="inline-flex items-center gap-2 rounded-xs border border-[#C99A49]/50 bg-[#0F1D33]/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C99A49] backdrop-blur-xs">
                <MapPin className="h-3.5 w-3.5" />
                <span>Veterinary Junction · Mankon, Bamenda</span>
              </div>

              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.06] tracking-tight text-[#FAF9F6] sm:text-6xl lg:text-7xl">
                Executive Calm in the Heart of Mankon
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/85 sm:text-lg">
                Welcome to <strong className="font-semibold text-[#FAF9F6]">{HOTEL_INFO.fullName}</strong> —
                contemporary highland hospitality crafted for business leaders,
                NGO missions, and conferences in Cameroon&apos;s North West
                Region.
              </p>

              {/* Hero CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#book-direct"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-[#C99A49] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0F1D33] shadow-lg transition-all hover:bg-[#DFBA72]"
                >
                  Book Direct & Save
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#tracker"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#FAF9F6]/35 bg-[#0F1D33]/50 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6] backdrop-blur-xs transition-colors hover:border-[#C99A49] hover:text-[#C99A49]"
                >
                  Track Reservation
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAF9F6]/70">
                <span>{HOTEL_INFO.hours}</span>
                <span>·</span>
                <span>Check-in {HOTEL_INFO.checkInTime}</span>
                <span>·</span>
                <span>Check-out {HOTEL_INFO.checkOutTime}</span>
                <span>·</span>
                <span>Rates from 22,000 XAF / night</span>
              </div>
            </div>

            {/* 4 Key Property Highlights */}
            <div className="mt-14 grid gap-4 border-t border-[#FAF9F6]/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] ?? ShieldCheck;
                return (
                  <div
                    key={item.title}
                    className="rounded-sm border border-[#FAF9F6]/12 bg-[#0F1D33]/70 p-4 backdrop-blur-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-[#C99A49]" />
                      <h2 className="font-sans text-xs font-bold uppercase tracking-[0.1em] text-[#FAF9F6]">
                        {item.title}
                      </h2>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#FAF9F6]/70">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Rooms, Suites & Direct Booking Engine */}
        <BookingSection />

        {/* 3. Live Booking Tracker */}
        <BookingTracker />

        {/* 4. Conferences, NGO Delegations & Group Stays + Location */}
        <ConferenceInquirySection />
      </main>

      {/* 5. Clean Footer with /admin link */}
      <footer className="border-t border-[#0F1D33]/10 bg-[#0F1D33] text-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-semibold tracking-wide text-[#FAF9F6]">
                {HOTEL_INFO.fullName}
              </p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#FAF9F6]/70">
                {HOTEL_INFO.address}. Executive rooms, conference halls, and
                reliable 24/7 hospitality in the North West Region of Cameroon.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99A49]">
                24/7 Reception & Reservations
              </p>
              <div className="mt-3 flex flex-col gap-1.5 text-xs text-[#FAF9F6]/80">
                <a
                  href={HOTEL_INFO.phonePrimaryHref}
                  className="inline-flex items-center gap-2 hover:text-[#C99A49]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C99A49]" />
                  {HOTEL_INFO.phonePrimary}
                </a>
                <a
                  href={HOTEL_INFO.phoneSecondaryHref}
                  className="inline-flex items-center gap-2 hover:text-[#C99A49]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C99A49]" />
                  {HOTEL_INFO.phoneSecondary}
                </a>
                <p className="pt-1 text-[#FAF9F6]/60">
                  Check-in {HOTEL_INFO.checkInTime} · Check-out{" "}
                  {HOTEL_INFO.checkOutTime}
                </p>
              </div>
            </div>

            <div className="md:col-span-3 md:text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C99A49]">
                Quick Links
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#FAF9F6]/80">
                <li>
                  <a href="#rooms" className="hover:text-[#C99A49]">
                    Rooms & Suites
                  </a>
                </li>
                <li>
                  <a href="#tracker" className="hover:text-[#C99A49]">
                    Track Booking
                  </a>
                </li>
                <li>
                  <a href="#conferences" className="hover:text-[#C99A49]">
                    Conferences & Delegations
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#C99A49] hover:text-[#DFBA72]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Staff Admin Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#FAF9F6]/12 pt-6 text-[11px] text-[#FAF9F6]/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {HOTEL_INFO.fullName}. All rights
              reserved.
            </p>
            <p>Veterinary Junction, Mankon · Bamenda, Cameroon</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
