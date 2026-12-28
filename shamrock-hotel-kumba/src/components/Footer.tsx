import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_CITY,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_RAW,
} from "@/lib/hotel";

export default function Footer() {
  return (
    <footer className="bg-shamrock-deep text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-shamrock text-gold">
                <span className="font-editorial text-lg font-semibold">S</span>
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold text-ivory">
                  {BUSINESS_NAME}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Kumba · South West Region
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
              Serene boutique accommodation in Kumba featuring cool
              air-conditioned rooms, 24/7 backup power &amp; security, and warm
              Cameroonian hospitality.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <a href="#rooms" className="hover:text-gold-light">
                  Rooms &amp; Suites
                </a>
              </li>
              <li>
                <a href="#reserve" className="hover:text-gold-light">
                  Online Room Reservation
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-gold-light">
                  Restaurant, Bar &amp; Amenities
                </a>
              </li>
              <li>
                <a href="#lookup" className="hover:text-gold-light">
                  Track Your Booking
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-gold-light hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Front Desk Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{BUSINESS_CITY}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:+${BUSINESS_PHONE_RAW}`}
                  className="font-medium text-ivory hover:text-gold-light"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}, Kumba. All rights
            reserved.
          </p>
          <p>Direct Reservations · Zero Booking Fees</p>
        </div>
      </div>
    </footer>
  );
}
