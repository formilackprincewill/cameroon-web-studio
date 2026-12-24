'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ArrowRight,
  Building2,
  KeyRound,
  Compass,
  Landmark,
  ArrowUpRight,
} from 'lucide-react';
import { COPY } from '@/lib/i18n';
import {
  CURATED_PROPERTIES,
  type Currency,
  type Locale,
  type PropertyListing,
} from '@/lib/properties';
import { BUSINESS_CONTACT } from '@/lib/supabase';
import { Navbar } from './Navbar';
import { PropertyPortfolio } from './PropertyPortfolio';
import { ConciergeEngine } from './ConciergeEngine';
import { DossierTracker } from './DossierTracker';
import { ContactSection } from './ContactSection';
import { FloatingWhatsApp } from './FloatingWhatsApp';

const PILLAR_ICONS = [Building2, KeyRound, Landmark, Compass] as const;

export function SiteExperience() {
  const [locale, setLocale] = useState<Locale>('fr');
  const [currency, setCurrency] = useState<Currency>('XAF');
  const [selectedPropertyTitle, setSelectedPropertyTitle] = useState<string>(
    CURATED_PROPERTIES[0].title.fr
  );
  const [activeTabSignal, setActiveTabSignal] = useState<{
    tab: 'viewing' | 'management';
    tick: number;
  }>({ tab: 'viewing', tick: 0 });
  const [trackerSignal, setTrackerSignal] = useState<{
    code: string;
    tick: number;
  }>({ code: '', tick: 0 });

  const copy = COPY[locale];

  function handleRequestViewing(property: PropertyListing) {
    setSelectedPropertyTitle(property.title[locale]);
    setActiveTabSignal((prev) => ({ tab: 'viewing', tick: prev.tick + 1 }));
    const el = document.getElementById('concierge');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleTrackCode(code: string) {
    setTrackerSignal((prev) => ({ code, tick: prev.tick + 1 }));
    const el = document.getElementById('suivi');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div id="top" className="min-h-screen bg-[#F9F8F5] text-[#141413]">
      <Navbar
        locale={locale}
        setLocale={setLocale}
        currency={currency}
        setCurrency={setCurrency}
        copy={copy.nav}
      />

      <main>
        {/* Full-Bleed Architectural Hero */}
        <section className="relative isolate flex min-h-[82vh] items-end overflow-hidden bg-[#141413] text-[#F9F8F5]">
          <img
            src="/images/hero-villa.jpg"
            alt="Concept Immobilier & Design — Résidence haut standing à Bonapriso, Douala"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141413] via-[#141413]/65 to-[#141413]/35" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#141413]/80 via-[#141413]/35 to-transparent" />

          <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 border border-[#A8834B]/60 bg-[#141413]/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ECE8E0] backdrop-blur-xs">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#A8834B]" />
                <span>{copy.hero.eyebrow}</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {copy.hero.titleLine1}
                <span className="mt-1 block italic text-[#ECE8E0]">
                  {copy.hero.titleLine2}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#ECE8E0]/85 sm:text-base">
                {copy.hero.subtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2.5 bg-[#A8834B] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F9F8F5] transition-colors hover:bg-[#8A6A38]"
                >
                  {copy.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#concierge"
                  onClick={() =>
                    setActiveTabSignal((prev) => ({
                      tab: 'viewing',
                      tick: prev.tick + 1,
                    }))
                  }
                  className="inline-flex items-center gap-2 border border-[#F9F8F5]/45 bg-[#141413]/45 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F9F8F5] backdrop-blur-xs transition-colors hover:border-[#F9F8F5] hover:bg-[#F9F8F5] hover:text-[#141413]"
                >
                  {copy.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Key Credentials Strip */}
            <div className="mt-14 grid grid-cols-2 gap-4 border-t border-white/15 pt-7 lg:grid-cols-4">
              {copy.hero.metrics.map((metric) => (
                <div key={metric.label} className="border-l border-[#A8834B]/50 pl-4">
                  <p className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-[#ECE8E0]/75">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Pillars Strip */}
        <section
          id="expertise"
          className="architectural-grid-bg border-b border-[#141413]/10 bg-[#ECE8E0]/50 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A8834B]">
                  {copy.pillars.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#141413] sm:text-5xl">
                  {copy.pillars.title}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5D5850]">
                {copy.pillars.subtitle}
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {copy.pillars.items.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx] ?? Building2;
                return (
                  <div
                    key={pillar.number}
                    className="group flex flex-col justify-between border border-[#141413]/12 bg-[#F9F8F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A8834B]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-3xl font-medium text-[#A8834B]">
                          {pillar.number}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center border border-[#141413]/10 bg-[#ECE8E0]/70 text-[#141413] transition-colors group-hover:border-[#A8834B] group-hover:bg-[#141413] group-hover:text-[#F9F8F5]">
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                      <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-[#141413]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#5D5850]">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#141413]/10 pt-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A8834B]">
                        {pillar.tag}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Curated Portfolio Grid */}
        <PropertyPortfolio
          locale={locale}
          currency={currency}
          copy={copy.portfolio}
          onRequestViewing={handleRequestViewing}
        />

        {/* Dual-Mode Concierge Engine */}
        <ConciergeEngine
          locale={locale}
          currency={currency}
          copy={copy.concierge}
          selectedPropertyTitle={selectedPropertyTitle}
          activeTabSignal={activeTabSignal}
          onTrackCode={handleTrackCode}
        />

        {/* Live Dossier Tracker */}
        <DossierTracker
          locale={locale}
          currency={currency}
          copy={copy.tracker}
          externalCodeSignal={trackerSignal}
        />

        {/* Bonapriso Office & Contact Form */}
        <ContactSection locale={locale} copy={copy.contact} />
      </main>

      {/* Architectural Editorial Footer */}
      <footer className="bg-[#141413] py-16 text-[#ECE8E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center border border-[#A8834B] text-[#F9F8F5]">
                  <span className="font-serif text-base font-semibold tracking-widest">
                    CID
                  </span>
                </div>
                <span className="font-serif text-2xl font-medium text-white">
                  Concept Immobilier{' '}
                  <span className="italic text-[#A8834B]">&amp; Design</span>
                </span>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#ECE8E0]/70">
                {copy.footer.tagline}
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-xs text-[#A8834B]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{copy.footer.accreditationLine}</span>
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8834B]">
                {copy.footer.navigationTitle}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#ECE8E0]/80">
                <li>
                  <a href="#expertise" className="hover:text-white">
                    {copy.nav.services}
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-white">
                    {copy.nav.portfolio}
                  </a>
                </li>
                <li>
                  <a href="#concierge" className="hover:text-white">
                    {copy.nav.concierge}
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-white">
                    {copy.nav.tracker}
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1 text-[#A8834B] hover:underline"
                  >
                    {copy.footer.adminLink}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A8834B]">
                {copy.footer.contactTitle}
              </p>
              <div className="mt-4 space-y-2 text-sm text-[#ECE8E0]/80">
                <p>{BUSINESS_CONTACT.address}</p>
                <p>
                  <a
                    href={BUSINESS_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp &amp; Tél : {BUSINESS_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${BUSINESS_CONTACT.email}`}
                    className="hover:text-white"
                  >
                    {BUSINESS_CONTACT.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#ECE8E0]/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {copy.footer.rights}
            </p>
            <p>443 Rue Dominique Savio (Primaire) · Bonapriso, Douala</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp
        label={copy.whatsappFloating.label}
        prefill={copy.whatsappFloating.prefill}
      />
    </div>
  );
}
