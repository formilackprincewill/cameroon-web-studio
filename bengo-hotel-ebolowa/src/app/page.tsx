import {
  ArrowRight,
  BedDouble,
  Clock,
  MapPin,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import { BookingSection } from "@/components/BookingSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { InquiryLocationSection } from "@/components/InquiryLocationSection";
import { LookupSection } from "@/components/LookupSection";
import { Navbar } from "@/components/Navbar";
import { HERO_HIGHLIGHTS, HOTEL_INFO } from "@/lib/hotel-data";

const HIGHLIGHT_ICONS = [BedDouble, UtensilsCrossed, ShieldCheck, MapPin];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      <main>
        {/* 1. Editorial Hero */}
        <section className="relative overflow-hidden bg-pine text-cream">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Bengo Hotel — Ebolowa, Carrefour Elat"
              className="h-full w-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-pine via-pine/85 to-pine/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-pine via-transparent to-pine/30" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-20 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/45 bg-pine/80 px-4 py-1.5 text-xs font-medium tracking-[0.18em] text-gold-light uppercase backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                <span>Carrefour Elat • Ebolowa, Région du Sud</span>
              </div>

              <h1 className="mt-6 font-editorial text-5xl leading-[1.06] font-semibold tracking-tight text-cream sm:text-6xl lg:text-7xl">
                L&apos;élégance équatoriale au cœur d&apos;Ebolowa.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
                Bienvenue au{" "}
                <strong className="font-semibold text-gold-light">
                  Bengo Hotel
                </strong>
                . Une adresse boutique calme et sécurisée au Carrefour Elat,
                pensée pour les cadres en mission, délégations officielles et
                voyageurs exigeants en quête de confort absolu dans la Région du
                Sud.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#reserver"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-gold px-7 py-4 text-xs font-semibold tracking-[0.18em] text-pine uppercase shadow-lg shadow-black/25 transition hover:bg-gold-light"
                >
                  <span>Réserver en Direct</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#suivi"
                  className="inline-flex items-center gap-2 rounded-sm border border-gold/45 bg-pine/60 px-6 py-4 text-xs font-semibold tracking-[0.16em] text-cream uppercase backdrop-blur-sm transition hover:border-gold hover:text-gold-light"
                >
                  Suivre ma Réservation
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-cream/75">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-gold" />
                  {HOTEL_INFO.hoursLabel}
                </span>
                <span>
                  Check-in {HOTEL_INFO.checkInTime} • Check-out{" "}
                  {HOTEL_INFO.checkOutTime}
                </span>
                <span className="font-medium text-gold-light">
                  {HOTEL_INFO.phonePrimary}
                </span>
              </div>
            </div>

            {/* 4 Key Highlights */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] ?? ShieldCheck;
                return (
                  <div
                    key={item.title}
                    className="rounded-sm border border-gold/25 bg-pine/75 p-5 backdrop-blur-md transition hover:border-gold/55"
                  >
                    <Icon className="h-5 w-5 text-gold" />
                    <h2 className="mt-3 font-editorial text-xl font-semibold text-cream">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-cream/70">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Rooms, Suites & Direct Booking Engine */}
        <BookingSection />

        {/* 3. Live Reservation Tracker */}
        <LookupSection />

        {/* 4. Seminars, Official Missions & Carrefour Elat Location */}
        <InquiryLocationSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
