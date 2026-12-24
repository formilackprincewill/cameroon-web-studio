"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShieldCheck, Calendar, Phone } from "lucide-react";
import { OPTIC_INFO } from "@/lib/optic-data";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#services", label: "Services & Fees" },
    { href: "#atelier", label: "Eyewear Atelier" },
    { href: "#book", label: "Book Exam" },
    { href: "#track", label: "Track Order" },
    { href: "#contact", label: "Hours & Directions" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#101D2C]/10 bg-[#FAFBFD]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C4933F]/40 bg-[#101D2C] text-[#FAFBFD] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 36 36"
              className="h-6 w-6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4.5 18C7.8 12.2 12.6 9.5 18 9.5C23.4 9.5 28.2 12.2 31.5 18C28.2 23.8 23.4 26.5 18 26.5C12.6 26.5 7.8 23.8 4.5 18Z"
                stroke="#C4933F"
                strokeWidth="1.6"
              />
              <circle
                cx="18"
                cy="18"
                r="4.5"
                stroke="#FAFBFD"
                strokeWidth="1.5"
              />
              <circle cx="18" cy="18" r="1.6" fill="#C4933F" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-xl font-semibold tracking-wide text-[#101D2C]">
              Midas Touch
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#16697A]">
              Optic Center · Buea
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#101D2C]/80 transition-colors hover:text-[#16697A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#101D2C]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#101D2C]/80 transition-all hover:border-[#16697A] hover:text-[#16697A]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#16697A]" />
            Admin Portal
          </Link>
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-[#101D2C] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FAFBFD] shadow-sm transition-all hover:bg-[#16697A]"
          >
            <Calendar className="h-3.5 w-3.5 text-[#C4933F]" />
            Book Eye Exam
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#101D2C]/15 bg-white text-[#101D2C] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#101D2C]/10 bg-[#FAFBFD] px-4 pb-6 pt-4 shadow-lg lg:hidden">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#101D2C] hover:bg-[#16697A]/10 hover:text-[#16697A]"
              >
                {link.label}
              </a>
            ))}
            <div className="my-2 border-t border-[#101D2C]/10 pt-3 flex flex-col gap-2.5">
              <a
                href={OPTIC_INFO.primaryPhoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#101D2C]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#101D2C]"
              >
                <Phone className="h-3.5 w-3.5 text-[#16697A]" />
                {OPTIC_INFO.whatsappDisplay}
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#16697A]/30 bg-[#E8F3F5] px-4 py-2.5 text-xs font-semibold text-[#16697A]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Optic Center Admin Portal
              </Link>
              <a
                href="#book"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#101D2C] px-4 py-2.5 text-xs font-semibold text-[#FAFBFD]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#C4933F]" />
                Book Eye Exam
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
