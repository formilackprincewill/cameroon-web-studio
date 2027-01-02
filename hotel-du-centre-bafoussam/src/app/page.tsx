import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Clock,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Wifi,
} from "lucide-react";
import BookingSection from "@/components/BookingSection";
import InquirySection from "@/components/InquirySection";
import LookupSection from "@/components/LookupSection";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
  BUSINESS_SHORT_NAME,
  buildWhatsAppUrl,
} from "@/lib/hotel-data";

const HERO_HIGHLIGHTS = [
  {
    icon: MapPin,
    title: "Emplacement Central Carrefour Total",
    description:
      "Au cœur battant de Bafoussam, à proximité immédiate des banques, administrations et commerces.",
  },
  {
    icon: BedDouble,
    title: "Chambres Calmes & Équipées",
    description:
      "Literie de qualité supérieure, eau chaude 24h/24, climatisation et insonorisation soignée.",
  },
  {
    icon: Wifi,
    title: "Wi-Fi & Espace Affaires",
    description:
      "Connexion Fibre haut débit et bureaux ergonomiques dédiés aux professionnels en mission.",
  },
  {
    icon: Compass,
    title: "Accès Direct Chefferies & Route de Dschang/Foumban",
    description:
      "Point de départ idéal vers les chefferies bamiléké, Bandjoun, Dschang et le Royaume Bamoun.",
  },
];

export default function HomePage() {
  const generalWhatsApp = buildWhatsAppUrl(
    `Bonjour ${BUSINESS_NAME}, je souhaite réserver une chambre ou obtenir des informations.`
  );

  return (
    <div className="min-h-screen bg-[#F9F8F5] text-[#10213A]">
      {/* Top Info Strip */}
      <div className="bg-[#0B172A] text-xs text-white/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
              Carrefour Total, Centre-Ville · Bafoussam
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#C59B5F]" />
              {BUSINESS_HOURS}
            </span>
          </div>
          <a
            href={`tel:${BUSINESS_PHONE_E164}`}
            className="inline-flex items-center gap-1.5 font-semibold text-[#DFBE8C] hover:text-white"
          >
            <Phone className="h-3.5 w-3.5" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#10213A]/10 bg-[#F9F8F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10213A] font-serif text-lg font-bold text-[#C59B5F] shadow-sm">
              HC
            </div>
            <div>
              <p className="font-serif text-lg font-semibold leading-tight text-[#10213A]">
                {BUSINESS_SHORT_NAME}
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7F1D1D]">
                Bafoussam · Ouest
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#10213A]/85 md:flex">
            <a href="#chambres" className="transition hover:text-[#7F1D1D]">
              Chambres
            </a>
            <a
              href="#moteur-reservation"
              className="transition hover:text-[#7F1D1D]"
            >
              Réserver
            </a>
            <a
              href="#suivi-reservation"
              className="transition hover:text-[#7F1D1D]"
            >
              Suivi Réservation
            </a>
            <a
              href="#groupes-affaires"
              className="transition hover:text-[#7F1D1D]"
            >
              Groupes &amp; Affaires
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#moteur-reservation"
              className="inline-flex items-center gap-2 rounded-xl bg-[#7F1D1D] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#631515] sm:text-sm"
            >
              Réserver
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Editorial Highlands Hero */}
        <section className="relative overflow-hidden bg-[#10213A]">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Hôtel du Centre — Bafoussam, Carrefour Total"
              className="h-full w-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B172A]/95 via-[#10213A]/85 to-[#10213A]/55" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/45 bg-[#10213A]/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#DFBE8C] backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                Centre-Ville · Carrefour Total, Bafoussam
              </span>

              <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                L&apos;élégance d&apos;affaires au cœur des hauts plateaux de
                l&apos;Ouest
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                À l&apos;Immeuble Hôtel du Centre, au Carrefour Total de
                Bafoussam, profitez d&apos;un accueil discret 24h/24, de
                chambres calmes parfaitement équipées et d&apos;un accès direct
                aux pôles économiques et culturels de la Région de l&apos;Ouest.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#moteur-reservation"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#7F1D1D] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-black/25 transition hover:bg-[#631515]"
                >
                  Réserver votre Chambre
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#suivi-reservation"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  Suivre ma Réservation
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/75">
                <span>Dès 18 000 FCFA / nuit</span>
                <span className="text-[#C59B5F]">•</span>
                <span>Check-in 13h00 · Check-out 12h00</span>
                <span className="text-[#C59B5F]">•</span>
                <span>Réception 24h/24, 7j/7</span>
              </div>
            </div>

            {/* 4 Required Hero Highlights */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/12 bg-[#0B172A]/70 p-5 backdrop-blur-md"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#DFBE8C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-serif text-lg font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-white/75">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Rooms & Direct Booking Engine */}
        <BookingSection />

        {/* Live Reservation Tracker */}
        <LookupSection />

        {/* Business, Groups & West Region Ceremonies + Carrefour Total Location Card */}
        <InquirySection />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#10213A]/12 bg-[#0B172A] text-white/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C59B5F] font-serif text-lg font-bold text-[#10213A]">
                  HC
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-white">
                    {BUSINESS_NAME}
                  </p>
                  <p className="text-xs text-[#DFBE8C]">
                    Hôtellerie d&apos;Affaires · Région de l&apos;Ouest
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                Votre adresse de référence au Carrefour Total de Bafoussam pour
                séjours professionnels, haltes familiales et cérémonies de
                l&apos;Ouest.
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
                Coordonnées
              </p>
              <p className="text-white/80">{BUSINESS_ADDRESS}</p>
              <p className="text-white/70">{BUSINESS_HOURS}</p>
              <p>
                <a
                  href={`tel:${BUSINESS_PHONE_E164}`}
                  className="font-semibold text-[#DFBE8C] hover:underline"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </p>
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
                Accès Rapides
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#chambres" className="hover:text-white">
                    Nos Chambres &amp; Suites
                  </a>
                </li>
                <li>
                  <a href="#moteur-reservation" className="hover:text-white">
                    Réservation Directe
                  </a>
                </li>
                <li>
                  <a href="#suivi-reservation" className="hover:text-white">
                    Suivi de Réservation
                  </a>
                </li>
                <li>
                  <a href="#groupes-affaires" className="hover:text-white">
                    Groupes &amp; Cérémonies
                  </a>
                </li>
                <li className="pt-1">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBE8C] hover:text-white"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    Portail Staff / Réception (/admin)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="brass-divider my-8" />

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-white/55">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits
              réservés.
            </p>
            <Link
              href="/admin"
              className="underline-offset-4 hover:text-white hover:underline"
            >
              Espace Direction &amp; Réception
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={generalWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter l'Hôtel du Centre Bafoussam sur WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1F7A4D] px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-black/25 transition hover:scale-105 hover:bg-[#19633E]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Réception</span>
      </a>
    </div>
  );
}
