"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { PRIMARY_PHONE_DISPLAY } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#chambres", label: "Chambres & Suites" },
  { href: "#experience", label: "L'Hôtel & Table" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#entreprises", label: "Séminaires & Transferts" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#C59B5F]/20 bg-[#111827]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B5F]/60 bg-[#C59B5F]/10 text-[#C59B5F] transition-colors group-hover:bg-[#C59B5F] group-hover:text-[#111827]">
            <span className="font-editorial text-xl font-semibold tracking-wider">
              Z
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-xl font-semibold tracking-[0.06em] text-[#FAF8F4]">
              HOTEL ZETTA
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#C59B5F]">
              Makepe · Douala
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FAF8F4]/80 transition-colors hover:text-[#C59B5F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PRIMARY_PHONE_DISPLAY.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF8F4]/75 transition-colors hover:text-[#C59B5F]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
            <span>{PRIMARY_PHONE_DISPLAY}</span>
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/20 px-3 py-1.5 text-xs font-medium text-[#FAF8F4]/80 transition-colors hover:border-[#C59B5F] hover:text-[#C59B5F]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Réception</span>
          </Link>
          <a
            href="#reserver"
            className="rounded-full bg-[#C59B5F] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#111827] transition-all hover:bg-[#d6af74]"
          >
            Réserver
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF8F4]/20 text-[#FAF8F4] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#C59B5F]/20 bg-[#111827] px-4 py-5 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#FAF8F4]/90 transition-colors hover:bg-[#FAF8F4]/5 hover:text-[#C59B5F]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-[#FAF8F4]/10 pt-4">
              <a
                href="#reserver"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#C59B5F] px-5 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#111827]"
              >
                Réserver une chambre
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF8F4]/20 px-4 py-2 text-xs font-medium text-[#FAF8F4]/80"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
                <span>Portail Réception / Staff</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
