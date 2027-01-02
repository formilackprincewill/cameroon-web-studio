import Link from "next/link";
import { Clock, Lock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PHARMACY_INFO } from "@/lib/pharmacy-data";

export default function Footer() {
  return (
    <footer className="border-t border-[#C59B5F]/25 bg-[#064E3B] text-emerald-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-[#C59B5F]/50">
                <span className="font-display text-lg font-bold text-[#C59B5F]">
                  CC
                </span>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  City Chemist Pharmacy
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C59B5F]">
                  Bamenda · North West Region
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-emerald-100/80">
              Clinical dispensing, verified genuine medicines, blood pressure &
              glucose screening, and family wellness care at the heart of
              Commercial Avenue.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-100">
              <ShieldCheck className="h-4 w-4 text-[#C59B5F]" />
              Licensed Clinical Pharmacy · Bamenda
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Patient Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <a href="#catalog" className="transition hover:text-[#C59B5F]">
                  Wellness & Diagnostic Catalog
                </a>
              </li>
              <li>
                <a href="#order-form" className="transition hover:text-[#C59B5F]">
                  Express Prescription Refill
                </a>
              </li>
              <li>
                <a href="#track-order" className="transition hover:text-[#C59B5F]">
                  Track Order ({PHARMACY_INFO.demoLookupCode})
                </a>
              </li>
              <li>
                <a href="#inquiry" className="transition hover:text-[#C59B5F]">
                  Medication Stock & Insurance Check
                </a>
              </li>
            </ul>
          </div>

          {/* Phones */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Direct Pharmacy Lines
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/85">
              {PHARMACY_INFO.phones.map((phone) => (
                <li key={phone.tel} className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                  <div>
                    <a
                      href={`tel:${phone.tel}`}
                      className="font-medium text-white transition hover:text-[#C59B5F]"
                    >
                      {phone.display}
                    </a>
                    <span className="block text-xs text-emerald-200/70">
                      {phone.label}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Visit Our Counter
            </h3>
            <div className="mt-4 space-y-3 text-sm text-emerald-100/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                <p className="leading-relaxed">{PHARMACY_INFO.address}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                <div>
                  <p className="font-medium text-white">{PHARMACY_INFO.hours}</p>
                  <p className="text-xs text-emerald-200/75">
                    {PHARMACY_INFO.dutyNotice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-emerald-200/75 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PHARMACY_INFO.fullName}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PHARMACY_INFO.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              WhatsApp Desk
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 font-medium text-emerald-100 transition hover:border-[#C59B5F] hover:text-[#C59B5F]"
            >
              <Lock className="h-3.5 w-3.5" />
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
