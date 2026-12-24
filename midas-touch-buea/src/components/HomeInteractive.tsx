"use client";

import { useState } from "react";
import { ArrowRight, Check, Sparkles, Glasses } from "lucide-react";
import { OPTIC_SERVICES, formatXaf } from "@/lib/optic-data";
import { BookingSection } from "@/components/BookingSection";

export function HomeInteractive() {
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string>(
    OPTIC_SERVICES[1].title
  );

  function handleSelectAndScroll(title: string) {
    setSelectedServiceTitle(title);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      {/* Eyewear & Exam Showcase + Server-Authoritative Services Catalog */}
      <section id="atelier" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Feature Showcase */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-[#101D2C]/10 bg-[#101D2C] shadow-xl">
                <img
                  src="/images/eyewear-lounge.jpg"
                  alt="Midas Touch Optic Center designer eyewear lounge and curated prescription frames in Molyko, Buea"
                  className="h-[380px] w-full object-cover sm:h-[460px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101D2C]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-[#101D2C]/80 p-4 text-[#FAFBFD] backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFB76B]">
                    Bespoke Eyewear Lounge · Malingo Street
                  </p>
                  <p className="mt-1 text-xs text-[#FAFBFD]/85">
                    Curated optical frames, anti-glare blue-light lenses, and
                    sun-adaptive Transitions fitted with clinical accuracy.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-4">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#C4933F]/35 bg-[#C4933F]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A6F26]">
                <Glasses className="h-3.5 w-3.5" />
                Eyewear & Clinical Showcase
              </p>
              <h2 className="font-editorial mt-4 text-4xl font-semibold leading-tight text-[#101D2C] sm:text-5xl">
                Where Clinical Precision Meets Modern Optical Craft
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#101D2C]/70 sm:text-base">
                Whether you spend long hours coding and studying in Molyko, need
                crisp night-driving clarity, or want sun-adaptive Transitions
                lenses built for Buea&apos;s shifting skies, our opticians pair
                diagnostic accuracy with effortless everyday style.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#101D2C]/10 bg-[#FAFBFD] p-4">
                  <p className="font-editorial text-2xl font-semibold text-[#16697A]">
                    100% UV400
                  </p>
                  <p className="mt-1 text-xs text-[#101D2C]/70">
                    Certified anti-glare, blue-light, and photochromic lens
                    coatings.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#101D2C]/10 bg-[#FAFBFD] p-4">
                  <p className="font-editorial text-2xl font-semibold text-[#16697A]">
                    24–48 hrs
                  </p>
                  <p className="mt-1 text-xs text-[#101D2C]/70">
                    Precision in-house optical edging, mounting, and custom
                    frame balancing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Services & Eyewear Catalog Grid */}
          <div id="services" className="mt-24">
            <div className="flex flex-col justify-between gap-4 border-b border-[#101D2C]/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#16697A]">
                  Transparent XAF Fee Schedule
                </p>
                <h2 className="font-editorial mt-2 text-4xl font-semibold text-[#101D2C] sm:text-5xl">
                  Clinical Exams & Eyewear Packages
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#101D2C]/65 sm:text-sm">
                Select any examination or eyewear package below to pre-fill your
                appointment request with verified center pricing.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {OPTIC_SERVICES.map((service) => {
                const isSelected = selectedServiceTitle === service.title;
                return (
                  <article
                    key={service.id}
                    className={`group relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 ${
                      service.featured
                        ? "border-[#C4933F]/50 bg-[#FAFBFD] shadow-md"
                        : "border-[#101D2C]/10 bg-white hover:border-[#16697A]/40 hover:shadow-md"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#16697A]">
                          {service.category}
                        </span>
                        {service.featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#C4933F]/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#9A6F26]">
                            <Sparkles className="h-3 w-3" />
                            Popular
                          </span>
                        )}
                      </div>

                      <h3 className="font-editorial mt-3 text-2xl font-semibold leading-snug text-[#101D2C]">
                        {service.title}
                      </h3>

                      <div className="mt-3 flex items-baseline justify-between border-y border-[#101D2C]/10 py-3">
                        <span className="text-xl font-bold text-[#101D2C]">
                          {formatXaf(service.feeXaf)}
                        </span>
                        <span className="text-xs font-medium text-[#101D2C]/55">
                          {service.duration}
                        </span>
                      </div>

                      <p className="mt-4 text-xs leading-relaxed text-[#101D2C]/70">
                        {service.summary}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#101D2C]/80"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16697A]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectAndScroll(service.title)}
                      className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-[#16697A] text-[#FAFBFD]"
                          : "bg-[#101D2C] text-[#FAFBFD] hover:bg-[#16697A]"
                      }`}
                    >
                      <span>
                        {isSelected ? "Selected — Proceed to Book" : "Select & Book"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#DFB76B]" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Online Eye Exam & Fitting Scheduler */}
      <BookingSection
        selectedServiceTitle={selectedServiceTitle}
        onSelectService={setSelectedServiceTitle}
      />
    </>
  );
}
