import React from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  PackageSearch,
  Star,
  Truck,
} from 'lucide-react';
import { BUSINESS_PROFILE } from '@/lib/catalog';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D5E2DA] bg-[#122E22]"
    >
      {/* Background Photography */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bakery-market.jpg"
          alt="Ngassa Supermarket warm artisan bakery display with croissants, pastries, and fresh market goods"
          className="h-full w-full object-cover object-center"
        />
        {/* Layered Editorial Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#122E22]/94 via-[#1B4332]/82 to-[#1C1B19]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#122E22]/85 via-transparent to-[#122E22]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 sm:pt-24 sm:pb-16 lg:px-8 lg:pt-28 lg:pb-20">
        <div className="max-w-2xl">
          {/* Location Pill Badge */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E9A95C]/40 bg-[#122E22]/75 px-4 py-1.5 text-xs font-medium text-[#FAF8F4] backdrop-blur-md sm:text-[13px]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E9A95C]" />
            <span>
              Sonac Street · Opposite Marcklords Hotel, Kumba · Same-Day Delivery
            </span>
          </div>

          <h1 className="font-editorial mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-[#FAF8F4] sm:text-5xl lg:text-6xl">
            Kumba’s Everyday Market,{' '}
            <span className="italic text-[#F2C27D]">Warm Bakery</span> &amp;
            Kitchen Table.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#FAF8F4]/88 sm:text-lg">
            Shop pantry essentials, golden morning pastries, hot on-site
            restaurant meals, and budget-friendly event catering — all from one
            trusted hub on Sonac Street, with fast same-day delivery across
            Kumba.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#C87D2F] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-all hover:bg-[#b56f26] sm:text-base"
            >
              <span>Shop Online Store</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#track"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#FAF8F4] backdrop-blur-md transition-all hover:bg-white/20 sm:text-base"
            >
              <PackageSearch className="h-4 w-4 text-[#F2C27D]" />
              <span>Track Your Order</span>
            </a>
          </div>
        </div>

        {/* Verified Trust Metrics Strip */}
        <div className="mt-12 grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-[#122E22]/78 p-4 backdrop-blur-md sm:mt-16 lg:grid-cols-4 lg:gap-6 lg:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C87D2F]/20 text-[#F2C27D]">
              <Star className="h-5 w-5 fill-[#F2C27D]" />
            </div>
            <div>
              <p className="text-sm font-bold text-white sm:text-base">
                {BUSINESS_PROFILE.rating} ★ Rated Hub
              </p>
              <p className="text-xs text-[#FAF8F4]/72">
                Trusted by Kumba families &amp; offices
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C87D2F]/20 text-[#F2C27D]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white sm:text-base">
                Same-Day Kumba Delivery
              </p>
              <p className="text-xs text-[#FAF8F4]/72">
                500–1,000 XAF across town · Free Pickup
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C87D2F]/20 text-[#F2C27D]">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white sm:text-base">
                Open Daily 7:30 AM
              </p>
              <p className="text-xs text-[#FAF8F4]/72">
                Fresh bread, hot lunches until 9:30 PM
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C87D2F]/20 text-[#F2C27D]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white sm:text-base">
                WhatsApp Dispatch
              </p>
              <p className="text-xs text-[#FAF8F4]/72">
                {BUSINESS_PROFILE.whatsappDisplay}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
