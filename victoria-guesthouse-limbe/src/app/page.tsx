import Link from "next/link";
import {
  ArrowRight,
  Car,
  Clock,
  Lock,
  MapPin,
  Palmtree,
  Phone,
  ShieldCheck,
  Wifi,
  Wind,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { BookingSection } from "@/components/BookingSection";
import { BookingTracker } from "@/components/BookingTracker";
import { InquiryAndGuideSection } from "@/components/InquiryAndGuideSection";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  WHATSAPP_BASE_URL,
} from "@/lib/catalog";

const HERO_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    label: "24/7 Security & Backup Generator",
  },
  {
    icon: Wind,
    label: "Terrace & Coastal Breeze",
  },
  {
    icon: Car,
    label: "Secure Compound Parking",
  },
  {
    icon: Wifi,
    label: "High-Speed Wi-Fi",
  },
  {
    icon: Palmtree,
    label: "5 min to Botanic Garden & Beaches",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0F2537]">
      <Navbar />

      <main>
        {/* Editorial Coastal Hero */}
        <section className="relative overflow-hidden bg-[#0F2537] text-[#FAF7F2]">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Victoria Guest House Hotel coastal terrace and boutique exterior in Limbe, Cameroon"
              className="h-full w-full object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#091824]/95 via-[#0F2537]/80 to-[#0F2537]/45" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C89246]/50 bg-[#091824]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#DFB16D] backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5" />
                Limbe · Ambas Bay · South West Region
              </div>

              <h1 className="mt-6 font-editorial text-5xl font-semibold leading-[1.05] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
                Warm Coastal Calm in the Heart of{" "}
                <span className="italic text-[#DFB16D]">Limbe</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
                Welcome to <strong>{BUSINESS_NAME}</strong>—a serene boutique
                retreat near Black &amp; White Roundabout and Ambas Bay. Enjoy
                quiet air-conditioned rooms, Atlantic terrace breezes, and
                attentive 24/7 Cameroonian hospitality.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#book-direct"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C89246] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0F2537] shadow-lg transition-all hover:bg-[#DFB16D]"
                >
                  Book Direct &amp; Save
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#rooms"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/30 bg-white/5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  Explore Rooms &amp; Suites
                </a>
              </div>

              {/* 5 Key Highlights */}
              <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {HERO_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#091824]/65 px-4 py-3 text-xs font-medium text-[#FAF7F2]/90 backdrop-blur-sm"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#DFB16D]" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Hospitality Info Strip */}
        <section className="border-b border-[#0F2537]/10 bg-[#F2ECE1]">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 sm:grid-cols-3 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E4A]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B5E4A]">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-[#0F2537]">
                  {BUSINESS_ADDRESS}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E4A]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B5E4A]">
                  Front Desk &amp; Hours
                </p>
                <p className="mt-1 text-sm font-medium text-[#0F2537]">
                  24/7 Reception &amp; Secure Parking · Check-in 14:00 · Check-out 12:00
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E4A]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B5E4A]">
                  Direct Reservations
                </p>
                <p className="mt-1 text-sm font-medium text-[#0F2537]">
                  <a
                    href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
                    className="hover:text-[#C89246]"
                  >
                    {PRIMARY_PHONE}
                  </a>{" "}
                  /{" "}
                  <a
                    href={`tel:${SECONDARY_PHONE.replace(/\s+/g, "")}`}
                    className="hover:text-[#C89246]"
                  >
                    {SECONDARY_PHONE}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Rooms Showcase + Direct Booking Calculator */}
        <BookingSection />

        {/* Live Booking Tracker */}
        <BookingTracker />

        {/* Limbe Attractions Guide + Group / Corporate Inquiry Form */}
        <InquiryAndGuideSection />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#0F2537]/10 bg-[#0F2537] text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-editorial text-3xl font-semibold text-[#FAF7F2]">
                {BUSINESS_NAME}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#DFB16D]">
                Ambas Bay · Limbe, South West Region, Cameroon
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF7F2]/75">
                Boutique coastal comfort near Black &amp; White Roundabout.
                24/7 front desk, backup power, high-speed Wi-Fi, and secure
                parking just minutes from Limbe Botanic Garden and Down Beach.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFB16D]">
                Contact &amp; Location
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/80">
                <li>{BUSINESS_ADDRESS}</li>
                <li>
                  Tel:{" "}
                  <a
                    href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
                    className="hover:text-[#DFB16D]"
                  >
                    {PRIMARY_PHONE}
                  </a>{" "}
                  /{" "}
                  <a
                    href={`tel:${SECONDARY_PHONE.replace(/\s+/g, "")}`}
                    className="hover:text-[#DFB16D]"
                  >
                    {SECONDARY_PHONE}
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#DFB16D] underline decoration-dotted underline-offset-4 hover:text-white"
                  >
                    Message Front Desk on WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFB16D]">
                Quick Links
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/80">
                <li>
                  <a href="#rooms" className="hover:text-[#DFB16D]">
                    Rooms &amp; Suites
                  </a>
                </li>
                <li>
                  <a href="#book-direct" className="hover:text-[#DFB16D]">
                    Direct Booking Calculator
                  </a>
                </li>
                <li>
                  <a href="#track-booking" className="hover:text-[#DFB16D]">
                    Track Reservation
                  </a>
                </li>
                <li>
                  <a href="#group-stays" className="hover:text-[#DFB16D]">
                    Group &amp; Corporate Stays
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-[#DFB16D] hover:text-white"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Staff Admin Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/55 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS_NAME}, Limbe. All
              rights reserved.
            </p>
            <p>Check-in 14:00 · Check-out 12:00 · 24/7 Front Desk</p>
          </div>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}
