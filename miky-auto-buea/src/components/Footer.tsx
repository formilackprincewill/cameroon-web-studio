import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_CITY,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
} from "@/lib/inventory";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0C1118] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-editorial text-2xl font-extrabold tracking-tight text-white">
              MIKY <span className="text-[#DC2626]">AUTO</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Buea&apos;s trusted dealership for clean foreign-used &amp;
              locally registered Toyota, Mercedes-Benz, Lexus &amp; Honda
              vehicles with transparent Douala Port customs clearance.
            </p>
            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#DC2626]" />
                <span>{BUSINESS_CITY}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#F59E0B]" />
                <a href="tel:+237653761808" className="text-slate-200 hover:text-white">
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Showroom
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#inventory" className="hover:text-white">
                  Live Vehicle Stock
                </a>
              </li>
              <li>
                <a href="#book-inspection" className="hover:text-white">
                  Book Inspection / Test Drive
                </a>
              </li>
              <li>
                <a href="#tracker" className="hover:text-white">
                  Track Booking Status
                </a>
              </li>
              <li>
                <a href="#trade-in" className="hover:text-white">
                  Trade-In &amp; Custom Imports
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white">
              Dealership Operations
            </h4>
            <p className="mt-4 text-sm text-slate-400">
              Miky Auto staff can manage showroom test drives, vehicle
              inspections, custom import orders, and trade-in leads directly
              through the secure portal.
            </p>
            <Link
              href="/admin"
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#D97706] hover:text-[#F59E0B]"
            >
              <ShieldCheck className="h-4 w-4 text-[#D97706]" />
              Open Staff Admin Portal
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME} · Buea, Cameroon. All
            rights reserved.
          </p>
          <p>Transparent Customs · Verified Chassis · Direct Import Desk</p>
        </div>
      </div>
    </footer>
  );
}
