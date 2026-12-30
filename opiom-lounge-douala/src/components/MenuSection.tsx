"use client";

import { useState } from "react";
import { Sparkles, Plus, Check, Flame } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  formatXaf,
} from "@/lib/catalog";

interface MenuSectionProps {
  selectedPackageId: string;
  onSelectPackage: (itemId: string) => void;
}

export function MenuSection({
  selectedPackageId,
  onSelectPackage,
}: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<MenuCategoryId>("cocktails");

  const activeCategory =
    MENU_CATEGORIES.find((c) => c.id === activeTab) ?? MENU_CATEGORIES[0];
  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeTab);

  const handleSelectAndScroll = (itemId: string) => {
    onSelectPackage(itemId);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="carte"
      className="relative border-t border-white/10 bg-[#0D0D13] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Visual Spotlight */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#EAB308]">
              La Carte &amp; Packs VIP
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF9F6] sm:text-5xl">
              Cocktails Fumés, Braise Fine &amp; Service Bouteilles.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#FAF9F6]/75 sm:text-base">
              Explorez nos quatre univers tarifés en Francs CFA. Cliquez sur un
              pack bouteille, un salon privé ou un plateau partage pour le
              pré-sélectionner directement dans votre réservation VIP.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-3xl border border-[#EAB308]/30 bg-[#12121A] shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              <img
                src="/images/grill.jpg"
                alt="Plateau Royal Opiom : ailes glacées, brochettes suya, gambas braisées, alloco et cocktail fumé"
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-72"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-[#09090D]/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9F1239] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]">
                    <Flame className="h-3 w-3 text-[#EAB308]" />
                    Braise du Chef
                  </span>
                  <p className="font-display mt-2 text-lg font-bold text-[#FAF9F6]">
                    Plateau Royal Opiom &amp; Cocktail Fumé
                  </p>
                </div>
                <span className="shrink-0 rounded-xl border border-[#EAB308]/50 bg-[#09090D]/85 px-3 py-1.5 text-xs font-bold text-[#EAB308]">
                  32 000 FCFA
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Catégories de la carte Opiom Lounge"
          className="mt-12 flex flex-wrap gap-2.5 border-b border-white/10 pb-5"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] transition-all sm:text-sm ${
                  isActive
                    ? "bg-[#EAB308] text-[#09090D] shadow-[0_0_24px_rgba(234,179,8,0.35)]"
                    : "border border-white/15 bg-[#12121A] text-[#FAF9F6]/75 hover:border-[#EAB308]/50 hover:text-[#FAF9F6]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Tagline */}
        <div className="mt-6 flex items-center gap-2 text-sm text-[#FAF9F6]/70">
          <Sparkles className="h-4 w-4 shrink-0 text-[#EAB308]" />
          <span>{activeCategory.tagline}</span>
        </div>

        {/* Menu Items Grid */}
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {filteredItems.map((item) => {
            const isSelected = selectedPackageId === item.id;
            return (
              <div
                key={item.id}
                className={`group flex flex-col justify-between rounded-3xl border p-6 transition-all ${
                  isSelected
                    ? "border-[#EAB308] bg-[#1A1710] shadow-[0_0_30px_rgba(234,179,8,0.12)]"
                    : "border-white/10 bg-[#12121A] hover:border-[#EAB308]/40"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold text-[#FAF9F6] sm:text-xl">
                          {item.name}
                        </h3>
                        {item.badge && (
                          <span className="rounded-full border border-[#9F1239]/60 bg-[#9F1239]/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      {item.serves && (
                        <p className="mt-1 text-xs font-medium text-[#EAB308]/85">
                          Idéal pour {item.serves}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 font-display text-base font-extrabold text-[#EAB308] sm:text-lg">
                      {formatXaf(item.priceXaf)}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#FAF9F6]/70">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#FAF9F6]/45">
                    Service à table · Carrefour Ancien JC
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectAndScroll(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                      isSelected
                        ? "bg-[#EAB308] text-[#09090D]"
                        : "border border-[#EAB308]/40 bg-[#EAB308]/10 text-[#EAB308] hover:bg-[#EAB308] hover:text-[#09090D]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Sélectionné
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Pré-sélectionner
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
