import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Eye,
  Glasses,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { OpticalCatalogAndBooking } from "@/components/OpticalCatalogAndBooking";
import { OrderTracker } from "@/components/OrderTracker";
import { PrescriptionInquirySection } from "@/components/PrescriptionInquirySection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { BUSINESS_HOURS, DEMO_LOOKUP_CODE } from "@/lib/catalog";

const HERO_HIGHLIGHTS = [
  {
    icon: Eye,
    title: "Examen de la Vue Précis",
    desc: "Réfractométrie moderne et bilan optométrique complet",
  },
  {
    icon: Sparkles,
    title: "Verres Anti-Reflet & Anti-Lumière Bleue",
    desc: "Protection écrans, progressifs & photochromiques Transitions",
  },
  {
    icon: Glasses,
    title: "Montures Optiques & Solaires",
    desc: "Sélection parisienne & solaires polarisées UV400",
  },
  {
    icon: ShieldCheck,
    title: "Prise en Charge Mutuelles / Assurances",
    desc: "Devis normalisés et accompagnement tiers-payant",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-porcelain text-obsidian">
      <Navbar />

      <main>
        {/* SECTION 1: EDITORIAL OPTICAL HERO */}
        <section className="relative overflow-hidden bg-porcelain pb-16 pt-10 sm:pb-24 sm:pt-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Editorial Copy */}
              <div className="space-y-6 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-shell/25 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-amber-shell shadow-xs">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Bonamoussadi · Douala — Entrée Sable / Mbanya</span>
                </div>

                <h1 className="font-editorial text-4xl font-semibold leading-[1.1] tracking-tight text-obsidian sm:text-5xl lg:text-[3.4rem]">
                  La Haute Précision{" "}
                  <span className="italic text-sapphire">Optique</span> au Cœur
                  de Bonamoussadi.
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-obsidian/75 sm:text-lg">
                  Chez <strong className="font-semibold text-obsidian">Bely Optique Médicale (BOM)</strong>,
                  chaque regard bénéficie d&apos;un examen visuel rigoureux, de
                  verres certifiés haute transparence et de montures choisies
                  pour votre morphologie.
                </p>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <a
                    href="#rendez-vous"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-sapphire px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-sapphire/20 transition-all hover:bg-sapphire-dark hover:shadow-lg"
                  >
                    Réserver un Examen de Vue
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#suivi"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-obsidian/15 bg-white px-6 py-3.5 text-sm font-semibold text-obsidian transition-colors hover:border-sapphire/40 hover:text-sapphire"
                  >
                    Suivre un Dossier ({DEMO_LOOKUP_CODE})
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-obsidian/65">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-amber-shell" />
                    {BUSINESS_HOURS}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-sapphire" />
                    Opticiens Diplômés · Atelier sur Place
                  </span>
                </div>
              </div>

              {/* Right Hero Image Frame */}
              <div className="relative lg:col-span-6">
                <div className="relative overflow-hidden rounded-[2rem] border border-obsidian/10 bg-obsidian shadow-2xl shadow-obsidian/15">
                  <img
                    src="/images/hero.jpg"
                    alt="Boutique Bely Optique Médicale à Bonamoussadi, Douala — montures de créateurs et optométrie de précision"
                    className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[520px]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/15 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-3 rounded-2xl border border-white/15 bg-obsidian/75 p-4 text-porcelain backdrop-blur-md sm:flex-row sm:items-center">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                        Maison BOM · Bonamoussadi
                      </p>
                      <p className="font-editorial text-base font-medium text-white">
                        À côté de l&apos;École Les Acacias, Douala
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      Examen dès 15 000 FCFA
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Key Optical Highlights */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-obsidian/10 bg-white p-5 shadow-xs transition-all hover:border-sapphire/30 hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-porcelain text-sapphire">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-3.5 font-editorial text-base font-semibold text-obsidian">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-obsidian/65">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 2: INTERACTIVE CATALOG & ONLINE APPOINTMENT BOOKING */}
        <OpticalCatalogAndBooking />

        {/* SECTION 3: LIVE ORDER / APPOINTMENT TRACKER */}
        <OrderTracker />

        {/* SECTION 4: ORDONNANCE & MUTUELLE QUOTE FORM + BONAMOUSSADI LOCATION */}
        <PrescriptionInquirySection />
      </main>

      {/* SECTION 5: FOOTER & FLOATING WHATSAPP */}
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
