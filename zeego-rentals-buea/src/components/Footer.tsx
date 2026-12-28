import Link from "next/link";
import { CarFront, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
} from "@/lib/fleet";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0F141E] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#059669] text-white">
                <CarFront className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs text-slate-400">
                  Buea · Limbe · Kumba · Douala Airport (DLA)
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Dependable executive car rentals, 4x4 field SUVs, wedding convoys,
              and flight-tracked Douala International Airport transfers operated
              from Mayor Street, Molyko, Buea.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Molyko Dispatch Hub
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                <span>{BUSINESS_LOCATION}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>
                  {PRIMARY_PHONE} / {SECONDARY_PHONE}
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#fleet" className="hover:text-white transition">
                  Fleet &amp; XAF Rates
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-white transition">
                  Online Reservation
                </a>
              </li>
              <li>
                <a href="#track" className="hover:text-white transition">
                  Track Booking Status
                </a>
              </li>
              <li>
                <a href="#corporate" className="hover:text-white transition">
                  Corporate &amp; Event Charters
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#F59E0B] hover:text-amber-300 transition"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Staff Dispatch Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p>Mayor Street, Molyko, Buea · South West Region, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
