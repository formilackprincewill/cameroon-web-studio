"use client";

import { useState } from "react";
import Link from "next/link";
import { Diamond, Menu, ShieldCheck, X } from "lucide-react";
import { BUSINESS_NAME } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#ambiance", label: "L'Expérience" },
  { href: "#carte-vip", label: "Carte & Packs VIP" },
  { href: "#reservation", label: "Réserver" },
  { href: "#suivi", label: "Suivi Table" },
  { href: "#prive", label: "Soirées Privées" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080B14]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#2563EB]/30 via-[#0F1526] to-[#D4AF37]/20 shadow-[0_0_25px_rgba(37,99,235,0.28)] transition group-hover:border-[#D4AF37]">
            <Diamond className="h-5 w-5 text-[#D4AF37]" />
          </div>
          <div>
            <span className="font-display block text-base font-bold tracking-wide text-white sm:text-lg">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[11px] uppercase tracking-[0.22em] text-[#94A3B8]">
              Carrefour Bastos · Yaoundé
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#CBD5E1] transition hover:text-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition hover:border-[#2563EB]/60 hover:bg-[#2563EB]/15 hover:text-white"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#60A5FA]" />
            Espace Staff
          </Link>
          <a
            href="#reservation"
            className="rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C55B] to-[#C89F2B] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#080B14] shadow-[0_0_25px_rgba(212,175,55,0.3)] transition hover:brightness-110"
          >
            Réserver une Table VIP
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#080B14]/98 px-4 py-5 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#E2E8F0] transition hover:bg-white/5 hover:text-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              <a
                href="#reservation"
                onClick={() => setOpen(false)}
                className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C55B] px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-[#080B14]"
              >
                Réserver une Table VIP
              </a>
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-[#CBD5E1]"
              >
                <ShieldCheck className="h-4 w-4 text-[#60A5FA]" />
                Portail Staff & Direction
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
