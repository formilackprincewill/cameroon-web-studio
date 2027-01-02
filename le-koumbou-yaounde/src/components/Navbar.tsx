"use client";

import { useState } from "react";
import Link from "next/link";
import { Flame, Menu, Phone, X } from "lucide-react";
import { BUSINESS_PHONE_PRIMARY } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#carte", label: "Carte & Grillades" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#privatisation", label: "Privatisation & Accès" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#FAF7F2]/10 bg-[#131712]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D97706]/40 bg-gradient-to-br from-[#D97706]/25 to-[#EAB308]/10 text-[#EAB308] transition-transform duration-300 group-hover:scale-105">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display block text-2xl font-semibold leading-none tracking-wide text-[#FAF7F2]">
              Le Koumbou
            </span>
            <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-[0.22em] text-[#EAB308]/85">
              Odza · Allée en Bambou
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FAF7F2]/80 transition-colors hover:text-[#EAB308]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${BUSINESS_PHONE_PRIMARY.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/15 bg-[#1F241D] px-3.5 py-2 text-xs font-medium text-[#FAF7F2]/90 transition-colors hover:border-[#D97706]/60 hover:text-[#EAB308]"
          >
            <Phone className="h-3.5 w-3.5 text-[#D97706]" />
            <span>{BUSINESS_PHONE_PRIMARY}</span>
          </a>
          <a
            href="#reserver"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D97706] to-[#EAB308] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#131712] shadow-lg shadow-[#D97706]/20 transition-all hover:brightness-110"
          >
            Réserver une Table
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF7F2]/15 bg-[#1F241D] text-[#FAF7F2] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#FAF7F2]/10 bg-[#131712] px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#FAF7F2]/85 transition-colors hover:bg-[#1F241D] hover:text-[#EAB308]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-[#FAF7F2]/10 pt-3">
              <a
                href={`tel:${BUSINESS_PHONE_PRIMARY.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FAF7F2]/15 bg-[#1F241D] px-4 py-2.5 text-sm font-medium text-[#FAF7F2]"
              >
                <Phone className="h-4 w-4 text-[#D97706]" />
                {BUSINESS_PHONE_PRIMARY}
              </a>
              <a
                href="#reserver"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#D97706] to-[#EAB308] px-4 py-2.5 text-sm font-semibold text-[#131712]"
              >
                Réserver une Table / Commander
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
