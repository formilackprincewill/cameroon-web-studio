import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Sprout } from "lucide-react";
import {
  BUSINESS_EMAIL,
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export default function Footer() {
  return (
    <footer className="border-t border-[#102A1F] bg-[#1B4332] text-[#E6F0EB]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102A1F] text-[#F59E0B]">
                <Sprout className="h-5 w-5" />
              </div>
              <div>
                <p className="font-editorial text-lg font-semibold text-[#FAF8F3]">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#E6F0EB]/70">
                  Agro-Food Supply &amp; Provisions
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E6F0EB]/80">
              Supplying clean Cameroonian foodstuffs, wholesale provisions, and
              diaspora family care hampers from Kumba to Buea, Limbe, and
              Douala.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#catalog" className="hover:text-white">
                  Provision Catalog
                </a>
              </li>
              <li>
                <a href="#promise" className="hover:text-white">
                  Sourcing &amp; Quality
                </a>
              </li>
              <li>
                <a href="#tracker" className="hover:text-white">
                  Live Order Tracker
                </a>
              </li>
              <li>
                <a href="#wholesale" className="hover:text-white">
                  Wholesale &amp; Diaspora
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#FEF3C7] hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
              Depot &amp; Dispatch Desk
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#E6F0EB]/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BUSINESS_LOCATION}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a
                  href={buildWhatsAppLink(
                    "Hello Kumba Foods & Services Ltd! I need assistance with an order."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {BUSINESS_PHONE_DISPLAY} (Call / WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="hover:text-white"
                >
                  {BUSINESS_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F3]/15 pt-6 text-xs text-[#E6F0EB]/65 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights
            reserved.
          </p>
          <p>Mon – Sat: 7:30 AM – 6:30 PM WAT · Kumba, Cameroon</p>
        </div>
      </div>
    </footer>
  );
}
