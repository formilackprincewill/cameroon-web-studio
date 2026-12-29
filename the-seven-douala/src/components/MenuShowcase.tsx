"use client";

import { useState } from "react";
import { Sparkles, Users, ArrowUpRight, Wine } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatXaf,
  type MenuCategoryId,
  type MenuItem,
} from "@/lib/catalog";

interface MenuShowcaseProps {
  onSelectItemForBooking: (item: MenuItem) => void;
}

export function MenuShowcase({ onSelectItemForBooking }: MenuShowcaseProps) {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("entrees-tapas");

  const currentCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ??
    MENU_CATEGORIES[0];

  const items = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="carte"
      className="relative border-t border-[#D4AF37]/15 bg-[#0F0D14] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top split: Header + VIP Lounge visual card */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
              La Carte &amp; Carrés VIP
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#FAF8F5] sm:text-5xl">
              Saveurs d&apos;auteur &amp;{" "}
              <span className="italic text-[#EBCF70]">esprit lounge</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B6AEA0] sm:text-base">
              Parcourez nos quatre univers culinaires et cocktails. Vous pouvez
              pré-sélectionner un plateau partage, une bouteille VIP ou une
              formule directement dans votre réservation en ligne.
            </p>

            {/* Category Tabs */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {MENU_CATEGORIES.map((category) => {
                const isActive = category.id === activeCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    className={`rounded-full px-4 py-2.5 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                      isActive
                        ? "bg-gradient-to-r from-[#D4AF37] to-[#D97706] text-[#0B0A0E] shadow-lg shadow-[#D4AF37]/20"
                        : "border border-[#D4AF37]/25 bg-[#16131D] text-[#FAF8F5]/80 hover:border-[#D4AF37]/60 hover:text-[#FAF8F5]"
                    }`}
                  >
                    {category.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-[#16131D] shadow-2xl">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/lounge.jpg"
                  alt="Ambiance Carré VIP & Lounge à The Seven Bonamoussadi"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A0E] via-[#0B0A0E]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0B0A0E]/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#EBCF70] backdrop-blur-md">
                  <Wine className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Carré VIP Velvet &amp; Bar Lounge
                </div>
                <h3 className="mt-2.5 font-editorial text-2xl font-semibold text-[#FAF8F5]">
                  Service Bouteille &amp; Tables Privées
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#FAF8F5]/80 sm:text-sm">
                  Réservez votre carré VIP dès maintenant pour vos afterworks du
                  vendredi, anniversaires et célébrations à Bonamoussadi.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Active category header */}
        <div className="mt-14 flex flex-col justify-between gap-2 border-b border-[#D4AF37]/20 pb-5 sm:flex-row sm:items-end">
          <div>
            <h3 className="font-editorial text-2xl font-semibold text-[#FAF8F5] sm:text-3xl">
              {currentCategory.label}
            </h3>
            <p className="mt-1 text-sm text-[#B6AEA0]">
              {currentCategory.subtitle}
            </p>
          </div>
          <span className="text-xs font-medium uppercase tracking-widest text-[#D4AF37]">
            Tarifs nets en FCFA (XAF)
          </span>
        </div>

        {/* Menu Items Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#D4AF37]/18 bg-[#15121C] p-6 transition-all duration-300 hover:border-[#D4AF37]/50 hover:bg-[#1A1623]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-editorial text-lg font-semibold text-[#FAF8F5] sm:text-xl">
                        {item.name}
                      </h4>
                      {item.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#EBCF70]">
                          <Sparkles className="h-2.5 w-2.5" />
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.serves && (
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#D4AF37]">
                        <Users className="h-3.5 w-3.5" />
                        {item.serves}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 font-editorial text-lg font-bold text-[#EBCF70]">
                    {formatXaf(item.priceXaf)}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#B6AEA0]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-end border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectItemForBooking(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37] transition-colors hover:text-[#EBCF70]"
                >
                  Pré-sélectionner pour ma réservation
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
