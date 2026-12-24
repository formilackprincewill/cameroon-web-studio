"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ShieldCheck, MessageCircle } from "lucide-react";
import { CLUB_PROFILE } from "@/lib/catalog";
import { useLanguage } from "./LanguageContext";

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "#club", label: t.nav.club },
    { href: "#hammams", label: t.nav.hammams },
    { href: "#tarifs", label: t.nav.pricing },
    { href: "#planning", label: t.nav.schedule },
    { href: "#inscrire", label: t.nav.enroll },
    { href: "#suivi", label: t.nav.lookup },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#262A32]/85 bg-[#0B0C0E]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Mega Gym Fitness Douala"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4A44A]/50 bg-gradient-to-br from-[#1B1E24] to-[#0B0C0E] shadow-[0_0_20px_rgba(212,164,74,0.12)] transition group-hover:border-[#D4A44A]">
            <span className="font-display text-base font-bold tracking-wider text-[#D4A44A]">
              MGF
            </span>
          </div>
          <div className="leading-none">
            <div className="font-display text-lg font-bold uppercase tracking-[0.08em] text-[#F6F7F9]">
              Mega Gym <span className="text-[#D4A44A]">Fitness</span>
            </div>
            <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A5ACB8]">
              B&apos;ssadi Galleries · Douala
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-6 xl:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C8CDD6] transition-colors hover:text-[#D4A44A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {/* FR | EN Toggle */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[#262A32] bg-[#14161A] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition ${
                lang === "fr"
                  ? "bg-[#D4A44A] text-[#0B0C0E]"
                  : "text-[#A5ACB8] hover:text-[#F6F7F9]"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider transition ${
                lang === "en"
                  ? "bg-[#D4A44A] text-[#0B0C0E]"
                  : "text-[#A5ACB8] hover:text-[#F6F7F9]"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={CLUB_PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D4A44A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0B0C0E] transition hover:bg-[#E8C57B]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{t.nav.whatsapp}</span>
          </a>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#262A32] bg-[#14161A] px-3.5 py-2 text-xs font-semibold text-[#C8CDD6] transition hover:border-[#D4A44A]/60 hover:text-[#F6F7F9]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4A44A]" />
            <span>{t.nav.admin}</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[#262A32] bg-[#14161A] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLang("fr")}
              className={`rounded-full px-2 py-1 text-[11px] font-bold uppercase transition ${
                lang === "fr"
                  ? "bg-[#D4A44A] text-[#0B0C0E]"
                  : "text-[#A5ACB8]"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-2 py-1 text-[11px] font-bold uppercase transition ${
                lang === "en"
                  ? "bg-[#D4A44A] text-[#0B0C0E]"
                  : "text-[#A5ACB8]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262A32] bg-[#14161A] text-[#F6F7F9]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#262A32] bg-[#0B0C0E]/98 px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold uppercase tracking-wider text-[#E2E6ED] transition hover:bg-[#14161A] hover:text-[#D4A44A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-[#262A32] pt-4 sm:grid-cols-2">
            <a
              href={CLUB_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4A44A] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0B0C0E]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {t.nav.whatsapp} · {CLUB_PROFILE.phoneDisplay}
              </span>
            </a>

            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#262A32] bg-[#14161A] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#F6F7F9]"
            >
              <ShieldCheck className="h-4 w-4 text-[#D4A44A]" />
              <span>{t.nav.admin}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
