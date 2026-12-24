'use client';

import { useState } from 'react';
import {
  MapPin,
  Maximize2,
  BedDouble,
  Briefcase,
  Car,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import {
  CURATED_PROPERTIES,
  formatPropertyPrice,
  type Currency,
  type Locale,
  type PortfolioFilter,
  type PropertyListing,
} from '@/lib/properties';
import type { SiteCopy } from '@/lib/i18n';

interface PropertyPortfolioProps {
  locale: Locale;
  currency: Currency;
  copy: SiteCopy['portfolio'];
  onRequestViewing: (property: PropertyListing) => void;
}

export function PropertyPortfolio({
  locale,
  currency,
  copy,
  onRequestViewing,
}: PropertyPortfolioProps) {
  const [filter, setFilter] = useState<PortfolioFilter>('all');

  const filterButtons: Array<{ key: PortfolioFilter; label: string }> = [
    { key: 'all', label: copy.filters.all },
    { key: 'rent', label: copy.filters.rent },
    { key: 'sale', label: copy.filters.sale },
    { key: 'design', label: copy.filters.design },
  ];

  const filteredProperties =
    filter === 'all'
      ? CURATED_PROPERTIES
      : CURATED_PROPERTIES.filter((item) => item.categories.includes(filter));

  return (
    <section
      id="portfolio"
      className="border-b border-[#141413]/10 bg-[#F9F8F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A8834B]">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#141413] sm:text-5xl">
              {copy.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5D5850] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          {/* Editorial Filter Tabs */}
          <div
            className="inline-flex flex-wrap gap-1.5 border border-[#141413]/12 bg-[#ECE8E0]/75 p-1.5"
            role="tablist"
            aria-label="Portfolio filter"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(btn.key)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                    active
                      ? 'bg-[#141413] text-[#F9F8F5] shadow-xs'
                      : 'text-[#5D5850] hover:bg-[#F9F8F5] hover:text-[#141413]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProperties.map((property) => {
            const isRent = property.transactionType === 'rent';
            const displayPrice = formatPropertyPrice(property, currency, locale);

            return (
              <article
                key={property.id}
                className="group flex flex-col overflow-hidden border border-[#141413]/12 bg-white transition-all duration-500 hover:border-[#A8834B]/60 hover:shadow-[0_24px_60px_-30px_rgba(20,20,19,0.22)]"
              >
                {/* Property Photograph */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE8E0]">
                  <img
                    src={property.image}
                    alt={property.title[locale]}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/75 via-[#141413]/15 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                    <span
                      className={`px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                        isRent
                          ? 'bg-[#141413]/90 text-[#F9F8F5]'
                          : 'bg-[#A8834B] text-[#F9F8F5]'
                      }`}
                    >
                      {isRent ? copy.badgeRent : copy.badgeSale}
                    </span>
                    {property.designTag && (
                      <span className="inline-flex items-center gap-1 bg-[#F9F8F5]/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                        <Sparkles className="h-3 w-3 text-[#A8834B]" />
                        {property.designTag[locale]}
                      </span>
                    )}
                  </div>

                  {/* Reference Code */}
                  <span className="absolute right-4 top-4 border border-[#F9F8F5]/30 bg-[#141413]/65 px-2.5 py-1 font-mono text-[11px] tracking-wider text-[#F9F8F5] backdrop-blur-xs">
                    {property.reference}
                  </span>

                  {/* Bottom Price Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2 text-[#F9F8F5]">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs tracking-wide text-[#ECE8E0]">
                        <MapPin className="h-3.5 w-3.5 text-[#A8834B]" />
                        {property.neighborhood}
                      </p>
                      <p className="mt-0.5 font-serif text-2xl font-semibold tracking-wide text-white sm:text-3xl">
                        {displayPrice}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#ECE8E0]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#A8834B]" />
                      {copy.verifiedLabel}
                    </span>
                  </div>
                </div>

                {/* Details Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-serif text-2xl font-semibold leading-snug text-[#141413]">
                    {property.title[locale]}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#A8834B]">
                    {property.subtitle[locale]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5D5850]">
                    {property.description[locale]}
                  </p>

                  {/* Architectural Specs Strip */}
                  <div className="mt-5 grid grid-cols-3 gap-2 border-y border-[#141413]/10 py-3.5 text-xs text-[#141413]">
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-[#A8834B]" />
                      <span className="font-medium">
                        {property.areaSqm} {copy.areaUnit}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {property.bedrooms !== null ? (
                        <>
                          <BedDouble className="h-3.5 w-3.5 text-[#A8834B]" />
                          <span className="font-medium">
                            {property.bedrooms} {copy.bedroomsLabel}
                          </span>
                        </>
                      ) : (
                        <>
                          <Briefcase className="h-3.5 w-3.5 text-[#A8834B]" />
                          <span className="font-medium">{copy.officeLabel}</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Car className="h-3.5 w-3.5 text-[#A8834B]" />
                      <span className="font-medium">
                        {property.parking} {copy.parkingLabel}
                      </span>
                    </div>
                  </div>

                  {/* Highlights Chips */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {property.highlights[locale].map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#ECE8E0]/85 px-2.5 py-1 text-[11px] font-medium text-[#141413]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action CTA */}
                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onRequestViewing(property)}
                      className="group/btn inline-flex w-full items-center justify-between border border-[#141413] bg-[#141413] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F9F8F5] transition-colors duration-300 hover:border-[#A8834B] hover:bg-[#A8834B]"
                    >
                      <span>{copy.ctaViewing}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
