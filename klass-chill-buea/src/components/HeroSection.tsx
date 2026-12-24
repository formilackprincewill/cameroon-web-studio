"use client";

import {
  ArrowRight,
  Clock,
  Gamepad2,
  MapPin,
  Mic2,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { LOUNGE_PROFILE } from "@/lib/catalog";

interface HeroSectionProps {
  onReserveTable: () => void;
  onOrderGrill: () => void;
}

export default function HeroSection({
  onReserveTable,
  onOrderGrill,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#F6F3EC]/10">
      {/* Background Photo */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-chill.jpg"
          alt="Klass Chill nature-inspired twilight grill and cocktail lounge on Malingo Street, Molyko, Buea"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101914] via-[#101914]/82 to-[#101914]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101914] via-transparent to-[#101914]/60" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">
        <div className="max-w-3xl">
          {/* Verified Rating & Location Pill */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D9933C]/45 bg-[#101914]/80 px-4 py-2 text-xs font-medium text-[#F6F3EC] backdrop-blur-md">
            <span className="inline-flex items-center gap-1 font-bold text-[#D9933C]">
              <Star className="h-3.5 w-3.5 fill-[#D9933C] text-[#D9933C]" />
              4.7★
            </span>
            <span className="text-[#F6F3EC]/40">·</span>
            <span>Malingo Street, Molyko, Buea</span>
            <span className="text-[#F6F3EC]/40">·</span>
            <span className="text-[#E7AE62]">
              Grills · Cocktails · VR &amp; Weekend Karaoke
            </span>
          </div>

          <h1 className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#F6F3EC] sm:text-6xl lg:text-[4.25rem]">
            Twilight Embers, Botanical Calm &amp;{" "}
            <span className="italic text-[#D9933C]">Buea&apos;s Best Nights.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#C9C3B6] sm:text-lg">
            Tucked along Malingo Street in Molyko, <strong className="text-[#F6F3EC]">Klass Chill</strong>{" "}
            pairs open-flame charcoal grills and steaming local Ndolé with craft
            cocktails, VR gaming, Giant Jenga, and electric weekend karaoke under
            lush greenery.
          </p>

          {/* Dual Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onReserveTable}
              className="ember-glow inline-flex items-center gap-2.5 rounded-full bg-[#D9933C] px-7 py-3.5 text-sm font-bold text-[#101914] transition hover:bg-[#E7AE62]"
            >
              <Mic2 className="h-4 w-4" />
              Reserve VIP Karaoke Table
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOrderGrill}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F6F3EC]/25 bg-[#1C3D2E]/65 px-7 py-3.5 text-sm font-semibold text-[#F6F3EC] backdrop-blur-md transition hover:border-[#D9933C] hover:bg-[#1C3D2E]"
            >
              <UtensilsCrossed className="h-4 w-4 text-[#D9933C]" />
              Order Grill &amp; Cocktails
            </button>
          </div>

          {/* Quick Trust Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#F6F3EC]/15 pt-7 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9933C]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F6F3EC]">
                  Molyko Sanctuary
                </p>
                <p className="mt-0.5 text-xs text-[#C9C3B6]">
                  Untarred Malingo Street, Buea
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D9933C]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F6F3EC]">
                  Tue–Sat · 9 AM – 11 PM
                </p>
                <p className="mt-0.5 text-xs text-[#C9C3B6]">
                  Sun 10 AM – 11 PM · Mon Closed
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Gamepad2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D9933C]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F6F3EC]">
                  {LOUNGE_PROFILE.ratingRange} Rated
                </p>
                <p className="mt-0.5 text-xs text-[#C9C3B6]">
                  VR Lounge · Giant Jenga · Live Karaoke
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
