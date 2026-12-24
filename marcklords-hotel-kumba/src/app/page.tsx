import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Lock,
  MapPin,
  MessageCircle,
  Music,
  Phone,
  Presentation,
  ShieldCheck,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import HotelExperience from "@/components/HotelExperience";
import { AMENITIES, HOTEL_INFO } from "@/lib/hotel-data";

function AmenityIcon({ type }: { type: (typeof AMENITIES)[number]["icon"] }) {
  const cls = "h-5 w-5 text-gold";
  switch (type) {
    case "elevator":
      return <Building2 className={cls} />;
    case "wifi":
      return <Wifi className={cls} />;
    case "music":
      return <Music className={cls} />;
    case "presentation":
      return <Presentation className={cls} />;
    case "utensils":
      return <UtensilsCrossed className={cls} />;
    case "shield":
      return <ShieldCheck className={cls} />;
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-alabaster text-espresso">
      {/* STICKY HEADER */}
      <header className="sticky top-0 z-40 border-b border-espresso/10 bg-alabaster/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-espresso text-gold font-display text-lg font-bold shadow-xs">
              M
            </div>
            <div>
              <span className="block font-display text-lg font-semibold leading-none tracking-tight text-espresso">
                Marcklords Hotel
              </span>
              <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-[0.18em] text-espresso/60">
                Sonac Street · Kumba
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-espresso/80 md:flex">
            <a href="#rooms" className="transition hover:text-burgundy">
              Rooms &amp; Suites
            </a>
            <a href="#cabaret" className="transition hover:text-burgundy">
              Cabaret &amp; Hall
            </a>
            <a href="#reserve" className="transition hover:text-burgundy">
              Reserve
            </a>
            <a href="#track" className="transition hover:text-burgundy">
              Track Booking
            </a>
            <a href="#location" className="transition hover:text-burgundy">
              Location
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-white px-3.5 py-2 text-xs font-semibold text-espresso transition hover:border-gold hover:text-burgundy"
            >
              <Lock className="h-3.5 w-3.5 text-gold" />
              <span>Hotel Portal</span>
            </Link>
            <a
              href="#reserve"
              className="hidden rounded-full bg-espresso px-4 py-2 text-xs font-semibold text-alabaster transition hover:bg-burgundy sm:inline-flex"
            >
              Book Now
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-espresso text-alabaster">
          <div className="absolute inset-0">
            <img
              src="/images/hero-marcklords.jpg"
              alt="Marcklords Hotel exterior and executive facade on Sonac Street, Kumba"
              className="h-full w-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/40" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-espresso/75 px-4 py-1.5 text-xs font-medium tracking-wide text-gold backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{HOTEL_INFO.tagline}</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-alabaster sm:text-6xl lg:text-7xl">
                Central Kumba&apos;s Landmark of Executive Hospitality
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-alabaster/85 sm:text-lg">
                Rising above Sonac Street opposite Ngassa Supermarket,{" "}
                <strong className="font-semibold text-alabaster">Marcklords Hotel</strong> blends
                multi-story elevator comfort, air-conditioned rooms &amp; royal suites, a full
                executive conference hall, and Kumba&apos;s celebrated Live-Band Cabaret Lounge.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#reserve"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-espresso shadow-lg transition hover:bg-gold-light"
                >
                  Reserve Room or Package
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={HOTEL_INFO.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-alabaster/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-alabaster backdrop-blur-sm transition hover:border-gold hover:text-gold"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  WhatsApp {HOTEL_INFO.phoneDisplay}
                </a>
              </div>

              <div className="mt-12 grid max-w-2xl grid-cols-2 gap-4 border-t border-alabaster/15 pt-8 sm:grid-cols-4">
                <div>
                  <p className="font-display text-2xl font-semibold text-gold">20,000</p>
                  <p className="mt-0.5 text-xs text-alabaster/70">XAF / Night From</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-gold">Lift</p>
                  <p className="mt-0.5 text-xs text-alabaster/70">Multi-Story Elevator</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-gold">Cabaret</p>
                  <p className="mt-0.5 text-xs text-alabaster/70">Live-Band VIP Lounge</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-gold">24/7</p>
                  <p className="mt-0.5 text-xs text-alabaster/70">Guarded Parking &amp; Desk</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CENTRAL AMENITIES STRIP */}
        <section className="border-b border-espresso/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {AMENITIES.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-espresso/10 bg-alabaster/60 p-5 transition hover:border-gold/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso">
                    <AmenityIcon type={item.icon} />
                  </div>
                  <div>
                    <h2 className="font-sans text-sm font-semibold text-espresso">{item.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-espresso/70">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE ROOMS, CABARET, RESERVATION ENGINE, TRACKER & LOCATION */}
        <HotelExperience />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-espresso/10 bg-espresso text-alabaster">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold text-espresso font-display text-base font-bold">
                  M
                </div>
                <span className="font-display text-xl font-semibold">Marcklords Hotel</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-alabaster/70">
                Also known as Mark Lords Hotel — Central Kumba&apos;s multi-story executive hotel
                with elevator access, conference hall, restaurant, and live-band Cabaret lounge.
              </p>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Location &amp; Reception
              </h3>
              <p className="mt-3 text-sm text-alabaster/80">{HOTEL_INFO.address}</p>
              <p className="mt-1 text-xs text-alabaster/60">{HOTEL_INFO.landmarks}</p>
              <a
                href={HOTEL_INFO.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline"
              >
                <Phone className="h-4 w-4" />
                {HOTEL_INFO.phoneDisplay}
              </a>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Quick Navigation
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-alabaster/75">
                <li>
                  <a href="#rooms" className="hover:text-gold">
                    Rooms &amp; Royal Suites
                  </a>
                </li>
                <li>
                  <a href="#cabaret" className="hover:text-gold">
                    Cabaret Lounge &amp; Conference Hall
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="hover:text-gold">
                    Direct Online Reservation
                  </a>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-gold">
                    Hotel Management Portal (/admin)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-alabaster/10 pt-6 text-xs text-alabaster/55 sm:flex-row">
            <p>© {new Date().getFullYear()} Marcklords Hotel, Sonac Street, Kumba, Cameroon.</p>
            <p>All rates quoted in Central African CFA Franc (XAF).</p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={HOTEL_INFO.whatsappBase}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Marcklords Hotel Reception on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white shadow-2xl transition hover:scale-105 hover:bg-emerald-800"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Desk</span>
      </a>
    </div>
  );
}
