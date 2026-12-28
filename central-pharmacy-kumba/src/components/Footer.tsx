import Link from "next/link";
import { Cross, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B4F6C] text-white">
                <Cross className="h-5 w-5 text-emerald-300" strokeWidth={2.5} />
              </div>
              <div>
                <p className="font-editorial text-lg font-bold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-300">
                  BP 215 · Kumba, Cameroon
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Serving Kumba and Meme Division with authentic prescription
              dispensing, hypertension &amp; glucose screening, pediatric care,
              and rapid online refill reservations.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Pharmacy Contact
            </h3>
            <p className="flex items-start gap-2.5 text-slate-400">
              <MapPin className="mt-0.5 h-4 w-4 text-emerald-400 shrink-0" />
              <span>{BUSINESS_ADDRESS}</span>
            </p>
            <p className="flex items-center gap-2.5 text-slate-400">
              <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{BUSINESS_PHONE_DISPLAY} (Phone &amp; WhatsApp)</span>
            </p>
            <p className="flex items-center gap-2.5 text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Licensed Community Pharmacy · South West Region</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">
                  Pharmacy Care Catalog
                </a>
              </li>
              <li>
                <a href="#refill" className="hover:text-white transition-colors">
                  Online Prescription Refill
                </a>
              </li>
              <li>
                <a href="#tracker" className="hover:text-white transition-colors">
                  Track Order Status
                </a>
              </li>
              <li>
                <a href="#inquiry" className="hover:text-white transition-colors">
                  Stock &amp; Clinic Supply Inquiry
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  Staff Admin Portal →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p>
            Clinical Notice: Prescription-only medicines require a valid medical
            prescription verified by our pharmacist at pickup.
          </p>
        </div>
      </div>
    </footer>
  );
}
