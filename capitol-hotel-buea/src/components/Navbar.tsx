"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, X, PhoneCall } from "lucide-react";
import { HOTEL_PROFILE } from "@/lib/catalog";

const NAV_LINKS = [
  { label: "Rooms", href: "#rooms" },
  { label: "Cameroonian Kitchen", href: "#kitchen" },
  { label: "Banquet Hall", href: "#banquet" },
  { label: "Reserve", href: "#reserve" },
  { label: "Track Booking", href: "#track" },
  { label: "Location", href: "#location" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-mahogany/10 bg-ivory/95 backdrop-blur-md">
      {/* Subtle top residence utility strip */}
      <div className="hidden border-b border-mahogany/8 bg-mahogany text-ivory/85 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs tracking-wide">
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            <span>
              Survey School Street, Clerks Quarters, P.O. Box 227, Buea · Mount Fako Foothills
            </span>
          </p>
          <div className="flex items-center gap-5">
            <a
              href={HOTEL_PROFILE.landlineHref}
              className="inline-flex items-center gap-1.5 transition hover:text-gold-light"
            >
              <PhoneCall className="h-3 w-3 text-gold" />
              <span>{HOTEL_PROFILE.landlineDisplay}</span>
            </a>
            <span className="text-ivory/30">|</span>
            <a
              href={HOTEL_PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-gold-light"
            >
              WhatsApp: {HOTEL_PROFILE.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/50 bg-mahogany text-gold shadow-sm transition group-hover:border-gold">
            <span className="font-serif text-lg font-semibold tracking-wider">
              CH
            </span>
          </div>
          <div>
            <span className="block font-serif text-lg font-semibold leading-none tracking-tight text-mahogany sm:text-xl">
              Capitol Hotel Residence
            </span>
            <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-umber">
              Clerks Quarters · Buea
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-mahogany/80 transition hover:text-gold-dark"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-sm border border-mahogany/15 bg-alabaster px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-mahogany/80 transition hover:border-gold hover:text-mahogany"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-forest" />
            <span>Admin</span>
          </Link>
          <a
            href="#reserve"
            className="inline-flex items-center justify-center rounded-sm bg-mahogany px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory shadow-sm transition hover:bg-forest"
          >
            Reserve Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-mahogany/15 bg-alabaster text-mahogany lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-mahogany/10 bg-alabaster px-6 py-5 lg:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-mahogany/8 pb-2.5 text-sm font-medium text-mahogany transition hover:text-gold-dark"
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href="#reserve"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-sm bg-mahogany px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory"
              >
                Reserve Room or Hall
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-mahogany/20 bg-ivory px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-mahogany"
              >
                <ShieldCheck className="h-4 w-4 text-forest" />
                <span>Owner Admin Portal</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
