"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Menu,
  ShoppingBag,
  ShieldCheck,
  X,
} from "lucide-react";
import { LOUNGE_PROFILE } from "@/lib/catalog";

interface NavbarProps {
  cartCount: number;
  onOpenOrderMode: () => void;
}

const NAV_LINKS = [
  { href: "#menu", label: "Grill & Bar Menu" },
  { href: "#lounge", label: "VR & Karaoke" },
  { href: "#reserve", label: "Reserve / Order" },
  { href: "#track", label: "Live Tracker" },
  { href: "#events", label: "Location & Events" },
];

export default function Navbar({ cartCount, onOpenOrderMode }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#F6F3EC]/10 bg-[#101914]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9933C]/40 bg-[#1C3D2E]/80 text-[#D9933C] transition-transform duration-300 group-hover:scale-105">
            <Flame className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial block text-xl font-semibold tracking-wide text-[#F6F3EC]">
              {LOUNGE_PROFILE.name}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#D9933C]">
              Molyko · Buea
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#C9C3B6] transition-colors hover:text-[#D9933C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenOrderMode}
            className="inline-flex items-center gap-2 rounded-full border border-[#D9933C]/40 bg-[#1C3D2E]/70 px-3.5 py-2 text-xs font-semibold text-[#F6F3EC] transition hover:border-[#D9933C] hover:bg-[#1C3D2E]"
            aria-label="Open grill and cocktail order cart"
          >
            <ShoppingBag className="h-4 w-4 text-[#D9933C]" />
            <span className="hidden sm:inline">Tray</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D9933C] px-1.5 text-[11px] font-bold text-[#101914]">
              {cartCount}
            </span>
          </button>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F3EC]/15 bg-[#F6F3EC]/5 px-3.5 py-2 text-xs font-medium text-[#C9C3B6] transition hover:border-[#D9933C]/50 hover:text-[#F6F3EC]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#D9933C]" />
            <span>Admin</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F6F3EC]/15 text-[#F6F3EC] lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#F6F3EC]/10 bg-[#101914]/98 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#F6F3EC] transition hover:bg-[#1C3D2E]/50 hover:text-[#D9933C]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
