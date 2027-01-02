"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, X, CalendarCheck2 } from "lucide-react";
import {
  BUSINESS_SHORT_NAME,
  HOURS_EMERGENCY,
  PHONE_PRIMARY,
} from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#poles", label: "Pôles Médicaux" },
  { href: "#rendez-vous", label: "Tarifs & RDV" },
  { href: "#suivi", label: "Suivi Dossier" },
  { href: "#assurances", label: "Assurances & Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md">
      {/* Top clinical ribbon */}
      <div className="bg-[#0F172A] text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-medium tracking-wide text-slate-100">
              {HOURS_EMERGENCY}
            </span>
            <span className="hidden text-slate-400 md:inline">
              · Bonamoussadi, Quartier Mbanya — Douala
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+237696756194"
              className="inline-flex items-center gap-1.5 font-semibold text-[#E2C290] transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              {PHONE_PRIMARY}
            </a>
            <Link
              href="/admin"
              className="hidden items-center gap-1 text-slate-300 transition hover:text-white sm:inline-flex"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
              Portail Staff
            </Link>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-[#C59B5F] shadow-sm ring-1 ring-[#C59B5F]/30 transition group-hover:bg-[#0E7490] group-hover:text-white">
            <span className="font-editorial text-lg font-bold tracking-tight">
              R
            </span>
          </div>
          <div className="leading-tight">
            <p className="font-editorial text-base font-semibold tracking-tight text-[#0F172A] sm:text-lg">
              {BUSINESS_SHORT_NAME}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#0E7490]">
              Clinique Privée · Douala
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-[#0E7490]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#rendez-vous"
            className="inline-flex items-center gap-2 rounded-full bg-[#0E7490] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0A566B]"
          >
            <CalendarCheck2 className="h-4 w-4" />
            Prendre Rendez-Vous
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-[#0F172A] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0E7490]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#rendez-vous"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0E7490] px-5 py-3 text-sm font-semibold text-white"
            >
              <CalendarCheck2 className="h-4 w-4" />
              Prendre Rendez-Vous
            </a>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-600"
            >
              <ShieldCheck className="h-4 w-4 text-[#C59B5F]" />
              Portail Staff Médical
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
