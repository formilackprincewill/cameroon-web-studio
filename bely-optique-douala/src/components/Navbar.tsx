"use client";

import { useState } from "react";
import Link from "next/link";
import { Glasses, Menu, Phone, X } from "lucide-react";
import { BUSINESS_ACRONYM, BUSINESS_SHORT_NAME } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#catalogue", label: "Catalogue & Soins" },
  { href: "#rendez-vous", label: "Rendez-vous" },
  { href: "#suivi", label: "Suivi Dossier" },
  { href: "#ordonnance", label: "Ordonnance & Mutuelles" },
  { href: "#boutique", label: "Boutique" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-obsidian/10 bg-porcelain/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/15 bg-obsidian text-porcelain shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Glasses className="h-5 w-5 text-amber-300" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-editorial text-lg font-semibold tracking-tight text-obsidian sm:text-xl">
                {BUSINESS_SHORT_NAME}
              </span>
              <span className="hidden rounded-full border border-amber-shell/30 bg-amber-shell/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-amber-shell sm:inline-block">
                {BUSINESS_ACRONYM}
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wide text-obsidian/60">
              Bonamoussadi · Douala
            </p>
          </div>
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-obsidian/75 transition-colors hover:text-sapphire"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+237651613217"
            className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/15 bg-white px-3.5 py-2 text-xs font-semibold text-obsidian transition-colors hover:border-sapphire/40 hover:text-sapphire"
          >
            <Phone className="h-3.5 w-3.5 text-sapphire" />
            +237 6 51 61 32 17
          </a>
          <a
            href="#rendez-vous"
            className="inline-flex items-center justify-center rounded-full bg-sapphire px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-sm transition-all hover:bg-sapphire-dark hover:shadow"
          >
            Réserver un Examen
          </a>
        </div>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/15 bg-white text-obsidian lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-obsidian/10 bg-porcelain px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-obsidian/85 transition-colors hover:bg-obsidian/5 hover:text-sapphire"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-obsidian/10 pt-3">
              <a
                href="tel:+237651613217"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-obsidian/15 bg-white px-4 py-2.5 text-sm font-semibold text-obsidian"
              >
                <Phone className="h-4 w-4 text-sapphire" />
                +237 6 51 61 32 17
              </a>
              <a
                href="#rendez-vous"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-xl bg-sapphire px-4 py-2.5 text-sm font-semibold text-white"
              >
                Réserver un Examen de Vue
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
