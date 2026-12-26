import Link from "next/link";
import { MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
} from "@/lib/catalog";

export default function Footer() {
  return (
    <footer className="bg-[#07090D] py-14 text-[#94A3B8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-[#EAB308]" />
              <span className="font-display text-lg font-extrabold tracking-wider text-white">
                PLATINUM
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
              {BUSINESS_NAME} — Kumba&apos;s flagship destination for velvet VIP
              booths, sparkler bottle service, live charcoal grills, and late-night
              music on Sata / Tavern Street.
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <h4 className="font-display text-sm font-bold text-white">
              Visit &amp; Contact
            </h4>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB308]" />
              <span>{BUSINESS_ADDRESS}</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#EAB308]" />
              <span className="font-semibold text-white">
                {BUSINESS_PHONE_DISPLAY}
              </span>
            </p>
          </div>

          <div className="space-y-2.5 text-xs">
            <h4 className="font-display text-sm font-bold text-white">
              Quick Access
            </h4>
            <div className="flex flex-col gap-2">
              <a href="#menu" className="hover:text-[#FACC15]">
                Menu &amp; VIP Bottle Service
              </a>
              <a href="#lookup" className="hover:text-[#FACC15]">
                Track Reservation
              </a>
              <a href="#events" className="hover:text-[#FACC15]">
                Private Party Inquiries
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-[#EAB308] hover:text-[#FACC15]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Staff Admin Portal
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p>Enjoy responsibly · 18+ VIP Lounge Entry</p>
        </div>
      </div>
    </footer>
  );
}
