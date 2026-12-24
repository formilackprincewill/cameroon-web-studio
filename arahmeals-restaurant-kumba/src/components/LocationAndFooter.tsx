import Link from "next/link";
import {
  ChefHat,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  Star,
  Truck,
} from "lucide-react";
import { BUSINESS_INFO, DELIVERY_ZONES, formatXaf } from "@/lib/menu";

export function LocationAndFooter() {
  return (
    <>
      <section
        id="contact"
        className="scroll-mt-20 border-t border-ivory-border bg-ivory py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Visit & Direct Contact */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
                <MapPin className="h-3.5 w-3.5" />
                Visit Us in Kumba
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-bold tracking-tight text-cocoa sm:text-4xl">
                Find Arahmeals at Bisec Junction
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-cocoa-muted sm:text-base">
                Dine in with family, pick up hot takeaway packs on your way
                along Buea Road, or call our kitchen desk directly for rapid
                dispatch anywhere in Kumba.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-ivory-border bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta-soft text-terracotta">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-cocoa">
                      Exact Restaurant Address
                    </h3>
                    <p className="mt-0.5 text-sm text-cocoa-muted">
                      {BUSINESS_INFO.addressLine1}
                    </p>
                    <p className="text-xs text-cocoa-muted">
                      {BUSINESS_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-2xl border border-emerald-manyu/25 bg-emerald-soft/60 p-4 transition-colors hover:bg-emerald-soft"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-manyu text-ivory">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-emerald-manyu">
                        WhatsApp Orders
                      </span>
                      <span className="mt-0.5 block text-sm font-bold text-cocoa">
                        {BUSINESS_INFO.whatsappDisplay}
                      </span>
                      <span className="text-xs text-cocoa-muted">
                        Fast delivery confirmation
                      </span>
                    </div>
                  </a>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex items-start gap-3 rounded-2xl border border-ivory-border bg-white p-4 transition-colors hover:border-terracotta/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta-soft text-terracotta">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-terracotta">
                        Direct Call Line
                      </span>
                      <span className="mt-0.5 block text-sm font-bold text-cocoa">
                        {BUSINESS_INFO.phoneDisplay}
                      </span>
                      <span className="text-xs text-cocoa-muted">
                        Dine-in &amp; catering desk
                      </span>
                    </div>
                  </a>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-ivory-border bg-white p-4 transition-colors hover:border-terracotta/40"
                  >
                    <Mail className="h-5 w-5 text-terracotta" />
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-cocoa-muted">
                        Email
                      </span>
                      <span className="text-sm font-semibold text-cocoa">
                        {BUSINESS_INFO.email}
                      </span>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 rounded-2xl border border-ivory-border bg-white p-4">
                    <Clock className="h-5 w-5 text-emerald-manyu" />
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-cocoa-muted">
                        Kitchen Hours
                      </span>
                      <span className="text-xs font-semibold text-cocoa">
                        {BUSINESS_INFO.hours}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Kumba Delivery Zone Fee Schedule & Social */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-ivory-border bg-white p-6 shadow-md sm:p-8">
                <div className="flex items-center justify-between gap-3 border-b border-ivory-border pb-4">
                  <div className="flex items-center gap-2.5">
                    <Truck className="h-5 w-5 text-terracotta" />
                    <h3 className="font-editorial text-xl font-bold text-cocoa">
                      Kumba Delivery Zones &amp; Fees
                    </h3>
                  </div>
                  <span className="rounded-full bg-amber-soft px-3 py-1 text-[11px] font-bold text-cocoa">
                    Transparent XAF Rates
                  </span>
                </div>

                <div className="mt-4 divide-y divide-ivory-border/80">
                  {DELIVERY_ZONES.map((zone) => (
                    <div
                      key={zone.id}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-cocoa">
                          {zone.label}
                        </p>
                        <p className="mt-0.5 text-xs text-cocoa-muted">
                          {zone.neighborhoods} · Est. {zone.eta}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                          zone.feeXaf === 0
                            ? "bg-emerald-soft text-emerald-manyu"
                            : "bg-ivory-deep text-cocoa"
                        }`}
                      >
                        {zone.feeXaf === 0 ? "FREE" : formatXaf(zone.feeXaf)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Social & Review Proof */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-cocoa p-5 text-ivory">
                  <div>
                    <div className="flex items-center gap-1.5 text-amber-plantain">
                      <Star className="h-4 w-4 fill-amber-plantain" />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        {BUSINESS_INFO.rating}★ Rated in Kumba · Since{" "}
                        {BUSINESS_INFO.established}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ivory/75">
                      Follow daily pot specials &amp; catering showcases on
                      Facebook &amp; Instagram:{" "}
                      <strong className="text-ivory">
                        {BUSINESS_INFO.socialHandle}
                      </strong>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-ivory">
                      <Instagram className="h-3.5 w-3.5 text-amber-plantain" />
                      {BUSINESS_INFO.socialHandle}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-ivory">
                      <Share2 className="h-3.5 w-3.5 text-amber-plantain" />
                      Facebook
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="bg-cocoa text-ivory/80">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-ivory/10 pb-8 md:flex-row md:items-center">
            <div>
              <span className="font-editorial text-2xl font-bold text-ivory">
                Arahmeals Restaurant
              </span>
              <p className="mt-1 text-xs text-ivory/65">
                {BUSINESS_INFO.addressLine1} · {BUSINESS_INFO.addressLine2}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
              <a href="#menu" className="hover:text-amber-plantain">
                Menu &amp; Order
              </a>
              <a href="#story" className="hover:text-amber-plantain">
                Manyu Story
              </a>
              <a href="#track" className="hover:text-amber-plantain">
                Track Order
              </a>
              <a href="#catering" className="hover:text-amber-plantain">
                Event Catering
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 px-3.5 py-1.5 text-ivory hover:border-amber-plantain hover:text-amber-plantain"
              >
                <ChefHat className="h-3.5 w-3.5" />
                Kitchen Portal
              </Link>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-ivory/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Arahmeals Restaurant, Kumba. Authentic
              Ejagham &amp; Bayangi Culinary Craft.
            </p>
            <p>
              WhatsApp: {BUSINESS_INFO.whatsappDisplay} · Call:{" "}
              {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Order Button */}
      <a
        href={`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
          "Hello Arahmeals Restaurant! I would like to place an order from Kumba."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order via WhatsApp on +237 6 79 88 07 05"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1E7F4B] px-4 py-3 text-xs font-bold text-white shadow-xl ring-2 ring-ivory/90 transition-transform hover:scale-105 hover:bg-[#17643B] sm:px-5 sm:text-sm"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>
    </>
  );
}
