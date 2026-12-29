"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { CLINIC_PHONES } from "@/lib/clinic-data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#departments", label: "Departments & Fees" },
    { href: "#book-appointment", label: "Book Appointment" },
    { href: "#track-status", label: "Track Status" },
    { href: "#corporate-referrals", label: "Corporate & Referrals" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top 24/7 Clinical Triage Strip */}
      <div className="bg-[#0B4F6C] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#34D399]" />
            <span>24/7 Urgent Care &amp; Laboratory Diagnostics · Limbe, Fako Division</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${CLINIC_PHONES[0].tel}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white/95 transition hover:text-[#6EE7B7]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{CLINIC_PHONES[0].display}</span>
            </a>
            <span className="hidden text-white/40 sm:inline">|</span>
            <a
              href={`tel:${CLINIC_PHONES[1].tel}`}
              className="hidden items-center gap-1.5 font-medium text-white/90 transition hover:text-[#6EE7B7] sm:inline-flex"
            >
              <span>Urgent Line: {CLINIC_PHONES[1].display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B4F6C] text-white shadow-sm">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <p className="font-editorial text-xl font-semibold leading-tight tracking-tight text-[#0F172A]">
              Hillcrest Group Clinic
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B4F6C]">
              Limbe · South West Cameroon
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-[#0B4F6C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#0B4F6C]/30 hover:bg-slate-50 hover:text-[#0B4F6C]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
            <span>Staff Portal</span>
          </Link>
          <a
            href="#book-appointment"
            className="rounded-lg bg-[#0B4F6C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#07394F]"
          >
            Book Consultation
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B4F6C]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <a
                href="#book-appointment"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#0B4F6C] px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Book Consultation
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
              >
                <ShieldCheck className="h-4 w-4 text-[#059669]" />
                <span>Staff Admin Portal</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
