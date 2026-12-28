"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Menu,
  X,
  ShoppingBag,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, buildWhatsAppLink } from "@/lib/catalog";

interface NavbarProps {
  cartCount: number;
  onOpenOrderTab: () => void;
}

export default function Navbar({ cartCount, onOpenOrderTab }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#carte", label: "La Carte" },
    { href: "#ambiance", label: "Terrasse & Lounge" },
    { href: "#reserver", label: "Réserver / Emporter" },
    { href: "#suivi", label: "Suivi" },
    { href: "#groupes", label: "Afterwork & VIP" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111111]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EA580C] to-[#9A3412] text-white shadow-lg shadow-[#EA580C]/25 transition-transform group-hover:scale-105">
            <Flame className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-lg font-extrabold tracking-tight text-[#FAF9F6]">
              CHILL <span className="text-[#EA580C]">&amp;</span> GRILL
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#EAB308]">
              Bonamoussadi · Douala
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FAF9F6]/80 transition-colors hover:text-[#EAB308]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildWhatsAppLink("Bonjour Chill and Grill Douala !")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-[#FAF9F6]/90 transition hover:border-[#EAB308]/60 hover:text-[#EAB308]"
          >
            <Phone className="h-3.5 w-3.5 text-[#EA580C]" />
            {BUSINESS_PHONE_DISPLAY}
          </a>

          <a
            href="#reserver"
            onClick={onOpenOrderTab}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#EA580C] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#C2410C] ember-glow"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{cartCount > 0 ? `Panier (${cartCount})` : "Commander"}</span>
          </a>

          <Link
            href="/admin"
            title="Portail Staff"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#FAF9F6]/60 transition hover:border-white/30 hover:text-[#FAF9F6]"
          >
            <ShieldCheck className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          {cartCount > 0 && (
            <a
              href="#reserver"
              onClick={onOpenOrderTab}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-3 py-1.5 text-xs font-bold text-white"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {cartCount}
            </a>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Ouvrir le menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-[#FAF9F6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#141414] px-4 py-5 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-[#FAF9F6]/90 transition hover:bg-white/5 hover:text-[#EAB308]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              <a
                href="#reserver"
                onClick={() => {
                  onOpenOrderTab();
                  setMobileOpen(false);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 py-3 text-sm font-bold text-white"
              >
                <ShoppingBag className="h-4 w-4" />
                {cartCount > 0
                  ? `Finaliser ma sélection (${cartCount})`
                  : "Réserver / Commander"}
              </a>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={buildWhatsAppLink("Bonjour Chill and Grill Douala !")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2.5 text-xs font-semibold text-[#FAF9F6]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#EA580C]" />
                  WhatsApp
                </a>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 px-3 py-2.5 text-xs font-semibold text-[#FAF9F6]/75"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Staff
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
