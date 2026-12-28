"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Sparkles, X } from "lucide-react";
import { BUSINESS_NAME } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#spa-menu", label: "Spa Menu" },
  { href: "#book-appointment", label: "Book Ritual" },
  { href: "#track-appointment", label: "Track Status" },
  { href: "#bridal-vouchers", label: "Bridal & Vouchers" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#2E1A23]/8 bg-[#FDF9F7]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58B7B]/40 bg-[#2E1A23] text-[#FDF9F7] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-[#E3B5A8]" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial block text-2xl font-semibold tracking-wide text-[#2E1A23]">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#634955]">
              Checkpoint Molyko · Buea
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#2E1A23]/80 transition-colors hover:text-[#A96E5E]"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/admin"
            className="text-sm font-medium text-[#5B7B6B] transition-colors hover:text-[#2E1A23]"
          >
            Staff Portal
          </Link>
          <a
            href="#book-appointment"
            className="rounded-full bg-[#2E1A23] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FDF9F7] shadow-sm transition-all hover:bg-[#442634] hover:shadow-md"
          >
            Reserve Suite
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2E1A23]/15 text-[#2E1A23] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#2E1A23]/10 bg-[#FDF9F7] px-4 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#2E1A23] hover:bg-[#F6ECE7]"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#5B7B6B] hover:bg-[#EDF3EF]"
            >
              Staff Admin Portal
            </Link>
            <a
              href="#book-appointment"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-[#2E1A23] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#FDF9F7]"
            >
              Book Spa Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
