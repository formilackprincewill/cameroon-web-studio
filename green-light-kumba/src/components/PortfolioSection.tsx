"use client";

import { ArrowRight, Award, MapPin, ShieldCheck, Users } from "lucide-react";
import {
  PORTFOLIO_SHOWCASE,
  getServiceById,
  type ServiceOffering,
} from "@/lib/business";

interface PortfolioSectionProps {
  onSelectService: (service: ServiceOffering) => void;
}

export function PortfolioSection({ onSelectService }: PortfolioSectionProps) {
  const weddingService = getServiceById("evt-full-wedding");
  const suvService = getServiceById("rent-suv-chauffeur");

  return (
    <section
      id="portfolio"
      className="border-b border-[#D8E4DF] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C99038]">
              <span className="h-px w-7 bg-[#C99038]" />
              Featured Kumba Portfolio
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#0F241D] sm:text-4xl">
              Curated Real Estate, Executive Stays &amp; Turnkey Celebrations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#0F241D]/70">
            Serving Kumba residents, corporate guests, and Cameroonian diaspora
            families with verified properties and on-time event execution.
          </p>
        </div>

        {/* Two Editorial Visual Showcase Cards */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {PORTFOLIO_SHOWCASE.map((item) => {
            const linkedService = getServiceById(item.serviceId);
            return (
              <div
                key={item.id}
                className="group overflow-hidden rounded-3xl border border-[#D8E4DF] bg-[#F7F9F8] shadow-sm transition hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0F241D]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F241D]/70 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-[#0F241D]/85 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {item.category}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E8F3EE]">
                      <MapPin className="h-3.5 w-3.5 text-[#C99038]" />
                      {item.location}
                    </span>
                    <span className="rounded-full bg-[#C99038] px-3 py-1 text-xs font-bold text-[#0F241D]">
                      {item.priceLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F241D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#0F241D]/75">
                    {item.description}
                  </p>
                  {linkedService && (
                    <button
                      type="button"
                      onClick={() => onSelectService(linkedService)}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0E6245] transition hover:text-[#0A4D36]"
                    >
                      Book {linkedService.title}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Event & Mobility Executive Strip */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#D8E4DF] bg-[#E8F3EE]/55 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E6245] text-white">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="font-editorial mt-4 text-lg font-semibold text-[#0F241D]">
              Turnkey Weddings &amp; Galas
            </h3>
            <p className="mt-2 text-sm text-[#0F241D]/75">
              Complete MC, DJ, sound engineering, catering coordination, graphic
              invites, photography, and luxury venue decor—from 120,000 to
              350,000 XAF.
            </p>
            {weddingService && (
              <button
                type="button"
                onClick={() => onSelectService(weddingService)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0E6245] hover:underline"
              >
                Reserve Wedding Package →
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-[#D8E4DF] bg-[#F7F9F8] p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F241D] text-[#C99038]">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="font-editorial mt-4 text-lg font-semibold text-[#0F241D]">
              Chauffeur &amp; Diaspora Concierge
            </h3>
            <p className="mt-2 text-sm text-[#0F241D]/75">
              Visiting Kumba from Douala, Yaoundé, or abroad? Pair our 4x4 SUV
              chauffeur service with pre-inspected hotel rooms or furnished
              short-stay houses.
            </p>
            {suvService && (
              <button
                type="button"
                onClick={() => onSelectService(suvService)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0E6245] hover:underline"
              >
                Book 4x4 Chauffeur →
              </button>
            )}
          </div>

          <div className="rounded-2xl border border-[#D8E4DF] bg-[#0F241D] p-6 text-white">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E6245] text-[#C99038]">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <h3 className="font-editorial mt-4 text-lg font-semibold text-white">
              Accountable Buea Road Office
            </h3>
            <p className="mt-2 text-sm text-[#E8F3EE]/80">
              Every viewing, rental, wedding, and sanitation crew is dispatched
              and overseen from our physical desk at St. Anthony Business
              Center, Opposite Blessing Filling Station.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C99038] hover:underline"
            >
              Visit or Message Our Desk →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
