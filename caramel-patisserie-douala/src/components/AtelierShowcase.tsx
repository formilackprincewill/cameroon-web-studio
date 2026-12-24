"use client";

import type { Dictionary } from "@/lib/i18n";

interface AtelierShowcaseProps {
  t: Dictionary;
}

const CROP_CLASSES = ["object-left", "object-center", "object-right"] as const;

export function AtelierShowcase({ t }: AtelierShowcaseProps) {
  return (
    <section className="border-b border-[#E8DCCB] bg-[#FCF9F4] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B97335]">
            {t.showcase.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#231712] sm:text-5xl">
            {t.showcase.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5C4538] sm:text-base">
            {t.showcase.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {t.showcase.cards.map((card, index) => (
            <article
              key={card.title}
              className="group overflow-hidden rounded-2xl border border-[#E8DCCB] bg-[#F3ECE1]/55 patisserie-card-shadow transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-[#E8DCCB]">
                <img
                  src="/images/hero-patisserie.jpg"
                  alt={card.title}
                  className={`h-full w-full object-cover ${CROP_CLASSES[index]} transition-transform duration-700 group-hover:scale-105`}
                />
                <span className="absolute top-4 left-4 rounded-full border border-[#FCF9F4]/30 bg-[#231712]/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#FCF9F4] backdrop-blur-sm">
                  {card.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-[#231712]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4538]">
                  {card.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
