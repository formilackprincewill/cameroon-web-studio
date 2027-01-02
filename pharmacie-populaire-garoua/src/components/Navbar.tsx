"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import {
  BUSINESS_SHORT_NAME,
  PHONE_WHATSAPP,
} from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#catalogue", label: "Catalogue & Ordonnances" },
  { href: "#suivi", label: "Suivi Commande" },
  { href: "#disponibilite", label: "Disponibilité & Mutuelles" },
  { href: "#localisation", label: "Quartier Présidentiel" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#064E3B]/10 bg-[#F8FAF9]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B] text-[#F8FAF9] shadow-sm transition-transform group-hover:scale-105">
            <span className="h-5 w-1.5 rounded-full bg-[#C59B5F]" />
            <span className="absolute h-1.5 w-5 rounded-full bg-[#C59B5F]" />
          </div>
          <div>
            <p className="font-editorial text-lg font-semibold leading-tight text-[#064E3B]">
              {BUSINESS_SHORT_NAME}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#0D9488]">
              Garoua · Région du Nord
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#0F241D]/80 transition-colors hover:text-[#064E3B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PHONE_WHATSAPP.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#064E3B] transition hover:border-[#0D9488] hover:text-[#0D9488]"
          >
            <Phone className="h-3.5 w-3.5 text-[#0D9488]" />
            <span>{PHONE_WHATSAPP}</span>
          </a>
          <a
            href="#catalogue"
            className="inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#043629]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
            <span>Commander</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#064E3B]/15 bg-white text-[#064E3B] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="border-t border-[#064E3B]/10 bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 text-sm font-medium text-[#0F241D] hover:bg-[#F8FAF9]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#064E3B]/10 pt-3">
              <a
                href={`tel:${PHONE_WHATSAPP.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#064E3B]/15 px-4 py-2.5 text-sm font-semibold text-[#064E3B]"
              >
                <Phone className="h-4 w-4 text-[#0D9488]" />
                {PHONE_WHATSAPP}
              </a>
              <a
                href="#catalogue"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Commander / Réserver une Ordonnance
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
