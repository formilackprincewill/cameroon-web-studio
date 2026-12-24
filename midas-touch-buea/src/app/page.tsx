import Link from "next/link";
import {
  MapPin,
  Clock,
  Calendar,
  MessageCircle,
  ArrowRight,
  Phone,
  ShieldCheck,
  Eye,
} from "lucide-react";
import {
  OPTIC_INFO,
  OPTICAL_PILLARS,
  buildWhatsAppUrl,
} from "@/lib/optic-data";
import { Header } from "@/components/Header";
import { HomeInteractive } from "@/components/HomeInteractive";
import { TrackerSection } from "@/components/TrackerSection";
import { InquirySection } from "@/components/InquirySection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#101D2C]">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#101D2C] text-[#FAFBFD]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-optic.jpg"
            alt="Midas Touch Optic Center clinical eye care and luxury eyewear in Molyko, Buea"
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1520] via-[#101D2C]/90 to-[#101D2C]/45" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            {/* Verified Landmark Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C4933F]/45 bg-[#0B1520]/80 px-4 py-1.5 text-xs font-medium text-[#DFB76B] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C4933F]" />
              <span>{OPTIC_INFO.locationBadge}</span>
            </div>

            <h1 className="font-editorial mt-6 text-5xl font-semibold leading-[1.06] tracking-tight text-[#FAFBFD] sm:text-6xl lg:text-7xl">
              Clear Vision,{" "}
              <span className="italic text-[#DFB76B]">Refined Craft</span> in
              the Heart of Buea.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAFBFD]/80 sm:text-lg">
              Midas Touch Optic Center delivers precision eye examinations,
              ophthalmology consultations, blue-light computer eyewear, designer
              prescription frames, and sun-adaptive Transitions lenses on
              Malingo Street, Molyko.
            </p>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#book"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C4933F] px-7 py-4 text-sm font-semibold text-[#101D2C] shadow-lg transition-all hover:bg-[#DFB76B]"
              >
                <Calendar className="h-4 w-4" />
                Book Eye Exam & Fitting
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Midas Touch Optic Center, I would like to book an eye exam or inquire about prescription eyewear."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-[#FAFBFD] backdrop-blur-sm transition-all hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                WhatsApp {OPTIC_INFO.whatsappDisplay}
              </a>
            </div>

            {/* Quick Verified Info Bar */}
            <div className="mt-12 grid gap-4 border-t border-white/15 pt-7 text-xs text-[#FAFBFD]/80 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C4933F]" />
                <div>
                  <p className="font-semibold text-[#FAFBFD]">
                    Tue–Fri: 9:00 AM – 6:00 PM
                  </p>
                  <p className="text-[#FAFBFD]/65">
                    Sat: 9:00 AM – 4:00 PM · Sun & Mon Closed
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Eye className="mt-0.5 h-4 w-4 shrink-0 text-[#C4933F]" />
                <div>
                  <p className="font-semibold text-[#FAFBFD]">
                    Exams from 10,000 XAF
                  </p>
                  <p className="text-[#FAFBFD]/65">
                    Blue-Light, Designer & Transitions Lenses
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C4933F]" />
                <div>
                  <p className="font-semibold text-[#FAFBFD]">
                    {OPTIC_INFO.whatsappDisplay}
                  </p>
                  <p className="text-[#FAFBFD]/65">
                    Alt: {OPTIC_INFO.altPhoneDisplay}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optical Care Pillars Strip */}
      <section className="border-b border-[#101D2C]/10 bg-[#FAFBFD] optical-grid-bg py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OPTICAL_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="rounded-2xl border border-[#101D2C]/10 bg-white/95 p-6 shadow-xs transition-transform duration-300 hover:-translate-y-0.5"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#16697A]">
                  {pillar.label}
                </p>
                <h2 className="font-editorial mt-2.5 text-2xl font-semibold text-[#101D2C]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#101D2C]/70">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Showcase, Services Catalog & Online Booking Scheduler */}
      <HomeInteractive />

      {/* Live Appointment & Eyewear Order Tracker */}
      <TrackerSection />

      {/* Hours, Directions & Online Inquiry Form */}
      <InquirySection />

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0B1520] text-[#FAFBFD]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-editorial text-2xl font-semibold tracking-wide text-[#FAFBFD]">
                Midas Touch Optic Center
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB76B]">
                Precision Eye Care & Designer Eyewear · Buea
              </p>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#FAFBFD]/65">
                {OPTIC_INFO.fullAddress}. Dedicated to clinical visual precision,
                authentic designer frames, and thoughtful optical aftercare in
                the South West Region.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFB76B]">
                Clinic Hours & Contacts
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#FAFBFD]/75">
                <li>Tue – Fri: 9:00 AM – 6:00 PM</li>
                <li>Saturday: 9:00 AM – 4:00 PM</li>
                <li>Sunday & Monday: Closed</li>
                <li className="pt-2 font-mono text-[#FAFBFD]">
                  WhatsApp: {OPTIC_INFO.whatsappDisplay}
                </li>
                <li className="font-mono text-[#FAFBFD]/75">
                  Alt Line: {OPTIC_INFO.altPhoneDisplay}
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFB76B]">
                Navigation
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#FAFBFD]/75">
                <li>
                  <a href="#services" className="hover:text-[#DFB76B]">
                    Services & XAF Fees
                  </a>
                </li>
                <li>
                  <a href="#book" className="hover:text-[#DFB76B]">
                    Book Eye Exam
                  </a>
                </li>
                <li>
                  <a href="#track" className="hover:text-[#DFB76B]">
                    Live Order Tracker
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#DFB76B]">
                    Directions & Inquiries
                  </a>
                </li>
                <li className="pt-2">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#DFB76B] hover:underline"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Optic Center Admin Portal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-[#FAFBFD]/50 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {OPTIC_INFO.name}. All rights
              reserved.
            </p>
            <p>Malingo Street, Molyko, Buea · Cameroon</p>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
