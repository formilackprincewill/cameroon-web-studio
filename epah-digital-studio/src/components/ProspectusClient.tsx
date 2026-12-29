"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Database,
  FileCheck2,
  Globe,
  GraduationCap,
  Hotel,
  Layers,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import {
  PROSPECTUS,
  type ArchitectureItem,
  type Lang,
  type SectorItem,
} from "@/data/prospectus";

const WHATSAPP_BASE = "https://wa.me/237680588303";

function renderSectorIcon(icon: SectorItem["icon"]) {
  const cls = "h-5 w-5 text-[#0F6E56]";
  switch (icon) {
    case "stethoscope":
      return <Stethoscope className={cls} />;
    case "hotel":
      return <Hotel className={cls} />;
    case "utensils":
      return <UtensilsCrossed className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "building":
      return <Building2 className={cls} />;
    case "graduation":
      return <GraduationCap className={cls} />;
  }
}

function renderArchitectureIcon(icon: ArchitectureItem["icon"]) {
  const cls = "h-5 w-5 text-[#B8924A]";
  switch (icon) {
    case "layers":
      return <Layers className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
    case "message":
      return <MessageCircle className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "globe":
      return <Globe className={cls} />;
  }
}

export default function ProspectusClient() {
  const [lang, setLang] = useState<Lang>("fr");
  const content = PROSPECTUS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handlePrint = () => {
    window.print();
  };

  const buildWhatsappUrl = (message: string) =>
    `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;

  const defaultWhatsappMessage =
    lang === "fr"
      ? "Bonjour M. Formilack Epah Princewill, j'ai consulté le prospectus d'Epah Digital Studio et je souhaite échanger au sujet d'un projet web."
      : "Hello Mr. Formilack Epah Princewill, I reviewed the Epah Digital Studio prospectus and would like to discuss a web project.";

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1320]">
      {/* =====================================================================
          PRINT-ONLY EXECUTIVE DOCUMENT HEADER
      ====================================================================== */}
      <div className="print-only border-b border-[#0B1320] pb-3 mb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#0B1320] text-[#FAF9F6] font-editorial text-sm font-semibold tracking-wider border border-[#B8924A]">
              FE
            </div>
            <div>
              <p className="font-editorial text-base font-semibold tracking-tight text-[#0B1320]">
                {content.meta.brandName}
              </p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#4B5563]">
                {content.meta.brandSubtitle}
              </p>
            </div>
          </div>
          <div className="text-right text-[10px] text-[#4B5563] leading-snug">
            <p className="font-semibold text-[#0B1320] tracking-wider uppercase">
              {content.meta.edition} · {content.meta.docRef}
            </p>
            <p>+237 680 58 83 03 · epahprincewill@gmail.com</p>
          </div>
        </div>
      </div>

      {/* =====================================================================
          1. TOP EXECUTIVE BAR (STICKY, HIDDEN ON PRINT)
      ====================================================================== */}
      <header className="no-print sticky top-0 z-50 border-b border-[#E5E7EB] bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          {/* Brand Monogram & Title */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#0B1320] text-[#FAF9F6] font-editorial text-base font-semibold tracking-wider border border-[#B8924A]/80 transition-colors group-hover:border-[#B8924A]">
              FE
            </div>
            <div className="min-w-0">
              <div className="font-editorial text-base sm:text-lg font-semibold leading-tight tracking-tight text-[#0B1320]">
                {content.meta.brandName}
              </div>
              <div className="hidden sm:block text-[11px] font-medium tracking-[0.06em] text-[#4B5563] truncate">
                {content.meta.brandSubtitle}
              </div>
            </div>
          </a>

          {/* Subtle Desktop Anchor Links */}
          <nav className="hidden xl:flex items-center gap-6 text-[13px] font-medium text-[#4B5563]">
            <a href="#sectors" className="transition-colors hover:text-[#0B1320]">
              {content.nav.sectors}
            </a>
            <a href="#architecture" className="transition-colors hover:text-[#0B1320]">
              {content.nav.architecture}
            </a>
            <a href="#packages" className="transition-colors hover:text-[#0B1320]">
              {content.nav.packages}
            </a>
            <a href="#demos" className="transition-colors hover:text-[#0B1320]">
              {content.nav.demos}
            </a>
            <a href="#contact" className="transition-colors hover:text-[#0B1320]">
              {content.nav.contact}
            </a>
          </nav>

          {/* Controls: Language Toggle, Print PDF, Direct WhatsApp */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* FR | EN Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-sm border border-[#E5E7EB] bg-white p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`px-2.5 py-1 rounded-[2px] transition-colors cursor-pointer ${
                  lang === "fr"
                    ? "bg-[#0B1320] text-[#FAF9F6]"
                    : "text-[#4B5563] hover:text-[#0B1320]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-[2px] transition-colors cursor-pointer ${
                  lang === "en"
                    ? "bg-[#0B1320] text-[#FAF9F6]"
                    : "text-[#4B5563] hover:text-[#0B1320]"
                }`}
              >
                EN
              </button>
            </div>

            {/* Print / Download PDF Button */}
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#0B1320]/20 bg-white px-3 py-2 text-xs font-semibold text-[#0B1320] transition-all hover:border-[#0B1320] hover:bg-[#F3F1EC] cursor-pointer"
              title={content.nav.printPdf}
            >
              <Printer className="h-3.5 w-3.5 text-[#B8924A]" />
              <span className="hidden md:inline">{content.nav.printPdf}</span>
            </button>

            {/* WhatsApp Direct CTA */}
            <a
              href={buildWhatsappUrl(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#0F6E56] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0c5a46]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{content.nav.whatsappCta}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ===================================================================
            2. HERO / COVER BANNER (PROSPECTUS OFFICIEL 2026)
        ==================================================================== */}
        <section className="relative border-b border-[#E5E7EB] bg-editorial-grid">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Editorial Cover Copy */}
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2.5 border-b border-[#B8924A] pb-1.5 mb-6">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B8924A]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0B1320]">
                    {content.hero.eyebrow}
                  </span>
                </div>

                <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.015em] text-[#0B1320]">
                  {content.hero.headline}
                </h1>

                <p className="mt-6 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[#4B5563]">
                  {content.hero.subheadline}
                </p>

                {/* Primary & Print CTAs */}
                <div className="no-print mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={buildWhatsappUrl(defaultWhatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#0B1320] px-6 py-3.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#152236]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#B8924A]" />
                    {content.hero.primaryCta}
                  </a>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#0B1320]/25 bg-white px-5 py-3.5 text-sm font-semibold text-[#0B1320] transition-colors hover:border-[#0B1320] hover:bg-[#F3F1EC] cursor-pointer"
                  >
                    <Printer className="h-4 w-4 text-[#B8924A]" />
                    {content.hero.secondaryCta}
                  </button>
                </div>
              </div>

              {/* Executive Dossier Card */}
              <aside className="lg:col-span-4 print-avoid-break">
                <div className="rounded-sm border border-[#E5E7EB] bg-white p-6 shadow-[0_1px_2px_rgba(11,19,32,0.04)]">
                  <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
                      {content.hero.engineerCreditLabel}
                    </span>
                    <span className="rounded-sm bg-[#0B1320] px-2 py-0.5 font-editorial text-[11px] font-semibold tracking-wider text-[#B8924A]">
                      2026
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="font-editorial text-xl font-semibold text-[#0B1320]">
                      {content.hero.engineerName}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#4B5563]">
                      {content.hero.engineerRole}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-[#E5E7EB] pt-4 text-xs text-[#4B5563]">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B8924A]" />
                      <span>{content.hero.locations}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#B8924A]" />
                      <span>+237 680 58 83 03</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#B8924A]" />
                      <span>epahprincewill@gmail.com</span>
                    </div>
                  </div>

                  <div className="mt-5 rounded-sm border border-[#0F6E56]/25 bg-[#0F6E56]/[0.06] px-3.5 py-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#0F6E56]">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>{content.hero.zeroHostingCallout}</span>
                    </div>
                  </div>
                </div>
              </aside>
            </div>

            {/* Key Executive Trust Metrics Strip */}
            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[#E5E7EB] bg-[#E5E7EB] sm:grid-cols-4 print-avoid-break">
              {content.hero.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white px-5 py-5 sm:px-6 sm:py-6"
                >
                  <p className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B1320]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-[#4B5563]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. NOS DOMAINES D'EXPERTISE (SECTORS SERVED)
        ==================================================================== */}
        <section id="sectors" className="border-b border-[#E5E7EB] bg-[#FAF9F6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                <span>{content.sectors.index}</span>
                <span className="h-px w-8 bg-[#B8924A]" />
                <span>{content.sectors.eyebrow}</span>
              </div>
              <h2 className="mt-3 font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#0B1320]">
                {content.sectors.title}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4B5563]">
                {content.sectors.intro}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {content.sectors.items.map((sector) => (
                <article
                  key={sector.id}
                  className="print-avoid-break flex flex-col justify-between rounded-sm border border-[#E5E7EB] bg-white p-6 transition-colors hover:border-[#B8924A]/60"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#0F6E56]/20 bg-[#0F6E56]/[0.06]">
                        {renderSectorIcon(sector.icon)}
                      </div>
                      {sector.badge && (
                        <span className="rounded-sm border border-[#0F6E56]/25 bg-[#0F6E56]/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0F6E56]">
                          {sector.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-editorial text-lg font-semibold leading-snug text-[#0B1320]">
                      {sector.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                      {sector.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#E5E7EB] pt-4">
                    {sector.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-medium text-[#0B1320]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F6E56]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. CE QUE COMPREND CHAQUE SOLUTION (ARCHITECTURE & STANDARDS)
        ==================================================================== */}
        <section
          id="architecture"
          className="border-b border-[#E5E7EB] bg-[#F3F1EC]/70 print-break-before"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                <span>{content.architecture.index}</span>
                <span className="h-px w-8 bg-[#B8924A]" />
                <span>{content.architecture.eyebrow}</span>
              </div>
              <h2 className="mt-3 font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#0B1320]">
                {content.architecture.title}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4B5563]">
                {content.architecture.intro}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {content.architecture.items.map((item) => (
                <div
                  key={item.title}
                  className="print-avoid-break rounded-sm border border-[#E5E7EB] bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#0B1320]">
                      {renderArchitectureIcon(item.icon)}
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6B7280]">
                      {item.spec}
                    </span>
                  </div>
                  <h3 className="mt-5 font-editorial text-lg font-semibold leading-snug text-[#0B1320]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. NOS OFFRES CLÉ EN MAIN (TRANSPARENT XAF PACKAGES)
        ==================================================================== */}
        <section id="packages" className="border-b border-[#E5E7EB] bg-[#FAF9F6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                <span>{content.packages.index}</span>
                <span className="h-px w-8 bg-[#B8924A]" />
                <span>{content.packages.eyebrow}</span>
              </div>
              <h2 className="mt-3 font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#0B1320]">
                {content.packages.title}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4B5563]">
                {content.packages.intro}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {content.packages.tiers.map((tier) => {
                const isFeatured = Boolean(tier.featured);
                const pkgMessage =
                  lang === "fr"
                    ? `Bonjour M. Formilack Epah Princewill, je suis intéressé(e) par le "${tier.name}" (${tier.price}) d'Epah Digital Studio.`
                    : `Hello Mr. Formilack Epah Princewill, I am interested in the "${tier.name}" (${tier.price}) from Epah Digital Studio.`;

                return (
                  <article
                    key={tier.id}
                    className={`print-avoid-break relative flex flex-col justify-between rounded-sm border p-7 ${
                      isFeatured
                        ? "border-[#B8924A] bg-[#0B1320] text-[#FAF9F6]"
                        : "border-[#E5E7EB] bg-white text-[#0B1320]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 min-h-[24px]">
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
                            isFeatured ? "text-[#B8924A]" : "text-[#6B7280]"
                          }`}
                        >
                          {tier.billingNote}
                        </span>
                        {tier.badge && (
                          <span className="rounded-sm bg-[#B8924A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0B1320]">
                            {tier.badge}
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-4 font-editorial text-2xl font-semibold leading-snug ${
                          isFeatured ? "text-[#FAF9F6]" : "text-[#0B1320]"
                        }`}
                      >
                        {tier.name}
                      </h3>

                      <div className="mt-4 flex items-baseline gap-2 border-b pb-5 border-current/15">
                        <span
                          className={`font-editorial text-2xl sm:text-3xl font-semibold tracking-tight ${
                            isFeatured ? "text-[#FAF9F6]" : "text-[#0B1320]"
                          }`}
                        >
                          {tier.price}
                        </span>
                      </div>

                      <p
                        className={`mt-4 text-[13.5px] leading-relaxed ${
                          isFeatured ? "text-[#D1D5DB]" : "text-[#4B5563]"
                        }`}
                      >
                        {tier.summary}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {tier.features.map((feature) => (
                          <li
                            key={feature}
                            className={`flex items-start gap-2.5 text-[13px] leading-snug ${
                              isFeatured ? "text-[#F3F4F6]" : "text-[#0B1320]"
                            }`}
                          >
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isFeatured ? "text-[#B8924A]" : "text-[#0F6E56]"
                              }`}
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="no-print mt-8 pt-2">
                      <a
                        href={buildWhatsappUrl(pkgMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex w-full items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                          isFeatured
                            ? "bg-[#B8924A] text-[#0B1320] hover:bg-[#c8a258]"
                            : "bg-[#0B1320] text-[#FAF9F6] hover:bg-[#152236]"
                        }`}
                      >
                        {tier.ctaLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Payment Terms Executive Banner */}
            <div className="print-avoid-break mt-8 rounded-sm border border-[#B8924A]/40 bg-white px-6 py-5 sm:px-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#B8924A]/15 text-[#B8924A]">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8924A]">
                      {content.packages.paymentTermsTitle}
                    </p>
                    <p className="mt-1 text-sm sm:text-[15px] font-semibold text-[#0B1320]">
                      {content.packages.paymentTermsBody}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {content.packages.paymentMethods.map((method) => (
                    <span
                      key={method}
                      className="rounded-sm border border-[#E5E7EB] bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-[#0B1320]"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Optional Monthly Maintenance & Growth Retainers */}
            <div className="print-avoid-break mt-6 rounded-sm border border-[#E5E7EB] bg-[#F3F1EC]/70 p-6 sm:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F6E56]">
                    {lang === "fr" ? "Options Facultatives · Sans Engagement" : "Optional Add-Ons · Cancel Anytime"}
                  </span>
                  <h3 className="mt-1 font-editorial text-xl font-semibold text-[#0B1320]">
                    {lang === "fr"
                      ? "Forfaits Maintenance & Croissance Mensuelle"
                      : "Monthly Maintenance & VIP Growth Retainers"}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#4B5563]">
                  {lang === "fr"
                    ? "L'hébergement reste toujours à 0 XAF/mois"
                    : "Standard cloud hosting always stays 0 XAF/mo"}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-sm border border-[#E5E7EB] bg-white p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-editorial text-lg font-semibold text-[#0B1320]">
                      {lang === "fr" ? "Plan Sérénité" : "Care & Updates Plan"}
                    </h4>
                    <span className="font-editorial text-lg font-semibold text-[#0F6E56]">
                      {lang === "fr" ? "15 000 XAF / mois" : "15,000 XAF / mo"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                    {lang === "fr"
                      ? "Jusqu'à 4 mises à jour mensuelles par WhatsApp (photos, tarifs, menus, horaires), surveillance SSL et support prioritaire."
                      : "Up to 4 monthly updates via WhatsApp (photos, prices, menus, hours), uptime & SSL monitoring, and priority WhatsApp support."}
                  </p>
                </div>

                <div className="rounded-sm border border-[#B8924A]/50 bg-white p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-editorial text-lg font-semibold text-[#0B1320]">
                      {lang === "fr" ? "Plan Croissance VIP" : "VIP Growth & SEO Plan"}
                    </h4>
                    <span className="font-editorial text-lg font-semibold text-[#B8924A]">
                      {lang === "fr" ? "25 000 XAF / mois" : "25,000 XAF / mo"}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                    {lang === "fr"
                      ? "Tout du Plan Sérénité + optimisation Google Maps / Google Business Profile, bannières promotionnelles saisonnières et rapport mensuel des réservations."
                      : "Everything in Care Plan + Google Maps & Business Profile SEO optimization, seasonal promo banners, and monthly booking & lead summary."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            6. PROCESSUS DE COLLABORATION EN 4 ÉTAPES
        ==================================================================== */}
        <section
          id="process"
          className="border-b border-[#E5E7EB] bg-[#F3F1EC]/70 print-break-before"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                <span>{content.process.index}</span>
                <span className="h-px w-8 bg-[#B8924A]" />
                <span>{content.process.eyebrow}</span>
              </div>
              <h2 className="mt-3 font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#0B1320]">
                {content.process.title}
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4B5563]">
                {content.process.intro}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {content.process.steps.map((step) => (
                <div
                  key={step.number}
                  className="print-avoid-break relative flex flex-col justify-between rounded-sm border border-[#E5E7EB] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                      <span className="font-editorial text-3xl font-semibold text-[#B8924A]">
                        {step.number}
                      </span>
                      <span className="rounded-sm bg-[#FAF9F6] border border-[#E5E7EB] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#4B5563]">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="mt-5 font-editorial text-lg font-semibold leading-snug text-[#0B1320]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            7. ENGAGEMENT DE CONFIDENTIALITÉ & ÉTHIQUE PROFESSIONNELLE
        ==================================================================== */}
        <section id="ethics" className="bg-[#0B1320] text-[#FAF9F6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                  <span>{content.ethics.index}</span>
                  <span className="h-px w-8 bg-[#B8924A]" />
                  <span>{content.ethics.eyebrow}</span>
                </div>
                <h2 className="mt-3 font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#FAF9F6]">
                  {content.ethics.title}
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                  {content.ethics.intro}
                </p>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-[#0F6E56] bg-[#0F6E56]/20 text-[#34D399]">
                <Lock className="h-6 w-6" />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {content.ethics.pillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="print-avoid-break rounded-sm border border-white/15 bg-[#152236]/80 p-6"
                >
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#B8924A]">
                    <ShieldCheck className="h-4 w-4 text-[#34D399]" />
                    <span>0{idx + 1}</span>
                  </div>
                  <h3 className="mt-4 font-editorial text-lg font-semibold leading-snug text-[#FAF9F6]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#CBD5E1]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/15 pt-5">
              <p className="font-editorial italic text-sm text-[#B8924A]">
                {content.ethics.signOff}
              </p>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. APERÇU DE RÉALISATIONS SECTORIELLES (SELECTED LIVE DEMOS)
        ==================================================================== */}
        <section
          id="demos"
          className="border-b border-[#E5E7EB] bg-[#FAF9F6] print-break-before"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                  <span>{content.demos.index}</span>
                  <span className="h-px w-8 bg-[#B8924A]" />
                  <span>{content.demos.eyebrow}</span>
                </div>
                <h2 className="mt-3 font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#0B1320]">
                  {content.demos.title}
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4B5563]">
                  {content.demos.intro}
                </p>
              </div>
              <p className="text-xs font-medium text-[#6B7280] md:text-right">
                {content.demos.note}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {content.demos.items.map((demo) => (
                <a
                  key={demo.url}
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="print-avoid-break group flex flex-col justify-between rounded-sm border border-[#E5E7EB] bg-white p-6 transition-all hover:border-[#0B1320] hover:shadow-[0_4px_20px_rgba(11,19,32,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-sm bg-[#FAF9F6] border border-[#E5E7EB] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F6E56]">
                        {demo.sector}
                      </span>
                      <span className="text-[11px] font-medium text-[#6B7280]">
                        {demo.city}
                      </span>
                    </div>

                    <h3 className="mt-4 font-editorial text-xl font-semibold leading-snug text-[#0B1320] group-hover:text-[#0F6E56] transition-colors">
                      {demo.name}
                    </h3>

                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4B5563]">
                      {demo.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#E5E7EB] pt-4">
                    <span className="truncate font-mono text-[11px] text-[#6B7280]">
                      {demo.displayUrl}
                    </span>
                    <span className="no-print inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0B1320] group-hover:text-[#B8924A] transition-colors">
                      {content.demos.visitLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. CONTACT DIRECT & PRISE DE RENDEZ-VOUS
        ==================================================================== */}
        <section id="contact" className="bg-[#F3F1EC]/70">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="print-avoid-break rounded-sm border border-[#E5E7EB] bg-white p-7 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                {/* Left Column */}
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A]">
                    <span>{content.contact.index}</span>
                    <span className="h-px w-8 bg-[#B8924A]" />
                    <span>{content.contact.eyebrow}</span>
                  </div>
                  <h2 className="mt-3 font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#0B1320]">
                    {content.contact.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#4B5563]">
                    {content.contact.intro}
                  </p>

                  <div className="no-print mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsappUrl(defaultWhatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#0F6E56] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0c5a46]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {content.contact.whatsappButton}
                    </a>
                    <a
                      href="mailto:epahprincewill@gmail.com"
                      className="inline-flex items-center gap-2 rounded-sm border border-[#0B1320]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0B1320] transition-colors hover:border-[#0B1320] hover:bg-[#FAF9F6]"
                    >
                      <Mail className="h-4 w-4 text-[#B8924A]" />
                      {content.contact.emailButton}
                    </a>
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="inline-flex items-center gap-2 rounded-sm border border-[#E5E7EB] bg-[#FAF9F6] px-5 py-3 text-sm font-semibold text-[#0B1320] transition-colors hover:border-[#B8924A] cursor-pointer"
                    >
                      <Printer className="h-4 w-4 text-[#B8924A]" />
                      {content.contact.printButton}
                    </button>
                  </div>

                  <p className="mt-5 text-xs font-medium text-[#6B7280]">
                    {content.contact.availabilityNote}
                  </p>
                </div>

                {/* Right Column: Executive Calling Card */}
                <div className="lg:col-span-5">
                  <div className="rounded-sm border border-[#0B1320] bg-[#0B1320] p-6 sm:p-7 text-[#FAF9F6]">
                    <div className="flex items-center gap-3.5 border-b border-white/15 pb-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#152236] border border-[#B8924A] font-editorial text-lg font-semibold tracking-wider text-[#B8924A]">
                        FE
                      </div>
                      <div>
                        <p className="font-editorial text-xl font-semibold text-[#FAF9F6]">
                          {content.contact.founderName}
                        </p>
                        <p className="text-xs text-[#CBD5E1]">
                          {content.contact.founderTitle}
                        </p>
                      </div>
                    </div>

                    <dl className="mt-5 space-y-4 text-sm">
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B8924A]">
                          {content.contact.phoneLabel}
                        </dt>
                        <dd className="mt-1 font-medium text-[#FAF9F6]">
                          <a
                            href="https://wa.me/237680588303"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#B8924A] transition-colors"
                          >
                            {content.contact.phoneDisplay}
                          </a>
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B8924A]">
                          {content.contact.emailLabel}
                        </dt>
                        <dd className="mt-1 font-medium text-[#FAF9F6]">
                          <a
                            href="mailto:epahprincewill@gmail.com"
                            className="hover:text-[#B8924A] transition-colors"
                          >
                            {content.contact.emailDisplay}
                          </a>
                        </dd>
                      </div>

                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B8924A]">
                          {content.contact.zonesLabel}
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                          {content.contact.zonesDisplay}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          EXECUTIVE FOOTER
      ====================================================================== */}
      <footer className="border-t border-[#E5E7EB] bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-7 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>{content.footer.legal}</p>
          <p className="font-medium text-[#4B5563]">{content.footer.editionNote}</p>
        </div>
      </footer>
    </div>
  );
}
