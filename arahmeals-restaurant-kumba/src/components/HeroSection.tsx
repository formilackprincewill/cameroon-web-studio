"use client";

import {
  ArrowRight,
  Clock,
  MapPin,
  Sparkles,
  Star,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/menu";

interface HeroSectionProps {
  onQuickAddSignature: (itemId: string) => void;
}

const SIGNATURE_HIGHLIGHTS = [
  {
    id: "tanchot-soup",
    title: "Tanchot Soup",
    subtitle: "Authentic Ejagham leaf soup · Fufu or Garri",
    price: "2,000 FCFA",
  },
  {
    id: "bayangi-eru",
    title: "Traditional Bayangi Eru",
    subtitle: "Kanda, beef & smoked fish · Fresh Water Fufu",
    price: "2,000 FCFA",
  },
  {
    id: "born-house-plantains",
    title: "Born House Plantains",
    subtitle: "Celebratory Manyu pot · Dried meat & fish",
    price: "2,000 FCFA",
  },
];

export function HeroSection({ onQuickAddSignature }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-cocoa text-ivory">
      {/* Full-bleed Culinary Hero Photograph */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-feast.jpg"
          alt="Arahmeals Restaurant authentic Manyu feast table featuring Bayangi Eru, Tanchot Soup, Ndolé, water fufu wrapped in banana leaves, and golden fried plantains"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(20, 15, 12, 0.94) 0%, rgba(20, 43, 32, 0.80) 48%, rgba(29, 22, 18, 0.58) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="max-w-3xl">
          {/* Verified Local Badge */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-plantain/40 bg-cocoa/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-amber-200 backdrop-blur-md">
            <span className="inline-flex items-center gap-1 text-amber-plantain">
              <Star className="h-3.5 w-3.5 fill-amber-plantain text-amber-plantain" />
              {BUSINESS_INFO.rating}★
            </span>
            <span className="text-ivory/40">·</span>
            <span>Est. {BUSINESS_INFO.established}</span>
            <span className="text-ivory/40">·</span>
            <span className="inline-flex items-center gap-1 text-ivory/90">
              <MapPin className="h-3.5 w-3.5 text-amber-plantain" />
              Bisec Junction, Buea Road, Kumba
            </span>
          </div>

          {/* Editorial Headline */}
          <h1 className="font-editorial mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
            Authentic Manyu Heritage,{" "}
            <span className="italic text-amber-plantain">
              Delivered Hot
            </span>{" "}
            Across Kumba.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            Crafted with pride in the heart of{" "}
            <strong className="font-semibold text-ivory">
              Ejagham &amp; Bayangi culinary tradition
            </strong>
            . From rich Tanchot Soup and slow-simmered Bayangi Eru to celebratory
            Born House Plantains and charcoal grills — freshly prepared daily at
            Ejed Clinic Building (beside Fokou) for dine-in, rapid doorstep
            delivery, and grand events.
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-terracotta px-7 py-3.5 text-sm font-bold text-ivory shadow-lg shadow-terracotta/30 transition-all hover:bg-terracotta-dark hover:translate-y-[-1px]"
            >
              <UtensilsCrossed className="h-4 w-4" />
              Order Online Now
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#catering"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/35 bg-ivory/10 px-7 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition-all hover:border-amber-plantain hover:bg-ivory/20"
            >
              <Sparkles className="h-4 w-4 text-amber-plantain" />
              Book Event Catering
            </a>
          </div>

          {/* Trust Micro-Row */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ivory/75 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-amber-plantain" />
              Doorstep Delivery from 500 XAF
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-amber-plantain" />
              Freshly Served in 15–35 mins
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-amber-plantain" />
              Free Pickup at Bisec Junction
            </span>
          </div>
        </div>

        {/* Verified 2,000 FCFA Manyu Trio Highlight Bar */}
        <div className="mt-12 rounded-2xl border border-ivory/15 bg-cocoa/75 p-4 backdrop-blur-md sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-amber-plantain">
              Verified 2,000 FCFA Manyu Signatures — Ready Today
            </span>
            <a
              href="#menu"
              className="text-xs font-semibold text-ivory/80 underline decoration-amber-plantain/60 underline-offset-4 hover:text-ivory"
            >
              View Full 10-Dish Menu
            </a>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {SIGNATURE_HIGHLIGHTS.map((dish) => (
              <div
                key={dish.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-ivory/10 bg-white/5 px-4 py-3 transition-colors hover:border-amber-plantain/40 hover:bg-white/10"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-editorial text-base font-semibold text-ivory">
                      {dish.title}
                    </p>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-ivory/70">
                    {dish.subtitle}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="rounded-full bg-amber-plantain/20 px-2.5 py-0.5 text-xs font-bold text-amber-plantain">
                    {dish.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuickAddSignature(dish.id)}
                    className="text-[11px] font-semibold text-ivory/90 underline decoration-ivory/40 underline-offset-2 hover:text-amber-plantain"
                  >
                    + Add to Tray
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
