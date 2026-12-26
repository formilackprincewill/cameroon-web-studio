import Link from "next/link";
import { Lock, MapPin, Phone, Clock } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_RAW,
  buildWhatsAppUrl,
} from "@/lib/menu";

export function Footer() {
  return (
    <footer className="border-t border-[#D4A359]/20 bg-[#090708] text-[#B9AEA0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A359]/50 bg-[#161113]">
                <span className="font-editorial text-sm font-semibold text-[#D4A359]">
                  LC
                </span>
              </div>
              <div>
                <p className="font-editorial text-lg font-semibold tracking-[0.14em] text-[#FAF6F0]">
                  LA CENA
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4A359]">
                  Restaurant &amp; Lounge
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Molyko&rsquo;s destination for charcoal-braised Cameroonian
              grills, continental evening plates, signature cocktails, and
              candlelit VIP lounge hospitality.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A359]">
              Visit &amp; Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A359]" />
                <span>{BUSINESS_LOCATION}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A359]" />
                <span>Daily: 12:00 PM – 1:00 AM (Fri–Sun Lounge until 2:00 AM)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A359]" />
                <a
                  href={`tel:+${BUSINESS_PHONE_RAW}`}
                  className="hover:text-[#FAF6F0]"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A359]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#menu" className="hover:text-[#FAF6F0]">
                  Evening Menu &amp; Cocktails
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-[#FAF6F0]">
                  Reserve Table / VIP Booth
                </a>
              </li>
              <li>
                <a href="#lookup" className="hover:text-[#FAF6F0]">
                  Track Booking Status
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BUSINESS_NAME}! I would like to inquire about a reservation.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF6F0]"
                >
                  WhatsApp Concierge
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#D4A359] hover:text-[#E8C78B]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="gold-hairline my-8 h-px w-full" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-[#8D8276] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p>Molyko, Buea · South West Region, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
