import Link from "next/link";
import {
  Activity,
  Ambulance,
  ArrowRight,
  Baby,
  Building2,
  CalendarCheck2,
  Clock,
  FlaskConical,
  HeartPulse,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { BookingSection } from "@/components/BookingSection";
import { TrackerSection } from "@/components/TrackerSection";
import { InquirySection } from "@/components/InquirySection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  HOURS_CONSULTATIONS,
  HOURS_EMERGENCY,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
} from "@/lib/catalog";

const HERO_HIGHLIGHTS = [
  {
    icon: Stethoscope,
    title: "Médecine Générale & Interne",
    detail: "Bilans complets & suivi chronique",
  },
  {
    icon: Ambulance,
    title: "Urgences 24h/24",
    detail: "Médecins de garde & hospitalisation",
  },
  {
    icon: FlaskConical,
    title: "Laboratoire & Imagerie",
    detail: "Analyses biologiques & échographie",
  },
  {
    icon: Baby,
    title: "Pédiatrie & Gynécologie",
    detail: "Pôle Mère-Enfant dédié",
  },
  {
    icon: ShieldCheck,
    title: "Prise en Charge Assurances",
    detail: "Mutuelles & conventions entreprises",
  },
];

const CLINICAL_PILLARS = [
  {
    icon: HeartPulse,
    tag: "Pôle 01",
    title: "Médecine Interne, Cardiologie & Prévention",
    description:
      "Une approche diagnostique rigoureuse alliant consultation spécialisée, électrocardiogramme (ECG) et bilan de santé exécutif pour les particuliers et cadres d'entreprise.",
  },
  {
    icon: Baby,
    tag: "Pôle 02",
    title: "Pédiatrie, Gynécologie & Échographie",
    description:
      "Accompagnement bienveillant de la femme et de l'enfant dans un cadre calme et confidentiel : suivi prénatal, échographie sur place, vaccination et suivi pédiatrique.",
  },
  {
    icon: FlaskConical,
    tag: "Pôle 03",
    title: "Laboratoire 24h/24 & Urgences",
    description:
      "Plateau technique disponible jour et nuit pour les analyses biologiques, les soins d'urgence, l'observation et l'hospitalisation en chambres individuelles climatisées.",
  },
  {
    icon: Building2,
    tag: "Pôle 04",
    title: "Assurances & Santé Corporate",
    description:
      "Guichet dédié aux assurés (Activa, Allianz, AXA, NSIA, SAAR, Sanlam, ASCOMA) et visites médicales d'aptitude pour les entreprises de Bonamoussadi et Douala.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />

      <main>
        {/* Editorial Clinical Hero */}
        <section className="clinical-grid-bg relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left editorial column */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#0F172A] shadow-xs">
                  <MapPin className="h-3.5 w-3.5 text-[#0E7490]" />
                  <span>Bonamoussadi · Quartier Mbanya, Douala</span>
                </div>

                <h1 className="mt-6 font-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.4rem]">
                  L&apos;Excellence Clinique &amp; la Sérénité au Cœur de{" "}
                  <span className="text-[#0E7490]">Bonamoussadi</span>.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  La <strong className="font-semibold text-[#0F172A]">{BUSINESS_NAME}</strong>{" "}
                  vous accueille dans un cadre hospitalier privé moderne :
                  médecins spécialistes, urgences et hospitalisation{" "}
                  <strong className="font-semibold text-[#0F172A]">24h/24, 7j/7</strong>,
                  laboratoire d&apos;analyses et prise en charge directe de vos
                  assurances santé.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#rendez-vous"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#0E7490] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0E7490]/20 transition hover:bg-[#0A566B]"
                  >
                    <CalendarCheck2 className="h-4 w-4" />
                    Prendre Rendez-Vous
                  </a>
                  <a
                    href="#suivi"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition hover:border-[#0E7490] hover:text-[#0E7490]"
                  >
                    Suivre mon Dossier
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-6 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
                    <Clock className="h-4 w-4 text-[#0E7490]" />
                    {HOURS_CONSULTATIONS}
                  </span>
                  <a
                    href="tel:+237696756194"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0E7490] hover:underline"
                  >
                    <Phone className="h-4 w-4 text-[#C59B5F]" />
                    Urgences : {PHONE_PRIMARY}
                  </a>
                </div>
              </div>

              {/* Right visual column */}
              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-[#0F172A] shadow-2xl">
                  <img
                    src="/images/hero.jpg"
                    alt="Clinique Riverside Medical Center à Bonamoussadi, Douala"
                    className="h-[340px] w-full object-cover object-center sm:h-[440px] lg:h-[490px]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/20 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-white/15 bg-[#0F172A]/75 p-4 text-white backdrop-blur-md">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E2C290]">
                        Permanence Médicale Continue
                      </p>
                      <p className="mt-0.5 font-editorial text-lg font-semibold">
                        {HOURS_EMERGENCY}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/30">
                      <Activity className="h-3.5 w-3.5" />
                      Équipe de garde active
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Clinical Highlights Bar */}
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-xs transition hover:border-[#0E7490]/40 hover:shadow-sm"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0E7490]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold leading-snug text-[#0F172A]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pôles Médicaux Overview */}
        <section
          id="poles"
          className="scroll-mt-24 border-t border-slate-200/80 bg-[#F8FAFC] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0E7490]/25 bg-[#ECFEFF] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E7490]">
                Nos Pôles d&apos;Excellence
              </span>
              <h2 className="mt-4 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Un Parcours de Soins Coordonné, Humain et Rigoureux
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Du diagnostic biologique à l&apos;hospitalisation, chaque étape est
                orchestrée autour du confort patient et de la clarté médicale.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CLINICAL_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#C59B5F]/50 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F172A] text-[#E2C290]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7234]">
                          {pillar.tag}
                        </span>
                      </div>
                      <h3 className="mt-5 font-editorial text-lg font-semibold leading-snug text-[#0F172A]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Services Catalog + Online Booking */}
        <BookingSection />

        {/* Live Appointment Tracker */}
        <TrackerSection />

        {/* Insurance / Corporate / Patient Inquiry + Location */}
        <InquirySection />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E7490] font-editorial text-lg font-bold text-white">
                  R
                </div>
                <div>
                  <p className="font-editorial text-lg font-semibold text-white">
                    {BUSINESS_NAME}
                  </p>
                  <p className="text-xs text-[#E2C290]">
                    Bonamoussadi · Douala, Cameroun
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-400">
                {BUSINESS_ADDRESS}. Établissement privé de soins pluridisciplinaires,
                urgences 24h/24, laboratoire, imagerie médicale et accompagnement
                des assurés et entreprises.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Contact & Permanence
              </p>
              <ul className="mt-3 space-y-2 text-xs text-slate-400">
                <li>
                  Urgences & WhatsApp :{" "}
                  <a
                    href="tel:+237696756194"
                    className="font-semibold text-white hover:text-[#E2C290]"
                  >
                    {PHONE_PRIMARY}
                  </a>
                </li>
                <li>
                  Standard Fixe :{" "}
                  <a
                    href="tel:+237233478732"
                    className="font-semibold text-white hover:text-[#E2C290]"
                  >
                    {PHONE_SECONDARY}
                  </a>
                </li>
                <li>{HOURS_EMERGENCY}</li>
                <li>{HOURS_CONSULTATIONS}</li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Navigation Rapide
              </p>
              <ul className="mt-3 space-y-2 text-xs text-slate-400">
                <li>
                  <a href="#poles" className="transition hover:text-white">
                    Pôles Médicaux
                  </a>
                </li>
                <li>
                  <a href="#rendez-vous" className="transition hover:text-white">
                    Tarifs & Rendez-Vous
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="transition hover:text-white">
                    Suivi de Dossier Patient
                  </a>
                </li>
                <li>
                  <a href="#assurances" className="transition hover:text-white">
                    Assurances & Corporate
                  </a>
                </li>
                <li className="pt-1">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#E2C290] transition hover:text-white"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Portail Staff (/admin)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
            </p>
            <p>BP 4126, Bonamoussadi — Douala, Cameroun</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
