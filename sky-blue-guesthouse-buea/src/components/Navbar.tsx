"use client";

import { useState } from "react";
import Link from "next/link";
import { CloudSun, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { BUSINESS_NAME, PHONE_DISPLAY } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#accommodations", label: "Rooms & Suites" },
  { href: "#wellness", label: "Spa & Wellness" },
  { href: "#reserve", label: "Reserve" },
  { href: "#lookup", label: "My Booking" },
  { href: "#inquiry", label: "Long Stays" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E40AF] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            <CloudSun className="h-5 w-5 text-[#38BDF8]" />
          </div>
          <div>
            <p className="font-serif-editorial text-lg font-semibold leading-tight tracking-tight text-[#0F172A]">
              {BUSINESS_NAME}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C59B5F]">
              Bokwai · Buea
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#1E40AF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+237681564766"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-[#1E40AF]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#1E40AF]/40 hover:text-[#1E40AF]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#1E40AF]" />
            Staff
          </Link>
          <a
            href="#reserve"
            className="rounded-full bg-[#1E40AF] px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-sm transition-all hover:bg-[#152D7A] hover:shadow"
          >
            Book Direct
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-[#F8FAFC] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-[#1E40AF]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-200 pt-3">
              <a
                href="#reserve"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#1E40AF] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Book Direct — No Commission
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-center text-xs font-semibold text-slate-700"
              >
                Staff Reception Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
