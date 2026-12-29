"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, Sparkles, X, ShieldCheck } from "lucide-react";
import { BUSINESS_NAME, BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_E164 } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#styles", label: "Styles & Pricing" },
  { href: "#book", label: "Book Online" },
  { href: "#track", label: "Track Appointment" },
  { href: "#contact", label: "Location & Custom" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F1523]/10 bg-[#FAF9F7]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1F1523] text-[#C89B4F] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold tracking-tight text-[#1F1523]">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C4E63]">
              Silver Spring · MD
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1F1523]/80 transition-colors hover:text-[#1F1523]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:+${BUSINESS_PHONE_E164}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1F1523]/15 px-3.5 py-2 text-xs font-medium text-[#1F1523] transition-colors hover:border-[#C89B4F] hover:bg-[#F3EFE9]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C89B4F]" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-full bg-[#1F1523] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FAF9F7] transition-all hover:bg-[#2E2034] hover:shadow-md"
          >
            Book Appointment
          </a>
          <Link
            href="/admin"
            title="Staff Portal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1F1523]/12 text-[#5C4E63] transition-colors hover:border-[#1F1523]/30 hover:text-[#1F1523]"
          >
            <ShieldCheck className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1F1523]/15 text-[#1F1523] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1F1523]/10 bg-[#FAF9F7] px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#1F1523] hover:bg-[#F3EFE9]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#1F1523]/10 pt-3">
              <a
                href="#book"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#1F1523] px-5 py-3 text-sm font-semibold text-[#FAF9F7]"
              >
                Book Appointment
              </a>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:+${BUSINESS_PHONE_E164}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#1F1523]/15 py-2.5 text-xs font-medium text-[#1F1523]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C89B4F]" />
                  Call / Text
                </a>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1F1523]/15 px-4 py-2.5 text-xs font-medium text-[#5C4E63]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Staff Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
