"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Menu,
  Phone,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";
import { BUSINESS_PHONE_MOBILE } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#engagements", label: "Hygiène & Soins" },
  { href: "#tarifs", label: "Soins & Tarifs" },
  { href: "#rendez-vous", label: "Prendre RDV" },
  { href: "#suivi", label: "Suivi RDV" },
  { href: "#contact", label: "Urgences & Accès" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      {/* Subtle clinical utility bar */}
      <div className="hidden border-b border-[#E2E8F0] bg-[#0F2D4A] text-white/90 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <div className="flex items-center gap-5">
            <span>
              Face Supermarché Mahima · Rue Joseph Essono Mballa, Etoa-Meki,
              Yaoundé
            </span>
            <span className="text-white/40">|</span>
            <span>Lun–Ven : 08h00–18h00 · Sam : 08h30–14h00</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+237699997163"
              className="inline-flex items-center gap-1.5 font-medium text-teal-300 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              {BUSINESS_PHONE_MOBILE}
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-white/75 transition hover:text-white"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Portail Personnel
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2D4A] text-white shadow-sm">
            <Stethoscope className="h-5 w-5 text-teal-300" />
          </div>
          <div>
            <p className="font-editorial text-base font-semibold leading-tight text-[#0F2D4A] sm:text-lg">
              Cabinet Dentaire d&apos;Etoa-Meki
            </p>
            <p className="text-[11px] font-medium tracking-wide text-[#0D9488] uppercase">
              Chirurgie Dentaire · Yaoundé
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-[#0F2D4A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#rendez-vous"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0B7C72]"
          >
            <CalendarCheck className="h-4 w-4" />
            Prendre rendez-vous
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0F2D4A] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#0F2D4A] hover:bg-slate-50"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#E2E8F0] pt-3">
              <a
                href="#rendez-vous"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <CalendarCheck className="h-4 w-4" />
                Prendre rendez-vous en ligne
              </a>
              <div className="flex items-center justify-between pt-1 text-xs text-slate-600">
                <a
                  href="tel:+237699997163"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0F2D4A]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#0D9488]" />
                  {BUSINESS_PHONE_MOBILE}
                </a>
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-[#0F2D4A]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Personnel
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
