import Link from "next/link";
import { MapPin, Phone, ShieldPlus } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  LEAD_PHARMACIST,
  SAMPLE_TRACKING_CODE,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#065F46] text-white">
                <ShieldPlus className="h-5 w-5 text-[#10B981]" />
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-emerald-300">
                  Molyko · Buea · Cameroon
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Trusted community dispensing, chronic therapy monitoring, maternal
              &amp; infant care, and private clinical consultations directed by{" "}
              <span className="text-slate-200">{LEAD_PHARMACIST}</span>.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
              Location &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{BUSINESS_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#10B981]" />
                <a
                  href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {BUSINESS_PHONE_DISPLAY} (Phone &amp; WhatsApp)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
              Quick Access
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#catalog" className="hover:text-white">
                  Healthcare Catalog
                </a>
              </li>
              <li>
                <a href="#order-desk" className="hover:text-white">
                  Online Refill &amp; Consultation
                </a>
              </li>
              <li>
                <a href="#tracker" className="hover:text-white">
                  Live Status Tracker ({SAMPLE_TRACKING_CODE})
                </a>
              </li>
              <li>
                <Link href="/admin" className="text-emerald-300 hover:text-emerald-200">
                  Staff Admin Portal →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
            Dispensing regulated under Cameroon Ministry of Public Health
            guidelines.
          </p>
          <p className="text-slate-500">
            Prescription medicines require valid medical prescription at counter.
          </p>
        </div>
      </div>
    </footer>
  );
}
