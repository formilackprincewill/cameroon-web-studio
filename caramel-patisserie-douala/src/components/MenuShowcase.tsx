"use client";

import { ArrowUpRight, Check, Sparkles, Cake, UtensilsCrossed, Gift } from "lucide-react";
import {
  CAKE_FLAVORS,
  CATALOG_ITEMS,
  formatXaf,
  type CatalogItem,
  type Language,
  type OrderType,
} from "@/lib/catalog";
import type { Dictionary } from "@/lib/i18n";

interface MenuShowcaseProps {
  lang: Language;
  t: Dictionary;
  activeTab: OrderType;
  setActiveTab: (tab: OrderType) => void;
  onConfigureItem: (item: CatalogItem) => void;
}

export function MenuShowcase({
  lang,
  t,
  activeTab,
  setActiveTab,
  onConfigureItem,
}: MenuShowcaseProps) {
  const items = CATALOG_ITEMS.filter((i) => i.orderType === activeTab);

  const tabs: { id: OrderType; label: string; icon: typeof Gift }[] = [
    { id: "pastry_box", label: t.menu.tabs.pastry_box, icon: Gift },
    { id: "custom_cake", label: t.menu.tabs.custom_cake, icon: Cake },
    { id: "catering", label: t.menu.tabs.catering, icon: UtensilsCrossed },
  ];

  const getUnitSuffix = (unitType: CatalogItem["unitType"]) => {
    if (unitType === "per_guest") return t.menu.perGuest;
    if (unitType === "cake") return t.menu.perCake;
    return t.menu.perBox;
  };

  return (
    <section
      id="la-carte"
      className="border-b border-[#E8DCCB] bg-[#F3ECE1]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B97335]">
            {t.menu.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#231712] sm:text-5xl">
            {t.menu.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5C4538] sm:text-base">
            {t.menu.subtitle}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-10 flex justify-center">
          <div
            className="inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#DFD2C0] bg-[#FCF9F4] p-1.5 shadow-xs"
            role="tablist"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all sm:text-sm sm:normal-case sm:tracking-normal ${
                    isActive
                      ? "bg-[#231712] text-[#FCF9F4] shadow-sm"
                      : "text-[#4A352A] hover:bg-[#F3ECE1] hover:text-[#231712]"
                  }`}
                >
                  <Icon className="h-4 w-4 text-[#B97335]" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-7 ${
            items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
          }`}
        >
          {items.map((item) => {
            const name = lang === "fr" ? item.nameFr : item.nameEn;
            const subtitle = lang === "fr" ? item.subtitleFr : item.subtitleEn;
            const description =
              lang === "fr" ? item.descriptionFr : item.descriptionEn;
            const badge = lang === "fr" ? item.badgeFr : item.badgeEn;
            const highlights =
              lang === "fr" ? item.highlightsFr : item.highlightsEn;

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4D7C5] bg-[#FCF9F4] patisserie-card-shadow transition-all duration-300 hover:-translate-y-1 hover:border-[#B97335]/60"
              >
                <div>
                  {/* Curated cropped header visual */}
                  <div className="relative h-44 overflow-hidden border-b border-[#E8DCCB]">
                    <img
                      src="/images/hero-patisserie.jpg"
                      alt={name}
                      className={`h-full w-full object-cover ${item.imageCrop} transition-transform duration-700 group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#231712]/65 via-[#231712]/10 to-transparent" />
                    {badge && (
                      <span className="absolute top-3.5 left-3.5 rounded-full border border-[#FCF9F4]/30 bg-[#231712]/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#FCF9F4] backdrop-blur-sm">
                        {badge}
                      </span>
                    )}
                    <div className="absolute right-4 bottom-3.5 rounded-full bg-[#FCF9F4]/95 px-3.5 py-1.5 text-right shadow-sm backdrop-blur-sm">
                      <span className="font-display text-xl font-bold text-[#231712]">
                        {formatXaf(item.priceXaf, lang)}
                      </span>
                      <span className="ml-1 text-[11px] font-medium text-[#7A5E4D]">
                        {getUnitSuffix(item.unitType)}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <p className="text-xs font-medium uppercase tracking-widest text-[#B97335]">
                      {subtitle}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-[#231712]">
                      {name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C4538]">
                      {description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#EFE5D8] pt-4">
                      {highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-2.5 text-xs font-medium text-[#4A352A]"
                        >
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F3ECE1] text-[#B97335]">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="border-t border-[#EFE5D8] bg-[#FCF9F4] px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onConfigureItem(item)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#231712] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#FCF9F4] transition-colors duration-200 hover:bg-[#B97335]"
                  >
                    <span>{t.menu.configureCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Custom Cake Flavors Palette Ribbon */}
        {activeTab === "custom_cake" && (
          <div className="mt-10 rounded-2xl border border-[#DFD2C0] bg-[#FCF9F4] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#8F434C]">
              <Sparkles className="h-4 w-4" />
              <span>{t.menu.flavorsRibbonTitle}</span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {CAKE_FLAVORS.map((flavor) => (
                <div
                  key={flavor.id}
                  className="rounded-xl border border-[#EFE5D8] bg-[#F3ECE1]/45 p-4"
                >
                  <h4 className="font-display text-lg font-semibold leading-snug text-[#231712]">
                    {lang === "fr" ? flavor.labelFr : flavor.labelEn}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B5244]">
                    {lang === "fr" ? flavor.notesFr : flavor.notesEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
