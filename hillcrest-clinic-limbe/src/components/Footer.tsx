import Link from "next/link";
import { Activity, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS_LOCATION, CLINIC_PHONES } from "@/lib/clinic-data";

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B4F6C] text-white">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold text-white">
                  Hillcrest Group Clinic
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#34D399]">
                  Private Multidisciplinary Care
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Delivering trusted 24/7 urgent care, general &amp; specialist
              consultations, quality-controlled laboratory diagnostics, maternal
              &amp; child health, and corporate medical screenings in Limbe.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-400">
              <MapPin className="h-4 w-4 text-[#34D399]" />
              {BUSINESS_LOCATION}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Patient Access
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#departments" className="transition hover:text-white">
                  Departments &amp; XAF Fees
                </a>
              </li>
              <li>
                <a
                  href="#book-appointment"
                  className="transition hover:text-white"
                >
                  Online Appointment Booking
                </a>
              </li>
              <li>
                <a href="#track-status" className="transition hover:text-white">
                  Live Status Tracker
                </a>
              </li>
              <li>
                <a
                  href="#corporate-referrals"
                  className="transition hover:text-white"
                >
                  Corporate &amp; Referrals
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-emerald-400 transition hover:text-emerald-300"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>Staff Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              24/7 Clinic Phone Lines
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {CLINIC_PHONES.map((p) => (
                <li key={p.tel} className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                  <div>
                    <p className="text-xs text-slate-400">{p.label}</p>
                    <a
                      href={`tel:${p.tel}`}
                      className="font-semibold text-white hover:text-[#34D399]"
                    >
                      {p.display}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Hillcrest Group Clinic · Limbe, South
            West Region, Cameroon.
          </p>
          <p>Confidential Patient Care · 24/7 Clinical Readiness</p>
        </div>
      </div>
    </footer>
  );
}
