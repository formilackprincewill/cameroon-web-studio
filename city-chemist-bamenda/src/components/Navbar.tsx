"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { PHARMACY_INFO } from "@/lib/pharmacy-data";

const NAV_LINKS = [
  { href: "#catalog", label: "Wellness Catalog" },
  { href: "#order-form", label: "Order Prescription" },
  { href: "#track-order", label: "Track Order" },
  { href: "#inquiry", label: "Stock & Insurance" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#064E3B]/10 bg-[#F8FAFC]/90 backdrop-blur-md">
      {/* Top Clinical Trust Bar */}
      <div className="bg-[#064E3B] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-emerald-100/95">
            <ShieldCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
            <span className="font-medium">
              {PHARMACY_INFO.shortAddress} · {PHARMACY_INFO.hours}
            </span>
          </div>
          <div className="hidden items-center gap-4 text-emerald-100/90 sm:flex">
            <span>{PHARMACY_INFO.dutyNotice}</span>
            <a
              href={`tel:${PHARMACY_INFO.phones[0].tel}`}
              className="font-semibold text-white transition hover:text-[#C59B5F]"
            >
              {PHARMACY_INFO.phones[0].display}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B] text-white shadow-sm ring-1 ring-[#C59B5F]/40 transition group-hover:bg-[#059669]">
            <span className="font-display text-lg font-bold tracking-tight text-[#C59B5F]">
              CC
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-display block text-lg font-bold tracking-tight text-[#064E3B]">
              City Chemist Pharmacy
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#059669]">
              Bamenda · Commercial Avenue
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-[#064E3B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PHARMACY_INFO.phones[0].tel}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/15 bg-white px-4 py-2 text-xs font-semibold text-[#064E3B] transition hover:border-[#059669] hover:text-[#059669]"
          >
            <Phone className="h-3.5 w-3.5" />
            {PHARMACY_INFO.phones[0].display}
          </a>
          <a
            href="#order-form"
            className="inline-flex items-center justify-center rounded-full bg-[#064E3B] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#059669]"
          >
            Order / Reserve Prescription
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#064E3B] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-[#064E3B]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <a
                href={`tel:${PHARMACY_INFO.phones[0].tel}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#064E3B]/20 px-4 py-2.5 text-sm font-semibold text-[#064E3B]"
              >
                <Phone className="h-4 w-4" />
                Call {PHARMACY_INFO.phones[0].display}
              </a>
              <a
                href="#order-form"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#064E3B] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Order / Reserve Prescription
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
