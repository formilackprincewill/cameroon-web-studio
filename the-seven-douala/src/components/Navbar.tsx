"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, PhoneCall, ShieldCheck } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, buildWhatsAppLink } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#experience", label: "L'Esprit" },
  { href: "#carte", label: "La Carte & VIP" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#evenements", label: "Événements" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#D4AF37]/15 bg-[#0B0A0E]/82 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-gradient-to-br from-[#D4AF37]/20 to-[#D97706]/10 font-editorial text-lg font-semibold text-[#D4AF37] transition-transform duration-300 group-hover:scale-105">
            7
          </span>
          <div className="leading-tight">
            <span className="block font-editorial text-lg font-semibold tracking-wider text-[#FAF8F5]">
              THE SEVEN
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]">
              Restaurant &amp; Lounge
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#FAF8F5]/80 transition-colors hover:text-[#D4AF37]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-xs font-medium text-[#B6AEA0] transition-colors hover:border-[#D4AF37]/40 hover:text-[#FAF8F5]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
            Espace Staff
          </Link>
          <a
            href={buildWhatsAppLink(
              "Bonjour The Seven Restaurant & Lounge ! Je souhaite obtenir des informations ou réserver une table."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-xs font-semibold text-[#EBCF70] transition-all hover:bg-[#D4AF37]/20"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
          <a
            href="#reserver"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#D97706] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#0B0A0E] shadow-lg shadow-[#D4AF37]/20 transition-all hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Réserver
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#FAF8F5] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#D4AF37]/15 bg-[#0B0A0E]/95 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#FAF8F5]/90 hover:bg-white/5 hover:text-[#D4AF37]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-white/10 pt-3">
              <a
                href="#reserver"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#D97706] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B0A0E]"
              >
                <Sparkles className="h-4 w-4" />
                Réserver une Table / Carré VIP
              </a>
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-[#B6AEA0]"
              >
                <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                Portail Staff
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
