import {
  ArrowRight,
  BadgeCheck,
  ChefHat,
  MapPin,
  Mountain,
  Sparkles,
} from "lucide-react";
import { LOCATION_SHORT, PHONE_DISPLAY } from "@/lib/catalog";

const HIGHLIGHTS = [
  {
    icon: ChefHat,
    title: "Equipped Kitchenettes",
    desc: "Self-catering suites ideal for families & extended Buea stays.",
  },
  {
    icon: Sparkles,
    title: "Spa & Wellness Options",
    desc: "Restorative eucalyptus massage and warm herbal steam rituals.",
  },
  {
    icon: Mountain,
    title: "Cool Mountain Climate",
    desc: "Quiet Bokwai compound nestled below Mount Cameroon's slopes.",
  },
  {
    icon: BadgeCheck,
    title: "Direct Best-Rate Promise",
    desc: "Zero booking platform fees — instant confirmation with reception.",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A]">
      {/* Background Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Sky Blue Guest House exterior in Buea under serene mountain skies"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/92 via-[#1E40AF]/65 to-[#0F172A]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-[#0F172A]/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28 lg:px-8 lg:pb-24 lg:pt-32">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-white/10 px-4 py-1.5 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span className="text-xs font-medium tracking-wide text-sky-100">
              {LOCATION_SHORT} · South West Region, Cameroon
            </span>
          </div>

          <h1 className="font-serif-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Quiet Mountain Calm,{" "}
            <span className="italic text-[#38BDF8]">Thoughtfully</span> Hosted in
            Buea.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Welcome to <strong className="font-semibold text-white">Sky Blue Guest House</strong>{" "}
            at Bokwai Garage Junction — a serene, family-friendly sanctuary with
            bright rooms, equipped kitchenettes, restorative spa wellness, and
            cool Mount Cameroon breezes. Book directly for commission-free rates.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reserve"
              className="inline-flex items-center gap-2 rounded-full bg-[#C59B5F] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-all hover:bg-[#b58a4d] hover:translate-y-[-1px]"
            >
              Reserve Your Stay Direct
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#accommodations"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              Explore Rooms & Suites
            </a>
          </div>

          <p className="mt-5 text-xs text-sky-100/80">
            24/7 Reception & WhatsApp Concierge: {PHONE_DISPLAY} · Flexible
            Check-In · 10% Off Stays of 7+ Nights
          </p>
        </div>

        {/* Four Editorial Value Pillars */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md transition-colors hover:bg-white/15"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#38BDF8]/20 text-[#38BDF8]">
                  <Icon className="h-4 w-4" />
                </div>
                <h2 className="font-sans-clean text-sm font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-200/90">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
