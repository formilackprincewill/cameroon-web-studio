import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_PROFILE,
  DIVISIONS,
  buildWhatsAppLink,
} from "@/lib/business";
import { BrandMark } from "./BrandMark";

export function FooterAndWhatsApp() {
  const floatingWhatsAppUrl = buildWhatsAppLink(
    "Hello Green Light Enterprise (St. Anthony Business Center, Kumba), I would like assistance with a service."
  );

  return (
    <>
      <footer className="border-t border-[#0E6245]/30 bg-[#0F241D] text-[#E8F3EE]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <BrandMark tone="dark" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E8F3EE]/75">
                Kumba&apos;s multi-division executive services enterprise for
                verified real estate brokerage, chauffeur &amp; short-stay
                rentals, full-service wedding &amp; event management, and deep
                sanitation &amp; laundry care.
              </p>
              <div className="mt-5">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C99038]/40 bg-[#C99038]/10 px-4 py-2 text-xs font-semibold text-[#C99038] transition hover:bg-[#C99038] hover:text-[#0F241D]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Agency Operations Portal
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C99038]">
                Commercial Divisions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E8F3EE]/80">
                {DIVISIONS.map((div) => (
                  <li key={div.id}>
                    <a
                      href="#divisions"
                      className="transition hover:text-white"
                    >
                      {div.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C99038]">
                St. Anthony Business Center Desk
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#E8F3EE]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99038]" />
                  <span>{BUSINESS_PROFILE.addressFull}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#C99038]" />
                  <a
                    href={`tel:${BUSINESS_PROFILE.phoneRaw}`}
                    className="font-semibold text-white hover:text-[#C99038]"
                  >
                    {BUSINESS_PROFILE.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#C99038]" />
                  <a
                    href={`mailto:${BUSINESS_PROFILE.email}`}
                    className="break-all hover:text-white"
                  >
                    {BUSINESS_PROFILE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#E8F3EE]/60 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_PROFILE.name}. All rights
              reserved.
            </p>
            <p>
              Buea Road (Opposite Blessing Filling Station) · Kumba, Cameroon
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={floatingWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Green Light Enterprise on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0E6245] px-4 py-3 text-xs font-bold text-white shadow-xl shadow-[#0F241D]/30 transition hover:scale-105 hover:bg-[#0A4D36] sm:px-5 sm:py-3.5"
      >
        <MessageCircle className="h-5 w-5 text-[#C99038]" />
        <span className="hidden sm:inline">WhatsApp Desk</span>
      </a>
    </>
  );
}
