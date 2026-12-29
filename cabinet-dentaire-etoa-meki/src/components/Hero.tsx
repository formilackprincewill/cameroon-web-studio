import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_PHONE_MOBILE } from "@/lib/catalog";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Left editorial copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/90 px-3.5 py-1.5 text-xs font-semibold text-[#0D9488]">
            <MapPin className="h-3.5 w-3.5" />
            Face Supermarché Mahima · Etoa-Meki, Yaoundé
          </div>

          <h1 className="font-editorial mt-5 text-3xl font-semibold leading-[1.15] tracking-tight text-[#0F2D4A] sm:text-5xl">
            Des soins dentaires{" "}
            <span className="text-[#0D9488]">doux, rigoureux</span> et
            accessibles pour toute la famille.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Au cœur d&apos;Etoa-Meki, notre cabinet conjugue protocole strict de
            stérilisation, gestes cliniques sans douleur et transparence
            tarifaire. Réservez votre consultation en ligne 24h/24 ou suivez
            votre rendez-vous en temps réel.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#rendez-vous"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2D4A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#163D63]"
            >
              <CalendarCheck className="h-4 w-4 text-teal-300" />
              Prendre rendez-vous en ligne
            </a>
            <a
              href="#suivi"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F2D4A] shadow-xs transition hover:border-[#0D9488] hover:text-[#0D9488]"
            >
              <Search className="h-4 w-4" />
              Suivre mon rendez-vous
            </a>
          </div>

          {/* Clinical trust highlights */}
          <div className="mt-9 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-7 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
              <div>
                <p className="text-xs font-semibold text-[#0F2D4A]">
                  Stérilisation Certifiée
                </p>
                <p className="text-xs text-slate-500">
                  Autoclave &amp; traçabilité
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
              <div>
                <p className="text-xs font-semibold text-[#0F2D4A]">
                  Urgences &amp; Suivi
                </p>
                <p className="text-xs text-slate-500">
                  Prise en charge rapide
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
              <div>
                <p className="text-xs font-semibold text-[#0F2D4A]">
                  Devis Clair en FCFA
                </p>
                <p className="text-xs text-slate-500">
                  Avant chaque acte clinique
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right clinical photography */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl shadow-slate-200/70">
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <img
                src="/images/hero.jpg"
                alt="Salle de soins moderne du Cabinet Dentaire d'Etoa-Meki à Yaoundé"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Crisp bottom clinical info bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] bg-white px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                  Accueil &amp; Urgences Dentaires
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0F2D4A]">
                  Rue Joseph Essono Mballa, Elig-Essono / Etoa-Meki
                </p>
              </div>
              <a
                href="tel:+237699997163"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-50 px-3.5 py-2 text-xs font-semibold text-[#0D9488] transition hover:bg-teal-100"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                {BUSINESS_PHONE_MOBILE}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
