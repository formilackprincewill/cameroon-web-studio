"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, PhoneCall, ShieldPlus, X } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  LEAD_PHARMACIST,
} from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#catalog", label: "Pharmacy & Services" },
  { href: "#order-desk", label: "Refill & Consult" },
  { href: "#tracker", label: "Track Order" },
  { href: "#availability", label: "Stock & Insurance" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/95 backdrop-blur-md">
      {/* Subtle clinical info bar */}
      <div className="bg-[#065F46] text-emerald-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <p className="truncate font-medium tracking-wide">
            Opposite Eta Palace Hotel, Molyko, Buea · Lead Pharmacist:{" "}
            <span className="font-semibold text-white">{LEAD_PHARMACIST}</span>
          </p>
          <a
            href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
            className="hidden shrink-0 items-center gap-1.5 font-semibold text-emerald-200 transition hover:text-white sm:inline-flex"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#065F46] text-white shadow-sm shadow-emerald-950/15 transition group-hover:bg-[#044432]">
            <ShieldPlus className="h-5 w-5 text-[#10B981]" />
          </div>
          <div>
            <span className="font-editorial block text-lg font-semibold leading-tight tracking-tight text-[#0F172A] sm:text-xl">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#065F46]">
              Molyko · Buea
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-[#065F46]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#065F46]/40 hover:text-[#065F46]"
          >
            Staff Portal
          </Link>
          <a
            href="#order-desk"
            className="rounded-lg bg-[#065F46] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#044432]"
          >
            Refill Prescription
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-[#065F46]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <a
                href="#order-desk"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#065F46] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Request Prescription Refill
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-slate-700"
              >
                Staff Admin Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
