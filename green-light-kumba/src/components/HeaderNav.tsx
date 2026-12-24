"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, PhoneCall, ShieldCheck, X } from "lucide-react";
import { BUSINESS_PROFILE } from "@/lib/business";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { href: "#divisions", label: "Divisions" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#book", label: "Book Service" },
  { href: "#track", label: "Track Request" },
  { href: "#contact", label: "Contact" },
];

export function HeaderNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8E4DF]/90 bg-[#F7F9F8]/95 backdrop-blur-md">
      <div className="hidden border-b border-[#0E6245]/10 bg-[#0F241D] text-[#E8F3EE] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <p className="flex items-center gap-2 font-medium tracking-wide">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C99038]" />
            {BUSINESS_PROFILE.landmarkLine}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${BUSINESS_PROFILE.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-[#C99038]"
            >
              <PhoneCall className="h-3.5 w-3.5 text-[#C99038]" />
              {BUSINESS_PROFILE.phoneDisplay}
            </a>
            <span className="text-white/30">|</span>
            <span className="text-[#E8F3EE]/80">{BUSINESS_PROFILE.hours}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="focus:outline-none">
          <BrandMark />
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#0F241D]/80 transition hover:text-[#0E6245]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0E6245]/25 bg-[#E8F3EE] px-4 py-2 text-xs font-semibold text-[#0E6245] transition hover:border-[#0E6245] hover:bg-[#0E6245] hover:text-white"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Operations Portal
          </Link>
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-full bg-[#0E6245] px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#0A4D36]"
          >
            Request Service
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#D8E4DF] bg-white p-2 text-[#0F241D] transition hover:border-[#0E6245] md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D8E4DF] bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#0F241D] transition hover:bg-[#E8F3EE] hover:text-[#0E6245]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#D8E4DF] pt-4">
            <a
              href="#book"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#0E6245] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Request Service
            </a>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0E6245]/30 bg-[#E8F3EE] px-5 py-2.5 text-sm font-semibold text-[#0E6245]"
            >
              <ShieldCheck className="h-4 w-4" />
              Operations Portal (/admin)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
