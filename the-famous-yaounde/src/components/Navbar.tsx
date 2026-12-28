"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, Sparkles, X } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_DIGITS } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#experience", label: "L'Art de Recevoir" },
  { href: "#carte", label: "La Carte" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#privatisation", label: "Privatisation" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/15 bg-[#0E0C0B]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-gradient-to-br from-[#7A1E2E] to-[#0E0C0B] text-[#D4AF37] shadow-lg shadow-[#7A1E2E]/20 transition-transform duration-300 group-hover:scale-105">
            <span className="font-editorial text-lg font-semibold tracking-wider">
              F
            </span>
          </div>
          <div>
            <p className="font-editorial text-lg font-semibold tracking-wide text-[#FAF7F2] sm:text-xl">
              The Famous
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]">
              Restaurant &amp; Lounge · Bastos
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FAF7F2]/80 transition-colors hover:text-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/25 px-3.5 py-2 text-xs font-medium text-[#FAF7F2]/75 transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Équipe
          </Link>
          <a
            href="#reserver"
            className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E0C0B] shadow-lg shadow-[#D4AF37]/15 transition-all hover:bg-[#E6C96E]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Réserver une Table
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu de navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#FAF7F2] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D4AF37]/15 bg-[#14100F] px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-medium text-[#FAF7F2]/85 transition-colors hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-[#D4AF37]/15 pt-4">
              <a
                href={`tel:+${BUSINESS_PHONE_DIGITS}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/30 px-4 py-2.5 text-xs font-medium text-[#FAF7F2]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4AF37]" />
                {BUSINESS_PHONE_DISPLAY}
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#7A1E2E] bg-[#7A1E2E]/25 px-4 py-2.5 text-xs font-medium text-[#FAF7F2]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                Portail Équipe (/admin)
              </Link>
              <a
                href="#reserver"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E0C0B]"
              >
                Réserver une Table
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
