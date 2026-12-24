import React from 'react';
import Link from 'next/link';
import {
  Clock,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  BUSINESS_PROFILE,
  DELIVERY_ZONES,
  formatXaf,
} from '@/lib/catalog';
import { BrandMark } from './BrandMark';

export function LocationFooter() {
  return (
    <>
      {/* Location, Delivery Zones & Contact Section */}
      <section
        id="visit"
        className="scroll-mt-20 border-t border-[#D5E2DA] bg-[#122E22] py-16 text-[#FAF8F4] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Store Location & Direct Contacts */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-[0.18em] text-[#F2C27D] uppercase">
                Visit Us in Kumba
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Sonac Street, Opposite Marcklords Hotel.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#FAF8F4]/80">
                Conveniently located along the Sonac Street / Bypass Road
                corridor in Kumba, South West Region, Cameroon. Walk in for
                supermarket aisles, warm bakery counters, and dine-in meals — or
                order online for fast Kumba delivery.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <a
                  href={BUSINESS_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/6 p-4 transition-colors hover:border-[#F2C27D]/60 hover:bg-white/10"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F2C27D]" />
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#FAF8F4]/65 uppercase">
                      WhatsApp Orders &amp; Delivery
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-white">
                      {BUSINESS_PROFILE.whatsappDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={BUSINESS_PROFILE.phoneHref}
                  className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/6 p-4 transition-colors hover:border-[#F2C27D]/60 hover:bg-white/10"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F2C27D]" />
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#FAF8F4]/65 uppercase">
                      Direct Call Line
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-white">
                      {BUSINESS_PROFILE.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${BUSINESS_PROFILE.email}`}
                  className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/6 p-4 transition-colors hover:border-[#F2C27D]/60 hover:bg-white/10"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F2C27D]" />
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold tracking-wider text-[#FAF8F4]/65 uppercase">
                      Email Desk
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-bold text-white">
                      {BUSINESS_PROFILE.email}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/6 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F2C27D]" />
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#FAF8F4]/65 uppercase">
                      Opening Hours
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-white">
                      {BUSINESS_PROFILE.hours}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#FAF8F4]/75">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#F2C27D]" />
                  {BUSINESS_PROFILE.addressFull}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Facebook className="h-4 w-4 text-[#F2C27D]" />
                  Facebook: <strong>{BUSINESS_PROFILE.facebookName}</strong>
                </span>
              </div>
            </div>

            {/* Same-Day Kumba Delivery Zones Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/15 bg-[#1B4332]/85 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Truck className="h-5 w-5 text-[#F2C27D]" />
                    <h3 className="font-editorial text-2xl font-semibold text-white">
                      Kumba Same-Day Delivery Zones
                    </h3>
                  </div>
                </div>
                <p className="mt-1.5 text-xs text-[#FAF8F4]/75">
                  Flat, transparent delivery rates calculated automatically at
                  checkout.
                </p>

                <div className="mt-5 divide-y divide-white/12 overflow-hidden rounded-2xl border border-white/12 bg-[#122E22]/60">
                  {DELIVERY_ZONES.map((zone) => (
                    <div
                      key={zone.id}
                      className="flex items-center justify-between gap-4 px-4 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {zone.label}
                        </p>
                        <p className="text-xs text-[#FAF8F4]/65">{zone.eta}</p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                          zone.feeXaf === 0
                            ? 'bg-emerald-500/20 text-emerald-200'
                            : 'bg-[#C87D2F]/25 text-[#F2C27D]'
                        }`}
                      >
                        {zone.feeXaf === 0 ? 'FREE (0 XAF)' : formatXaf(zone.feeXaf)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Footer Bar */}
      <footer className="border-t border-white/10 bg-[#0E241A] py-8 text-[#FAF8F4]/75">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-8" />
            <div>
              <span className="font-editorial text-sm font-semibold text-white">
                {BUSINESS_PROFILE.name}
              </span>
              <span className="block text-[11px] text-[#FAF8F4]/60">
                Sonac Street, Kumba · South West Region, Cameroon
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#shop" className="hover:text-white">
              Online Store
            </a>
            <a href="#track" className="hover:text-white">
              Track Order
            </a>
            <a href="#catering" className="hover:text-white">
              Catering
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 font-semibold text-[#F2C27D] hover:underline"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Store Portal
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action */}
      <a
        href={BUSINESS_PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order via WhatsApp on +237 6 79 95 39 00"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-4 py-3 text-xs font-bold text-white shadow-xl shadow-black/25 ring-2 ring-[#FAF8F4] transition-transform hover:scale-105 hover:bg-[#122E22] sm:px-5 sm:text-sm"
      >
        <MessageCircle className="h-5 w-5 text-[#F2C27D]" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>
    </>
  );
}
