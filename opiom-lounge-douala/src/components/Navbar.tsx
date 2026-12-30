"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, PhoneCall, Sparkles, ShieldCheck } from "lucide-react";
import {
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#experience", label: "L'Expérience" },
  { href: "#carte", label: "La Carte & VIP" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#evenements", label: "Événements" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#09090D]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAB308]/50 bg-gradient-to-br from-[#9F1239]/50 to-[#09090D] shadow-[0_0_20px_rgba(234,179,8,0.18)]">
            <Sparkles className="h-4 w-4 text-[#EAB308]" />
          </div>
          <div className="leading-none">
            <span className="font-display block text-lg font-extrabold tracking-[0.14em] text-[#FAF9F6] group-hover:text-[#EAB308] transition-colors">
              OPIOM
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#EAB308]/90 mt-0.5">
              Lounge · Bonamoussadi
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FAF9F6]/75 transition-colors hover:text-[#EAB308]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={buildWhatsAppLink(
              "Bonjour Opiom Lounge Bonamoussadi, je souhaite réserver une table VIP."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#FAF9F6]/90 transition-all hover:border-[#EAB308]/60 hover:text-[#EAB308]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#EAB308]" />
            <span>{BUSINESS_PHONE_DISPLAY}</span>
          </a>
          <a
            href="#reserver"
            className="inline-flex items-center justify-center rounded-full bg-[#EAB308] px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#09090D] transition-all hover:bg-[#facc15] hover:shadow-[0_0_24px_rgba(234,179,8,0.45)]"
          >
            Carré VIP
          </a>
          <Link
            href="/admin"
            title="Portail Staff"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#FAF9F6]/50 transition-colors hover:border-[#EAB308]/50 hover:text-[#EAB308]"
          >
            <ShieldCheck className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FAF9F6] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-white/10 bg-[#09090D]/98 px-4 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#FAF9F6]/85 hover:bg-white/5 hover:text-[#EAB308]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              <a
                href="#reserver"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#EAB308] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#09090D]"
              >
                Réserver un Carré VIP
              </a>
              <a
                href={buildWhatsAppLink(
                  "Bonjour Opiom Lounge Bonamoussadi, je souhaite des informations pour ce soir."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-medium text-[#FAF9F6]"
              >
                <PhoneCall className="h-3.5 w-3.5 text-[#EAB308]" />
                WhatsApp · {BUSINESS_PHONE_DISPLAY}
              </a>
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-[#FAF9F6]/60"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Espace Staff / Admin
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
