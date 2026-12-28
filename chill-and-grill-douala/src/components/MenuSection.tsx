"use client";

import { useState } from "react";
import {
  Flame,
  Plus,
  Minus,
  ShoppingBag,
  Sparkles,
  Users,
  ArrowRight,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatXaf,
  type MenuCategoryId,
} from "@/lib/catalog";

interface MenuSectionProps {
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  cartCount: number;
  cartTotal: number;
  onProceedToOrder: () => void;
}

export default function MenuSection({
  cart,
  onAddItem,
  onRemoveItem,
  cartCount,
  cartTotal,
  onProceedToOrder,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("grillades");

  const currentCategory = MENU_CATEGORIES.find((c) => c.id === activeCategory)!;
  const items = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="carte"
      className="relative bg-[#FAF9F6] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAB308]">
              <Flame className="h-3.5 w-3.5 text-[#EA580C]" />
              La Carte du Grill &amp; du Bar
            </div>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-5xl">
              Braise vive, saveurs de Douala &amp; cocktails givrés.
            </h2>
            <p className="mt-3 text-base text-[#111111]/70 sm:text-lg">
              Chaque poisson et grillade est saisi à la commande sur charbon de
              bois. Ajoutez vos plats favoris pour les pré-commander à table ou
              à emporter.
            </p>
          </div>

          {cartCount > 0 && (
            <button
              type="button"
              onClick={onProceedToOrder}
              className="inline-flex items-center justify-between gap-4 rounded-2xl bg-[#111111] px-5 py-3.5 text-left text-[#FAF9F6] shadow-xl transition hover:bg-[#1f1c1a]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EA580C] text-white">
                  <ShoppingBag className="h-5 w-5" />
                </span>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-[#EAB308]">
                    {cartCount} article{cartCount > 1 ? "s" : ""} sélectionné
                    {cartCount > 1 ? "s" : ""}
                  </span>
                  <span className="font-display text-base font-bold">
                    {formatXaf(cartTotal)}
                  </span>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-[#EA580C]" />
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#111111]/10 pb-6">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#111111] text-[#FAF9F6] shadow-lg shadow-[#111111]/15"
                    : "border border-[#111111]/15 bg-white text-[#111111]/75 hover:border-[#EA580C] hover:text-[#EA580C]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Tagline */}
        <div className="mt-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-[#111111]/70">
            {currentCategory.tagline}
          </p>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#EA580C]">
            Prix nets en Francs CFA (XAF)
          </span>
        </div>

        {/* Menu Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const qty = cart[item.id] || 0;
            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between rounded-3xl border bg-white p-6 transition-all duration-200 ${
                  qty > 0
                    ? "border-[#EA580C] ring-2 ring-[#EA580C]/15 shadow-lg"
                    : "border-[#111111]/10 hover:border-[#111111]/25 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EA580C]/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#EA580C]">
                          <Sparkles className="h-3 w-3" />
                          {item.badge}
                        </span>
                      )}
                      {item.serves && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#111111]/5 px-2.5 py-0.5 text-[11px] font-semibold text-[#111111]/70">
                          <Users className="h-3 w-3" />
                          {item.serves}
                        </span>
                      )}
                    </div>
                    {item.spicyLevel && item.spicyLevel > 0 ? (
                      <span
                        title={
                          item.spicyLevel === 2
                            ? "Épicé / Pimenté"
                            : "Légèrement relevé"
                        }
                        className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#EA580C]"
                      >
                        {Array.from({ length: item.spicyLevel }).map((_, i) => (
                          <Flame key={i} className="h-3.5 w-3.5 fill-[#EA580C]" />
                        ))}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-display mt-3.5 text-xl font-bold leading-snug text-[#111111]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#111111]/65">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#111111]/8 pt-4">
                  <span className="font-display text-lg font-extrabold text-[#111111]">
                    {formatXaf(item.priceXaf)}
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddItem(item.id)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-bold text-[#FAF9F6] transition hover:bg-[#EA580C]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Ajouter
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#111111] p-1 text-white">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Retirer ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#EA580C]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[1.5rem] text-center text-xs font-bold">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddItem(item.id)}
                        aria-label={`Ajouter ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EA580C] transition hover:bg-[#C2410C]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
