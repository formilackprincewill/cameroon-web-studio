"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

const NAV_LINKS = [
  { href: "#chambres", label: "Chambres & Suites" },
  { href: "#reservation", label: "Réservation Directe" },
  { href: "#suivi", label: "Suivi Dossier" },
  { href: "#missions", label: "Missions & Séminaires" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#132238]/10 bg-[#FAF8F4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B5F]/60 bg-[#132238] text-[#FAF8F4] shadow-sm transition-transform group-hover:scale-105">
            <span className="font-editorial text-lg font-semibold tracking-wider text-[#C59B5F]">
              HM
            </span>
          </div>
          <div>
            <p className="font-editorial text-xl font-semibold leading-none tracking-wide text-[#132238]">
              Hotel Massoh
            </p>
            <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1E4631]">
              Bertoua · Nkolbikon
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#132238]/80 transition-colors hover:text-[#C59B5F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={HOTEL_INFO.phonePrimaryHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#132238]/80 transition-colors hover:text-[#1E4631]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
            <span>{HOTEL_INFO.phonePrimary}</span>
          </a>
          <a
            href="#reservation"
            className="rounded-full bg-[#132238] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] shadow-sm transition-all hover:bg-[#1E4631]"
          >
            Réserver en Direct
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#132238]/15 text-[#132238] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#132238]/10 bg-[#FAF8F4] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#132238] hover:bg-[#132238]/5"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#132238]/10 pt-3">
              <a
                href={HOTEL_INFO.phonePrimaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#132238]/20 px-4 py-2.5 text-xs font-semibold text-[#132238]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
                {HOTEL_INFO.phonePrimary}
              </a>
              <a
                href="#reservation"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#132238] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4]"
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
