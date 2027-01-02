import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Flame,
  MapPin,
  Phone,
  ShieldCheck,
  Trees,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import MenuAndBooking from "@/components/MenuAndBooking";
import ReservationTracker from "@/components/ReservationTracker";
import EventsAndLocation from "@/components/EventsAndLocation";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_PRIMARY,
  BUSINESS_PHONE_SECONDARY,
  OPENING_HOURS,
} from "@/lib/catalog";

const HERO_HIGHLIGHTS = [
  {
    icon: Flame,
    title: "Grillades au Feu de Bois",
    subtitle: "Bars braisés & brochettes dès 12h00",
  },
  {
    icon: UtensilsCrossed,
    title: "Spécialités Africaines & Poulet DG",
    subtitle: "Ndolé Royal, Poulet DG & terroir",
  },
  {
    icon: Trees,
    title: "Cadre Convivial Allée en Bambou",
    subtitle: "Jardin ombragé & frais à Odza",
  },
  {
    icon: Wine,
    title: "Bar & Cocktails Frais",
    subtitle: "Bières glacées, vins & cocktails",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#131712] text-[#FAF7F2]">
      <Navbar />

      <main>
        {/* Editorial Grill & Garden Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Le Koumbou — Restaurant, Bar et Grillades sous l'Allée en Bambou à Odza, Yaoundé"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#131712]/95 via-[#131712]/78 to-[#131712]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131712] via-transparent to-[#131712]/40" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
            <div className="max-w-3xl">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#EAB308]/40 bg-[#131712]/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#EAB308] backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                <span>Petit Marché Odza · Allée en Bambou · Yaoundé</span>
              </div>

              <h1 className="font-display mt-6 text-5xl font-semibold leading-[1.04] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
                Le Koumbou —{" "}
                <span className="italic text-[#EAB308]">
                  Grillades au Feu de Bois
                </span>{" "}
                &amp; Table Camerounaise
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/82 sm:text-lg">
                À l&apos;ombre apaisante de l&apos;Allée en Bambou, savourez nos
                bars braisés à la braise vive, notre Poulet DG traditionnel,
                notre Ndolé Royal et nos cocktails glacés dans une atmosphère
                chaleureuse au cœur d&apos;Odza.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#reserver"
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D97706] to-[#EAB308] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#131712] shadow-xl shadow-[#D97706]/30 transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  Réserver une Table / Commander
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#carte"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 bg-[#131712]/65 px-6 py-4 text-sm font-semibold text-[#FAF7F2] backdrop-blur-md transition-colors hover:border-[#EAB308] hover:text-[#EAB308]"
                >
                  Découvrir la Carte
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAF7F2]/75">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#EAB308]" />
                  {OPENING_HOURS}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#EAB308]" />
                  {BUSINESS_PHONE_PRIMARY} / {BUSINESS_PHONE_SECONDARY}
                </span>
              </div>
            </div>

            {/* 4 Editorial Highlights */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#FAF7F2]/12 bg-[#1F241D]/80 p-5 backdrop-blur-md transition-colors hover:border-[#D97706]/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D97706]/15 text-[#EAB308]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-display mt-3.5 text-xl font-semibold text-[#FAF7F2]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#FAF7F2]/70">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Menu, Grillades & Table Reservation */}
        <MenuAndBooking />

        {/* Live Reservation / Order Tracker */}
        <ReservationTracker />

        {/* Privatisation, Anniversaires, Traiteur & Odza Location */}
        <EventsAndLocation />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#FAF7F2]/10 bg-[#0E110D] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <Flame className="h-5 w-5 text-[#EAB308]" />
                <span className="font-display text-2xl font-semibold text-[#FAF7F2]">
                  {BUSINESS_NAME}
                </span>
              </div>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[#FAF7F2]/60">
                {BUSINESS_ADDRESS}
              </p>
              <p className="mt-1 text-xs text-[#FAF7F2]/55">{OPENING_HOURS}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-[#FAF7F2]/70">
              <a href="#carte" className="hover:text-[#EAB308]">
                Carte &amp; Grillades
              </a>
              <a href="#reserver" className="hover:text-[#EAB308]">
                Réserver
              </a>
              <a href="#suivi" className="hover:text-[#EAB308]">
                Suivi Réservation
              </a>
              <a href="#privatisation" className="hover:text-[#EAB308]">
                Privatisation
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/15 bg-[#1F241D] px-3.5 py-1.5 font-medium text-[#FAF7F2]/85 transition-colors hover:border-[#EAB308] hover:text-[#EAB308]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#EAB308]" />
                Espace Équipe
              </Link>
            </div>
          </div>

          <div className="mt-8 border-t border-[#FAF7F2]/10 pt-6 text-center text-xs text-[#FAF7F2]/45 sm:text-left">
            © {new Date().getFullYear()} {BUSINESS_NAME} · Restaurant, Bar &amp;
            Grillades à Yaoundé, Cameroun. Tous droits réservés.
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
