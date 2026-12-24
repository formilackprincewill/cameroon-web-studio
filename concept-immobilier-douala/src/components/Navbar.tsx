'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShieldCheck, ArrowUpRight } from 'lucide-react';
import type { Currency, Locale } from '@/lib/properties';
import type { SiteCopy } from '@/lib/i18n';

interface NavbarProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  copy: SiteCopy['nav'];
}

export function Navbar({
  locale,
  setLocale,
  currency,
  setCurrency,
  copy,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#expertise', label: copy.services },
    { href: '#portfolio', label: copy.portfolio },
    { href: '#concierge', label: copy.concierge },
    { href: '#suivi', label: copy.tracker },
    { href: '#contact', label: copy.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#141413]/10 bg-[#F9F8F5]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram & Title */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Concept Immobilier & Design"
        >
          <div className="flex h-10 w-10 items-center justify-center border border-[#A8834B]/60 bg-[#141413] text-[#F9F8F5] transition-colors duration-300 group-hover:border-[#A8834B] group-hover:bg-[#A8834B]">
            <span className="font-serif text-base font-semibold tracking-widest">
              CID
            </span>
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-semibold tracking-wide text-[#141413] sm:text-xl">
              Concept Immobilier{' '}
              <span className="italic text-[#A8834B]">&amp; Design</span>
            </span>
            <span className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#5D5850]">
              <ShieldCheck className="h-3 w-3 text-[#A8834B]" />
              Bonapriso · Douala · MINHDU
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 xl:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#141413]/80 transition-colors hover:text-[#A8834B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls: FR/EN + XAF/EUR + Admin */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <div
            className="flex items-center border border-[#141413]/15 bg-[#ECE8E0]/70 p-0.5 text-[11px] font-semibold tracking-wider"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => setLocale('fr')}
              className={`px-2.5 py-1 transition-colors ${
                locale === 'fr'
                  ? 'bg-[#141413] text-[#F9F8F5]'
                  : 'text-[#5D5850] hover:text-[#141413]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`px-2.5 py-1 transition-colors ${
                locale === 'en'
                  ? 'bg-[#141413] text-[#F9F8F5]'
                  : 'text-[#5D5850] hover:text-[#141413]'
              }`}
            >
              EN
            </button>
          </div>

          <div
            className="flex items-center border border-[#141413]/15 bg-[#ECE8E0]/70 p-0.5 text-[11px] font-semibold tracking-wider"
            role="group"
            aria-label="Currency toggle"
          >
            <button
              type="button"
              onClick={() => setCurrency('XAF')}
              className={`px-2.5 py-1 transition-colors ${
                currency === 'XAF'
                  ? 'bg-[#A8834B] text-[#F9F8F5]'
                  : 'text-[#5D5850] hover:text-[#141413]'
              }`}
            >
              XAF
            </button>
            <button
              type="button"
              onClick={() => setCurrency('EUR')}
              className={`px-2.5 py-1 transition-colors ${
                currency === 'EUR'
                  ? 'bg-[#A8834B] text-[#F9F8F5]'
                  : 'text-[#5D5850] hover:text-[#141413]'
              }`}
            >
              EUR
            </button>
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 border border-[#141413]/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F9F8F5]"
          >
            {copy.admin}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Quick Controls & Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLocale(locale === 'fr' ? 'en' : 'fr')}
            className="border border-[#141413]/20 bg-[#ECE8E0] px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#141413]"
          >
            {locale === 'fr' ? 'FR' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setCurrency(currency === 'XAF' ? 'EUR' : 'XAF')}
            className="border border-[#A8834B]/40 bg-[#F9F8F5] px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#A8834B]"
          >
            {currency}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#141413]/15 bg-[#F9F8F5] text-[#141413]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#141413]/10 bg-[#F9F8F5] px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#141413]/5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#141413] hover:text-[#A8834B]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href="#concierge"
              onClick={() => setMobileOpen(false)}
              className="flex-1 bg-[#141413] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#F9F8F5]"
            >
              {copy.bookViewing}
            </a>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1 border border-[#141413]/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141413]"
            >
              {copy.admin}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
