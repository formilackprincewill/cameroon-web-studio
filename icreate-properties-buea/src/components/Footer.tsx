import Link from "next/link";
import { Building2, Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                <Building2 className="h-5 w-5 text-[#F59E0B]" />
              </div>
              <div>
                <p className="font-editorial text-lg font-semibold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs text-emerald-400">
                  Real Estate Agency &amp; Executive Car Rentals
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Helping students, families, diaspora investors, and corporate
              delegations secure verified homes, titled land, offices, and
              dependable vehicles across Buea and the South West Region.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F59E0B] uppercase">
              Agency Office &amp; Dispatch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BUSINESS_LOCATION}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <a
                  href={`tel:${BUSINESS_PHONE_TEL}`}
                  className="hover:text-white"
                >
                  {BUSINESS_PHONE_DISPLAY} (Calls &amp; WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                <span>Mon – Sat: 8:00 AM – 6:30 PM · 24/7 Fleet Support</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F59E0B] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#listings" className="hover:text-white">
                  Properties &amp; Rental Fleet
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-white">
                  Book Viewing / Reserve Car
                </a>
              </li>
              <li>
                <a href="#tracker" className="hover:text-white">
                  Live Booking Tracker
                </a>
              </li>
              <li>
                <a href="#landlords" className="hover:text-white">
                  List Your Property / Relocation
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppLink(
                    `Hello ${BUSINESS_NAME}, I would like assistance with real estate or car rentals in Buea.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300"
                >
                  Message on WhatsApp
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#F59E0B]" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p>Molyko–Buea Town Road · South West Region, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
