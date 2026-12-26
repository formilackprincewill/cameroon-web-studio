"use client";

import {
  ArrowRight,
  Clock,
  MapPin,
  Star,
  Bike,
  Search,
  Sparkles,
} from "lucide-react";
import { BUSINESS_PHONE_DISPLAY } from "@/lib/menu";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#1C1917] text-[#FFFBF5]"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-[#C81E1E]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#F59E0B]/15 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left editorial copy */}
        <div className="relative z-10 lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#FDE68A]">
            <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
            <span>4.5★ Google Rated</span>
            <span className="text-stone-400">•</span>
            <span>Malingo Street, Molyko, Buea</span>
          </div>

          <h1 className="font-display mt-6 text-4xl font-black leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Buea&apos;s Boldest{" "}
            <span className="text-[#F59E0B]">Shawarma</span>, Crispy Chicken &
            Burgers.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
            Fire-toasted rotisserie shawarma, golden double-crunch chicken,
            smashed cheeseburgers, and stone-baked pizza — served piping hot on{" "}
            <strong className="font-semibold text-white">Malingo Street</strong>{" "}
            with rapid 15–25 minute delivery across Molyko &amp; UB Campus.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#C81E1E] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-[#C81E1E]/35 transition-all hover:-translate-y-0.5 hover:bg-[#DC2626]"
            >
              Order Hot Now
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#track"
              className="inline-flex items-center gap-2 rounded-full border border-stone-600 bg-white/5 px-6 py-3.5 text-sm font-bold text-stone-100 transition-colors hover:border-[#F59E0B] hover:text-[#FDE68A]"
            >
              <Search className="h-4 w-4 text-[#F59E0B]" />
              Track Your Order
            </a>
          </div>

          {/* Trust & Speed Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-stone-800 pt-7 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C81E1E]/20 text-[#F59E0B]">
                <Bike className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">15–25 Min Drop</p>
                <p className="text-xs text-stone-400">
                  Molyko, UB Junction &amp; Mile 17
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C81E1E]/20 text-[#F59E0B]">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">Open Daily</p>
                <p className="text-xs text-stone-400">9:00 AM – 11:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C81E1E]/20 text-[#F59E0B]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">Malingo Street</p>
                <p className="text-xs text-stone-400">
                  {BUSINESS_PHONE_DISPLAY}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right hero photography */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-stone-700/70 bg-stone-900 shadow-2xl shadow-black/50">
            <img
              src="/images/hero.jpg"
              alt="Freshly grilled shawarma, crispy fried chicken, and golden fries at Dolly Fast Food on Malingo Street, Molyko, Buea"
              className="h-[360px] w-full object-cover sm:h-[460px] lg:h-[520px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-transparent" />

            {/* Floating appetizing badge */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#1C1917]/85 p-4 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Molyko Late-Night Favorite
                </div>
                <p className="font-display mt-0.5 text-base font-bold text-white">
                  Classic Chicken Shawarma · 2,000 XAF
                </p>
              </div>
              <a
                href="#menu"
                className="rounded-full bg-[#F59E0B] px-4 py-2 text-xs font-extrabold text-[#1C1917] transition-colors hover:bg-[#FBBF24]"
              >
                Add to Bag
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
