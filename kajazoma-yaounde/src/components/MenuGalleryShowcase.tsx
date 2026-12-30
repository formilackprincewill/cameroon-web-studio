"use client";

import { useState } from "react";
import {
  Check,
  Palette,
  Plus,
  Sparkles,
  UtensilsCrossed,
  Wine,
  Flame,
} from "lucide-react";
import {
  CATALOG_ITEMS,
  CATALOG_TABS,
  type CatalogItem,
  type CatalogTabId,
  formatXaf,
} from "@/lib/catalog";

interface MenuGalleryShowcaseProps {
  selectedItems: Record<string, number>;
  onToggleItem: (item: CatalogItem) => void;
}

const TAB_ICONS: Record<CatalogTabId, typeof UtensilsCrossed> = {
  cuisine: UtensilsCrossed,
  tapas: Flame,
  cocktails: Wine,
  expositions: Palette,
};

export function MenuGalleryShowcase({
  selectedItems,
  onToggleItem,
}: MenuGalleryShowcaseProps) {
  const [activeTab, setActiveTab] = useState<CatalogTabId>("cuisine");

  const currentTab =
    CATALOG_TABS.find((t) => t.id === activeTab) ?? CATALOG_TABS[0];
  const visibleItems = CATALOG_ITEMS.filter((item) => item.tab === activeTab);

  return (
    <section
      id="carte-galerie"
      className="relative border-t border-[#171513]/10 bg-[#FAF7F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C2592E]">
              La Carte &amp; La Galerie
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#171513] sm:text-5xl lg:text-[3.4rem]">
              Une curatelle culinaire &amp; artistique au cœur de Bastos
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#5F5850]">
              Découvrez notre cuisine Afro-Fusion inspirée des grands terroirs
              camerounais, nos grillades de terrasse, nos cocktails botaniques
              et notre programme d&apos;expositions d&apos;art contemporain.
              Pré-sélectionnez vos envies pour préparer votre table.
            </p>
          </div>
        </div>

        {/* Architectural Feature Banner with /images/gallery.jpg */}
        <div className="mt-12 grid overflow-hidden rounded-2xl border border-[#171513]/12 bg-[#171513] text-[#FAF7F2] lg:grid-cols-12">
          <div className="relative min-h-[290px] sm:min-h-[360px] lg:col-span-7">
            <img
              src="/images/gallery.jpg"
              alt="Galerie d'Art Contemporain Africain et espace dîner Kajazoma à Bastos, Yaoundé"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171513]/85 via-[#171513]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#171513]/25 lg:to-[#171513]" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 bg-[#171513]/75 px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#FAF7F2] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#B8924A]" />
                Exposition Permanente &amp; Éphémère
              </span>
              <span className="text-xs uppercase tracking-[0.22em] text-[#FAF7F2]/80">
                Bastos · Yaoundé
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B8924A]">
                {currentTab.eyebrow}
              </p>
              <h3 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-[#FAF7F2] sm:text-4xl">
                {currentTab.label}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/75 sm:text-base">
                {currentTab.intro}
              </p>
            </div>

            <div className="mt-8 border-t border-[#FAF7F2]/15 pt-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#FAF7F2]/60">
                <span>Horaires Galerie &amp; Table</span>
                <span className="text-[#B8924A]">Mar – Dim</span>
              </div>
              <p className="mt-2 text-sm text-[#FAF7F2]/90">
                11h30 – 23h30 · Soirées Acoustiques &amp; Lounge jusqu&apos;à
                01h00 le week-end
              </p>
            </div>
          </div>
        </div>

        {/* 4 Interactive Category Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2.5 border-b border-[#171513]/12 pb-5"
          role="tablist"
          aria-label="Catégories de la carte et de la galerie"
        >
          {CATALOG_TABS.map((tab) => {
            const Icon = TAB_ICONS[tab.id];
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#171513] text-[#FAF7F2] shadow-sm"
                    : "border border-[#171513]/15 bg-white/70 text-[#171513] hover:border-[#C2592E] hover:text-[#C2592E]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? "text-[#B8924A]" : "text-[#C2592E]"
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Catalog Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleItems.map((item) => {
            const qty = selectedItems[item.id] ?? 0;
            const isSelected = qty > 0;

            return (
              <article
                key={item.id}
                className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
                  isSelected
                    ? "border-[#C2592E] bg-[#FFFDF9] shadow-md shadow-[#C2592E]/5"
                    : "border-[#171513]/10 bg-white/80 hover:border-[#B8924A]/60 hover:bg-white"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-editorial text-2xl font-semibold leading-snug text-[#171513]">
                          {item.name}
                        </h4>
                        {item.tag && (
                          <span className="rounded-full bg-[#C2592E]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#C2592E]">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#B8924A]">
                        {item.subtitle}
                      </p>
                    </div>
                    <p className="shrink-0 font-editorial text-2xl font-semibold text-[#171513]">
                      {formatXaf(item.priceXaf)}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5F5850]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#171513]/8 pt-4">
                  <span className="text-xs text-[#5F5850]">
                    {isSelected
                      ? "Ajouté à votre pré-sélection"
                      : "Disponible sur place ou en pré-commande"}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleItem(item)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#C2592E] text-[#FAF7F2] hover:bg-[#9E431E]"
                        : "border border-[#171513]/20 text-[#171513] hover:border-[#171513] hover:bg-[#171513] hover:text-[#FAF7F2]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Sélectionné ({qty})
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Pré-sélectionner
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
