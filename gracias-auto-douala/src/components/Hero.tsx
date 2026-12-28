import {
  ArrowRight,
  Clock,
  MapPin,
  PlaneLanding,
  Shield,
  Sparkles,
} from "lucide-react";
import { BUSINESS_ADDRESS, BUSINESS_PHONE_DISPLAY } from "@/lib/fleet";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0B0F17]">
      {/* Background image with editorial obsidian vignette */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Flotte executive Gracia's Auto à Bonapriso, Douala"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17] via-[#0B0F17]/85 to-[#0B0F17]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-[#0B0F17]/50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C69C6D]/40 bg-[#161D2B]/80 px-4 py-1.5 text-xs font-medium tracking-wider text-[#DBB78D] backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#C69C6D]" />
            <span>{BUSINESS_ADDRESS}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Mobilité Exécutive &{" "}
            <span className="text-[#C69C6D]">Chauffeur VIP</span> au Cœur de
            Bonapriso
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E2E8F0]/85 sm:text-lg">
            De votre arrivée à l&apos;Aéroport International de Douala (DLA) à
            vos rendez-vous d&apos;affaires, mariages d&apos;exception et
            missions entreprises :{" "}
            <strong className="font-semibold text-white">
              Gracia&apos;s Auto
            </strong>{" "}
            met à votre disposition une flotte récente de SUV 4x4 Prado, Land
            Cruiser V8 et Berlines Executive, avec ou sans chauffeur privé.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#reservation"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C69C6D] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#0B0F17] shadow-lg shadow-[#C69C6D]/15 transition hover:bg-[#DBB78D]"
            >
              Réserver un véhicule
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#flotte"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[#161D2B]/75 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-[#C69C6D]/60 hover:bg-[#161D2B]"
            >
              Découvrir la flotte & tarifs
            </a>
          </div>
        </div>

        {/* Executive trust strip */}
        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="obsidian-card rounded-2xl p-5 backdrop-blur-md">
            <PlaneLanding className="h-5 w-5 text-[#C69C6D]" />
            <p className="mt-3 text-sm font-semibold text-white">
              Transferts Aéroport DLA 24/7
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
              Accueil nominatif dès le terminal, suivi de vol et transfert
              direct Bonapriso, Akwa &amp; Bonanjo.
            </p>
          </div>
          <div className="obsidian-card rounded-2xl p-5 backdrop-blur-md">
            <Shield className="h-5 w-5 text-[#C69C6D]" />
            <p className="mt-3 text-sm font-semibold text-white">
              Chauffeurs Protocolaires
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
              Équipe bilingue en tenue de ville, discrète et formée aux
              exigences diplomatiques et corporate.
            </p>
          </div>
          <div className="obsidian-card rounded-2xl p-5 backdrop-blur-md">
            <Sparkles className="h-5 w-5 text-[#C69C6D]" />
            <p className="mt-3 text-sm font-semibold text-white">
              Flotte Récente &amp; Climatisée
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
              Prado TXL, Land Cruiser V8, Mercedes Classe E &amp; S inspectés
              avant chaque départ.
            </p>
          </div>
          <div className="obsidian-card rounded-2xl p-5 backdrop-blur-md">
            <Clock className="h-5 w-5 text-[#C69C6D]" />
            <p className="mt-3 text-sm font-semibold text-white">
              Conciergerie Directe
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
              Assistance immédiate et confirmation rapide au{" "}
              <span className="text-[#E2E8F0]">{BUSINESS_PHONE_DISPLAY}</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
