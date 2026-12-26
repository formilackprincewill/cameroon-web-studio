"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, PhoneCall, ShieldCheck } from "lucide-react";
import { PRIMARY_PHONE, buildWhatsAppLink } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#experience", label: "L'Esprit" },
  { href: "#carte", label: "La Carte" },
  { href: "#reservation", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#privatisation", label: "Privatisation" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#102A24]/95 backdrop-blur-md shadow-lg border-b border-[#C89B3C]/20 py-3"
          : "bg-gradient-to-b from-[#102A24]/85 via-[#102A24]/45 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C89B3C]/70 bg-[#102A24] text-[#C89B3C] font-editorial text-lg font-semibold tracking-wider transition-transform group-hover:scale-105">
            LP
          </div>
          <div className="leading-tight">
            <span className="block font-editorial text-lg font-semibold tracking-wide text-[#FAF7F2]">
              Le Paradise
            </span>
            <span className="block text-[10px] uppercase tracking-[0.26em] text-[#C89B3C]">
              Bonapriso · Douala
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-[#FAF7F2]/85 transition-colors hover:text-[#C89B3C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/20 px-3.5 py-2 text-xs font-medium text-[#FAF7F2]/80 transition-colors hover:border-[#C89B3C]/60 hover:text-[#C89B3C]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Staff
          </Link>
          <a
            href="#reservation"
            className="rounded-full bg-[#C89B3C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24] transition-all hover:bg-[#DFBA67] hover:shadow-md"
          >
            Réserver une Table
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF7F2]/25 text-[#FAF7F2] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#C89B3C]/20 bg-[#102A24] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#FAF7F2]/10 pb-3 text-base font-medium text-[#FAF7F2] hover:text-[#C89B3C]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3">
              <a
                href="#reservation"
                onClick={() => setOpen(false)}
                className="w-full rounded-full bg-[#C89B3C] py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]"
              >
                Réserver une Table
              </a>
              <div className="flex items-center justify-between pt-2">
                <a
                  href={buildWhatsAppLink(
                    "Bonjour Restaurant Le Paradise, je souhaite réserver une table."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#C89B3C]"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  {PRIMARY_PHONE}
                </a>
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#FAF7F2]/75"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Staff
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
