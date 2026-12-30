"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { BUSINESS_NAME, PHONE_PRIMARY } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#logements", label: "Nos Logements" },
  { href: "#quartiers", label: "Quartiers" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#entreprises", label: "Corporate & Diaspora" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#0F172A]/10 bg-[#FAF9F6]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-[#C59B5F] shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <span className="font-editorial block text-lg font-semibold leading-tight tracking-tight text-[#0F172A]">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#0F6E56]">
              Bali · Bonapriso · Akwa
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#0F172A]/80 transition-colors hover:text-[#0F6E56]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${PHONE_PRIMARY.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#0F172A]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#C59B5F]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
            {PHONE_PRIMARY}
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0F172A]/15 px-3.5 py-2 text-xs font-semibold text-[#0F172A]/75 transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#0F6E56]" />
            Staff
          </Link>
          <a
            href="#reserver"
            className="rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FAF9F6] shadow-sm transition-all hover:bg-[#1E293B]"
          >
            Réserver un séjour
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0F172A]/15 bg-white text-[#0F172A] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#0F172A]/10 bg-[#FAF9F6] px-4 py-5 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#0F172A] hover:bg-[#F2EFE9]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2.5 border-t border-[#0F172A]/10 pt-3">
              <a
                href={`tel:${PHONE_PRIMARY.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0F172A]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A]"
              >
                <Phone className="h-4 w-4 text-[#C59B5F]" />
                {PHONE_PRIMARY}
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href="#reserver"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-[#0F172A] px-4 py-2.5 text-center text-sm font-semibold text-[#FAF9F6]"
                >
                  Réserver
                </a>
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-[#0F172A]/15 bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#0F172A]"
                >
                  Espace Staff
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
