'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Menu,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BUSINESS_PROFILE, formatXaf } from '@/lib/catalog';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  cartCount: number;
  cartSubtotalXaf: number;
}

const NAV_LINKS = [
  { href: '#departments', label: 'Departments' },
  { href: '#shop', label: 'Online Store' },
  { href: '#track', label: 'Track Order' },
  { href: '#catering', label: 'Event Catering' },
  { href: '#visit', label: 'Location' },
];

export function Navbar({ cartCount, cartSubtotalXaf }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D5E2DA]/80 bg-[#FAF8F4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Lockup */}
        <a href="#top" className="group flex items-center gap-3 focus:outline-none">
          <BrandMark className="h-10 w-10 transition-transform duration-200 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold tracking-tight text-[#1C1B19] sm:text-xl">
              {BUSINESS_PROFILE.name}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#1B4332]/85 uppercase">
              Sonac Street · Kumba
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1C1B19]/80 transition-colors hover:text-[#1B4332]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href="#checkout"
            className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/20 bg-[#EEF4F0] px-3.5 py-2 text-xs font-semibold text-[#1B4332] transition-all hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-white sm:text-sm"
            aria-label={`View basket with ${cartCount} items`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Basket</span>
            <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-[#C87D2F] px-1.5 py-0.5 text-[11px] font-bold text-white">
              {cartCount}
            </span>
            {cartSubtotalXaf > 0 && (
              <span className="hidden border-l border-current/20 pl-2 text-xs font-semibold xl:inline">
                {formatXaf(cartSubtotalXaf)}
              </span>
            )}
          </a>

          <a
            href={BUSINESS_PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-[#1B4332] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#122E22] md:inline-flex sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 text-[#E9A95C]" />
            <span>WhatsApp Order</span>
          </a>

          <Link
            href="/admin"
            className="hidden items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1B19] transition-colors hover:border-[#1B4332] hover:text-[#1B4332] sm:inline-flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#1B4332]" />
            <span>Store Portal</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-[#1C1B19] lg:hidden"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D5E2DA] bg-[#FAF8F4] px-4 pt-3 pb-5 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#1C1B19] hover:bg-[#EEF4F0] hover:text-[#1B4332]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#D5E2DA] pt-4">
            <a
              href={BUSINESS_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#E9A95C]" />
              WhatsApp {BUSINESS_PROFILE.whatsappDisplay}
            </a>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1B19]"
            >
              <ShieldCheck className="h-4 w-4 text-[#1B4332]" />
              Store Portal (/admin)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
