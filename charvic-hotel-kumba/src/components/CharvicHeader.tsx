"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShieldCheck, CalendarCheck } from "lucide-react";

const NAV_LINKS = [
  { href: "#pillars", label: "Facilities" },
  { href: "#suites", label: "Suites & Events" },
  { href: "#reserve", label: "Reserve" },
  { href: "#tracker", label: "Track Stay" },
  { href: "#concierge", label: "Concierge" },
];

export function CharvicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#C59A45]/20 bg-[#121417]/95 text-[#F9F7F3] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Emblem */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C59A45]/70 bg-[#121417] text-[#C59A45] transition-colors group-hover:bg-[#C59A45] group-hover:text-[#121417]">
            <span className="font-editorial text-2xl font-semibold leading-none">C</span>
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold tracking-[0.14em] text-[#F9F7F3] sm:text-xl">
              CHARVIC
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#C59A45]">
              Luxury Hotel · Kumba
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#F9F7F3]/80 transition-colors hover:text-[#C59A45]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F9F7F3]/85 transition-colors hover:border-[#C59A45]/60 hover:text-[#C59A45]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#C59A45]" />
            Hotel Portal
          </Link>
          <a
            href="#reserve"
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#C59A45] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#121417] transition-all hover:bg-[#DEC07D]"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            Book Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-sm border border-white/15 p-2 text-[#F9F7F3] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#121417] px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-3 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F9F7F3]/85 hover:bg-white/5 hover:text-[#C59A45]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-3">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-white/20 px-3 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#F9F7F3]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#C59A45]" />
                Portal
              </Link>
              <a
                href="#reserve"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#C59A45] px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#121417]"
              >
                Book Now
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
