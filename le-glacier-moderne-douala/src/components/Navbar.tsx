"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, ShieldCheck, X } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#nos-salons", label: "Nos Salons" },
  { href: "#la-carte", label: "La Carte" },
  { href: "#commander", label: "Commander" },
  { href: "#suivi", label: "Suivi" },
  { href: "#evenements", label: "Événements" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#2C1A12]/10 bg-[#FDFBF7]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A359]/60 bg-[#2C1A12] text-[#FDFBF7] shadow-sm transition-transform group-hover:scale-105">
            <span className="font-editorial text-lg font-semibold tracking-wider text-[#D4A359]">
              LGM
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-xl font-semibold tracking-tight text-[#2C1A12] sm:text-2xl">
              Le Glacier Moderne
            </span>
            <span className="block text-[10px] font-medium tracking-[0.22em] text-[#B83B5E] uppercase">
              Douala · Akwa · Bonapriso · Bonamoussadi
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2C1A12]/80 transition-colors hover:text-[#B83B5E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2C1A12]/15 px-3.5 py-2 text-xs font-medium text-[#2C1A12]/80 transition-colors hover:border-[#2C1A12]/40 hover:bg-[#F6EFE6]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#D4A359]" />
            Espace Équipe
          </Link>
          <a
            href={buildWhatsAppLink(
              "Bonjour Le Glacier Moderne ! Je souhaite passer une commande ou réserver une table."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#B83B5E] px-4 py-2 text-xs font-semibold tracking-wide text-[#FDFBF7] shadow-sm transition-colors hover:bg-[#942A48]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Direct
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2C1A12]/15 text-[#2C1A12] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#2C1A12]/10 bg-[#FDFBF7] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#2C1A12] hover:bg-[#F6EFE6]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#2C1A12]/10 pt-3">
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2C1A12]/20 px-4 py-2.5 text-xs font-semibold text-[#2C1A12]"
              >
                <ShieldCheck className="h-4 w-4 text-[#D4A359]" />
                Espace Équipe (/admin)
              </Link>
              <a
                href={buildWhatsAppLink(
                  "Bonjour Le Glacier Moderne ! Je souhaite des renseignements."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B83B5E] px-4 py-2.5 text-xs font-semibold text-[#FDFBF7]"
              >
                <MessageCircle className="h-4 w-4" />
                Commander sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
