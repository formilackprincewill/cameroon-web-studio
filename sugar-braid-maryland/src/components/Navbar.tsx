"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarHeart, Lock, Menu, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#studios", label: "Studios" },
  { href: "#services", label: "Service Menu" },
  { href: "#book", label: "Book Online" },
  { href: "#tracker", label: "Track Status" },
  { href: "#bridal", label: "Bridal & Custom" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#241618]/10 bg-[#FDFBF8]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#241618] text-[#C58B65] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="leading-none">
            <span className="font-editorial block text-2xl font-semibold tracking-tight text-[#241618]">
              Sugar Braid
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.24em] text-[#C58B65]">
              Silver Spring · Bowie, MD
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#241618]/80 transition-colors hover:text-[#C58B65]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#241618]/15 px-3.5 py-2 text-xs font-medium text-[#241618]/80 transition-colors hover:border-[#C58B65] hover:text-[#241618]"
          >
            <Lock className="h-3.5 w-3.5 text-[#C58B65]" />
            Staff Portal
          </Link>
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-[#241618] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FDFBF8] shadow-sm transition-all hover:bg-[#3A2427]"
          >
            <CalendarHeart className="h-3.5 w-3.5 text-[#C58B65]" />
            Book Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#241618]/15 text-[#241618] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#241618]/10 bg-[#FDFBF8] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#241618] hover:bg-[#F4EAE3]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#241618]/10 pt-3">
              <a
                href="#book"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#241618] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FDFBF8]"
              >
                <CalendarHeart className="h-4 w-4 text-[#C58B65]" />
                Book Your Appointment
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#241618]/15 px-5 py-2.5 text-xs font-medium text-[#241618]"
              >
                <Lock className="h-3.5 w-3.5 text-[#C58B65]" />
                Staff Admin Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
