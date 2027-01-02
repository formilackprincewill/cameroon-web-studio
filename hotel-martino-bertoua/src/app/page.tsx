import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Briefcase,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import BookingSection from "@/components/BookingSection";
import ReservationTracker from "@/components/ReservationTracker";
import CorporateInquirySection from "@/components/CorporateInquirySection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { HOTEL_INFO } from "@/lib/hotel-data";

const HERO_HIGHLIGHTS = [
  {
    icon: BedDouble,
    title: "Chambres & Suites Climatisées",
    subtitle: "Dès 25 000 FCFA / nuit",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant & Bar 24h/24",
    subtitle: "Cuisine camerounaise & internationale",
  },
  {
    icon: Briefcase,
    title: "Salle de Réunion VIP",
    subtitle: "Séminaires & missions sur réservation",
  },
  {
    icon: Wifi,
    title: "Wi-Fi Haut Débit & Parking Sécurisé",
    subtitle: "Gardiennage 24h/24 sur la N10",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      <main>
        {/* Editorial Hotel Hero */}
        <section className="relative overflow-hidden bg-emerald-deep text-cream">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Hôtel Martino à Bertoua, Quartier Koume-Bonis"
              className="h-full w-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-deep/95 via-emerald-deep/75 to-emerald-deep/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-transparent to-emerald-deep/40" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8 lg:pt-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-emerald-deep/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5" />
                <span>Koume-Bonis · Route Nationale N10 · Bertoua</span>
              </div>

              <h1 className="font-serif-display mt-6 text-4xl leading-[1.1] font-semibold tracking-tight text-cream sm:text-5xl lg:text-6xl">
                L&apos;Hospitalité Exécutive au Cœur de la{" "}
                <span className="text-gold italic">Région de l&apos;Est</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
                Bienvenue à l&apos;<strong>Hôtel Martino</strong>. À quelques
                minutes du centre de Bertoua, profitez d&apos;un sanctuaire
                calme et sécurisé alliant chambres et suites climatisées,
                restaurant-bar ouvert 24h/24 et salle de réunion VIP pour vos
                séjours d&apos;affaires et délégations officielles.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#reservation"
                  className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-emerald-deep shadow-lg shadow-black/20 transition-colors hover:bg-gold-dark hover:text-cream"
                >
                  <span>Réserver en Direct</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#chambres"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-cream/35 bg-emerald-deep/50 px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-cream backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
                >
                  <span>Découvrir Nos Chambres</span>
                </a>
              </div>
            </div>

            {/* Highlight Bar */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-sm border border-gold/25 bg-emerald-deep/75 p-4 backdrop-blur-md"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-gold/15 text-gold">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-cream">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-cream/70">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Rooms, Suites & Direct Booking Engine */}
        <BookingSection />

        {/* Live Reservation Tracker */}
        <ReservationTracker />

        {/* Corporate Inquiries & Location */}
        <CorporateInquirySection />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-gold/25 bg-emerald-deep text-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/60 bg-emerald-forest text-gold">
                  <span className="font-serif-display text-lg font-semibold">
                    HM
                  </span>
                </div>
                <div>
                  <p className="font-serif-display text-xl font-semibold text-cream">
                    {HOTEL_INFO.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                    Bertoua · Région de l&apos;Est
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/75">
                Adresse de référence à Koume-Bonis sur la Route Nationale N10
                pour les séjours exécutifs, missions institutionnelles et
                détente haut de gamme à Bertoua.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Coordonnées &amp; Accès
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{HOTEL_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={HOTEL_INFO.phonePrimaryHref}
                    className="hover:text-gold"
                  >
                    {HOTEL_INFO.phonePrimary}
                  </a>
                  <span className="text-cream/40">/</span>
                  <a
                    href={HOTEL_INFO.phoneSecondaryHref}
                    className="hover:text-gold"
                  >
                    {HOTEL_INFO.phoneSecondary}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                  <span>{HOTEL_INFO.hours}</span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Navigation
              </p>
              <ul className="mt-4 space-y-2 text-sm text-cream/80">
                <li>
                  <a href="#chambres" className="hover:text-gold">
                    Chambres &amp; Suites
                  </a>
                </li>
                <li>
                  <a href="#reservation" className="hover:text-gold">
                    Réservation Directe
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-gold">
                    Suivi de Réservation
                  </a>
                </li>
                <li>
                  <a href="#seminaires" className="hover:text-gold">
                    Séminaires &amp; Groupes
                  </a>
                </li>
                <li className="pt-2">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold hover:text-cream"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Portail Direction / Staff</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {HOTEL_INFO.name} — Bertoua, Cameroun.
              Tous droits réservés.
            </p>
            <p>Réception 24h/24 · Koume-Bonis, Route Nationale N10</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
