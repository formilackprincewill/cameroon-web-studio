"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

const NAV_LINKS = [
  { href: "#chambres", label: "Chambres & Suites" },
  { href: "#reservation", label: "Réserver" },
  { href: "#suivi", label: "Suivi Dossier" },
  { href: "#seminaires", label: "Séminaires & Missions" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0D2620]/10 bg-[#FAF9F6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B5F]/50 bg-[#0D2620] text-[#FAF9F6] transition-transform duration-300 group-hover:scale-105">
            <span className="font-display text-xl font-semibold tracking-wider text-[#C59B5F]">
              N
            </span>
          </div>
          <div>
            <p className="font-display text-xl font-semibold leading-none tracking-wide text-[#0D2620] sm:text-2xl">
              Ndancy Hotel
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
              Ebolowa · Sud-Cameroun
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1E293B]/80 transition-colors hover:text-[#0D2620]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={HOTEL_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0D2620]/15 px-3.5 py-2 text-xs font-semibold text-[#0D2620] transition-colors hover:border-[#C59B5F] hover:bg-white"
          >
            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
            <span>{HOTEL_INFO.phoneDisplay}</span>
          </a>
          <a
            href="#reservation"
            className="rounded-full bg-[#0D2620] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F6] transition-all hover:bg-[#163A31]"
          >
            Réserver en Direct
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2620]/15 text-[#0D2620] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#0D2620]/10 bg-[#FAF9F6] px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#1E293B] hover:bg-[#0D2620]/5"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0D2620]/20 px-4 py-2.5 text-xs font-semibold text-[#0D2620]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
                {HOTEL_INFO.phoneDisplay}
              </a>
              <a
                href="#reservation"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#0D2620] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]"
              >
                Réserver en Direct
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
