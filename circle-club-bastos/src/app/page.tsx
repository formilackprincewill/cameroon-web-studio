import Link from "next/link";
import {
  ArrowDownRight,
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  Music,
  Phone,
  ShieldCheck,
  Sparkles,
  Wine,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONES,
  HERO_HIGHLIGHTS,
  WHATSAPP_BASE_URL,
  buildWhatsAppLink,
} from "@/lib/catalog";
import { MenuAndBooking } from "@/components/MenuAndBooking";
import { ReservationTracker } from "@/components/ReservationTracker";
import { PrivatisationSection } from "@/components/PrivatisationSection";

const HIGHLIGHT_ICONS = [Sparkles, Flame, Wine, Music] as const;

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#0A0D14] text-[#F9F6F0]">
      {/* Sticky Velvet Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E5A93B]/15 bg-[#0A0D14]/85 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5A93B]/50 bg-[#151A24] font-display text-lg font-bold text-[#E5A93B]">
              CC
            </span>
            <div>
              <span className="font-display block text-xl font-semibold tracking-wide text-[#F9F6F0]">
                Circle Club
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E5A93B]">
                Bastos · Yaoundé
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium uppercase tracking-[0.18em] text-[#F9F6F0]/75 md:flex">
            <a href="#carte-vip" className="transition hover:text-[#E5A93B]">
              Carte &amp; VIP
            </a>
            <a href="#reserver" className="transition hover:text-[#E5A93B]">
              Réserver
            </a>
            <a href="#suivi" className="transition hover:text-[#E5A93B]">
              Suivi
            </a>
            <a href="#privatisation" className="transition hover:text-[#E5A93B]">
              Privatisation
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${BUSINESS_PHONES[0].replace(/\s+/g, "")}`}
              className="hidden items-center gap-1.5 text-xs font-medium text-[#F9F6F0]/80 transition hover:text-[#E5A93B] lg:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#E5A93B]" />
              {BUSINESS_PHONES[0]}
            </a>
            <a
              href="#reserver"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E5A93B] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0A0D14] transition hover:bg-[#eeb955]"
            >
              Réserver
            </a>
          </div>
        </div>
      </header>

      {/* Section 1: Editorial Rooftop Hero */}
      <section id="top" className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/hero.jpg"
            alt="Rooftop panoramique du Circle Club Bastos à Yaoundé"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0D14]/80 via-[#0A0D14]/70 to-[#0A0D14]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0D14]/90 via-[#0A0D14]/45 to-transparent" />
          <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#E5A93B]/15 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E5A93B]/35 bg-[#0A0D14]/75 px-4 py-1.5 text-xs font-medium text-[#F9F6F0] backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-[#E5A93B]" />
              <span>Quartier Bastos · Derrière le Laboratoire Meka</span>
            </div>

            <h1 className="font-display mt-6 text-5xl font-semibold leading-[1.02] tracking-tight text-[#F9F6F0] sm:text-6xl lg:text-7xl">
              L&apos;art du rooftop{" "}
              <span className="italic text-[#E5A93B]">au crépuscule</span> de
              Bastos
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F9F6F0]/80 sm:text-lg">
              Surplombez Yaoundé dans une atmosphère velours et or : grillades
              braisées, cuisine afro-fusion, cocktails signature, cave à vins et
              soirées DJ exclusives jusqu&apos;à 02h00.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#reserver"
                className="inline-flex items-center gap-2 rounded-full bg-[#E5A93B] px-7 py-3.5 text-sm font-bold text-[#0A0D14] shadow-xl shadow-[#E5A93B]/25 transition hover:bg-[#eeb955]"
              >
                Réserver une Table Rooftop
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#carte-vip"
                className="inline-flex items-center gap-2 rounded-full border border-[#F9F6F0]/25 bg-[#151A24]/75 px-6 py-3.5 text-sm font-semibold text-[#F9F6F0] backdrop-blur transition hover:border-[#E5A93B]/60 hover:text-[#E5A93B]"
              >
                Découvrir la Carte &amp; Tables VIP
              </a>
            </div>

            <div className="mt-8 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-[#F9F6F0]/10 bg-[#0A0D14]/75 px-4 py-3 text-xs text-[#F9F6F0]/75 backdrop-blur">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#E5A93B]" />
                {BUSINESS_HOURS}
              </span>
              <span className="hidden h-3 w-px bg-[#F9F6F0]/20 sm:inline-block" />
              <span className="inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#E5A93B]" />
                {BUSINESS_PHONES.join(" / ")}
              </span>
            </div>
          </div>

          {/* 4 Editorial Highlights */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_HIGHLIGHTS.map((highlight, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx] ?? Sparkles;
              return (
                <div
                  key={highlight.title}
                  className="velvet-card rounded-2xl p-5 backdrop-blur"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5A93B]/30 bg-[#E5A93B]/10 text-[#E5A93B]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="font-display mt-4 text-xl font-semibold text-[#F9F6F0]">
                    {highlight.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F9F6F0]/65">
                    {highlight.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="gold-hairline h-px w-full" />

      {/* Section 2: Interactive Rooftop Menu & VIP Table Reservation */}
      <MenuAndBooking />

      {/* Section 3: Live Reservation Tracker */}
      <ReservationTracker />

      {/* Section 4: Privatisation Rooftop, Anniversaires & Corporate After-Work */}
      <PrivatisationSection />

      {/* Clean Footer with /admin link */}
      <footer className="border-t border-[#E5A93B]/15 bg-[#07090F] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="font-display text-2xl font-semibold text-[#F9F6F0]">
                {BUSINESS_NAME}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#F9F6F0]/60">
                Rooftop lounge panoramique, grillades afro-fusion, cocktails
                signature et tables VIP à Yaoundé.
              </p>
            </div>

            <div className="text-xs text-[#F9F6F0]/70">
              <p className="font-semibold uppercase tracking-[0.2em] text-[#E5A93B]">
                Adresse &amp; Horaires
              </p>
              <p className="mt-2">{BUSINESS_ADDRESS}</p>
              <p className="mt-1 text-[#F9F6F0]/55">{BUSINESS_HOURS}</p>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 md:items-end">
              <div className="flex flex-wrap gap-3 text-xs">
                <a
                  href={`tel:${BUSINESS_PHONES[0].replace(/\s+/g, "")}`}
                  className="text-[#F9F6F0]/80 hover:text-[#E5A93B]"
                >
                  {BUSINESS_PHONES[0]}
                </a>
                <span className="text-[#F9F6F0]/30">·</span>
                <a
                  href={`tel:${BUSINESS_PHONES[1].replace(/\s+/g, "")}`}
                  className="text-[#F9F6F0]/80 hover:text-[#E5A93B]"
                >
                  {BUSINESS_PHONES[1]}
                </a>
              </div>

              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F9F6F0]/15 bg-[#151A24] px-3.5 py-1.5 text-xs font-medium text-[#F9F6F0]/75 transition hover:border-[#E5A93B]/50 hover:text-[#E5A93B]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#E5A93B]" />
                Portail Équipe (/admin)
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F9F6F0]/10 pt-6 text-[11px] text-[#F9F6F0]/45">
            <p>© {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.</p>
            <p>Quartier Bastos · Yaoundé, Cameroun</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={buildWhatsAppLink(
          `Bonjour ${BUSINESS_NAME}, je souhaite réserver une table sur le rooftop à Bastos.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Circle Club Bastos sur WhatsApp"
        title={`WhatsApp ${WHATSAPP_BASE_URL}`}
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-500 px-4 py-3 text-xs font-bold text-[#0A0D14] shadow-2xl shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Rooftop</span>
      </a>
    </div>
  );
}
