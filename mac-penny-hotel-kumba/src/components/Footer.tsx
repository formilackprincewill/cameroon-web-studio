import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import {
  buildWhatsAppGeneralUrl,
  formatXaf,
  HOTEL_INFO,
  ROOM_CATALOG,
} from "@/lib/rooms";

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-obsidian text-alabaster">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/50 bg-obsidian-soft text-gold">
                <span className="font-display text-base font-semibold tracking-wider">
                  MP
                </span>
              </div>
              <div>
                <p className="font-display text-lg font-semibold leading-tight text-alabaster">
                  {HOTEL_INFO.name}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  Kumba · South West Region
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-alabaster/70">
              {HOTEL_INFO.tagline}. Clean air-conditioned accommodation with
              guaranteed 24/7 backup generator electricity and warm Cameroonian
              hospitality.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-sm border border-gold/30 bg-obsidian-soft px-3 py-1.5 text-xs text-gold-light">
              <Clock className="h-3.5 w-3.5" />
              Reception Desk {HOTEL_INFO.receptionHours}
            </div>
          </div>

          {/* Room Rates Quick Reference */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
              Verified Nightly Rates
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ROOM_CATALOG.map((room) => (
                <li
                  key={room.id}
                  className="flex items-center justify-between border-b border-alabaster/10 pb-2 text-alabaster/80"
                >
                  <a
                    href="#rooms"
                    className="transition-colors hover:text-gold-light"
                  >
                    {room.name}
                  </a>
                  <span className="font-mono text-xs font-semibold text-gold-light">
                    {formatXaf(room.nightlyRateXaf)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
              Location &amp; Front Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-alabaster/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <span>
                  {HOTEL_INFO.address}{" "}
                  <span className="font-mono text-xs text-gold-light">
                    ({HOTEL_INFO.plusCode})
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-light" />
                <a
                  href={buildWhatsAppGeneralUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light"
                >
                  WhatsApp: {HOTEL_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                <div className="flex flex-col">
                  <a
                    href={HOTEL_INFO.phonePrimaryHref}
                    className="hover:text-gold-light"
                  >
                    {HOTEL_INFO.phonePrimaryDisplay}
                  </a>
                  <a
                    href={HOTEL_INFO.phoneSecondaryHref}
                    className="hover:text-gold-light"
                  >
                    {HOTEL_INFO.phoneSecondaryDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-light" />
                <a
                  href={`mailto:${HOTEL_INFO.email}`}
                  className="hover:text-gold-light"
                >
                  {HOTEL_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Admin Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-alabaster/10 pt-6 text-xs text-alabaster/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {HOTEL_INFO.name}, Kumba, Cameroon. All
            rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#reserve" className="hover:text-gold-light">
              Book a Room
            </a>
            <a href="#check-booking" className="hover:text-gold-light">
              Track Reservation
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-alabaster/70 hover:text-gold-light"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Front-Desk Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
