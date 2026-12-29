"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
} from "@/lib/hotel";

const NAV_LINKS = [
  { href: "#chambres", label: "Chambres & Suites" },
  { href: "#experience", label: "L'Art de Vivre" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#affaires", label: "Affaires & Navette" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-royal text-gold transition-transform duration-300 group-hover:scale-105">
            <span className="font-serif text-lg font-semibold tracking-wider">
              SJ
            </span>
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-xl font-semibold tracking-wide text-royal sm:text-2xl">
              Saint James Hôtel
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.24em] text-bronze">
              Bonamoussadi · Douala
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-royal/80 transition-colors hover:text-bronze"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:+${BUSINESS_PHONE_E164}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-royal/80 transition-colors hover:text-royal"
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-royal/15 px-3 py-1.5 text-xs font-medium text-royal/75 transition-colors hover:border-gold hover:text-royal"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-bronze" />
            Réception
          </Link>
          <a
            href="#reserver"
            className="rounded-full bg-royal px-5 py-2 text-xs font-semibold uppercase tracking-wider text-ivory transition-all hover:bg-royal-soft hover:shadow-md"
          >
            Réserver en direct
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-royal/15 text-royal lg:hidden"
          aria-label="Ouvrir le menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-gold/20 bg-ivory px-4 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-royal hover:bg-ivory-soft"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-gold/20 pt-3">
              <a
                href="#reserver"
                onClick={() => setMenuOpen(false)}
                className="rounded-full bg-royal px-5 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-ivory"
              >
                Réserver sans commission
              </a>
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-royal/20 px-4 py-2 text-xs font-medium text-royal"
              >
                <ShieldCheck className="h-4 w-4 text-bronze" />
                Portail Réception / Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
