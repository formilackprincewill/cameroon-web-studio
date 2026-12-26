import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/hotel";

export default function Footer() {
  return (
    <footer className="bg-[#0D1629] text-[#F9F7F3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C59B5F]/60 bg-[#14213D] font-serif text-lg font-semibold text-[#C59B5F]">
                KH
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C59B5F]">
                  Central Kumba Town
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F9F7F3]/75">
              Well-reviewed central business and family hotel in Meme Division,
              offering 24/7 power, gated security, on-site restaurant & bar, and
              direct online room reservations.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F9F7F3]/80">
              <li>
                <a href="#rooms" className="hover:text-[#C59B5F]">
                  Rooms & Suites
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-[#C59B5F]">
                  Book Online Direct
                </a>
              </li>
              <li>
                <a href="#lookup" className="hover:text-[#C59B5F]">
                  Live Reservation Lookup
                </a>
              </li>
              <li>
                <a href="#corporate" className="hover:text-[#C59B5F]">
                  Group & Conference Inquiries
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#C59B5F] hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
              Front Desk & Concierge
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#F9F7F3]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                <span>{BUSINESS_LOCATION}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C59B5F]" />
                <a
                  href={buildWhatsAppLink(
                    "Hello Kanton Hotel Front Desk, I have a question about booking a room."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C59B5F]"
                >
                  {BUSINESS_PHONE_DISPLAY} (Call & WhatsApp)
                </a>
              </p>
              <p className="text-xs text-[#F9F7F3]/60">
                Check-in from 14:00 · Check-out by 12:00 · 24-Hour Front Desk
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#F9F7F3]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p>Central Kumba Town · Meme Division · South West Region, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
