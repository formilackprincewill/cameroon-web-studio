"use client";

import { useState } from "react";
import {
  ArrowRight,
  Flame,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Wine,
  Utensils,
} from "lucide-react";
import {
  MENU_ITEMS,
  formatXaf,
  type MenuCategory,
} from "@/lib/catalog";

interface MenuAndCartSectionProps {
  cart: Record<string, number>;
  onUpdateQty: (itemId: string, delta: number) => void;
  onProceedToCheckout: () => void;
}

const CATEGORIES: { id: "all" | MenuCategory; label: string }[] = [
  { id: "all", label: "All Offerings" },
  { id: "grill", label: "Charcoal Grill" },
  { id: "local", label: "Local Favorites" },
  { id: "drinks", label: "Cocktails & Shots" },
];

export default function MenuAndCartSection({
  cart,
  onUpdateQty,
  onProceedToCheckout,
}: MenuAndCartSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | MenuCategory>("all");

  const filteredItems =
    activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const cartEntries = MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map(
    (item) => ({
      item,
      qty: cart[item.id] ?? 0,
    })
  );

  const totalCount = cartEntries.reduce((sum, entry) => sum + entry.qty, 0);
  const subtotalXaf = cartEntries.reduce(
    (sum, entry) => sum + entry.item.priceXaf * entry.qty,
    0
  );

  return (
    <section id="menu" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9933C]">
              <Flame className="h-3.5 w-3.5" />
              From the Live Charcoal Pit &amp; Craft Bar
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#F6F3EC] sm:text-5xl">
              Grill, Local Pots &amp;{" "}
              <span className="italic text-[#D9933C]">Signature Cocktails</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C9C3B6] sm:text-base">
              Every plate is cooked fresh to order in Molyko. Build your tray
              below for fast pickup at Malingo Street or chilled delivery across
              Buea.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#D9933C] text-[#101914]"
                      : "border border-[#F6F3EC]/15 bg-[#1C3D2E]/40 text-[#C9C3B6] hover:border-[#D9933C]/50 hover:text-[#F6F3EC]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid + Sticky Cart Tray */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Menu Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {filteredItems.map((item) => {
              const qty = cart[item.id] ?? 0;
              return (
                <article
                  key={item.id}
                  className="botanical-card group flex flex-col justify-between rounded-2xl p-6 transition duration-300 hover:border-[#D9933C]/45"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C3D2E]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E7AE62]">
                        {item.category === "drinks" ? (
                          <Wine className="h-3 w-3" />
                        ) : item.category === "grill" ? (
                          <Flame className="h-3 w-3" />
                        ) : (
                          <Utensils className="h-3 w-3" />
                        )}
                        {item.categoryLabel}
                      </span>
                      {item.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#D9933C]/35 bg-[#D9933C]/10 px-2.5 py-1 text-[10px] font-semibold text-[#D9933C]">
                          <Sparkles className="h-2.5 w-2.5" />
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial mt-4 text-xl font-semibold text-[#F6F3EC] transition-colors group-hover:text-[#E7AE62]">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#C9C3B6]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F6F3EC]/10 pt-4">
                    <div>
                      <p className="text-lg font-bold text-[#F6F3EC]">
                        {formatXaf(item.priceXaf)}
                      </p>
                      <p className="text-[11px] text-[#C9C3B6]/80">
                        Prep: {item.prepTime}
                      </p>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D9933C]/50 bg-[#D9933C]/15 px-4 py-2 text-xs font-semibold text-[#F6F3EC] transition hover:bg-[#D9933C] hover:text-[#101914]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add to Tray
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#D9933C] bg-[#101914] p-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C3D2E] text-[#F6F3EC] transition hover:bg-[#D9933C] hover:text-[#101914]"
                          aria-label={`Remove one ${item.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-sm font-bold text-[#F6F3EC]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D9933C] text-[#101914] transition hover:bg-[#E7AE62]"
                          aria-label={`Add one more ${item.name}`}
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

          {/* Sticky Order Tray */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-[#D9933C]/30 bg-[#15221B]/95 p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#F6F3EC]/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 text-[#D9933C]" />
                  <h3 className="font-editorial text-xl font-semibold text-[#F6F3EC]">
                    Your Klass Tray
                  </h3>
                </div>
                <span className="rounded-full bg-[#1C3D2E] px-3 py-1 text-xs font-semibold text-[#E7AE62]">
                  {totalCount} {totalCount === 1 ? "item" : "items"}
                </span>
              </div>

              {cartEntries.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-[#C9C3B6]">
                    Your tray is empty. Tap <strong className="text-[#F6F3EC]">Add to Tray</strong>{" "}
                    on any charcoal grill plate, Ndolé, or signature cocktail.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {cartEntries.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#F6F3EC]/8 bg-[#101914]/70 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#F6F3EC]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#C9C3B6]">
                          {qty} × {formatXaf(item.priceXaf)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#E7AE62]">
                          {formatXaf(item.priceXaf * qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="rounded-full border border-[#F6F3EC]/15 p-1 text-[#C9C3B6] hover:border-[#D9933C] hover:text-[#F6F3EC]"
                          aria-label={`Decrease ${item.name}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 border-t border-[#F6F3EC]/10 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#C9C3B6]">Grill &amp; Bar Subtotal</span>
                  <span className="text-lg font-bold text-[#F6F3EC]">
                    {formatXaf(subtotalXaf)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#C9C3B6]/80">
                  Server-verified XAF pricing. Pickup at Malingo Street is free;
                  Buea delivery starts at 500 XAF.
                </p>

                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  disabled={totalCount === 0}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#D9933C] px-6 py-3.5 text-sm font-bold text-[#101914] transition hover:bg-[#E7AE62] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Checkout Takeout / Delivery
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
