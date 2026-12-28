"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, X } from "lucide-react";
import { BUSINESS_NAME } from "@/lib/fleet";

const NAV_LINKS = [
  { href: "#flotte", label: "La Flotte" },
  { href: "#reserver", label: "Réservation" },
  { href: "#suivi", label: "Suivi Dossier" },
  { href: "#entreprises", label: "Entreprises & Mariages" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB]/10 bg-[#0A0D14]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#D4AF37]/50 bg-[#151B28] transition group-hover:border-[#D4AF37]">
            <span className="font-editorial text-lg font-semibold tracking-wider text-[#D4AF37]">
              LR
            </span>
          </div>
          <div className="leading-tight">
            <p className="font-editorial text-xl font-semibold tracking-wide text-[#E5E7EB]">
              {BUSINESS_NAME}
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]">
              Bonamoussadi · Douala
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#E5E7EB]/75 transition hover:text-[#D4AF37]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#E5E7EB]/15 px-3.5 py-2 text-xs font-medium tracking-wide text-[#E5E7EB]/80 transition hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
            Espace Staff
          </Link>
          <a
            href="#reserver"
            className="rounded-sm bg-[#D4AF37] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0D14] transition hover:bg-[#E8C96D]"
          >
            Réserver
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E5E7EB]/15 bg-[#151B28] text-[#E5E7EB] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E5E7EB]/10 bg-[#0A0D14] px-4 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium uppercase tracking-[0.16em] text-[#E5E7EB]/85 hover:text-[#D4AF37]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-[#E5E7EB]/10 pt-4">
              <a
                href="#reserver"
                onClick={() => setMobileOpen(false)}
                className="rounded-sm bg-[#D4AF37] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0D14]"
              >
                Réserver un Véhicule
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#E5E7EB]/15 px-4 py-2.5 text-xs font-medium text-[#E5E7EB]/80"
              >
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                Espace Staff
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
