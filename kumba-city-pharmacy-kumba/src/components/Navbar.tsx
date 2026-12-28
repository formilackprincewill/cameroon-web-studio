"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, Plus, ShieldCheck, X } from "lucide-react";
import { BUSINESS_NAME, BUSINESS_PHONE, buildPhoneHref } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#catalog", label: "Pharmacy Catalog" },
  { href: "#reserve", label: "Reserve & Consult" },
  { href: "#tracker", label: "Track Refill" },
  { href: "#supply", label: "Stock & Clinics" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCE5DF]/90 bg-[#F9FBF9]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F5132] text-white shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
            <Plus className="h-5 w-5 stroke-[2.75]" />
          </div>
          <div className="leading-tight">
            <span className="font-serif-editorial block text-lg font-semibold tracking-tight text-[#111827]">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#0F5132]">
              Near HTTTC Baduma · Kumba
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#374151] transition-colors hover:text-[#0F5132]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={buildPhoneHref()}
            className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DF] bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] shadow-xs transition-colors hover:border-[#0F5132] hover:text-[#0F5132]"
          >
            <Phone className="h-3.5 w-3.5 text-[#0EA5A4]" />
            <span>{BUSINESS_PHONE}</span>
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0A3B24]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Staff Portal</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE5DF] bg-white text-[#111827] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DCE5DF] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#111827] hover:bg-[#E8F3EC] hover:text-[#0F5132]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#DCE5DF] pt-3">
              <a
                href={buildPhoneHref()}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE5DF] bg-[#F9FBF9] px-4 py-2.5 text-sm font-semibold text-[#111827]"
              >
                <Phone className="h-4 w-4 text-[#0EA5A4]" />
                {BUSINESS_PHONE}
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F5132] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <ShieldCheck className="h-4 w-4" />
                Staff Admin Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
