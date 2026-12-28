"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, Star, X } from "lucide-react";
import { PHONE_DISPLAY } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#appartements", label: "Appartements" },
  { href: "#piscine-spa", label: "Piscine & Spa" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi Séjour" },
  { href: "#diplomatie", label: "Diplomatie" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#C5A059]/25 bg-[#FAF8F3]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/50 bg-[#0D2E26] text-[#C5A059] shadow-sm transition-transform group-hover:scale-105">
            <span className="font-editorial text-lg font-semibold tracking-tight">
              M
            </span>
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-editorial text-base font-semibold tracking-tight text-[#0D2E26] sm:text-lg">
                Résidence Massou
              </span>
              <span className="hidden items-center gap-0.5 rounded-full bg-[#C5A059]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#9A7835] sm:inline-flex">
                <Star className="h-2.5 w-2.5 fill-[#C5A059] text-[#C5A059]" />
                4★
              </span>
            </div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#525860]">
              Bastos-Golf · Yaoundé
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#111315]/80 transition-colors hover:text-[#0D2E26]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525860] transition-colors hover:text-[#0D2E26]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C5A059]" />
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0D2E26]/15 px-3 py-1.5 text-xs font-medium text-[#0D2E26] transition-colors hover:border-[#C5A059] hover:bg-[#0D2E26]/5"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#C5A059]" />
            Staff
          </Link>
          <a
            href="#reserver"
            className="rounded-full bg-[#0D2E26] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F3] transition-all hover:bg-[#164438] hover:shadow-md"
          >
            Réserver
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2E26]/15 text-[#0D2E26] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#C5A059]/20 bg-[#FAF8F3] px-4 py-5 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#111315] hover:bg-[#0D2E26]/5"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-[#C5A059]/20 pt-4">
              <a
                href="#reserver"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#0D2E26] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF8F3]"
              >
                Réserver un Séjour
              </a>
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0D2E26]/20 px-4 py-2.5 text-xs font-medium text-[#0D2E26]"
              >
                <ShieldCheck className="h-4 w-4 text-[#C5A059]" />
                Portail Personnel (Admin)
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
