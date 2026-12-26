"use client";

import { useState } from "react";
import { Check, Plus, Sparkles, UtensilsCrossed } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  formatXaf,
} from "@/lib/catalog";

interface MenuSectionProps {
  preselectedIds: string[];
  onTogglePreselect: (id: string) => void;
}

export function MenuSection({
  preselectedIds,
  onTogglePreselect,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("entrees");

  const currentCategory = MENU_CATEGORIES.find((c) => c.id === activeCategory);
  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section
      id="carte"
      className="relative bg-[#102A24] py-20 text-[#FAF7F2] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#C89B3C]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              La Carte du Chef
            </span>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#FAF7F2] sm:text-4xl lg:text-[2.75rem]">
              Saveurs du Terroir &amp; Inspirations Méditerranéennes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/75 sm:text-base">
              Sélectionnez vos plats favoris pour les pré-indiquer lors de votre
              réservation de table — notre cuisine préparera votre accueil avec
              soin.
            </p>
          </div>

          {preselectedIds.length > 0 && (
            <a
              href="#reservation"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#C89B3C]/60 bg-[#C89B3C]/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#DFBA67] transition-colors hover:bg-[#C89B3C] hover:text-[#102A24] md:self-end"
            >
              <span>
                {preselectedIds.length} plat{preselectedIds.length > 1 ? "s" : ""}{" "}
                pré-sélectionné{preselectedIds.length > 1 ? "s" : ""}
              </span>
              <span>→ Réserver</span>
            </a>
          )}
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Catégories de la carte"
          className="mt-10 flex flex-wrap gap-2.5 border-b border-[#FAF7F2]/12 pb-6"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all sm:text-sm sm:normal-case sm:tracking-normal ${
                  isActive
                    ? "bg-[#C89B3C] text-[#102A24] shadow-md"
                    : "border border-[#FAF7F2]/20 bg-[#183D35]/40 text-[#FAF7F2]/80 hover:border-[#C89B3C]/60 hover:text-[#FAF7F2]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {currentCategory && (
          <p className="mt-6 font-editorial text-lg italic text-[#DFBA67]/90">
            {currentCategory.subtitle}
          </p>
        )}

        {/* Menu Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredItems.map((item) => {
            const selected = preselectedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                  selected
                    ? "border-[#C89B3C] bg-[#183D35]/85 shadow-lg"
                    : "border-[#FAF7F2]/12 bg-[#0D231E]/75 hover:border-[#C89B3C]/45 hover:bg-[#14332C]/75"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-editorial text-xl font-semibold text-[#FAF7F2]">
                        {item.name}
                      </h3>
                      {item.signature && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#C89B3C]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DFBA67]">
                          <Sparkles className="h-3 w-3" />
                          Signature
                        </span>
                      )}
                      {item.tag && !item.signature && (
                        <span className="rounded-full border border-[#FAF7F2]/20 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#FAF7F2]/70">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <span className="shrink-0 font-semibold text-[#DFBA67]">
                      {formatXaf(item.priceXaf)}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#FAF7F2]/10 pt-4">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#FAF7F2]/50">
                    Service midi &amp; soir
                  </span>
                  <button
                    type="button"
                    onClick={() => onTogglePreselect(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? "bg-[#C89B3C] text-[#102A24]"
                        : "border border-[#FAF7F2]/20 text-[#FAF7F2]/85 hover:border-[#C89B3C] hover:text-[#DFBA67]"
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Pré-sélectionné
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Ajouter à ma table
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
