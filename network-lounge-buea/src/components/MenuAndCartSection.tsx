"use client";

import { useState } from "react";
import {
  Flame,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Clock,
  UtensilsCrossed,
  Wine,
  Users,
  Check,
  ArrowRight,
} from "lucide-react";
import {
  MENU_ITEMS,
  VIP_TABLE_PACKAGES,
  formatXAF,
  type MenuCategory,
} from "@/lib/catalog";

interface MenuAndCartSectionProps {
  cart: Record<string, number>;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onProceedToOrder: () => void;
  onSelectVipTable: (tablePackageId: string) => void;
}

const CATEGORIES: Array<{ id: "all" | MenuCategory; label: string }> = [
  { id: "all", label: "All Specialties" },
  { id: "charcoal-grill", label: "Charcoal Grill" },
  { id: "platters", label: "BBQ Platters" },
  { id: "cocktails-bottles", label: "Cocktails & Bottles" },
];

export default function MenuAndCartSection({
  cart,
  onIncrement,
  onDecrement,
  onProceedToOrder,
  onSelectVipTable,
}: MenuAndCartSectionProps) {
  const [viewMode, setViewMode] = useState<"menu" | "vip-tables">("menu");
  const [activeCategory, setActiveCategory] = useState<"all" | MenuCategory>("all");

  const filteredItems =
    activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const cartEntries = MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map(
    (item) => ({
      item,
      quantity: cart[item.id] ?? 0,
    })
  );

  const totalItems = cartEntries.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalXaf = cartEntries.reduce(
    (sum, entry) => sum + entry.item.priceXaf * entry.quantity,
    0
  );

  return (
    <section
      id="menu"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[#D68838]/15"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#9E2A2B]/10 via-transparent to-transparent"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header + Mode Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#D68838] mb-3">
              <Flame className="w-3.5 h-3.5" />
              <span>From The Live Charcoal Pit & Cocktail Bar</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F7F2EA] leading-[1.1]">
              Charcoal Grills, Craft Cocktails &{" "}
              <span className="italic text-[#D68838]">VIP Lounge Tables</span>
            </h2>
            <p className="mt-4 text-[#C8BEB2] text-base sm:text-lg leading-relaxed">
              Every dish is seared to order over hardwood embers on Chief Street.
              Build your takeout or Molyko delivery tray below, or toggle to reserve
              an air-conditioned VIP lounge table.
            </p>
          </div>

          {/* Interactive Toggle: Charcoal Menu vs Reserve VIP Table */}
          <div
            role="tablist"
            aria-label="Browse Menu or Reserve VIP Table"
            className="inline-flex p-1.5 rounded-full bg-[#1B1715] border border-[#D68838]/25 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "menu"}
              onClick={() => setViewMode("menu")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                viewMode === "menu"
                  ? "bg-[#D68838] text-[#110F0E] shadow-lg shadow-[#D68838]/25"
                  : "text-[#C8BEB2] hover:text-[#F7F2EA]"
              }`}
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Grill & Bar Menu</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "vip-tables"}
              onClick={() => setViewMode("vip-tables")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                viewMode === "vip-tables"
                  ? "bg-[#9E2A2B] text-[#F7F2EA] shadow-lg shadow-[#9E2A2B]/30"
                  : "text-[#C8BEB2] hover:text-[#F7F2EA]"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Reserve VIP Table</span>
            </button>
          </div>
        </div>

        {viewMode === "menu" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Menu Cards Column */}
            <div className="lg:col-span-8">
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2.5 mb-7">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all cursor-pointer border ${
                      activeCategory === cat.id
                        ? "bg-[#F7F2EA] text-[#110F0E] border-[#F7F2EA]"
                        : "bg-[#1B1715]/80 text-[#C8BEB2] border-[#D68838]/20 hover:border-[#D68838]/55 hover:text-[#F7F2EA]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {filteredItems.map((item) => {
                  const qty = cart[item.id] ?? 0;
                  const isDrink = item.category === "cocktails-bottles";
                  return (
                    <article
                      key={item.id}
                      className={`velvet-card velvet-card-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between ${
                        qty > 0 ? "ring-1 ring-[#D68838]/60" : ""
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D68838]">
                            {isDrink ? (
                              <Wine className="w-3.5 h-3.5" />
                            ) : (
                              <Flame className="w-3.5 h-3.5 text-[#9E2A2B]" />
                            )}
                            {item.categoryLabel}
                          </span>
                          {item.badge && (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#9E2A2B]/25 text-[#F7F2EA] border border-[#9E2A2B]/50">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display text-xl font-semibold text-[#F7F2EA] leading-snug">
                          {item.name}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#C8BEB2] leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#D68838]/15">
                        <div className="flex items-center justify-between text-xs text-[#C8BEB2]/80 mb-3.5">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#D68838]" />
                            {item.prepTime}
                          </span>
                          {item.spiceNote && <span>{item.spiceNote}</span>}
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <span className="block text-[10px] uppercase tracking-widest text-[#C8BEB2]/70">
                              Price
                            </span>
                            <span className="text-lg font-bold text-[#D68838]">
                              {formatXAF(item.priceXaf)}
                            </span>
                          </div>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => onIncrement(item.id)}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D68838]/15 hover:bg-[#D68838] text-[#F7F2EA] hover:text-[#110F0E] border border-[#D68838]/40 text-sm font-semibold transition-all cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                              <span>Add</span>
                            </button>
                          ) : (
                            <div className="inline-flex items-center gap-2 rounded-xl bg-[#110F0E] border border-[#D68838]/50 p-1">
                              <button
                                type="button"
                                aria-label={`Remove one ${item.name}`}
                                onClick={() => onDecrement(item.id)}
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#F7F2EA] hover:bg-[#9E2A2B]/40 transition-colors cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-bold text-[#F7F2EA]">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Add one more ${item.name}`}
                                onClick={() => onIncrement(item.id)}
                                className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#D68838] text-[#110F0E] hover:bg-[#E7A55B] transition-colors cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Interactive Live Cart Tray Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="velvet-card rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between pb-4 border-b border-[#D68838]/15">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#D68838]/15 border border-[#D68838]/30 flex items-center justify-center text-[#D68838]">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F7F2EA]">
                        Your Grill Tray
                      </h3>
                      <p className="text-xs text-[#C8BEB2]">
                        Takeout or Molyko Delivery (from 9:30 AM)
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#D68838]/20 text-[#D68838]">
                    {totalItems} {totalItems === 1 ? "item" : "items"}
                  </span>
                </div>

                {cartEntries.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-sm text-[#C8BEB2] leading-relaxed">
                      Your charcoal grill tray is empty. Tap{" "}
                      <span className="text-[#D68838] font-semibold">+ Add</span>{" "}
                      on any whole fish, mixed grill feast, or house cocktail to
                      begin.
                    </p>
                    <button
                      type="button"
                      onClick={() => setViewMode("vip-tables")}
                      className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D68838] hover:text-[#F7F2EA] transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Or browse VIP AC Lounge Tables</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <ul className="divide-y divide-[#D68838]/10 my-4 max-h-72 overflow-y-auto pr-1">
                      {cartEntries.map(({ item, quantity }) => (
                        <li
                          key={item.id}
                          className="py-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#F7F2EA] truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#C8BEB2] mt-0.5">
                              {formatXAF(item.priceXaf)} × {quantity} ={" "}
                              <span className="text-[#D68838] font-semibold">
                                {formatXAF(item.priceXaf * quantity)}
                              </span>
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.name}`}
                              onClick={() => onDecrement(item.id)}
                              className="w-7 h-7 rounded-lg bg-[#110F0E] border border-[#D68838]/25 flex items-center justify-center text-[#F7F2EA] hover:border-[#D68838] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-bold text-[#F7F2EA]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.name}`}
                              onClick={() => onIncrement(item.id)}
                              className="w-7 h-7 rounded-lg bg-[#110F0E] border border-[#D68838]/25 flex items-center justify-center text-[#F7F2EA] hover:border-[#D68838] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-4 border-t border-[#D68838]/20 space-y-2">
                      <div className="flex items-center justify-between text-sm text-[#C8BEB2]">
                        <span>Authoritative Kitchen Total</span>
                        <span className="text-xl font-bold text-[#D68838]">
                          {formatXAF(totalXaf)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#C8BEB2]/75">
                        Pay on delivery, mobile money, or at Chief Street counter.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onProceedToOrder}
                      className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#D68838] hover:bg-[#E7A55B] text-[#110F0E] font-bold text-sm transition-all shadow-lg shadow-[#D68838]/20 cursor-pointer"
                    >
                      <span>Checkout Takeout / Delivery</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <div className="mt-5 pt-4 border-t border-[#D68838]/10 flex items-center justify-between text-xs text-[#C8BEB2]">
                  <span>Planning to dine in tonight?</span>
                  <button
                    type="button"
                    onClick={() => setViewMode("vip-tables")}
                    className="font-semibold text-[#D68838] hover:underline cursor-pointer"
                  >
                    Reserve VIP Table →
                  </button>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          /* VIP Lounge Table Tiers View */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIP_TABLE_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className={`velvet-card velvet-card-hover rounded-3xl p-7 flex flex-col justify-between relative overflow-hidden ${
                  pkg.featured
                    ? "ring-1 ring-[#D68838]/60 bg-gradient-to-b from-[#261D17] to-[#171311]"
                    : ""
                }`}
              >
                {pkg.featured && (
                  <div className="absolute top-5 right-5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#D68838] text-[#110F0E]">
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D68838] mb-3">
                    <Users className="w-4 h-4" />
                    <span>{pkg.guestsRange}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#F7F2EA] leading-snug pr-16">
                    {pkg.name}
                  </h3>

                  <div className="mt-4 pb-4 border-b border-[#D68838]/15">
                    <span className="text-2xl font-bold text-[#D68838]">
                      {pkg.creditXaf === 0 ? "0 XAF" : formatXAF(pkg.creditXaf)}
                    </span>
                    <span className="block text-xs text-[#C8BEB2] mt-1">
                      {pkg.creditXaf === 0
                        ? "Zero upfront deposit required"
                        : `${pkg.creditLabel} — 100% redeemable on drinks & grill`}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-[#C8BEB2] leading-relaxed">
                    {pkg.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-2.5 text-sm text-[#F7F2EA]/90"
                      >
                        <Check className="w-4 h-4 text-[#D68838] shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectVipTable(pkg.id)}
                  className={`mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                    pkg.featured
                      ? "bg-[#D68838] hover:bg-[#E7A55B] text-[#110F0E] shadow-lg shadow-[#D68838]/20"
                      : "bg-[#9E2A2B] hover:bg-[#BD3738] text-[#F7F2EA]"
                  }`}
                >
                  <span>Reserve This Table</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
