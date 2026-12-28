"use client";

import { useState } from "react";
import Link from "next/link";
import { CarFront, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { PRIMARY_PHONE } from "@/lib/fleet";

const NAV_LINKS = [
  { href: "#fleet", label: "Fleet & Rates" },
  { href: "#book", label: "Reserve Now" },
  { href: "#track", label: "Track Booking" },
  { href: "#corporate", label: "Corporate & Charters" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0F141E]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#059669] to-[#047857] shadow-lg shadow-[#059669]/25 transition-transform group-hover:scale-105">
            <CarFront className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-display text-lg font-bold tracking-tight leading-none text-white">
              ZeeGo<span className="text-[#059669]">.</span>
            </p>
            <p className="text-[11px] font-medium tracking-wider uppercase text-slate-400">
              Transport &amp; Rentals · Buea
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-white/30 hover:text-white"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#F59E0B]" />
            Dispatch Portal
          </Link>
          <a
            href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#059669] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#059669]/25 transition hover:bg-[#047857]"
          >
            <Phone className="h-4 w-4" />
            {PRIMARY_PHONE}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-slate-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0F141E] px-4 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
              <a
                href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#059669] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" />
                Call {PRIMARY_PHONE}
              </a>
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200"
              >
                <ShieldCheck className="h-4 w-4 text-[#F59E0B]" />
                Staff Dispatch Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
