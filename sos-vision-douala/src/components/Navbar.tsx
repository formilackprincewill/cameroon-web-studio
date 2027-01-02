"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Menu, Phone, X, CalendarCheck } from "lucide-react";
import { BUSINESS_PHONES } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#prestations", label: "Prestations & Tarifs" },
  { href: "#suivi", label: "Suivi Dossier" },
  { href: "#devis-assurance", label: "Ordonnance & Assurances" },
  { href: "#localisation", label: "Bonamoussadi" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E1B4B]/10 glass-clinical">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E1B4B] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Eye className="h-5 w-5 text-[#F8FAFC]" />
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold tracking-tight text-[#1E1B4B]">
              SOS Vision
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#2563EB]">
              Centre Optique &amp; Médical
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1E1B4B]/80 transition-colors hover:text-[#2563EB]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${BUSINESS_PHONES[0].tel}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#1E1B4B]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E1B4B] transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB]"
          >
            <Phone className="h-3.5 w-3.5 text-[#D97706]" />
            <span>{BUSINESS_PHONES[0].display}</span>
          </a>
          <a
            href="#reservation"
            className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:shadow"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            <span>Réserver un Examen</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#1E1B4B]/15 bg-white p-2 text-[#1E1B4B] lg:hidden"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#1E1B4B]/10 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#1E1B4B] hover:bg-[#F8FAFC]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#1E1B4B]/10 pt-3">
              <a
                href={`tel:${BUSINESS_PHONES[0].tel}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1E1B4B]/15 px-4 py-2.5 text-sm font-semibold text-[#1E1B4B]"
              >
                <Phone className="h-4 w-4 text-[#D97706]" />
                <span>{BUSINESS_PHONES[0].display}</span>
              </a>
              <a
                href="#reservation"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>Réserver un Examen Optique</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
