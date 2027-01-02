import {
  ArrowRight,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import BookingSection from "@/components/BookingSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import InquiriesSection from "@/components/InquiriesSection";
import LookupSection from "@/components/LookupSection";
import Navbar from "@/components/Navbar";
import { HOTEL_HIGHLIGHTS, HOTEL_INFO } from "@/lib/hotel-data";

const HIGHLIGHT_ICONS = [Sparkles, UtensilsCrossed, Wifi, MapPin] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1E293B]">
      <Navbar />

      <main>
        {/* Editorial Boutique Hotel Hero */}
        <section className="relative overflow-hidden bg-[#0D2620] text-[#FAF9F6]">
          <div className="absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Ndancy Hotel — Ebolowa, façade et ambiance d'accueil"
              className="h-full w-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D2620] via-[#0D2620]/85 to-[#0D2620]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D2620] via-transparent to-[#0D2620]/30" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pt-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/45 bg-[#0D2620]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#DFC394] backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                <span>Centre-Ville · Ebolowa, Région du Sud</span>
              </div>

              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
                L&apos;adresse contemporaine de votre séjour à{" "}
                <span className="italic text-[#DFC394]">Ebolowa</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/85 sm:text-lg">
                Au cœur de la capitale régionale du Sud-Cameroun, Ndancy Hotel conjugue
                confort climatisé, calme absolu, cuisine soignée et accueil attentif
                24h/24 pour vos déplacements professionnels, missions officielles et
                escapades en famille.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#reservation"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C59B5F] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0D2620] shadow-lg shadow-black/20 transition-all hover:bg-[#DFC394]"
                >
                  <span>Réserver en Direct</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#suivi"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF9F6] backdrop-blur-sm transition hover:border-[#C59B5F] hover:bg-white/10"
                >
                  Suivre ma réservation
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#FAF9F6]/75">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#C59B5F]" />
                  {HOTEL_INFO.hoursSummary}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
                  Check-in {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}
                </span>
              </div>
            </div>

            {/* 4 Key Hotel Highlights */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {HOTEL_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] ?? Sparkles;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/12 bg-[#0D2620]/75 p-5 backdrop-blur-md transition hover:border-[#C59B5F]/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C59B5F]/35 bg-[#C59B5F]/12 text-[#DFC394]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-display text-xl font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#FAF9F6]/75">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Rooms, Suites & Direct Booking Engine */}
        <BookingSection />

        {/* Live Reservation Tracker */}
        <LookupSection />

        {/* Seminars, Official Missions & Long Stays + Ebolowa Location */}
        <InquiriesSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
