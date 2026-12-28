import Link from "next/link";
import { CloudSun, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_NAME,
  LOCATION_FULL,
  PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E40AF] text-white">
                <CloudSun className="h-5 w-5 text-[#38BDF8]" />
              </div>
              <div>
                <p className="font-serif-editorial text-lg font-semibold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C59B5F]">
                  Bokwai Garage Junction · Buea
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A peaceful, family-friendly mountain guesthouse and residence in
              Buea offering equipped kitchenettes, spa wellness, and warm
              Cameroonian hospitality.
            </p>
          </div>

          <div>
            <h3 className="font-sans-clean text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
              Contact & Location
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{LOCATION_FULL}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <a
                  href="tel:+237681564766"
                  className="transition-colors hover:text-white"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <a
                  href={buildWhatsAppLink(
                    `Hello ${BUSINESS_NAME}, I would like to book a stay in Buea.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp Direct Concierge
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans-clean text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#accommodations" className="hover:text-white">
                  Rooms, Suites & Residence Apartments
                </a>
              </li>
              <li>
                <a href="#wellness" className="hover:text-white">
                  Spa & Wellness Sanctuary
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-white">
                  Direct Online Stay Reservation
                </a>
              </li>
              <li>
                <a href="#lookup" className="hover:text-white">
                  Live Booking Status Lookup
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Staff Reception Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}, Buea. All rights
            reserved.
          </p>
          <p>Direct Commission-Free Hospitality · South West Region, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
