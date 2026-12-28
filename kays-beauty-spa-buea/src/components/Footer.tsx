import Link from "next/link";
import { Clock, MapPin, Phone, Sparkles } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function Footer() {
  const whatsappHref = buildWhatsAppLink(
    "Hello Kays Beauty Spa! I would like to book an appointment."
  );

  return (
    <footer className="border-t border-[#2E1A23]/10 bg-[#2E1A23] text-[#F5EAE6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C58B7B]/40 bg-[#FDF9F7]/10">
                <Sparkles className="h-4 w-4 text-[#E3B5A8]" />
              </span>
              <span className="font-editorial text-2xl font-semibold tracking-wide text-[#FDF9F7]">
                {BUSINESS_NAME}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E6D6D1]/80">
              Buea&apos;s bespoke luxury beauty spa &amp; wellness lounge.
              Restorative facials, aromatherapy massages, nail artistry, hair
              glam, and serene bridal suites at Checkpoint Molyko.
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58B7B]">
              Visit Our Sanctuary
            </h3>
            <p className="flex items-start gap-2.5 text-[#F5EAE6]/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B7B]" />
              <span>{BUSINESS_LOCATION}</span>
            </p>
            <p className="flex items-center gap-2.5 text-[#F5EAE6]/90">
              <Phone className="h-4 w-4 shrink-0 text-[#C58B7B]" />
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E8BEB2]"
              >
                {BUSINESS_PHONE_DISPLAY} (Call &amp; WhatsApp)
              </a>
            </p>
            <p className="flex items-start gap-2.5 text-[#F5EAE6]/80">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9BC2AE]" />
              <span>
                Mon – Sat: 8:30 AM – 8:00 PM
                <br />
                Sunday: 11:00 AM – 7:00 PM
              </span>
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58B7B]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-[#F5EAE6]/85">
              <li>
                <a href="#spa-menu" className="hover:text-[#E8BEB2]">
                  Spa Rituals &amp; Pricing (XAF)
                </a>
              </li>
              <li>
                <a href="#book-appointment" className="hover:text-[#E8BEB2]">
                  Online Appointment Booking
                </a>
              </li>
              <li>
                <a href="#track-appointment" className="hover:text-[#E8BEB2]">
                  Live Appointment Status Tracker
                </a>
              </li>
              <li>
                <a href="#bridal-vouchers" className="hover:text-[#E8BEB2]">
                  Bridal Suites &amp; Gift Vouchers
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-[#9BC2AE] hover:text-[#FDF9F7]"
                >
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FDF9F7]/12 pt-6 text-xs text-[#E6D6D1]/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME} · Checkpoint Molyko,
            Buea. All rights reserved.
          </p>
          <p>Crafted for serene wellness in South West Cameroon.</p>
        </div>
      </div>
    </footer>
  );
}
