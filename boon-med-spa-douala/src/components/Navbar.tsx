"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#carte-soins", label: "La Carte des Soins" },
  { href: "#reservation", label: "Prendre Rendez-vous" },
  { href: "#suivi-rdv", label: "Suivi RDV" },
  { href: "#conciergerie", label: "Mariée & VIP" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F1C1A]/8 bg-[#FAF8F5]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#233D38]/20 bg-[#233D38] text-[#FAF8F5] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-[#C99A86]" />
          </div>
          <div>
            <span className="font-editorial block text-2xl font-semibold leading-none tracking-[0.12em] text-[#1F1C1A]">
              BOON
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.26em] text-[#6B625C]">
              Med Spa · Bonapriso
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1F1C1A]/80 transition-colors hover:text-[#233D38]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1F1C1A]/15 px-3.5 py-2 text-xs font-medium text-[#6B625C] transition-colors hover:border-[#233D38]/40 hover:text-[#233D38]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#C99A86]" />
            Espace Équipe
          </Link>
          <a
            href="#reservation"
            className="rounded-full bg-[#233D38] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF8F5] transition-colors hover:bg-[#182C28]"
          >
            Réserver
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1F1C1A]/15 text-[#1F1C1A] md:hidden"
          aria-label="Ouvrir le menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#1F1C1A]/10 bg-[#FAF8F5] px-4 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#1F1C1A] hover:bg-[#F2EDE6]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#1F1C1A]/10 pt-3">
              <a
                href="#reservation"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#233D38] px-4 py-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-[#FAF8F5]"
              >
                Réserver un Soin
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1F1C1A]/15 px-4 py-2.5 text-xs font-medium text-[#6B625C]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#C99A86]" />
                Espace Équipe
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
