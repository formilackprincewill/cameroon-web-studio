import Link from "next/link";
import {
  AirVent,
  ArrowRight,
  BedDouble,
  Building2,
  Car,
  Check,
  Clock,
  Droplets,
  Dumbbell,
  Flame,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  UtensilsCrossed,
  Wifi,
  Zap,
} from "lucide-react";
import {
  BANQUET_OFFERINGS,
  formatXaf,
  HOTEL_AMENITIES,
  HOTEL_PROFILE,
  MOUNTAIN_BBQ_ITEMS,
  ROOM_OFFERINGS,
  TRADITIONAL_DISHES,
} from "@/lib/catalog";
import { Navbar } from "@/components/Navbar";
import { SelectOfferingButton } from "@/components/SelectOfferingButton";
import { ReservationEngine } from "@/components/ReservationEngine";
import { LiveTracker } from "@/components/LiveTracker";
import { InquiryForm } from "@/components/InquiryForm";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

function AmenityIcon({ amenityKey }: { amenityKey: string }) {
  const cls = "h-5 w-5 text-gold-dark";
  switch (amenityKey) {
    case "rooms":
      return <AirVent className={cls} />;
    case "kitchen":
      return <UtensilsCrossed className={cls} />;
    case "banquet":
      return <Building2 className={cls} />;
    case "gym":
      return <Dumbbell className={cls} />;
    case "wifi":
      return <Wifi className={cls} />;
    case "generator":
      return <Zap className={cls} />;
    case "water":
      return <Droplets className={cls} />;
    default:
      return <Car className={cls} />;
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ivory text-mahogany">
      <Navbar />

      <main>
        {/* 1. EDITORIAL HERO */}
        <section className="relative overflow-hidden bg-mahogany text-ivory">
          <div className="absolute inset-0">
            <img
              src="/images/hero-capitol.jpg"
              alt="Capitol Hotel Residence warm walnut lobby and reception in Clerks Quarters, Buea"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-mahogany/92 via-mahogany/74 to-mahogany/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-mahogany/90 via-transparent to-mahogany/30" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28 lg:px-8 lg:pb-24 lg:pt-32">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-mahogany/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-xs">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                <span>Clerks Quarters · Buea, Cameroon</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
                Quiet Executive Hospitality Beneath{" "}
                <span className="italic text-gold-light">Mount Fako</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
                Tucked along peaceful Survey School Street in prestigious Clerks
                Quarters,{" "}
                <strong className="font-semibold text-ivory">
                  Capitol Hotel Residence
                </strong>{" "}
                welcomes executives, NGO delegations, and families with modern
                air-conditioned rooms from <strong>35,000 XAF/night</strong>, an
                authentic Cameroonian kitchen, and a grand banquet hall.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#reserve"
                  className="inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-mahogany shadow-md transition hover:bg-gold-light"
                >
                  <span>Reserve Room or Hall</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#kitchen"
                  className="inline-flex items-center gap-2 rounded-sm border border-ivory/35 bg-mahogany/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-xs transition hover:border-gold hover:bg-mahogany/75"
                >
                  <UtensilsCrossed className="h-4 w-4 text-gold-light" />
                  <span>Explore Our Kitchen</span>
                </a>
              </div>
            </div>

            {/* Bottom Architectural Stat Strip */}
            <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-gold/25 bg-gold/25 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-mahogany/90 px-5 py-4 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Modern AC Rooms
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-ivory">
                  From 35,000 XAF
                </p>
                <p className="mt-0.5 text-xs text-ivory/65">
                  Per night · Hot/cold shower &amp; TV
                </p>
              </div>
              <div className="bg-mahogany/90 px-5 py-4 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Authentic Kitchen
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-ivory">
                  Buea Heritage Menu
                </p>
                <p className="mt-0.5 text-xs text-ivory/65">
                  Achu, Ekwang, Ndolé, Eru &amp; BBQs
                </p>
              </div>
              <div className="bg-mahogany/90 px-5 py-4 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Banquet &amp; Seminars
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-ivory">
                  Up to 220 Guests
                </p>
                <p className="mt-0.5 text-xs text-ivory/65">
                  Weddings, workshops &amp; receptions
                </p>
              </div>
              <div className="bg-mahogany/90 px-5 py-4 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  Residence Reliability
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-ivory">
                  24/7 Power &amp; Water
                </p>
                <p className="mt-0.5 text-xs text-ivory/65">
                  Generator, reservoir, gym &amp; parking
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. QUIET CLERKS QUARTERS & AMENITIES STRIP */}
        <section className="border-b border-mahogany/10 bg-alabaster py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
                  The Clerks Quarters Advantage
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-mahogany sm:text-4xl">
                  Serene Residential Calm With Complete Executive Infrastructure
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm leading-relaxed text-umber sm:text-base">
                  Set apart from highway noise yet minutes from administrative
                  offices, Survey School, and Buea Town, Capitol Hotel Residence
                  pairs tranquil highland air with dependable utilities and warm
                  Cameroonian care.
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HOTEL_AMENITIES.map((item) => (
                <div
                  key={item.key}
                  className="group rounded-sm border border-mahogany/10 bg-ivory p-6 transition hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-gold/30 bg-alabaster">
                    <AmenityIcon amenityKey={item.key} />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-mahogany">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-umber">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ROOMS & SUITES SHOWCASE */}
        <section id="rooms" className="scroll-mt-24 bg-ivory py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Editorial Photograph */}
              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-sm border border-mahogany/12 shadow-md">
                  <img
                    src="/images/capitol-suite.jpg"
                    alt="Modern executive air-conditioned suite at Capitol Hotel Residence in Buea"
                    className="h-[340px] w-full object-cover sm:h-[420px]"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-sm border border-gold/30 bg-mahogany/88 px-4 py-3 text-ivory backdrop-blur-xs">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                        Featured Residence Interior
                      </p>
                      <p className="font-serif text-base font-semibold">
                        Executive Clerks Quarters Suite
                      </p>
                    </div>
                    <span className="rounded-sm bg-gold/20 px-3 py-1 text-xs font-semibold text-gold-light">
                      Check-In 14:00 · Check-Out 12:00
                    </span>
                  </div>
                </div>
              </div>

              {/* Section Intro */}
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
                  Accommodations &amp; Suites
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-mahogany sm:text-4xl">
                  Thoughtfully Appointed Rooms Built for Rest &amp; Focus
                </h2>
                <p className="mt-4 text-base leading-relaxed text-umber">
                  Every room at Capitol Hotel Residence features quiet split-unit
                  air conditioning, crisp hotel linens, flat-screen satellite TV,
                  pressurized hot and cold water, and uninterrupted generator
                  power—ensuring restorative sleep in Buea&apos;s cool mountain
                  climate.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-mahogany/10 pt-6 text-sm">
                  <div className="flex items-center gap-2.5 text-mahogany">
                    <Check className="h-4 w-4 text-forest" />
                    <span>Complimentary Gym Access</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-mahogany">
                    <Check className="h-4 w-4 text-forest" />
                    <span>High-Speed Room Wi-Fi</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-mahogany">
                    <Check className="h-4 w-4 text-forest" />
                    <span>24/7 Guarded Parking</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-mahogany">
                    <Check className="h-4 w-4 text-forest" />
                    <span>In-Room Kitchen Dining</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Server-Authoritative Room Cards */}
            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {ROOM_OFFERINGS.map((room, idx) => (
                <article
                  key={room.id}
                  className={`flex flex-col justify-between rounded-sm border p-6 transition hover:-translate-y-0.5 hover:shadow-md ${
                    idx === 2
                      ? "border-gold/60 bg-alabaster shadow-sm ring-1 ring-gold/25"
                      : "border-mahogany/12 bg-alabaster"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                        <BedDouble className="h-3.5 w-3.5 text-gold-dark" />
                        <span>{room.bedType}</span>
                      </span>
                      {room.badge && (
                        <span className="rounded-full bg-linen px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-mahogany">
                          {room.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-serif text-xl font-semibold text-mahogany">
                      {room.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-umber">
                      {room.subtitle}
                    </p>

                    <div className="mt-5 flex items-baseline justify-between border-y border-mahogany/10 py-3.5">
                      <div>
                        <span className="font-serif text-2xl font-semibold text-mahogany">
                          {formatXaf(room.pricePerNightXaf)}
                        </span>
                        <span className="ml-1 text-xs text-umber">/ night</span>
                      </div>
                      <span className="text-xs font-medium text-umber">
                        {room.sizeSqm} m² · Max {room.maxGuests}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs text-mahogany/85">
                      {room.highlights.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <SelectOfferingButton
                      recordKind="room"
                      offeringId={room.id}
                      label="Reserve This Room"
                      variant={idx === 2 ? "gold" : "dark"}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. AUTHENTIC CAMEROONIAN KITCHEN & MOUNTAIN BBQ SHOWCASE */}
        <section
          id="kitchen"
          className="scroll-mt-24 bg-forest text-ivory py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
                  Authentic Cameroonian Kitchen &amp; Grill
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ivory sm:text-4xl">
                  Buea&apos;s Culinary Soul, Prepared Fresh Every Day
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ivory/80">
                  Guests travel across Fako Division for our heritage dining
                  room. From slow-simmered{" "}
                  <strong className="text-ivory">
                    Achu, Ekwang, Ndolé, Water Fufu &amp; Eru, and Kwakoko
                  </strong>{" "}
                  to smoky evening{" "}
                  <strong className="text-ivory">Mountain BBQs</strong>, every
                  plate celebrates Cameroon&apos;s finest ingredients.
                </p>

                <div className="mt-7 overflow-hidden rounded-sm border border-gold/35 shadow-xl">
                  <img
                    src="/images/cameroonian-kitchen.jpg"
                    alt="Authentic Cameroonian feast with Water Fufu and Eru, Ndole, Kwakoko, fried plantains, and pepper sauce at Capitol Hotel Residence"
                    className="h-[320px] w-full object-cover sm:h-[380px]"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-ivory/15 bg-forest-dark/70 px-5 py-4 text-sm">
                  <div className="flex items-center gap-2.5 text-ivory/90">
                    <Clock className="h-4 w-4 text-gold-light" />
                    <span>Kitchen Hours: {HOTEL_PROFILE.kitchenHours}</span>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                    Dine-In · Room Service · Banquet Catering
                  </span>
                </div>
              </div>

              {/* Traditional Specialties + Mountain BBQ */}
              <div className="space-y-8 lg:col-span-6">
                <div>
                  <div className="flex items-center gap-2 border-b border-ivory/15 pb-3">
                    <UtensilsCrossed className="h-4 w-4 text-gold-light" />
                    <h3 className="font-serif text-xl font-semibold text-gold-light">
                      Signature Traditional Dishes
                    </h3>
                  </div>

                  <div className="mt-4 space-y-4">
                    {TRADITIONAL_DISHES.map((dish) => (
                      <div
                        key={dish.name}
                        className="rounded-sm border border-ivory/12 bg-forest-dark/55 p-4 transition hover:border-gold/45"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-serif text-lg font-semibold text-ivory">
                            {dish.name}
                          </h4>
                          <span className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                            {dish.priceHint}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory/55">
                          {dish.origin}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ivory/80">
                          {dish.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mountain BBQ Grill */}
                <div className="rounded-sm border border-gold/35 bg-mahogany/90 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Flame className="h-5 w-5 text-gold" />
                      <h3 className="font-serif text-xl font-semibold text-ivory">
                        Evening Mountain BBQ Grill
                      </h3>
                    </div>
                    <span className="rounded-full bg-gold/20 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-gold-light">
                      Nightly From 17:00
                    </span>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {MOUNTAIN_BBQ_ITEMS.map((bbq) => (
                      <div key={bbq.name} className="border-t border-ivory/10 pt-3">
                        <h4 className="text-sm font-semibold text-gold-light">
                          {bbq.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                          {bbq.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BANQUET & CONFERENCE HALL SHOWCASE */}
        <section id="banquet" className="scroll-mt-24 bg-ivory py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
                  Events, Seminars &amp; Celebrations
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-mahogany sm:text-4xl">
                  The Capitol Banquet &amp; Conference Hall
                </h2>
                <p className="mt-3 text-base leading-relaxed text-umber">
                  Host dignified weddings, executive seminars, NGO training
                  workshops, and milestone birthdays in Buea&apos;s quietest
                  quarter—backed by full AV, standby power, secure parking, and
                  optional Cameroonian kitchen buffets.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-sm border border-forest/25 bg-sage/60 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest-dark">
                <Sparkles className="h-4 w-4 text-gold-dark" />
                <span>Custom Catering &amp; Multi-Day Seminar Discounts Available</span>
              </div>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {BANQUET_OFFERINGS.map((pkg, idx) => (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-sm border p-7 transition hover:-translate-y-0.5 hover:shadow-md ${
                    idx === 1
                      ? "border-gold bg-mahogany text-ivory shadow-lg"
                      : "border-mahogany/12 bg-alabaster text-mahogany"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                          idx === 1 ? "text-gold-light" : "text-forest"
                        }`}
                      >
                        <Users className="h-4 w-4" />
                        <span>{pkg.capacityLabel}</span>
                      </span>
                      {pkg.badge && (
                        <span
                          className={`rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest ${
                            idx === 1
                              ? "bg-gold/20 text-gold-light"
                              : "bg-linen text-mahogany"
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`mt-4 font-serif text-2xl font-semibold ${
                        idx === 1 ? "text-ivory" : "text-mahogany"
                      }`}
                    >
                      {pkg.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        idx === 1 ? "text-ivory/75" : "text-umber"
                      }`}
                    >
                      {pkg.subtitle}
                    </p>

                    <div
                      className={`my-6 border-y py-4 ${
                        idx === 1 ? "border-ivory/15" : "border-mahogany/10"
                      }`}
                    >
                      <span
                        className={`font-serif text-3xl font-semibold ${
                          idx === 1 ? "text-gold-light" : "text-mahogany"
                        }`}
                      >
                        {formatXaf(pkg.priceXaf)}
                      </span>
                      <span
                        className={`ml-2 text-xs ${
                          idx === 1 ? "text-ivory/65" : "text-umber"
                        }`}
                      >
                        / event package
                      </span>
                    </div>

                    <ul className="space-y-2.5 text-sm">
                      {pkg.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              idx === 1 ? "text-gold-light" : "text-forest"
                            }`}
                          />
                          <span
                            className={
                              idx === 1 ? "text-ivory/85" : "text-mahogany/85"
                            }
                          >
                            {inc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <SelectOfferingButton
                      recordKind="banquet"
                      offeringId={pkg.id}
                      label="Reserve Banquet Package"
                      variant={idx === 1 ? "gold" : "dark"}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. DUAL-MODE RESERVATION ENGINE */}
        <ReservationEngine />

        {/* 7. LIVE RESERVATION TRACKER */}
        <LiveTracker />

        {/* 8. LOCATION & CONCIERGE INQUIRY */}
        <section
          id="location"
          className="scroll-mt-24 border-t border-mahogany/10 bg-linen/65 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Clerks Quarters Residence Contact Details */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
                    Visit Clerks Quarters, Buea
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-mahogany sm:text-4xl">
                    Location &amp; 24/7 Reception Desk
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-umber">
                    Conveniently positioned in Buea&apos;s serene administrative
                    residential district—easy to reach from Mile 17, Molyko, and
                    the University of Buea while offering complete peace and
                    security.
                  </p>

                  <div className="mt-8 space-y-4 rounded-sm border border-mahogany/12 bg-alabaster p-6 shadow-xs">
                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-umber">
                          Street Address
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-mahogany">
                          {HOTEL_PROFILE.address}
                        </p>
                        <p className="text-xs text-umber">
                          {HOTEL_PROFILE.region}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 border-t border-mahogany/8 pt-4">
                      <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-umber">
                          WhatsApp &amp; Direct Mobile
                        </p>
                        <a
                          href={HOTEL_PROFILE.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-0.5 block text-sm font-semibold text-forest underline decoration-gold/60 underline-offset-4 hover:text-mahogany"
                        >
                          {HOTEL_PROFILE.whatsappDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 border-t border-mahogany/8 pt-4">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-umber">
                          Reception Landline
                        </p>
                        <a
                          href={HOTEL_PROFILE.landlineHref}
                          className="mt-0.5 block text-sm font-semibold text-mahogany hover:text-gold-dark"
                        >
                          {HOTEL_PROFILE.landlineDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 border-t border-mahogany/8 pt-4">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-umber">
                          Official Email
                        </p>
                        <a
                          href={`mailto:${HOTEL_PROFILE.email}`}
                          className="mt-0.5 block text-sm font-semibold text-mahogany hover:text-gold-dark"
                        >
                          {HOTEL_PROFILE.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Neighborhood Distance Cues */}
                <div className="mt-6 rounded-sm border border-mahogany/15 bg-mahogany p-5 text-ivory">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                    Clerks Quarters Proximity
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="font-semibold text-ivory">
                        Survey School Street
                      </span>
                      <p className="text-ivory/65">Direct Residence Frontage</p>
                    </div>
                    <div>
                      <span className="font-semibold text-ivory">
                        Buea Town &amp; Ministries
                      </span>
                      <p className="text-ivory/65">5 Mins Drive</p>
                    </div>
                    <div>
                      <span className="font-semibold text-ivory">
                        University of Buea
                      </span>
                      <p className="text-ivory/65">10 Mins via Molyko</p>
                    </div>
                    <div>
                      <span className="font-semibold text-ivory">
                        Mount Fako Trailhead
                      </span>
                      <p className="text-ivory/65">12 Mins Drive</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Inquiry Form */}
              <div className="lg:col-span-7">
                <InquiryForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-gold/25 bg-mahogany text-ivory/80">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/50 bg-espresso text-gold">
                  <span className="font-serif text-lg font-semibold">CH</span>
                </div>
                <div>
                  <p className="font-serif text-xl font-semibold text-ivory">
                    Capitol Hotel Residence
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    Clerks Quarters · Buea, Cameroon
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
                Heritage-executive lodging, authentic Cameroonian dining, and
                distinguished banquet hosting on Survey School Street, Clerks
                Quarters, P.O. Box 227, Buea.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                Explore Residence
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#rooms" className="transition hover:text-gold-light">
                    Rooms &amp; Suites
                  </a>
                </li>
                <li>
                  <a href="#kitchen" className="transition hover:text-gold-light">
                    Cameroonian Kitchen &amp; BBQ
                  </a>
                </li>
                <li>
                  <a href="#banquet" className="transition hover:text-gold-light">
                    Banquet &amp; Conference Hall
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="transition hover:text-gold-light">
                    Online Reservations
                  </a>
                </li>
                <li>
                  <a href="#track" className="transition hover:text-gold-light">
                    Live Booking Tracker
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
                Direct Reservations &amp; Desk
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>{HOTEL_PROFILE.address}</li>
                <li>WhatsApp: {HOTEL_PROFILE.whatsappDisplay}</li>
                <li>Landline: {HOTEL_PROFILE.landlineDisplay}</li>
                <li>Email: {HOTEL_PROFILE.email}</li>
                <li className="pt-2">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-2 rounded-sm border border-gold/35 bg-espresso px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-gold-light transition hover:border-gold hover:bg-forest hover:text-ivory"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Owner Admin Portal</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Capitol Hotel Residence, Clerks
              Quarters, Buea. All rights reserved.
            </p>
            <p>
              24/7 Power · Clean Water Reservoir · Authentic Buea Hospitality
            </p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
