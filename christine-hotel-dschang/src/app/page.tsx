import Link from "next/link";
import {
  ArrowRight,
  Clock,
  GraduationCap,
  MapPin,
  Mountain,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import { BookingSection } from "@/components/BookingSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { InquirySection } from "@/components/InquirySection";
import { ReservationTracker } from "@/components/ReservationTracker";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_SHORT_NAME,
  HERO_HIGHLIGHTS,
  buildWhatsAppUrl,
} from "@/lib/hotel-data";

const HIGHLIGHT_ICONS = [
  Mountain,
  GraduationCap,
  UtensilsCrossed,
  ShieldCheck,
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F5] text-[#14213D]">
      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 bg-[#F9F8F5]/92 backdrop-blur-md border-b border-[#14213D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-xl bg-[#14213D] text-[#DFC394] flex items-center justify-center font-display text-xl font-semibold border border-[#C59B5F]/40">
              CH
            </div>
            <div>
              <p className="font-display text-xl font-semibold leading-none text-[#14213D]">
                {BUSINESS_SHORT_NAME}
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#9A3412] font-semibold mt-0.5">
                Dschang · Foto-Fialah
              </p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#14213D]/80">
            <a
              href="#chambres"
              className="hover:text-[#9A3412] transition-colors"
            >
              Chambres & Tarifs
            </a>
            <a
              href="#suivi"
              className="hover:text-[#9A3412] transition-colors"
            >
              Suivre une Réservation
            </a>
            <a
              href="#groupes-contact"
              className="hover:text-[#9A3412] transition-colors"
            >
              Colloques & Accès
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D] hover:text-[#9A3412] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#9A3412]" />
              {BUSINESS_PHONE_DISPLAY}
            </a>
            <a
              href="#chambres"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#9A3412] hover:bg-[#7C280C] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 transition-colors shadow-sm"
            >
              Réserver
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Section 1: Editorial Highlands Hero */}
        <section className="relative overflow-hidden bg-[#14213D] text-[#F9F8F5]">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Christine Hôtel — Dschang, quartier Foto-Fialah"
              className="h-full w-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#14213D] via-[#14213D]/85 to-[#14213D]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#14213D] via-transparent to-[#14213D]/30" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
            <div className="max-w-3xl">
              {/* Location Badge */}
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-[#C59B5F]/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#DFC394]">
                <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                Quartier Foto-Fialah · Proche Centre Climatique Dschang
              </div>

              <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.03] tracking-tight">
                L&apos;élégance paisible des{" "}
                <span className="italic text-[#DFC394]">Hauts-Plateaux</span> de
                Dschang.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
                Bienvenue à{" "}
                <strong className="font-semibold text-white">
                  {BUSINESS_NAME}
                </strong>
                . Entre brise fraîche de la Menoua, proximité de l&apos;Université de
                Dschang et hospitalité chaleureuse de l&apos;Ouest, profitez d&apos;un
                séjour reposant pour vos missions, colloques ou retrouvailles
                familiales.
              </p>

              {/* Primary CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#chambres"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#9A3412] hover:bg-[#7C280C] text-white font-semibold px-7 py-4 text-sm tracking-wide transition-colors shadow-xl"
                >
                  Réserver votre Séjour
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#suivi"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/25 text-white font-semibold px-6 py-4 text-sm transition-colors"
                >
                  Suivre une Réservation
                </a>
              </div>

              {/* Reception bar */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#C59B5F]" />
                  {BUSINESS_HOURS}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
                  {BUSINESS_PHONE_DISPLAY}
                </span>
              </div>
            </div>

            {/* 4 Highlands Highlights */}
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {HERO_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] ?? Mountain;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#0E182E]/75 backdrop-blur-md border border-[#C59B5F]/25 p-5 hover:border-[#C59B5F]/60 transition-colors"
                  >
                    <div className="h-10 w-10 rounded-xl bg-[#C59B5F]/15 border border-[#C59B5F]/35 flex items-center justify-center text-[#DFC394] mb-3.5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-xl font-semibold text-white leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs text-white/70 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 2: Rooms, Suites & Direct Booking Engine */}
        <BookingSection />

        {/* Section 3: Live Reservation Tracker */}
        <ReservationTracker />

        {/* Section 4: Inquiries & Foto-Fialah Location */}
        <InquirySection />
      </main>

      {/* Section 5: Clean Footer with /admin link */}
      <footer className="bg-[#0E182E] text-[#F9F8F5] border-t border-[#C59B5F]/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#14213D] text-[#DFC394] flex items-center justify-center font-display text-xl font-semibold border border-[#C59B5F]/40">
                  CH
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-white leading-none">
                    {BUSINESS_NAME}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#DFC394] mt-1">
                    Hauts-Plateaux de l&apos;Ouest · Cameroun
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-md">
                {BUSINESS_ADDRESS}. Votre adresse de référence à Dschang pour un
                séjour calme, confortable et authentique.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#DFC394]">
                Navigation
              </p>
              <ul className="space-y-2 text-white/75">
                <li>
                  <a
                    href="#chambres"
                    className="hover:text-white transition-colors"
                  >
                    Chambres & Suites
                  </a>
                </li>
                <li>
                  <a
                    href="#suivi"
                    className="hover:text-white transition-colors"
                  >
                    Suivre une Réservation
                  </a>
                </li>
                <li>
                  <a
                    href="#groupes-contact"
                    className="hover:text-white transition-colors"
                  >
                    Colloques & Cérémonies
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="text-[#DFC394] hover:underline"
                  >
                    Portail Équipe (/admin)
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#DFC394]">
                Réception 24h/24
              </p>
              <p className="text-white/80">{BUSINESS_HOURS}</p>
              <p className="text-white font-semibold">{BUSINESS_PHONE_DISPLAY}</p>
              <a
                href={buildWhatsAppUrl(
                  `Bonjour ${BUSINESS_NAME}, je souhaite réserver une chambre.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold uppercase tracking-wider text-[#DFC394] hover:underline pt-1"
              >
                Écrire sur WhatsApp →
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
            </p>
            <Link
              href="/admin"
              className="hover:text-[#DFC394] transition-colors"
            >
              Accès Direction & Réception
            </Link>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
