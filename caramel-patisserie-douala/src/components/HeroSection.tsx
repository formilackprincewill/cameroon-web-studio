"use client";

import { ArrowRight, MapPin, Sparkles, Cake, Truck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

interface HeroSectionProps {
  t: Dictionary;
  onOrderCakeClick: () => void;
}

export function HeroSection({ t, onOrderCakeClick }: HeroSectionProps) {
  const pillarIcons = [Sparkles, Cake, Truck];

  return (
    <section
      id="accueil"
      className="relative isolate overflow-hidden bg-[#231712]"
    >
      {/* Full-bleed Boutique Photography */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-patisserie.jpg"
          alt="Vitrine de Caramel Artisan Pâtissier à Bonapriso, Douala"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* Luminous editorial gradient: keeps pastries vivid while ensuring crisp serif readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#231712]/88 via-[#231712]/62 to-[#231712]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#231712]/80 via-transparent to-[#231712]/20" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28 sm:pb-20 lg:px-8 lg:pt-32 lg:pb-24">
        <div className="max-w-2xl">
          {/* Bonapriso Location & Hours Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FCF9F4]/25 bg-[#231712]/55 px-4 py-1.5 text-xs font-medium tracking-wide text-[#FCF9F4] backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#E5A76A]" />
            <span>{t.brand.badge}</span>
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#E5A76A]">
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-3 font-display text-5xl font-medium leading-[1.06] tracking-tight text-[#FCF9F4] sm:text-6xl lg:text-7xl">
            {t.hero.titleLine1}
            <span className="block italic text-[#F3D9BA]">
              {t.hero.titleLine2}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F3ECE1]/90 sm:text-lg">
            {t.hero.description}
          </p>

          {/* Dual CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOrderCakeClick}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#B97335] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FCF9F4] shadow-lg shadow-[#231712]/30 transition-all duration-200 hover:bg-[#965923]"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              href="#la-carte"
              className="inline-flex items-center gap-2 rounded-full border border-[#FCF9F4]/40 bg-[#FCF9F4]/10 px-7 py-3.5 text-sm font-semibold tracking-wide text-[#FCF9F4] backdrop-blur-sm transition-all duration-200 hover:bg-[#FCF9F4] hover:text-[#231712]"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Bottom Architectural Boutique Highlight Bar */}
        <div className="mt-16 grid grid-cols-1 gap-4 rounded-2xl border border-[#FCF9F4]/15 bg-[#231712]/65 p-5 backdrop-blur-md sm:grid-cols-3 sm:gap-6 sm:p-6">
          {t.hero.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx] ?? Sparkles;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-3.5 sm:border-r sm:border-[#FCF9F4]/12 sm:pr-5 last:border-r-0 last:pr-0"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5A76A]/35 bg-[#B97335]/20 text-[#E5A76A]">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#FCF9F4]">
                    {pillar.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#E8DCCB]/85">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
