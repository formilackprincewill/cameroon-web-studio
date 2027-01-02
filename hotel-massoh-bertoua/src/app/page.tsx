import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Car,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import { BookingSection } from "@/components/BookingSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { InquirySection } from "@/components/InquirySection";
import { LookupSection } from "@/components/LookupSection";
import { Navbar } from "@/components/Navbar";
import { HOTEL_HIGHLIGHTS, HOTEL_INFO } from "@/lib/hotel-data";

const HIGHLIGHT_ICONS = [BedDouble, UtensilsCrossed, Wifi, Car];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#132238]">
      <Navbar />

      <main>
        {/* HERO ÉDITORIAL */}
        <section className="relative overflow-hidden bg-[#132238] text-[#FAF8F4]">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Hotel Massoh — Bertoua, Quartier Nkolbikon"
              className="h-full w-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#132238]/95 via-[#132238]/80 to-[#132238]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#132238] via-transparent to-[#132238]/30" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/50 bg-[#132238]/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F] backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5" />
                <span>Quartier Nkolbikon · Bertoua · Région de l&apos;Est</span>
              </div>

              <h1 className="font-editorial mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-[#FAF8F4] sm:text-6xl lg:text-7xl">
                L&apos;élégance hôtelière au cœur de{" "}
                <span className="italic text-[#C59B5F]">Bertoua</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF8F4]/85 sm:text-lg">
                Bienvenue à <strong>{HOTEL_INFO.name}</strong>. Un cadre calme,
                sécurisé et chaleureux à Nkolbikon, conçu pour vos séjours
                d&apos;affaires, missions ONG, séminaires et escales familiales
                dans la capitale de l&apos;Est.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#reservation"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C59B5F] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#132238] shadow-xl transition-all hover:bg-[#FAF8F4]"
                >
                  <span>Réserver en Direct</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#chambres"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/35 bg-white/5 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] backdrop-blur-sm transition-all hover:border-[#C59B5F] hover:bg-white/10"
                >
                  Découvrir les Chambres
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAF8F4]/75">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#C59B5F]" />
                  {HOTEL_INFO.hours}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
                  Check-in {HOTEL_INFO.checkInTime} · Check-out{" "}
                  {HOTEL_INFO.checkOutTime}
                </span>
                <a
                  href={HOTEL_INFO.phonePrimaryHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#FAF8F4] hover:text-[#C59B5F]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
                  {HOTEL_INFO.phonePrimary}
                </a>
              </div>
            </div>

            {/* 4 Highlights */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HOTEL_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] ?? BedDouble;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/12 bg-[#132238]/75 p-5 backdrop-blur-md transition-colors hover:border-[#C59B5F]/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#C59B5F]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-editorial mt-3.5 text-xl font-semibold leading-snug text-[#FAF8F4]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#FAF8F4]/70">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CHAMBRES & MOTEUR DE RÉSERVATION DIRECTE */}
        <BookingSection />

        {/* SUIVI DE RÉSERVATION EN TEMPS RÉEL */}
        <LookupSection />

        {/* SÉMINAIRES, MISSIONS & LOCALISATION NKOLBIKON */}
        <InquirySection />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#132238]/10 bg-[#132238] text-[#FAF8F4]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B5F]/60 bg-[#FAF8F4]/5">
                  <span className="font-editorial text-lg font-semibold text-[#C59B5F]">
                    HM
                  </span>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-semibold leading-none">
                    {HOTEL_INFO.name}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#C59B5F]">
                    Hospitalité &amp; Confort Exécutif
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF8F4]/70">
                {HOTEL_INFO.address}. {HOTEL_INFO.hours}. Check-in{" "}
                {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
                Réception &amp; Réservations
              </p>
              <div className="mt-4 space-y-2 text-sm text-[#FAF8F4]/80">
                <p>
                  <a
                    href={HOTEL_INFO.phonePrimaryHref}
                    className="transition-colors hover:text-[#C59B5F]"
                  >
                    {HOTEL_INFO.phonePrimary}
                  </a>
                </p>
                <p>
                  <a
                    href={HOTEL_INFO.phoneSecondaryHref}
                    className="transition-colors hover:text-[#C59B5F]"
                  >
                    {HOTEL_INFO.phoneSecondary}
                  </a>
                </p>
                <p>
                  <a
                    href={HOTEL_INFO.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C59B5F] underline underline-offset-4 hover:text-[#FAF8F4]"
                  >
                    WhatsApp Direct Réception
                  </a>
                </p>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
                Accès Rapide
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#FAF8F4]/80">
                <li>
                  <a href="#chambres" className="hover:text-[#C59B5F]">
                    Chambres &amp; Suites
                  </a>
                </li>
                <li>
                  <a href="#reservation" className="hover:text-[#C59B5F]">
                    Réserver en Direct
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-[#C59B5F]">
                    Suivi de Réservation
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 font-medium text-[#C59B5F] hover:text-[#FAF8F4]"
                  >
                    Portail Staff &amp; Réception →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#FAF8F4]/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {HOTEL_INFO.name}. Tous droits
              réservés.
            </p>
            <Link
              href="/admin"
              className="transition-colors hover:text-[#C59B5F]"
            >
              Espace Direction (/admin)
            </Link>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
