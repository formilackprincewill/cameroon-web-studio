"use client";

import {
  Check,
  Dices,
  Gamepad2,
  Mic2,
  Sparkles,
  Users,
} from "lucide-react";
import { LOUNGE_TABLES } from "@/lib/catalog";

interface EntertainmentSpotlightProps {
  onSelectTable: (tableId: string) => void;
}

export default function EntertainmentSpotlight({
  onSelectTable,
}: EntertainmentSpotlightProps) {
  return (
    <section
      id="lounge"
      className="relative border-y border-[#F6F3EC]/10 bg-[#142B20]/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Feature */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#D9933C]/30 shadow-2xl">
              <img
                src="/images/karaoke-lounge.jpg"
                alt="Klass Chill Weekend Karaoke, VR Gaming & VIP Lounge in Molyko, Buea"
                className="h-[360px] w-full object-cover sm:h-[440px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101914]/90 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F6F3EC]/15 bg-[#101914]/80 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D9933C]">
                    Every Fri · Sat · Sun Evening
                  </p>
                  <p className="text-sm font-semibold text-[#F6F3EC]">
                    Live Karaoke Stage &amp; VR Battles
                  </p>
                </div>
                <span className="rounded-full bg-[#1C3D2E] px-3 py-1 text-xs font-semibold text-[#E7AE62]">
                  Malingo Street
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9933C]">
              <Sparkles className="h-3.5 w-3.5" />
              Play, Sing &amp; Unwind in Nature
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#F6F3EC] sm:text-5xl">
              VR Stations, Giant Jenga &amp;{" "}
              <span className="italic text-[#D9933C]">Weekend Karaoke Nights</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#C9C3B6] sm:text-base">
              More than a grill — Klass Chill is Molyko&apos;s favorite after-hours
              living room. Challenge your friends on our VR headsets, stack Giant
              Jenga over chilled signature cocktails, or own the mic when the
              weekend karaoke lights come up.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#F6F3EC]/10 bg-[#101914]/70 p-4">
                <Mic2 className="h-5 w-5 text-[#D9933C]" />
                <h3 className="mt-3 text-sm font-semibold text-[#F6F3EC]">
                  Weekend Karaoke
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#C9C3B6]">
                  Pro wireless mics, Afrobeats &amp; classics, plus VIP table song
                  priority.
                </p>
              </div>

              <div className="rounded-2xl border border-[#F6F3EC]/10 bg-[#101914]/70 p-4">
                <Gamepad2 className="h-5 w-5 text-[#D9933C]" />
                <h3 className="mt-3 text-sm font-semibold text-[#F6F3EC]">
                  VR Gaming Zone
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#C9C3B6]">
                  Immersive multiplayer headsets for birthdays, date nights, and
                  squad hangouts.
                </p>
              </div>

              <div className="rounded-2xl border border-[#F6F3EC]/10 bg-[#101914]/70 p-4">
                <Dices className="h-5 w-5 text-[#D9933C]" />
                <h3 className="mt-3 text-sm font-semibold text-[#F6F3EC]">
                  Jenga &amp; Board Games
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#C9C3B6]">
                  Relaxed garden tables stocked with Giant Jenga, Ludo, Scrabble,
                  and cards.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 VIP Lounge & Table Tiers */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-editorial text-2xl font-semibold text-[#F6F3EC] sm:text-3xl">
                VIP Lounge, VR &amp; Karaoke Table Tiers
              </h3>
              <p className="mt-1 text-sm text-[#C9C3B6]">
                Table credits are 100% redeemable on charcoal grills, local pots,
                cocktails, and party shots.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {LOUNGE_TABLES.map((pkg) => {
              const isFeatured = pkg.id === "vip-karaoke-vr-table";
              return (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl p-6 transition ${
                    isFeatured
                      ? "border-2 border-[#D9933C] bg-[#1C3D2E]/55 shadow-2xl"
                      : "botanical-card hover:border-[#D9933C]/45"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E7AE62]">
                        <Users className="h-3.5 w-3.5" />
                        {pkg.guestsLabel}
                      </span>
                      <span className="rounded-full bg-[#D9933C]/20 px-2.5 py-1 text-[11px] font-semibold text-[#D9933C]">
                        {pkg.highlight}
                      </span>
                    </div>

                    <h4 className="font-editorial mt-4 text-xl font-semibold text-[#F6F3EC]">
                      {pkg.name}
                    </h4>

                    <p className="mt-3 text-2xl font-bold text-[#D9933C]">
                      {pkg.priceLabel}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {pkg.perks.map((perk) => (
                        <li
                          key={perk}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#C9C3B6]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9933C]" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTable(pkg.id)}
                    className={`mt-7 w-full rounded-full px-5 py-3 text-xs font-bold transition ${
                      isFeatured
                        ? "bg-[#D9933C] text-[#101914] hover:bg-[#E7AE62]"
                        : "border border-[#D9933C]/50 bg-[#101914]/60 text-[#F6F3EC] hover:bg-[#D9933C] hover:text-[#101914]"
                    }`}
                  >
                    Reserve This Table
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
