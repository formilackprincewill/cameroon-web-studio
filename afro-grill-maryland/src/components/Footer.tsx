import Link from "next/link";
import { Flame, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
} from "@/lib/catalog";

export default function Footer() {
  return (
    <footer className="border-t border-[#D99B38]/15 bg-[#120E0C] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B38]/40 bg-gradient-to-br from-[#C85A28] to-[#8C3712] text-[#FAF7F2]">
                <Flame className="h-5 w-5" />
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold text-[#FAF7F2]">
                  {BUSINESS_NAME}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#D99B38]">
                  Laurel, Maryland · USA
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF7F2]/65">
              Authentic Cameroonian charcoal grill, heritage classics, and
              full-service wedding, graduation, and corporate catering across
              Maryland, Washington D.C., and Northern Virginia.
            </p>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99B38]">
              Visit &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF7F2]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A28]" />
                <span>{BUSINESS_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C85A28]" />
                <a
                  href="tel:+12405434765"
                  className="transition-colors hover:text-[#D99B38]"
                >
                  {BUSINESS_PHONE_DISPLAY} (Call · SMS · WhatsApp)
                </a>
              </li>
              <li className="text-xs text-[#FAF7F2]/60">
                Tuesday – Sunday: 12:00 PM – 10:00 PM · Monday: Private Catering Only
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99B38]">
              Quick Links
            </h3>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-[#FAF7F2]/75">
              <a href="#menu" className="hover:text-[#D99B38]">
                Menu &amp; Catering Trays
              </a>
              <a href="#order" className="hover:text-[#D99B38]">
                Order Takeout or Reserve Table
              </a>
              <a href="#tracker" className="hover:text-[#D99B38]">
                Live Order Status Tracker
              </a>
              <a href="#catering-inquiry" className="hover:text-[#D99B38]">
                Request Event Catering Quote
              </a>
              <Link
                href="/admin"
                className="mt-1 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-[#D99B38] hover:underline"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Staff &amp; Kitchen Admin Portal
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FAF7F2]/10 pt-6 text-xs text-[#FAF7F2]/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_NAME} Laurel, MD. All
            rights reserved.
          </p>
          <p>Prices listed in USD ($). Freshly prepared to order.</p>
        </div>
      </div>
    </footer>
  );
}
