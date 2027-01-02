import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-emerald-deep text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-emerald-mid font-editorial text-xl font-semibold text-gold-light">
                AH
              </div>
              <div>
                <h2 className="font-editorial text-3xl font-semibold tracking-tight text-ivory">
                  Azam Hotel — Bamenda
                </h2>
                <p className="text-xs uppercase tracking-[0.22em] text-gold-light">
                  Grassfields Heritage Hospitality
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/75">
              A trusted highland sanctuary at Hospital Roundabout &amp; Ghana
              Street. Welcoming business travellers, NGO delegations, families,
              and diplomatic missions to Bamenda with 24/7 security, reliable
              backup power, and warm North West hospitality.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Reception &amp; Location
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{HOTEL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <div className="flex flex-col">
                  <a
                    href={`tel:${HOTEL_INFO.phonePrimary.replace(/\s+/g, "")}`}
                    className="hover:text-gold-light"
                  >
                    {HOTEL_INFO.phonePrimary}
                  </a>
                  <a
                    href={`tel:${HOTEL_INFO.phoneSecondary.replace(/\s+/g, "")}`}
                    className="hover:text-gold-light"
                  >
                    {HOTEL_INFO.phoneSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${HOTEL_INFO.email}`}
                  className="hover:text-gold-light"
                >
                  {HOTEL_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{HOTEL_INFO.hours}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <a href="#rooms" className="transition hover:text-gold-light">
                  Rooms &amp; Suites
                </a>
              </li>
              <li>
                <a
                  href="#book-direct"
                  className="transition hover:text-gold-light"
                >
                  Direct Booking Engine
                </a>
              </li>
              <li>
                <a href="#track" className="transition hover:text-gold-light">
                  Live Booking Tracker
                </a>
              </li>
              <li>
                <a href="#missions" className="transition hover:text-gold-light">
                  NGO Missions &amp; Conferences
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gold-light transition hover:bg-gold hover:text-emerald-deep"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Azam Hotel — Bamenda. All rights
            reserved.
          </p>
          <p>Hospital Roundabout / Ghana Street · North West Region, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
