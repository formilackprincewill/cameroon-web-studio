"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChefHat,
  Menu,
  MessageCircle,
  ShoppingBag,
  X,
} from "lucide-react";
import { BUSINESS_INFO, formatXaf } from "@/lib/menu";

interface NavbarProps {
  cartCount: number;
  cartSubtotal: number;
}

const NAV_LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Our Story" },
  { href: "#catering", label: "Catering" },
  { href: "#track", label: "Track Order" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ cartCount, cartSubtotal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ivory-border/80 glass-ivory">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Arahmeals Crest & Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-emerald-manyu text-ivory shadow-sm ring-2 ring-amber-plantain/50 transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="h-7 w-7"
              aria-hidden="true"
            >
              <circle
                cx="18"
                cy="18"
                r="15.5"
                stroke="#D4943A"
                strokeWidth="1.2"
                strokeDasharray="2 2"
              />
              <path
                d="M11 22.5C11 16.8 14.5 11.5 18 9.5C21.5 11.5 25 16.8 25 22.5C22.4 21.3 20.1 21 18 21C15.9 21 13.6 21.3 11 22.5Z"
                fill="#D4943A"
                fillOpacity="0.24"
                stroke="#FAF6EF"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path
                d="M18 10V25.5"
                stroke="#D4943A"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M13 25.5H23"
                stroke="#FAF6EF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-bold tracking-tight text-cocoa sm:text-xl">
              Arahmeals
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
              Kumba · Est. 2019
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cocoa-muted transition-colors hover:text-terracotta"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-emerald-manyu/25 bg-emerald-soft/70 px-3.5 py-2 text-xs font-semibold text-emerald-manyu transition-colors hover:bg-emerald-manyu hover:text-ivory xl:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Order
          </a>

          <Link
            href="/admin"
            className="hidden items-center gap-1.5 rounded-full border border-ivory-border bg-white/80 px-3.5 py-2 text-xs font-semibold text-cocoa transition-colors hover:border-cocoa hover:bg-cocoa hover:text-ivory sm:inline-flex"
          >
            <ChefHat className="h-3.5 w-3.5 text-terracotta" />
            Kitchen Portal
          </Link>

          <a
            href="#checkout"
            className="relative inline-flex items-center gap-2 rounded-full bg-terracotta px-3.5 py-2 text-xs font-semibold text-ivory shadow-sm transition-all hover:bg-terracotta-dark sm:px-4 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">
              {cartCount > 0 ? formatXaf(cartSubtotal) : "Order Tray"}
            </span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-plantain px-1.5 text-[11px] font-bold text-cocoa">
              {cartCount}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-border bg-white text-cocoa transition-colors hover:bg-ivory-deep lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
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
        <div className="border-t border-ivory-border bg-ivory px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-semibold text-cocoa transition-colors hover:bg-ivory-deep hover:text-terracotta"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-ivory-border pt-4">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-manyu px-3 py-2.5 text-xs font-semibold text-ivory"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-ivory-border bg-white px-3 py-2.5 text-xs font-semibold text-cocoa"
            >
              <ChefHat className="h-4 w-4 text-terracotta" />
              Kitchen Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
