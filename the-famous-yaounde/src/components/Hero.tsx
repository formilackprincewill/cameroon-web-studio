import { ArrowRight, Clock, MapPin, Star, Wine } from "lucide-react";
import { BUSINESS_LOCATION, BUSINESS_PHONE_DISPLAY } from "@/lib/catalog";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0E0C0B]">
      {/* Background Editorial Photography */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero.jpg"
          alt="Salle gastronomique et lounge nocturne de The Famous Restaurant & Lounge à Bastos, Yaoundé"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0C0B] via-[#0E0C0B]/85 to-[#0E0C0B]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0B] via-transparent to-[#7A1E2E]/20" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8 lg:pb-32 lg:pt-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/35 bg-[#0E0C0B]/70 px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D4AF37]">
              Haute Gastronomie · Cave à Vins · Terrasses — Bastos
            </span>
          </div>

          <h1 className="font-editorial mt-7 text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-[4.25rem]">
            L&apos;Adresse d&apos;Exception de{" "}
            <span className="italic text-[#D4AF37]">Bastos</span>, où la
            Gastronomie rencontre l&apos;Élégance.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/80 sm:text-lg">
            Au cœur du quartier diplomatique de Yaoundé,{" "}
            <strong className="font-semibold text-[#FAF7F2]">
              The Famous Restaurant &amp; Lounge
            </strong>{" "}
            célèbre la haute cuisine internationale, une cave à grands crus
            soigneusement sélectionnée, des cocktails signatures et des
            terrasses extérieures intimistes sous les étoiles.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reserver"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#0E0C0B] shadow-xl shadow-[#D4AF37]/20 transition-all hover:bg-[#E6C96E]"
            >
              Réserver une Table
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#carte"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#FAF7F2]/30 bg-[#0E0C0B]/60 px-7 py-3.5 text-sm font-medium uppercase tracking-[0.12em] text-[#FAF7F2] backdrop-blur-md transition-all hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              Découvrir la Carte
            </a>
          </div>

          {/* Prestige Info Strip */}
          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#D4AF37]/20 pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                  Quartier Diplomatique
                </p>
                <p className="mt-1 text-sm text-[#FAF7F2]/85">
                  {BUSINESS_LOCATION}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                  Service Continu &amp; Lounge
                </p>
                <p className="mt-1 text-sm text-[#FAF7F2]/85">
                  Mar – Dim · 12h00 à 01h30
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Wine className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                  Conciergerie Directe
                </p>
                <p className="mt-1 text-sm text-[#FAF7F2]/85">
                  {BUSINESS_PHONE_DISPLAY}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Accent */}
      <div className="border-y border-[#D4AF37]/15 bg-[#151110]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 text-xs text-[#FAF7F2]/70 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            <span>
              Cuisine Gastronomique Internationale &amp; Accords Terroir
            </span>
          </div>
          <span className="hidden text-[#D4AF37]/40 sm:inline">•</span>
          <span>Cave Climatisée · Bordeaux, Bourgogne &amp; Champagnes</span>
          <span className="hidden text-[#D4AF37]/40 sm:inline">•</span>
          <span>Terrasses Extérieures &amp; Salons Privés VIP</span>
        </div>
      </div>
    </section>
  );
}
