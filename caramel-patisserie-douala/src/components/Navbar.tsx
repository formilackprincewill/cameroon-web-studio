"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle, Lock } from "lucide-react";
import { BUSINESS_INFO, type Language, type OrderType } from "@/lib/catalog";
import type { Dictionary } from "@/lib/i18n";

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Dictionary;
  onQuickSelectCategory: (category: OrderType) => void;
}

export function Navbar({
  lang,
  setLang,
  t,
  onQuickSelectCategory,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCategoryJump = (category: OrderType) => {
    setMobileOpen(false);
    onQuickSelectCategory(category);
    const el = document.getElementById("la-carte");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8DCCB]/80 bg-[#FCF9F4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <a
          href="#accueil"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B97335]/50 bg-[#231712] font-display text-xl font-semibold italic text-[#FCF9F4] transition-transform duration-300 group-hover:scale-105">
            C
          </span>
          <div className="leading-tight">
            <span className="block font-display text-2xl font-semibold tracking-wide text-[#231712]">
              Caramel
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#B97335]">
              {t.brand.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          <a
            href="#la-carte"
            className="text-sm font-medium text-[#4A352A] transition-colors hover:text-[#B97335]"
          >
            {t.nav.menu}
          </a>
          <button
            type="button"
            onClick={() => handleCategoryJump("custom_cake")}
            className="cursor-pointer text-sm font-medium text-[#4A352A] transition-colors hover:text-[#B97335]"
          >
            {t.nav.cakes}
          </button>
          <button
            type="button"
            onClick={() => handleCategoryJump("catering")}
            className="cursor-pointer text-sm font-medium text-[#4A352A] transition-colors hover:text-[#B97335]"
          >
            {t.nav.catering}
          </button>
          <a
            href="#suivi"
            className="text-sm font-medium text-[#4A352A] transition-colors hover:text-[#B97335]"
          >
            {t.nav.track}
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-[#4A352A] transition-colors hover:text-[#B97335]"
          >
            {t.nav.contact}
          </a>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* FR | EN Toggle */}
          <div
            className="flex items-center rounded-full border border-[#DFD2C0] bg-[#F3ECE1] p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-all ${
                lang === "fr"
                  ? "bg-[#231712] text-[#FCF9F4] shadow-xs"
                  : "text-[#4A352A] hover:text-[#231712]"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-all ${
                lang === "en"
                  ? "bg-[#231712] text-[#FCF9F4] shadow-xs"
                  : "text-[#4A352A] hover:text-[#231712]"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#B97335] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#FCF9F4] transition-all hover:bg-[#965923]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {t.nav.whatsapp}
          </a>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD2C0] bg-[#FCF9F4] px-3.5 py-2 text-xs font-medium text-[#4A352A] transition-colors hover:border-[#B97335] hover:text-[#231712]"
          >
            <Lock className="h-3 w-3 text-[#B97335]" />
            {t.nav.admin}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="flex items-center rounded-full border border-[#DFD2C0] bg-[#F3ECE1] p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`cursor-pointer rounded-full px-2 py-1 ${
                lang === "fr"
                  ? "bg-[#231712] text-[#FCF9F4]"
                  : "text-[#4A352A]"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`cursor-pointer rounded-full px-2 py-1 ${
                lang === "en"
                  ? "bg-[#231712] text-[#FCF9F4]"
                  : "text-[#4A352A]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD2C0] bg-[#FCF9F4] text-[#231712]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E8DCCB] bg-[#FCF9F4] px-5 py-5 lg:hidden">
          <div className="flex flex-col space-y-3.5">
            <a
              href="#la-carte"
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-[#231712]"
            >
              {t.nav.menu}
            </a>
            <button
              type="button"
              onClick={() => handleCategoryJump("custom_cake")}
              className="text-left text-base font-medium text-[#231712]"
            >
              {t.nav.cakes}
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump("catering")}
              className="text-left text-base font-medium text-[#231712]"
            >
              {t.nav.catering}
            </button>
            <a
              href="#suivi"
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-[#231712]"
            >
              {t.nav.track}
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-[#231712]"
            >
              {t.nav.contact}
            </a>
            <div className="atelier-hairline my-1" />
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B97335] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FCF9F4]"
              >
                <MessageCircle className="h-4 w-4" />
                {t.nav.whatsapp}
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DFD2C0] px-4 py-2.5 text-xs font-semibold text-[#231712]"
              >
                <Lock className="h-3.5 w-3.5 text-[#B97335]" />
                {t.nav.admin}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
