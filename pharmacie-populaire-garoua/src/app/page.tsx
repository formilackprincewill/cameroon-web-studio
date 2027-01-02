import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Clock,
  FileCheck2,
  HeartHandshake,
  Lock,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import CatalogOrderSection from "@/components/CatalogOrderSection";
import OrderTrackerSection from "@/components/OrderTrackerSection";
import AvailabilityInquirySection from "@/components/AvailabilityInquirySection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  PHONE_LANDLINE,
  PHONE_MOBILE_2,
  PHONE_WHATSAPP,
} from "@/lib/catalog";

const HERO_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Médicaments Authentiques & Certifiés",
    detail: "Approvisionnement contrôlé & chaîne du froid rigoureuse",
  },
  {
    icon: FileCheck2,
    title: "Pré-Commande d'Ordonnances Express",
    detail: "Préparation anticipée et retrait rapide au comptoir",
  },
  {
    icon: Activity,
    title: "Prise de Tension & Glycémie",
    detail: "Dépistage et suivi tensionnel & diabète sur place",
  },
  {
    icon: HeartHandshake,
    title: "Parapharmacie & Santé Familiale",
    detail: "Mère & bébé, hydratation Sahel, premiers secours",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#0F241D]">
      <Navbar />

      <main>
        {/* Editorial Clinical Pharmacy Hero */}
        <section className="relative overflow-hidden border-b border-[#064E3B]/10 bg-[#043629] text-white">
          {/* Background Image with Refined Emerald Gradient Overlay */}
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Pharmacie Populaire — Garoua, Quartier Présidentiel"
              className="h-full w-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#043629] via-[#064E3B]/92 to-[#064E3B]/65" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                {/* Location Badge */}
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C59B5F]/45 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#F3EAD8] backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                  <span>
                    Quartier Présidentiel · Près Gare Routière Danay Express ·
                    Garoua
                  </span>
                </div>

                <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Votre Officine de Confiance au Cœur de{" "}
                  <span className="italic text-[#F3EAD8]">Garoua</span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                  À la <strong>Pharmacie Populaire</strong>, nous allions
                  rigueur clinique, authenticité des médicaments et accueil
                  bienveillant pour accompagner chaque famille de la Région du
                  Nord au quotidien.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#catalogue"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#C59B5F] px-6 py-3.5 text-sm font-semibold text-[#064E3B] shadow-lg transition hover:bg-[#d2aa70]"
                  >
                    <span>Commander / Réserver une Ordonnance</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#suivi"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                  >
                    <span>Suivre ma Commande</span>
                  </a>
                </div>

                {/* Hours & Direct Line */}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs text-white/80">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#C59B5F]" />
                    <span>Lun–Sam 07h30–20h30 · Gardes officielles</span>
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#C59B5F]" />
                    <span>{PHONE_WHATSAPP}</span>
                  </span>
                </div>
              </div>

              {/* Right Clinical Highlights Panel */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F3EAD8]">
                    Engagements Officinaux
                  </p>
                  <div className="mt-5 grid gap-4">
                    {HERO_HIGHLIGHTS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#043629]/65 p-4"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D9488]/25 text-[#F3EAD8] ring-1 ring-[#C59B5F]/35">
                            <Icon className="h-5 w-5 text-[#C59B5F]" />
                          </div>
                          <div>
                            <h2 className="text-sm font-semibold text-white">
                              {item.title}
                            </h2>
                            <p className="mt-0.5 text-xs leading-relaxed text-white/75">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Parapharmacy, Kits & Prescription Pre-Order Catalog */}
        <CatalogOrderSection />

        {/* Live Order / Prescription Tracker */}
        <OrderTrackerSection />

        {/* Vérification de Disponibilité Médicament & Mutuelles + Location */}
        <AvailabilityInquirySection />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#064E3B]/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-editorial text-xl font-semibold text-[#064E3B]">
                {BUSINESS_NAME}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#0F241D]/70">
                {BUSINESS_ADDRESS}
              </p>
              <p className="mt-2 text-xs text-[#0D9488] font-medium">
                {BUSINESS_HOURS}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#064E3B]">
                Contacts Officine
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-[#0F241D]/75">
                <li>WhatsApp : {PHONE_WHATSAPP}</li>
                <li>Mobile : {PHONE_MOBILE_2}</li>
                <li>Ligne fixe : {PHONE_LANDLINE}</li>
              </ul>
            </div>

            <div className="md:col-span-3 md:text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#064E3B]">
                Espace Équipe
              </p>
              <div className="mt-3">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/20 bg-[#F8FAF9] px-4 py-2 text-xs font-semibold text-[#064E3B] transition hover:border-[#0D9488] hover:text-[#0D9488]"
                >
                  <Lock className="h-3.5 w-3.5 text-[#C59B5F]" />
                  <span>Portail Officine (/admin)</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#064E3B]/10 pt-6 text-xs text-[#0F241D]/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits
              réservés.
            </p>
            <p>
              Santé &amp; Parapharmacie · Garoua, Région du Nord, Cameroun
            </p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
