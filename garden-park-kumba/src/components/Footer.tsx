import Link from "next/link";
import { Clock, Leaf, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import {
  BUSINESS_NAME,
  HOURS_SHORT,
  LOCATION_FULL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="bg-[#1A3B2B] text-[#FAF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF8F3]/10 text-[#F7E8D4]">
                <Leaf className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-[#FAF8F3]">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#F7E8D4]/80">
                  Kumba Town · South West Cameroon
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF8F3]/75">
              Lush al-fresco garden dining, open-flame Cameroonian grill, daily
              breakfast platters, and full-service outdoor catering in the heart
              of Kumba Town.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F7E8D4]">
              Visit &amp; Hours
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F3]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C67A2E]" />
                <span>{LOCATION_FULL}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C67A2E]" />
                <span>{HOURS_SHORT} (Mon–Sun)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C67A2E]" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#C67A2E]/60 underline-offset-4 hover:text-white"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F7E8D4]">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F3]/80">
              <li>
                <a href="#menu" className="hover:text-white">
                  Menu &amp; Platters
                </a>
              </li>
              <li>
                <a href="#order" className="hover:text-white">
                  Order Takeaway / Reserve Table
                </a>
              </li>
              <li>
                <a href="#track" className="hover:text-white">
                  Live Order Tracker
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white">
                  Location &amp; Event Inquiry
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F3]/20 px-3.5 py-1.5 text-xs font-semibold text-[#F7E8D4] hover:bg-[#FAF8F3]/10"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Restaurant Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F3]/15 pt-6 text-xs text-[#FAF8F3]/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}, Kumba Town. All rights
            reserved.
          </p>
          <p>Prices in Central African CFA Franc (XAF) · Fresh Daily</p>
        </div>
      </div>
    </footer>
  );
}
