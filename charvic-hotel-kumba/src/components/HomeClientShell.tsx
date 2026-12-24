"use client";

import { useState } from "react";
import {
  Check,
  Users,
  Maximize2,
  BedDouble,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { ROOM_TIERS, EVENT_PACKAGES, formatXaf } from "@/lib/hotel-data";
import { BookingEngine, type BookingMode } from "./BookingEngine";

export function HomeClientShell() {
  const [selectedMode, setSelectedMode] = useState<BookingMode>("room");
  const [selectedTitle, setSelectedTitle] = useState<string>(ROOM_TIERS[1].title);

  function selectAndScroll(mode: BookingMode, title: string) {
    setSelectedMode(mode);
    setSelectedTitle(title);
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <>
      {/* Rooms & VIP Suites Showcase */}
      <section id="suites" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C59A45]">
                Accommodations & Residences
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-semibold leading-tight text-[#121417] sm:text-5xl">
                Rooms & VIP Suites Crafted for Restful Prestige
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5A5E66]">
              Every room at Charvic Luxury Hotel pairs crisp climate control, Smart TVs,
              reliable hot water, and high-speed Wi-Fi with serene obsidian-and-champagne
              styling.
            </p>
          </div>

          {/* Featured VIP Suite Editorial Banner */}
          <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-sm border border-[#121417]/10 bg-[#121417] text-[#F9F7F3] shadow-2xl lg:grid-cols-12">
            <div className="relative min-h-[300px] lg:col-span-7">
              <img
                src="/images/vip-suite.jpg"
                alt="Charvic Executive VIP Suite interior in Kumba"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121417]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#121417]/65" />
              <span className="absolute left-5 top-5 rounded-sm bg-[#121417]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DEC07D] backdrop-blur-sm">
                Signature Residence · Kumba
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C59A45]">
                Featured Suite
              </p>
              <h3 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-4xl">
                Charvic Executive VIP Suite
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Designed for visiting executives, honeymooners, and discerning travelers
                seeking generous living space, complimentary pool & spa access, and
                priority concierge attention.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-white/70">
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="h-3.5 w-3.5 text-[#C59A45]" /> 52 m²
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="h-3.5 w-3.5 text-[#C59A45]" /> King + Lounge
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#C59A45]" /> Up to 3 Guests
                </span>
              </div>
              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-white/55">
                    Nightly Rate
                  </span>
                  <span className="font-editorial text-2xl font-bold text-[#DEC07D]">
                    {formatXaf(65000)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    selectAndScroll("room", "Charvic Executive VIP Suite")
                  }
                  className="inline-flex items-center gap-2 rounded-sm bg-[#C59A45] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#121417] transition-colors hover:bg-[#DEC07D]"
                >
                  Reserve VIP Suite
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* All 4 Verified Room Tiers Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ROOM_TIERS.map((room) => (
              <article
                key={room.id}
                className="group flex flex-col justify-between rounded-sm border border-[#121417]/10 bg-[#F9F7F3] p-6 transition-all hover:-translate-y-1 hover:border-[#C59A45]/60 hover:bg-white hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-sm bg-[#121417] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DEC07D]">
                      {room.badge}
                    </span>
                    <span className="text-xs font-medium text-[#5A5E66]">
                      {room.sizeSqm}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-4 text-2xl font-semibold leading-snug text-[#121417]">
                    {room.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#5A5E66]">
                    {room.summary}
                  </p>

                  <div className="mt-4 flex items-center gap-3 text-[11px] font-medium text-[#1E4652]">
                    <span>{room.bedType}</span>
                    <span>·</span>
                    <span>Max {room.maxGuests} Guests</span>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-[#121417]/10 pt-4 text-xs text-[#5A5E66]">
                    {room.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59A45]" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#121417]/10 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="font-editorial text-2xl font-bold text-[#121417]">
                      {formatXaf(room.rateXaf)}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-[#5A5E66]">
                      / night
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectAndScroll("room", room.title)}
                    className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-sm border border-[#121417] bg-[#121417] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F9F7F3] transition-colors group-hover:border-[#C59A45] group-hover:bg-[#C59A45] group-hover:text-[#121417]"
                  >
                    Select Suite
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Wedding & Conference Packages Strip */}
          <div className="mt-16 rounded-sm border border-[#1E4652]/20 bg-[#1E4652] p-7 text-[#F9F7F3] sm:p-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#DEC07D]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Poolside Weddings & Executive Conferences
                </p>
                <h3 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-4xl">
                  Curated Event Venues in Kumba
                </h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
                Host high-level boardroom summits or glamorous open-air poolside wedding
                receptions backed by our restaurant, bar, and 24-hour security team.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {EVENT_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-sm border border-white/15 bg-[#121417]/65 p-6 backdrop-blur-sm"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DEC07D]">
                        {pkg.badge}
                      </span>
                      <span className="text-xs text-white/65">
                        {pkg.capacity} · {pkg.duration}
                      </span>
                    </div>
                    <h4 className="font-editorial mt-2 text-2xl font-semibold text-white">
                      {pkg.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-white/75">
                      {pkg.summary}
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-1.5 text-xs text-white/80 sm:grid-cols-2">
                      {pkg.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59A45]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-white/55">
                        Package Tariff
                      </span>
                      <span className="font-editorial text-2xl font-bold text-[#DEC07D]">
                        {formatXaf(pkg.rateXaf)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectAndScroll("event", pkg.title)}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#C59A45] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#121417] transition-colors hover:bg-[#DEC07D]"
                    >
                      Book Event Package
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dual-Mode Booking Engine */}
      <BookingEngine
        externalMode={selectedMode}
        externalSelection={selectedTitle}
      />
    </>
  );
}
