"use client";

import { ArrowRight, BedDouble, Check, Maximize2, Users } from "lucide-react";
import { formatXaf, ROOM_CATALOG, type RoomTier } from "@/lib/rooms";

interface RoomsShowcaseProps {
  selectedRoomId: string;
  onSelectRoom: (room: RoomTier) => void;
}

export function RoomsShowcase({
  selectedRoomId,
  onSelectRoom,
}: RoomsShowcaseProps) {
  return (
    <section id="rooms" className="bg-alabaster py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark">
            Rooms &amp; Suites · Transparent XAF Rates
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl lg:text-5xl">
            Five Thoughtful Ways to Stay
          </h2>
          <p className="mt-4 text-base leading-relaxed text-obsidian/70">
            No hidden agency commissions or surprise tariffs. Every room tier
            includes air conditioning, high-speed Wi-Fi, cable/satellite TV,
            spacious closets, and 24/7 backup generator power.
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ROOM_CATALOG.map((room, index) => {
            const isSelected = selectedRoomId === room.id;
            const isFlagship = index === ROOM_CATALOG.length - 1;

            return (
              <article
                key={room.id}
                className={`group flex flex-col overflow-hidden rounded-sm border bg-white transition-all duration-300 ${
                  isFlagship ? "md:col-span-2 lg:col-span-2" : ""
                } ${
                  isSelected
                    ? "border-gold ring-1 ring-gold/60 shadow-xl"
                    : "border-obsidian/10 shadow-sm hover:border-gold/50 hover:shadow-lg"
                }`}
              >
                {/* Room Photography */}
                <div
                  className={`relative overflow-hidden bg-obsidian ${
                    isFlagship ? "h-64 sm:h-72" : "h-56"
                  }`}
                >
                  <img
                    src={room.image}
                    alt={room.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    {room.badge && (
                      <span className="rounded-sm bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-obsidian shadow">
                        {room.badge}
                      </span>
                    )}
                    {isSelected && (
                      <span className="rounded-sm bg-forest px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-alabaster shadow">
                        Selected
                      </span>
                    )}
                  </div>

                  {/* Nightly Rate Tag */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-alabaster">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                        Nightly Rate
                      </span>
                      <p className="font-display text-2xl font-bold leading-none">
                        {formatXaf(room.nightlyRateXaf)}
                        <span className="font-body text-xs font-normal text-alabaster/80">
                          {" "}
                          / night
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-obsidian/65">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-gold-dark" />
                      Max {room.maxGuests} Guest{room.maxGuests > 1 ? "s" : ""}
                    </span>
                    <span className="text-obsidian/25">•</span>
                    <span className="inline-flex items-center gap-1">
                      <BedDouble className="h-3.5 w-3.5 text-gold-dark" />
                      {room.bedType}
                    </span>
                    <span className="text-obsidian/25">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Maximize2 className="h-3.5 w-3.5 text-gold-dark" />
                      {room.sizeLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-obsidian">
                    {room.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-gold-dark">
                    {room.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-obsidian/75">
                    {room.description}
                  </p>

                  {/* Feature Checklist */}
                  <ul
                    className={`mt-5 grid gap-2 border-t border-obsidian/10 pt-4 text-xs text-obsidian/80 ${
                      isFlagship ? "sm:grid-cols-3" : "grid-cols-2"
                    }`}
                  >
                    {room.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 shrink-0 text-forest" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Button */}
                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectRoom(room)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
                        isSelected
                          ? "bg-forest text-alabaster hover:bg-forest-light"
                          : "bg-obsidian text-alabaster hover:bg-gold hover:text-obsidian"
                      }`}
                    >
                      {isSelected ? "Selected — Complete Reservation" : "Reserve This Room"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
