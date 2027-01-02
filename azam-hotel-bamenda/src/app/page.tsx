import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Users,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import BookingSection from "@/components/BookingSection";
import BookingTracker from "@/components/BookingTracker";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import MissionsInquirySection from "@/components/MissionsInquirySection";
import Navbar from "@/components/Navbar";
import { HOTEL_INFO } from "@/lib/hotel-data";

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "24/7 Front Desk & Secure Parking",
    detail: "Gated compound security and attentive reception day & night.",
  },
  {
    icon: Zap,
    title: "Backup Power & High-Speed Wi-Fi",
    detail: "Uninterrupted generator power and reliable connectivity.",
  },
  {
    icon: UtensilsCrossed,
    title: "On-Site Restaurant & Bar",
    detail: "Highland Cameroonian specialties, buffet breakfast & lounge.",
  },
  {
    icon: Users,
    title: "Conference & NGO Mission Hosting",
    detail: "Briefing rooms, group room blocks, and institutional invoicing.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Navbar />

      <main>
        {/* Editorial Hero */}
        <section className="relative overflow-hidden bg-emerald-deep text-ivory">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Azam Hotel Bamenda exterior and highland hospitality"
              className="h-full w-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-deep via-emerald-deep/85 to-emerald-deep/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-transparent to-emerald-deep/40" />
          </div>

          <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-emerald-deep/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-light backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                <span>Hospital Roundabout / Ghana Street · Bamenda</span>
              </div>

              <h1 className="mt-6 font-editorial text-5xl font-semibold leading-[1.05] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
                Grassfields Heritage &amp;{" "}
                <span className="italic text-gold-light">Timeless Calm</span> in
                the Heart of Bamenda.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
                Welcome to <strong className="text-ivory">Azam Hotel</strong> —
                a refined highland sanctuary steps from Hospital Roundabout and
                Ghana Street. Designed for executive travellers, NGO missions,
                conferences, and families seeking dependable comfort in Cameroon’s
                North West Region.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#book-direct"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-emerald-deep shadow-lg shadow-black/20 transition hover:bg-gold-light"
                >
                  <span>Book Direct &amp; Save</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#rooms"
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/30 bg-ivory/10 px-6 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition hover:bg-ivory/20"
                >
                  Explore Rooms &amp; Suites
                </a>
                <a
                  href="#track"
                  className="text-sm font-medium text-gold-light underline decoration-gold/50 underline-offset-4 transition hover:text-ivory"
                >
                  Track an Existing Booking
                </a>
              </div>
            </div>

            {/* 4 Key Highlights */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-ivory/15 bg-emerald-deep/75 p-5 backdrop-blur-md"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold-light">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-3.5 text-sm font-semibold text-ivory">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-ivory/70">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Heritage & Hospitality Strip */}
        <section className="border-b border-emerald-deep/10 bg-ivory-soft py-10">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 text-sm sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
                Direct Reception Desk · No Middleman Fees
              </p>
              <p className="mt-1 font-editorial text-2xl font-semibold text-emerald-deep">
                Transparent XAF Rates from 22,000 XAF / Night
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-muted">
              <span>Check-in: {HOTEL_INFO.checkInTime}</span>
              <span>Check-out: {HOTEL_INFO.checkOutTime}</span>
              <span className="font-semibold text-emerald-deep">
                24/7 Line: {HOTEL_INFO.phonePrimary}
              </span>
            </div>
          </div>
        </section>

        {/* Rooms, Suites & Direct Booking Engine */}
        <BookingSection />

        {/* Live Booking Tracker */}
        <BookingTracker />

        {/* NGO Missions, Conferences & Group Stays */}
        <MissionsInquirySection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
