"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Car,
  Check,
  Sparkles,
  SprayCan,
} from "lucide-react";
import {
  DIVISIONS,
  SERVICES,
  formatXaf,
  type DivisionId,
  type ServiceOffering,
} from "@/lib/business";

interface DivisionsShowcaseProps {
  selectedServiceId: string;
  onSelectService: (service: ServiceOffering) => void;
}

const DIVISION_ICONS: Record<DivisionId, typeof Building2> = {
  "real-estate": Building2,
  rentals: Car,
  events: Sparkles,
  cleaning: SprayCan,
};

export function DivisionsShowcase({
  selectedServiceId,
  onSelectService,
}: DivisionsShowcaseProps) {
  const [activeDivision, setActiveDivision] = useState<DivisionId | "all">(
    "all"
  );

  const visibleDivisions =
    activeDivision === "all"
      ? DIVISIONS
      : DIVISIONS.filter((d) => d.id === activeDivision);

  return (
    <section
      id="divisions"
      className="border-b border-[#D8E4DF] bg-[#F7F9F8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#C99038]">
              <span className="h-px w-7 bg-[#C99038]" />
              Four Verified Commercial Divisions
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#0F241D] sm:text-4xl">
              One Trusted Kumba Partner. Transparent XAF Service Estimates.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#0F241D]/70">
              Select any division below to inspect our server-authoritative
              rates and click{" "}
              <span className="font-semibold text-[#0E6245]">
                Request Service
              </span>{" "}
              to pre-load the live booking workbench.
            </p>
          </div>

          {/* Interactive Division Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter commercial divisions"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDivision === "all"}
              onClick={() => setActiveDivision("all")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeDivision === "all"
                  ? "bg-[#0F241D] text-white shadow-sm"
                  : "border border-[#D8E4DF] bg-white text-[#0F241D]/75 hover:border-[#0E6245] hover:text-[#0E6245]"
              }`}
            >
              All 4 Divisions (11)
            </button>
            {DIVISIONS.map((div) => {
              const Icon = DIVISION_ICONS[div.id];
              const isActive = activeDivision === div.id;
              return (
                <button
                  key={div.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDivision(div.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-[#0E6245] text-white shadow-sm"
                      : "border border-[#D8E4DF] bg-white text-[#0F241D]/75 hover:border-[#0E6245] hover:text-[#0E6245]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {div.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Division Groups */}
        <div className="mt-12 space-y-12">
          {visibleDivisions.map((division) => {
            const Icon = DIVISION_ICONS[division.id];
            const divisionServices = SERVICES.filter(
              (s) => s.divisionId === division.id
            );

            return (
              <div
                key={division.id}
                className="rounded-3xl border border-[#D8E4DF] bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-col justify-between gap-5 border-b border-[#E8F3EE] pb-6 lg:flex-row lg:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E8F3EE] text-[#0E6245]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C99038]">
                          {division.accentLabel}
                        </span>
                        <span className="rounded-full bg-[#E8F3EE] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#0E6245]">
                          {division.recordKind === "viewing"
                            ? "Escorted Viewing"
                            : "Official Quote"}
                        </span>
                      </div>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#0F241D]">
                        {division.name}
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm text-[#0F241D]/70">
                        {division.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                    {division.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1 rounded-full border border-[#D8E4DF] bg-[#F7F9F8] px-3 py-1 text-xs font-medium text-[#0F241D]/80"
                      >
                        <Check className="h-3 w-3 text-[#0E6245]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Service Cards Grid */}
                <div
                  className={`mt-6 grid gap-5 ${
                    divisionServices.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-3"
                  }`}
                >
                  {divisionServices.map((service) => {
                    const isSelected = selectedServiceId === service.id;
                    return (
                      <article
                        key={service.id}
                        className={`group flex flex-col justify-between rounded-2xl border p-5 transition ${
                          isSelected
                            ? "border-[#0E6245] bg-[#E8F3EE]/45 ring-1 ring-[#0E6245]"
                            : "border-[#D8E4DF] bg-[#F7F9F8]/60 hover:border-[#0E6245]/50 hover:bg-white hover:shadow-md"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <span className="inline-flex rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0E6245] ring-1 ring-[#D8E4DF]">
                              {service.durationHint}
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0F241D]/45">
                              {service.recordKind}
                            </span>
                          </div>

                          <h4 className="font-editorial mt-3.5 text-lg font-semibold leading-snug text-[#0F241D]">
                            {service.title}
                          </h4>

                          <div className="mt-3 flex items-baseline gap-2">
                            <span className="text-xl font-bold tracking-tight text-[#0E6245]">
                              {formatXaf(service.unitPriceXaf)}
                            </span>
                            <span className="text-xs font-medium text-[#0F241D]/60">
                              / {service.unitLabel}
                            </span>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-[#0F241D]/70">
                            {service.summary}
                          </p>

                          <ul className="mt-4 space-y-1.5 border-t border-[#D8E4DF]/70 pt-3.5">
                            {service.deliverables.map((d) => (
                              <li
                                key={d}
                                className="flex items-start gap-2 text-xs text-[#0F241D]/80"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C99038]" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectService(service)}
                          className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                            isSelected
                              ? "bg-[#0F241D] text-white"
                              : "bg-[#0E6245] text-white hover:bg-[#0A4D36]"
                          }`}
                        >
                          {isSelected
                            ? "Selected in Booking Engine"
                            : "Request Service"}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
