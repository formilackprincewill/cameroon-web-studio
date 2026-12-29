import Link from "next/link";
import { Lock, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { BUSINESS_EMAIL, STUDIO_LOCATIONS } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-[#C58B65]/20 bg-[#241618] text-[#FDFBF8]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C58B65]/40 bg-[#C58B65]/15 text-[#C58B65]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="font-editorial text-2xl font-semibold">
                  Sugar Braid
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C58B65]">
                  Maryland Luxury Braiding
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#FDFBF8]/70">
              Tension-free knotless braids, bohemian human-hair curls, stitch
              cornrows, twists, and restorative loc care across two serene
              Maryland studios.
            </p>
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#C58B65] hover:underline"
            >
              <Mail className="h-4 w-4" />
              {BUSINESS_EMAIL}
            </a>
          </div>

          {/* 2 Studio Locations */}
          {STUDIO_LOCATIONS.map((studio) => (
            <div key={studio.id}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58B65]">
                {studio.shortName} Studio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FDFBF8]/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B65]" />
                  <span>
                    {studio.address}
                    <br />
                    {studio.cityStateZip}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#C58B65]" />
                  <a
                    href={studio.phoneHref}
                    className="transition-colors hover:text-[#C58B65]"
                  >
                    {studio.phoneDisplay}
                  </a>
                </li>
                <li className="pt-1 text-xs text-[#FDFBF8]/60">
                  {studio.hours}
                  <br />
                  {studio.sundayHours}
                </li>
              </ul>
            </div>
          ))}

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C58B65]">
              Client Concierge
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FDFBF8]/80">
              <li>
                <a href="#studios" className="hover:text-[#C58B65]">
                  Our Maryland Studios
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C58B65]">
                  Braiding Menu &amp; USD Pricing
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-[#C58B65]">
                  Book Online Appointment
                </a>
              </li>
              <li>
                <a href="#tracker" className="hover:text-[#C58B65]">
                  Track Booking Status
                </a>
              </li>
              <li>
                <a href="#bridal" className="hover:text-[#C58B65]">
                  Bridal &amp; Custom Color Inquiry
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C58B65]/40 px-3.5 py-1.5 text-xs font-medium text-[#C58B65] transition-colors hover:bg-[#C58B65] hover:text-[#241618]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Staff Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#FDFBF8]/55 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Sugar Braid Maryland. All rights
            reserved.
          </p>
          <p>Silver Spring, MD 20910 · Bowie, MD 20715</p>
        </div>
      </div>
    </footer>
  );
}
