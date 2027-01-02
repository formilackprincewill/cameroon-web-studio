"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

const NAV_LINKS = [
  { href: "#chambres", label: "Chambres & Suites" },
  { href: "#reservation", label: "Réserver" },
  { href: "#suivi", label: "Suivi Réservation" },
  { href: "#seminaires", label: "Séminaires & Groupes" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-deep/10 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/60 bg-emerald-deep text-gold transition-colors group-hover:bg-emerald-forest">
            <span className="font-serif-display text-lg font-semibold tracking-wider">
              HM
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-serif-display block text-lg font-semibold tracking-tight text-emerald-deep sm:text-xl">
              Hôtel Martino
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-mahogany/75">
              Bertoua · Koume-Bonis N10
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-emerald-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={HOTEL_INFO.phonePrimaryHref}
            className="inline-flex items-center gap-2 rounded-sm border border-emerald-deep/15 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-deep transition-colors hover:border-gold hover:bg-sand/50"
          >
            <Phone className="h-3.5 w-3.5 text-gold-dark" />
            <span>{HOTEL_INFO.phonePrimary}</span>
          </a>
          <a
            href="#reservation"
            className="inline-flex items-center justify-center rounded-sm bg-emerald-deep px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-emerald-forest"
          >
            Réserver en Direct
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-emerald-deep/15 text-emerald-deep lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-emerald-deep/10 bg-cream px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-2 py-2 text-sm font-medium text-ink hover:bg-sand"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-emerald-deep/10 pt-4">
            <a
              href={HOTEL_INFO.phonePrimaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-emerald-deep/20 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-deep"
            >
              <Phone className="h-4 w-4 text-gold-dark" />
              <span>{HOTEL_INFO.phonePrimary}</span>
            </a>
            <a
              href="#reservation"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-sm bg-emerald-deep px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream"
            >
              Réserver en Direct
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
