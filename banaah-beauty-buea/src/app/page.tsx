import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import LiveTracker from "@/components/LiveTracker";
import LocationAndInquiry from "@/components/LocationAndInquiry";
import Navbar from "@/components/Navbar";
import ServicesAndBooking from "@/components/ServicesAndBooking";
import { BEAUTY_PILLARS, buildWhatsAppLink, BUSINESS_INFO } from "@/lib/catalog";

export default function HomePage() {
  const heroWhatsApp = buildWhatsAppLink(
    `Hello ${BUSINESS_INFO.name} (Opposite Eta Palace Hotel, Molyko), I would like to book an appointment.`
  );

  return (
    <div className="min-h-screen bg-[#FAF6F2] text-[#1E1716]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1E1716] text-[#FAF6F2]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-salon.jpg"
            alt="Banaah Beauty Lounge modern salon interior opposite Eta Palace Hotel in Molyko Buea"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E1716] via-[#1E1716]/80 to-[#1E1716]/35" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EEDFD7]/30 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-[#EEDFD7] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#B87A56]" />
              <span>{BUSINESS_INFO.heroPill}</span>
            </div>

            <h1 className="font-editorial mt-6 text-5xl font-semibold leading-[1.06] tracking-tight text-[#FAF6F2] sm:text-6xl lg:text-7xl">
              Effortless Beauty &amp; Everyday Luxury in{" "}
              <span className="italic text-[#EEDFD7]">Molyko, Buea</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#EEDFD7]/85 sm:text-lg">
              Welcome to <strong className="text-white">{BUSINESS_INFO.name}</strong> — your
              family-friendly, one-stop destination for knotless braids, sculpted nails,
              radiant facials, spa pedicures, and executive unisex grooming.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B87A56] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#B87A56]/30 transition hover:bg-[#9B6241]"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#EEDFD7]/35 bg-white/10 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F2] backdrop-blur-sm transition hover:bg-white/20"
              >
                Explore Services &amp; XAF Prices
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Quick Verified Info Strip */}
            <div className="mt-12 grid gap-4 border-t border-white/15 pt-7 sm:grid-cols-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#EEDFD7]/70">
                  Tue – Sat Hours
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  8:30 AM – 9:00 PM
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#EEDFD7]/70">
                  Sunday Hours
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Afternoon – 9:00 PM
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#EEDFD7]/70">
                  WhatsApp Concierge
                </p>
                <a
                  href={heroWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#EEDFD7] underline decoration-[#B87A56] underline-offset-4 hover:text-white"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Family-Friendly One-Stop Beauty Pillars */}
      <section
        id="pillars"
        className="border-b border-[#EEDFD7] bg-[#F3EAE3]/55 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B87A56]">
                Why Molyko Chooses Banaah
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-semibold text-[#1E1716] sm:text-5xl">
                A Family-Friendly, One-Stop Beauty Sanctuary
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#6B5B56]">
              Designed for calm, unhurried self-care — whether you are preparing for a
              weekend celebration, refreshing your braids, or bringing the whole family.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BEAUTY_PILLARS.map((pillar) => (
              <div
                key={pillar.eyebrow}
                className="rounded-3xl border border-[#EEDFD7] bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#B87A56]/50 hover:shadow-md"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B87A56]">
                  {pillar.eyebrow}
                </span>
                <h3 className="font-editorial mt-3 text-2xl font-semibold leading-snug text-[#1E1716]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6B5B56]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Showcase + Online Appointment Scheduler */}
      <ServicesAndBooking />

      {/* Live Appointment Tracker */}
      <LiveTracker />

      {/* Location, Verified Hours & Inquiry Form */}
      <LocationAndInquiry />

      {/* Editorial Footer */}
      <footer className="border-t border-[#EEDFD7] bg-[#1E1716] text-[#FAF6F2]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B87A56] text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-editorial text-2xl font-semibold">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#EEDFD7]/75">
                    Molyko · Buea · Cameroon
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EEDFD7]/75">
                {BUSINESS_INFO.address}. Warm, hygienic, modern hair, nails, facials, and
                unisex grooming open till 9:00 PM.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EEDFD7]">
                Hours &amp; Contacts
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EEDFD7]/80">
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#B87A56]" />
                  <span>{BUSINESS_INFO.hoursSummary}</span>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-[#B87A56]" />
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#B87A56]" />
                  <a href={BUSINESS_INFO.altPhoneHref} className="hover:text-white">
                    Alt: {BUSINESS_INFO.altPhoneDisplay}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EEDFD7]">
                Quick Links
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EEDFD7]/80">
                <li>
                  <a href="#services" className="hover:text-white">
                    Services &amp; XAF Prices
                  </a>
                </li>
                <li>
                  <a href="#book" className="hover:text-white">
                    Online Appointment Booking
                  </a>
                </li>
                <li>
                  <a href="#track" className="hover:text-white">
                    Track Booking ({BUSINESS_INFO.sampleBookingCode})
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-[#EEDFD7] hover:text-white"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#B87A56]" />
                    Salon Portal (/admin)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#EEDFD7]/60 sm:flex-row">
            <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
            <p>Opposite Eta Palace Hotel, Main Road, Molyko, Buea, South West Region</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
