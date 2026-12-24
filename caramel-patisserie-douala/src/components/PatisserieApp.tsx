"use client";

import { useState } from "react";
import {
  CATALOG_ITEMS,
  type CatalogItem,
  type Language,
  type OrderType,
} from "@/lib/catalog";
import { DICTIONARY } from "@/lib/i18n";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AtelierShowcase } from "./AtelierShowcase";
import { MenuShowcase } from "./MenuShowcase";
import {
  OrderConfigurator,
  type ConfiguratorPreset,
} from "./OrderConfigurator";
import { OrderTracker } from "./OrderTracker";
import { BoutiqueContact } from "./BoutiqueContact";
import { Footer } from "./Footer";

export function PatisserieApp() {
  const [lang, setLang] = useState<Language>("fr");
  const [menuTab, setMenuTab] = useState<OrderType>("pastry_box");
  const [preset, setPreset] = useState<ConfiguratorPreset | null>(null);
  const [externalLookupCode, setExternalLookupCode] = useState<{
    code: string;
    nonce: number;
  } | null>(null);

  const t = DICTIONARY[lang];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleConfigureItem = (item: CatalogItem) => {
    setPreset({
      orderType: item.orderType,
      productName: item.productName,
      nonce: Date.now(),
    });
    scrollToSection("commander");
  };

  const handleOrderCakeHero = () => {
    const defaultCake =
      CATALOG_ITEMS.find((i) => i.id === "gateau-anniversaire-16-20") ??
      CATALOG_ITEMS.find((i) => i.orderType === "custom_cake")!;
    setPreset({
      orderType: "custom_cake",
      productName: defaultCake.productName,
      nonce: Date.now(),
    });
    scrollToSection("commander");
  };

  const handleTrackCode = (code: string) => {
    setExternalLookupCode({ code, nonce: Date.now() });
    scrollToSection("suivi");
  };

  return (
    <div className="min-h-screen bg-[#FCF9F4] text-[#231712]">
      <Navbar
        lang={lang}
        setLang={setLang}
        t={t}
        onQuickSelectCategory={(category) => setMenuTab(category)}
      />

      <main>
        <HeroSection t={t} onOrderCakeClick={handleOrderCakeHero} />
        <AtelierShowcase t={t} />
        <MenuShowcase
          lang={lang}
          t={t}
          activeTab={menuTab}
          setActiveTab={setMenuTab}
          onConfigureItem={handleConfigureItem}
        />
        <OrderConfigurator
          lang={lang}
          t={t}
          preset={preset}
          onTrackCode={handleTrackCode}
        />
        <OrderTracker
          lang={lang}
          t={t}
          externalLookupCode={externalLookupCode}
        />
        <BoutiqueContact lang={lang} t={t} />
      </main>

      <Footer lang={lang} t={t} />
    </div>
  );
}
