import Link from "next/link";
import {
  MapPin,
  Eye,
  Glasses,
  Sparkles,
  ShieldCheck,
  CalendarCheck,
  Search,
  Clock,
  Phone,
  Lock,
  Award,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import OpticalCatalogBooking from "@/components/OpticalCatalogBooking";
import OrderTracker from "@/components/OrderTracker";
import InsuranceInquirySection from "@/components/InsuranceInquirySection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONES,
} from "@/lib/catalog";

const HERO_HIGHLIGHTS = [
  {
    icon: Eye,
    title: "Examens Optiques & Vue Précise",
    subtitle: "Réfraction numérique & bilan complet",
  },
  {
    icon: Glasses,
    title: "Lunettes de Vue & Solaires UV400",
    subtitle: "Montures sélectionnées & verres traités",
  },
  {
    icon: Sparkles,
    title: "Lentilles de Contact & Adaptation",
    subtitle: "Essais personnalisés & suivi hygiène",
  },
  {
    icon: ShieldCheck,
    title: "Prise en Charge Assurances",
    subtitle: "AXA, Activa, Allianz, NSIA & mutuelles",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E1B4B]">
      <Navbar />

      <main>
        {/* Editorial Optical Hero */}
        <section className="relative overflow-hidden border-b border-[#1E1B4B]/10 bg-[#1E1B4B] text-white">
          {/* Background Hero Image with Crisp Clinical Indigo Overlay */}
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="SOS Vision Centre Optique & Médical à Bonamoussadi, Douala"
              className="h-full w-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E1B4B] via-[#1E1B4B]/90 to-[#1E1B4B]/65" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B4B] via-transparent to-transparent" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FEF3C7] backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                  <span>Carrefour Marché Bonamoussadi · Douala</span>
                </div>

                <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  La précision clinique au service de{" "}
                  <span className="italic text-[#93C5FD]">votre regard</span>.
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                  Bienvenue chez{" "}
                  <strong className="font-semibold text-white">
                    {BUSINESS_NAME}
                  </strong>
                  . De l&apos;examen de vue haute précision au montage sur
                  mesure de vos verres anti-reflet, progressifs ou solaires
                  UV400, nos opticiens diplômés veillent sur votre confort
                  visuel au quotidien.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#reservation"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/30 transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Réserver un Examen Optique</span>
                  </a>
                  <a
                    href="#suivi"
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                  >
                    <Search className="h-4 w-4 text-[#FEF3C7]" />
                    <span>Suivre mon Dossier</span>
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#D97706]" />
                    {BUSINESS_HOURS}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#D97706]" />
                    {BUSINESS_PHONES[0].display}
                  </span>
                </div>
              </div>

              {/* Editorial Clinical Card on Desktop */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <img
                      src="/images/hero.jpg"
                      alt="Cabinet optique et essayage de montures chez SOS Vision Bonamoussadi"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E1B4B]/95 via-[#1E1B4B]/60 to-transparent p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FEF3C7]">
                            Atelier &amp; Cabinet Optique
                          </p>
                          <p className="font-editorial text-lg font-semibold text-white">
                            Centrage Digital &amp; Ajustages Express
                          </p>
                        </div>
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D97706] text-white shadow-md">
                          <Award className="h-5 w-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Key Highlights */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition-colors hover:bg-white/15"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/30 text-[#93C5FD]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="font-sans text-sm font-semibold text-white">
                          {item.title}
                        </h2>
                        <p className="mt-0.5 text-xs text-white/70">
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

        {/* Interactive Optical Care Catalog + Online Booking */}
        <div className="optical-grid-bg">
          <OpticalCatalogBooking />
        </div>

        {/* Live Order & Appointment Tracker */}
        <OrderTracker />

        {/* Ordonnance, Insurance & Devis Form + Bonamoussadi Location */}
        <InsuranceInquirySection />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#1E1B4B]/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E1B4B] text-white">
                  <Eye className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-editorial text-lg font-semibold text-[#1E1B4B]">
                    SOS Vision
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                    Centre Optique &amp; Médical
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#1E1B4B]/70">
                Votre partenaire de santé visuelle à Bonamoussadi, Douala.
                Examens optiques rigoureux, verres certifiés et accompagnement
                personnalisé pour toute la famille.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E1B4B]/55">
                Coordonnées &amp; Horaires
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#1E1B4B]/80">
                <li>{BUSINESS_ADDRESS}</li>
                <li>{BUSINESS_HOURS}</li>
                <li className="pt-1 font-mono text-xs text-[#1E1B4B]">
                  {BUSINESS_PHONES.map((p) => p.display).join(" · ")}
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E1B4B]/55">
                Accès Rapides
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href="#prestations"
                    className="text-[#1E1B4B]/80 hover:text-[#2563EB]"
                  >
                    Prestations &amp; Tarifs FCFA
                  </a>
                </li>
                <li>
                  <a
                    href="#suivi"
                    className="text-[#1E1B4B]/80 hover:text-[#2563EB]"
                  >
                    Suivi de Dossier Optique
                  </a>
                </li>
                <li>
                  <a
                    href="#devis-assurance"
                    className="text-[#1E1B4B]/80 hover:text-[#2563EB]"
                  >
                    Ordonnance &amp; Assurances
                  </a>
                </li>
                <li className="pt-1">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1E1B4B] hover:text-[#2563EB]"
                  >
                    <Lock className="h-3.5 w-3.5 text-[#D97706]" />
                    <span>Espace Personnel (Admin)</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#1E1B4B]/10 pt-6 text-xs text-[#1E1B4B]/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits
              réservés.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 hover:text-[#2563EB]"
            >
              <Lock className="h-3 w-3" />
              <span>Portail Équipe Optique</span>
            </Link>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
