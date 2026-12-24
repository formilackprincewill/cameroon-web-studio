"use client";

import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { BUSINESS_PROFILE, buildWhatsAppLink } from "@/lib/business";

export function HeroSection() {
  const quickWhatsApp = buildWhatsAppLink(
    "Hello Green Light Enterprise (Kumba), I would like to inquire about your services."
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D8E4DF] bg-gradient-to-b from-[#F7F9F8] via-[#F7F9F8] to-[#E8F3EE]/60"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top_right,rgba(14,98,69,0.09),transparent_65%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-20">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#0E6245]/20 bg-[#E8F3EE] px-3.5 py-1.5 text-xs font-semibold text-[#0E6245]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C99038]" />
            <span className="truncate sm:whitespace-normal">
              St. Anthony Business Center · Opposite Blessing Filling Station,
              Buea Road, Kumba
            </span>
          </div>

          <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-[#0F241D] sm:text-5xl lg:text-[3.4rem]">
            Executive Real Estate, Mobility, Events &amp; Facility Care in{" "}
            <span className="italic text-[#0E6245]">Kumba.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#0F241D]/75 sm:text-lg">
            Green Light Enterprise unites four dedicated commercial divisions
            under one accountable roof on Buea Road—delivering verified property
            brokerage, chauffeur &amp; short-stay rentals, full wedding
            production, and spotless cleaning across the South West Region.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#book"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0E6245] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0E6245]/20 transition hover:bg-[#0A4D36]"
            >
              Book a Service or Quote
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0F241D]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#0F241D] shadow-sm transition hover:border-[#0E6245] hover:text-[#0E6245]"
            >
              <MessageCircle className="h-4 w-4 text-[#0E6245]" />
              WhatsApp {BUSINESS_PROFILE.phoneDisplay}
            </a>
          </div>

          {/* Executive Proof Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#D8E4DF] pt-7 sm:grid-cols-4">
            {[
              { value: "4", label: "Commercial Divisions" },
              { value: "11", label: "Fixed-Rate Services" },
              { value: "GLE", label: "Live Request Tracking" },
              { value: "100%", label: "Buea Road Desk Backed" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-editorial text-2xl font-bold text-[#0E6245]">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-[#0F241D]/65">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Visual Frame */}
        <div className="relative lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-[#D8E4DF] bg-[#0F241D] shadow-2xl shadow-[#0F241D]/15">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src="/images/hero-enterprise.jpg"
                alt="Green Light Enterprise executive furnished residence and commercial showcase in Kumba"
                className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Subtle editorial scrim */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F241D]/80 via-[#0F241D]/15 to-transparent" />

            {/* Top Floating Badge */}
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0F241D]/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#C99038]" />
              Verified Kumba Multi-Service Agency
            </div>

            {/* Bottom Caption Bar */}
            <div className="absolute inset-x-4 bottom-4 flex flex-col gap-3 rounded-2xl border border-white/15 bg-[#0F241D]/85 p-4 text-white backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E6245] text-[#C99038]">
                  <Building2 className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C99038]">
                    Transparent XAF Pricing
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Instant Booking Code + WhatsApp Dispatch Confirmation
                  </p>
                </div>
              </div>
              <a
                href="#divisions"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0F241D] transition hover:bg-[#E8F3EE]"
              >
                Explore Rates
                <ArrowRight className="h-3.5 w-3.5 text-[#0E6245]" />
              </a>
            </div>
          </div>

          {/* Grounded trust micro-pill */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#D8E4DF] bg-white px-4 py-3 text-xs text-[#0F241D]/80 shadow-sm">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="h-4 w-4 text-[#0E6245]" />
              Real Estate · Rentals · Weddings · Deep Cleaning
            </span>
            <a
              href="#track"
              className="font-semibold text-[#0E6245] underline-offset-4 hover:underline"
            >
              Already booked? Track code →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
