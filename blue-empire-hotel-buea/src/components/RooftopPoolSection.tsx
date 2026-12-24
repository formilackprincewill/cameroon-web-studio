"use client";

import {
  ArrowRight,
  Check,
  Clock,
  Sparkles,
  UtensilsCrossed,
  Waves,
  Wine,
} from "lucide-react";
import {
  HOTEL_INFO,
  ROOFTOP_TIERS,
  formatXaf,
  type RooftopTier,
} from "@/lib/hotel-data";

interface RooftopPoolSectionProps {
  selectedRooftopName: string;
  onSelectRooftop: (tier: RooftopTier) => void;
}

export function RooftopPoolSection({
  selectedRooftopName,
  onSelectRooftop,
}: RooftopPoolSectionProps) {
  return (
    <section
      id="rooftop"
      className="sapphire-editorial-bg relative scroll-mt-24 overflow-hidden py-20 text-cream sm:py-28"
    >
      {/* Decorative champagne top rule */}
      <div className="gold-rule absolute inset-x-0 top-0 h-px" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Feature Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              <Wine className="h-3.5 w-3.5" />
              Blue Empire Rooftop · Pool · Spa
            </div>

            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Twilight Cocktails Above Molyko & Serene Poolside Evenings
            </h2>

            <p className="mt-5 text-base leading-relaxed text-cream/80">
              Whether you are checking in for the weekend or joining us for the
              evening from Buea,{" "}
              <strong className="font-semibold text-gold-light">
                Blue Empire Rooftop
              </strong>{" "}
              pairs cool mountain twilight breezes with crafted cocktails,
              flame-grilled specialties, and an illuminated outdoor swimming
              pool deck.
            </p>

            {/* Experience Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-sm border border-cream/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2.5 text-gold-light">
                  <Waves className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                    Outdoor Swimming Pool
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-cream/75">
                  Complimentary for hotel guests ({HOTEL_INFO.poolHours}), framed
                  by draped twilight cabanas and poolside lounge service.
                </p>
              </div>

              <div className="rounded-sm border border-cream/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2.5 text-gold-light">
                  <UtensilsCrossed className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                    Restaurant & Rooftop Bar
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-cream/75">
                  Cameroonian & continental cuisine, chef&apos;s evening grill,
                  curated wines, and daily manager&apos;s receptions.
                </p>
              </div>

              <div className="rounded-sm border border-cream/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2.5 text-gold-light">
                  <Sparkles className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                    On-Site Spa & Wellness
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-cream/75">
                  Restorative massage therapies and quiet relaxation tailored
                  for travellers, couples, and weekend retreat guests.
                </p>
              </div>

              <div className="rounded-sm border border-cream/10 bg-white/[0.04] p-4">
                <div className="flex items-center gap-2.5 text-gold-light">
                  <Clock className="h-4 w-4" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                    Rooftop Service Hours
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-cream/75">
                  Open daily {HOTEL_INFO.rooftopHours}. Non-resident guests are
                  warmly welcome—reserve your table below for guaranteed seating.
                </p>
              </div>
            </div>
          </div>

          {/* Visual Showcase Frame */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border border-gold/30 shadow-[0_25px_70px_rgba(0,0,0,0.5)]">
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src="/images/hero-pool.jpg"
                  alt="Blue Empire Hotel twilight outdoor swimming pool and rooftop lounge in Buea"
                  className="h-full w-full object-cover object-right"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-sapphire-deep/90 via-transparent to-sapphire-deep/20" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 border-t border-cream/15 pt-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    Signature Evening Destination
                  </p>
                  <p className="mt-1 font-display text-xl font-medium text-white">
                    Blue Empire Rooftop & Illuminated Pool Deck
                  </p>
                </div>
                <span className="rounded-sm border border-gold/40 bg-sapphire-deep/85 px-3 py-1.5 text-xs font-medium text-gold-light backdrop-blur-sm">
                  Open to Hotel & Local Guests
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Rooftop & Cabana Table Tiers */}
        <div className="mt-16 border-t border-cream/10 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
                Direct Table & Cabana Reservations
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                Reserve Your Evening at Blue Empire Rooftop
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-cream/70 sm:text-right">
              Table credits apply 100% toward your food, grill platters, and
              drinks at the venue. Instant booking code issued on confirmation.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ROOFTOP_TIERS.map((tier) => {
              const isSelected = selectedRooftopName === tier.name;
              return (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-sm border p-6 transition-all duration-300 ${
                    isSelected
                      ? "border-gold bg-white/[0.09] shadow-[0_18px_45px_rgba(0,0,0,0.35)]"
                      : "border-cream/15 bg-white/[0.04] hover:border-gold/55 hover:bg-white/[0.07]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-sm bg-teal/35 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream">
                        {tier.partyLabel}
                      </span>
                      {tier.badge && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-4 font-display text-xl font-semibold text-white">
                      {tier.name}
                    </h4>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-display text-2xl font-semibold text-gold-light">
                        {tier.priceXaf === 0
                          ? "0 XAF"
                          : formatXaf(tier.priceXaf)}
                      </span>
                      <span className="text-xs text-cream/65">
                        {tier.priceXaf === 0
                          ? "reservation deposit"
                          : "table credit applied to bill"}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-cream/75">
                      {tier.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-cream/10 pt-4">
                      {tier.inclusions.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2 text-xs text-cream/85"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRooftop(tier)}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                      isSelected
                        ? "bg-gold text-sapphire-deep shadow-sm"
                        : "border border-gold/60 bg-gold/10 text-gold-light hover:bg-gold hover:text-sapphire-deep"
                    }`}
                  >
                    {isSelected ? "Table Selected" : "Reserve Rooftop Table"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom champagne hairline */}
      <div className="gold-rule absolute inset-x-0 bottom-0 h-px" />
    </section>
  );
}
