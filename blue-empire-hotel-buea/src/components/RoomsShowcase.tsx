"use client";

import { ArrowRight, BedDouble, Check, Maximize2, Sparkles, Users } from "lucide-react";
import { ROOM_TIERS, formatXaf, type RoomTier } from "@/lib/hotel-data";

interface RoomsShowcaseProps {
  selectedRoomName: string;
  onSelectRoom: (room: RoomTier) => void;
}

export function RoomsShowcase({
  selectedRoomName,
  onSelectRoom,
}: RoomsShowcaseProps) {
  return (
    <section
      id="rooms"
      className="relative scroll-mt-24 bg-cream py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-sapphire/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-teal">
              40 Air-Conditioned Rooms & Suites
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-sapphire sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Sanctuaries Crafted for Rest in the Foothills of Mount Cameroon
            </h2>
          </div>
          <div className="max-w-md lg:text-right">
            <p className="text-sm leading-relaxed text-sapphire/75">
              Every room features memory-foam beds, down comforters, Smart TVs,
              climate-controlled AC, and rainfall or hydromassage showers—at
              verified direct-booking XAF rates with zero OTA markups.
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-alabaster px-3.5 py-1.5 text-xs font-medium text-sapphire">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
              Save up to 17% when booking direct vs. third-party platforms
            </div>
          </div>
        </div>

        {/* Room Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {ROOM_TIERS.map((room, index) => {
            const isSelected = selectedRoomName === room.name;
            const savings = room.otaReferenceXaf - room.priceXaf;

            return (
              <article
                key={room.id}
                className={`group flex flex-col overflow-hidden rounded-sm border bg-white transition-all duration-300 ${
                  isSelected
                    ? "border-gold shadow-[0_20px_50px_rgba(12,24,41,0.14)] ring-1 ring-gold/40"
                    : "border-sapphire/10 shadow-[0_8px_28px_rgba(12,24,41,0.06)] hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_18px_42px_rgba(12,24,41,0.11)]"
                }`}
              >
                {/* Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sapphire">
                  <img
                    src={room.image}
                    alt={`${room.name} at Blue Empire Hotel Buea`}
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      index === 0
                        ? "object-center"
                        : index === 3
                          ? "object-left"
                          : "object-center"
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sapphire/75 via-sapphire/15 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-sm bg-sapphire/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur-sm">
                      Direct Rate
                    </span>
                    {room.badge && (
                      <span className="rounded-sm bg-gold px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-sapphire-deep">
                        {room.badge}
                      </span>
                    )}
                  </div>

                  {/* Bottom Price Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-cream">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-cream/80">
                        From
                      </p>
                      <p className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
                        {formatXaf(room.priceXaf)}
                        <span className="ml-1 font-body text-xs font-normal text-cream/85">
                          / night
                        </span>
                      </p>
                    </div>
                    <div className="rounded-sm bg-sapphire/80 px-2.5 py-1 text-right backdrop-blur-sm">
                      <p className="text-[10px] text-cream/70 line-through">
                        {formatXaf(room.otaReferenceXaf)} OTA
                      </p>
                      <p className="text-[11px] font-semibold text-gold-light">
                        Save {formatXaf(savings)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-sapphire/65">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-teal" />
                      Max {room.maxGuests} Guests
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-teal" />
                      {room.sizeSqm}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-teal" />
                      {room.bedType}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold text-sapphire">
                    {room.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-gold-dark">
                    {room.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-sapphire/75">
                    {room.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-sapphire/10 pt-5 sm:grid-cols-2">
                    {room.amenities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-sapphire/80"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between gap-4 pt-2">
                    <div className="text-xs text-sapphire/60">
                      Free Wi-Fi · Free Self-Parking · Pool Access
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectRoom(room)}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                        isSelected
                          ? "bg-teal text-white shadow-sm"
                          : "bg-sapphire text-cream hover:bg-sapphire-light"
                      }`}
                    >
                      {isSelected ? "Room Selected" : "Select Room"}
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
