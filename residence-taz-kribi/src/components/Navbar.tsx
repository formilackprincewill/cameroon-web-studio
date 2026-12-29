"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, Waves, X } from "lucide-react";
import { BUSINESS_NAME, PRIMARY_PHONE } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#hebergements", label: "Hébergements" },
  { href: "#experiences", label: "Expériences" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#evenements", label: "Événements & Accès" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#0B4F6C]/10 bg-[#FAF8F4]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B4F6C] text-[#FAF8F4] shadow-sm transition-transform group-hover:scale-105">
            <Waves className="h-5 w-5 text-[#D49A3A]" />
          </div>
          <div>
            <p className="font-editorial text-lg font-semibold leading-tight tracking-tight text-[#111827]">
              {BUSINESS_NAME}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#0B4F6C]">
              Mpalla · Kribi · 3★
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#111827]/80 transition-colors hover:text-[#0B4F6C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B4F6C] hover:text-[#07384D]"
          >
            <Phone className="h-3.5 w-3.5 text-[#D49A3A]" />
            <span>{PRIMARY_PHONE}</span>
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0B4F6C]/20 px-3.5 py-2 text-xs font-medium text-[#0B4F6C] transition-colors hover:border-[#0B4F6C] hover:bg-[#0B4F6C]/5"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Staff</span>
          </Link>
          <a
            href="#reserver"
            className="rounded-full bg-[#0B4F6C] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FAF8F4] shadow-sm transition-all hover:bg-[#07384D]"
          >
            Réserver un séjour
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-[#0B4F6C]/20 p-2 text-[#0B4F6C] lg:hidden"
          aria-label="Ouvrir le menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#0B4F6C]/10 bg-[#FAF8F4] px-4 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#111827] hover:bg-[#0B4F6C]/5 hover:text-[#0B4F6C]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-[#0B4F6C]/10 pt-3">
              <a
                href="#reserver"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#0B4F6C] px-5 py-3 text-center text-sm font-semibold text-[#FAF8F4]"
              >
                Réserver votre séjour
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0B4F6C]/25 px-5 py-2.5 text-sm font-medium text-[#0B4F6C]"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Portail Réception / Staff</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
