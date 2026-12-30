import {
  MapPin,
  Clock,
  Sparkles,
  Flame,
  Music2,
  Wine,
  ArrowRight,
} from "lucide-react";
import { BUSINESS_LOCATION, BUSINESS_PHONE_DISPLAY } from "@/lib/catalog";

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Intérieur luxueux d'Opiom Lounge Bonamoussadi à Douala avec banquettes velours cramoisi et bar lumineux doré"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090D] via-[#09090D]/85 to-[#09090D]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-transparent to-[#09090D]/60" />
        <div className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-[#9F1239]/25 blur-[130px]" />
        <div className="absolute right-10 bottom-16 h-80 w-80 rounded-full bg-[#EAB308]/15 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          {/* Location Eyebrow */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/40 bg-[#09090D]/75 px-4 py-1.5 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
            <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6]/90">
              {BUSINESS_LOCATION}
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.04] tracking-tight text-[#FAF9F6] sm:text-6xl lg:text-7xl">
            L&apos;Épicentre des{" "}
            <span className="gold-shimmer">Nuits Chic</span> de Bonamoussadi.
          </h1>

          {/* Lead copy */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
            Au cœur du Carrefour Ancien JC, <strong className="text-[#FAF9F6]">Opiom Lounge</strong> réunit
            carrés VIP en velours cramoisi, mixologie d&apos;exception, service bouteilles prestige,
            grillades au charbon de bois et DJ sets envoûtants jusqu&apos;à l&apos;aube.
          </p>

          {/* Dual CTA */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#reserver"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#EAB308] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#09090D] shadow-[0_0_32px_rgba(234,179,8,0.35)] transition-all hover:bg-[#facc15] hover:shadow-[0_0_44px_rgba(234,179,8,0.55)]"
            >
              <span>Réserver un Carré VIP</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#carte"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[#09090D]/60 px-7 py-4 text-sm font-semibold text-[#FAF9F6] backdrop-blur-md transition-all hover:border-[#EAB308]/60 hover:text-[#EAB308]"
            >
              Découvrir la Carte & Packs Bouteilles
            </a>
          </div>

          {/* 4 Nightlife Pillars */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Sparkles, label: "Carrés VIP Velours" },
              { icon: Wine, label: "Cocktails & Bouteilles" },
              { icon: Flame, label: "Grillades au Charbon" },
              { icon: Music2, label: "DJ Sets & Afterwork" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#09090D]/70 px-3.5 py-3 backdrop-blur-md"
              >
                <item.icon className="h-4 w-4 shrink-0 text-[#EAB308]" />
                <span className="text-xs font-medium text-[#FAF9F6]/90">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Info Strip */}
        <div className="mt-14 grid gap-4 rounded-3xl border border-white/10 bg-[#12121A]/85 p-5 backdrop-blur-xl sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB308]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB308]">
                Horaires d&apos;Ouverture
              </p>
              <p className="mt-1 text-sm text-[#FAF9F6]/85">
                Mar – Dim : 17h00 – 04h00 (Ven & Sam jusqu&apos;à 05h00)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB308]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB308]">
                Adresse Douala
              </p>
              <p className="mt-1 text-sm text-[#FAF9F6]/85">
                Carrefour Ancien JC, Bonamoussadi · Parking sécurisé
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB308]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EAB308]">
                Conciergerie VIP & WhatsApp
              </p>
              <p className="mt-1 text-sm font-medium text-[#FAF9F6]">
                {BUSINESS_PHONE_DISPLAY} · Tenue chic appréciée
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
