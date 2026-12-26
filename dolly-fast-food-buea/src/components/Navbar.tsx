"use client";

import Link from "next/link";
import { Flame, ShoppingBag, PhoneCall, ShieldCheck, Menu, X } from "lucide-react";
import { useState } from "react";
import { BUSINESS_NAME, BUSINESS_PHONE_DISPLAY, formatXaf } from "@/lib/menu";

interface NavbarProps {
  cartCount: number;
  cartTotalXaf: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, cartTotalXaf, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FFFBF5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C81E1E] text-white shadow-sm shadow-[#C81E1E]/30 transition-transform group-hover:scale-105">
            <Flame className="h-5 w-5 fill-[#F59E0B] text-[#F59E0B]" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-lg font-extrabold tracking-tight text-[#1C1917]">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C81E1E]">
              Malingo St · Molyko, Buea
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 text-sm font-semibold text-stone-700 md:flex">
          <a
            href="#menu"
            className="transition-colors hover:text-[#C81E1E]"
          >
            Menu & Order
          </a>
          <a
            href="#kitchen"
            className="transition-colors hover:text-[#C81E1E]"
          >
            Our Kitchen
          </a>
          <a
            href="#track"
            className="transition-colors hover:text-[#C81E1E]"
          >
            Track Order
          </a>
          <a
            href="#catering"
            className="transition-colors hover:text-[#C81E1E]"
          >
            Campus Catering
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href="tel:+237678140682"
            className="hidden items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition-colors hover:border-[#C81E1E]/40 hover:text-[#C81E1E] xl:inline-flex"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#C81E1E]" />
            {BUSINESS_PHONE_DISPLAY}
          </a>

          <Link
            href="/admin"
            className="hidden items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-600 transition-colors hover:border-stone-300 hover:text-[#1C1917] sm:inline-flex"
            title="Staff Kitchen Portal"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#F59E0B]" />
            Staff
          </Link>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C81E1E] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#C81E1E]/25 transition-all hover:bg-[#9F1616] active:scale-[0.98] sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Bag</span>
            <span className="rounded-full bg-[#F59E0B] px-2 py-0.5 text-[11px] font-extrabold text-[#1C1917]">
              {cartCount}
            </span>
            {cartTotalXaf > 0 && (
              <span className="hidden border-l border-white/25 pl-2 font-semibold sm:inline">
                {formatXaf(cartTotalXaf)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-[#FFFBF5] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-semibold text-stone-800">
            <a
              href="#menu"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#FFF3E2]"
            >
              Menu & Express Order
            </a>
            <a
              href="#kitchen"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#FFF3E2]"
            >
              Our Malingo Kitchen
            </a>
            <a
              href="#track"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#FFF3E2]"
            >
              Track Order Status
            </a>
            <a
              href="#catering"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-[#FFF3E2]"
            >
              Campus & Bulk Catering
            </a>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-[#C81E1E] hover:bg-[#FFF3E2]"
            >
              <ShieldCheck className="h-4 w-4" />
              Staff Admin Portal
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
