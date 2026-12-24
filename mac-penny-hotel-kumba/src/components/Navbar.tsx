"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, ShieldCheck, X } from "lucide-react";
import { buildWhatsAppGeneralUrl, HOTEL_INFO } from "@/lib/rooms";

const NAV_LINKS = [
  { label: "Rooms & Rates", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Reserve Now", href: "#reserve" },
  { label: "Check Booking", href: "#check-booking" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-obsidian/10 bg-alabaster/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram & Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/50 bg-obsidian text-gold shadow-sm transition-colors group-hover:border-gold group-hover:bg-forest">
            <span className="font-display text-base font-semibold tracking-wider">
              MP
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold leading-tight tracking-tight text-obsidian">
              {HOTEL_INFO.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Kumba · South West
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-obsidian/80 transition-colors hover:text-gold-dark"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-sm border border-obsidian/15 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-obsidian/75 transition-colors hover:border-obsidian/40 hover:bg-parchment hover:text-obsidian"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" />
            Front Desk
          </Link>
          <a
            href={buildWhatsAppGeneralUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-alabaster shadow-sm transition-colors hover:bg-forest-light"
          >
            <MessageCircle className="h-3.5 w-3.5 text-gold-light" />
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-sm border border-obsidian/15 p-2 text-obsidian transition-colors hover:bg-parchment lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-obsidian/10 bg-alabaster px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-3 py-2.5 text-sm font-medium text-obsidian/85 transition-colors hover:bg-parchment hover:text-obsidian"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-obsidian/10 pt-4">
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-obsidian/20 bg-parchment px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-obsidian"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" />
              Front Desk
            </Link>
            <a
              href={buildWhatsAppGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-forest px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-alabaster"
            >
              <MessageCircle className="h-3.5 w-3.5 text-gold-light" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
