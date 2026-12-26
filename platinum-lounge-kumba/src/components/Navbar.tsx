"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, ShieldCheck, Sparkles, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#experience", label: "The Vibe" },
  { href: "#menu", label: "Menu & Bottles" },
  { href: "#lookup", label: "Track Booking" },
  { href: "#events", label: "Private Parties" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090B10]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EAB308]/40 bg-gradient-to-br from-[#1B2234] to-[#090B10] shadow-inner transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-5 w-5 text-[#EAB308]" />
          </div>
          <div className="leading-tight">
            <span className="font-display block text-base font-extrabold tracking-wider text-white sm:text-lg">
              PLATINUM
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#EAB308]">
              Snack Bar &amp; VIP Lounge
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#CBD5E1] transition-colors hover:text-[#EAB308]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#CBD5E1] transition hover:border-[#EAB308]/50 hover:text-white"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#EAB308]" />
            Staff Portal
          </Link>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-full bg-[#EAB308] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#090B10] transition hover:bg-[#FACC15] gold-glow"
          >
            Reserve VIP Booth
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#131722] text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#090B10] px-4 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#E2E8F0] transition hover:text-[#EAB308]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-white/10 pt-4">
              <a
                href="#menu"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#EAB308] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#090B10]"
              >
                Reserve VIP Booth
              </a>
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-[#131722] px-5 py-2.5 text-xs font-semibold text-[#E2E8F0]"
              >
                <ShieldCheck className="h-4 w-4 text-[#EAB308]" />
                Staff Admin Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
