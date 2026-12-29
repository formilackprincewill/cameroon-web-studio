import Link from "next/link";
import { ShieldCheck, Sparkles } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="bg-[#1F1523] text-[#FAF9F7]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C89B4F]/20 text-[#C89B4F]">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-editorial text-xl font-semibold text-white">
                {BUSINESS_NAME}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              Downtown Silver Spring&apos;s boutique braiding studio specializing
              in tension-free knotless braids, human-hair bohemian styles,
              Fulani crowns, twists, and protective hair care.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4F]">
              Studio Contact
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>{BUSINESS_ADDRESS}</li>
              <li>
                <a
                  href={`tel:+${BUSINESS_PHONE_E164}`}
                  className="hover:text-[#E8D5B0]"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="hover:text-[#E8D5B0]"
                >
                  {BUSINESS_EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4F]">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <a href="#styles" className="hover:text-[#E8D5B0]">
                  Styles & USD Pricing
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-[#E8D5B0]">
                  Book Online
                </a>
              </li>
              <li>
                <a href="#track" className="hover:text-[#E8D5B0]">
                  Track Appointment
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#E8D5B0] hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME} · Silver Spring,
            Maryland. All rights reserved.
          </p>
          <p>All prices displayed in USD ($).</p>
        </div>
      </div>
    </footer>
  );
}
