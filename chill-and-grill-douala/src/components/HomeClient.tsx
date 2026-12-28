"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  Sparkles,
  Wine,
  UtensilsCrossed,
  Star,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import MenuSection from "@/components/MenuSection";
import BookingSection from "@/components/BookingSection";
import TrackerSection from "@/components/TrackerSection";
import InquirySection from "@/components/InquirySection";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
  getMenuItemById,
} from "@/lib/catalog";

export default function HomeClient() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [bookingMode, setBookingMode] = useState<"reservation" | "order">(
    "reservation"
  );

  function handleAddItem(id: string) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function handleRemoveItem(id: string) {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  }

  function handleClearCart() {
    setCart({});
  }

  const cartCount = Object.values(cart).reduce((sum, q) => sum + q, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [id, q]) => {
    const item = getMenuItemById(id);
    return sum + (item ? item.priceXaf * q : 0);
  }, 0);

  function scrollToBooking(mode: "reservation" | "order") {
    setBookingMode(mode);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div id="top" className="min-h-screen bg-[#111111] text-[#FAF9F6]">
      <Navbar
        cartCount={cartCount}
        onOpenOrderTab={() => setBookingMode(cartCount > 0 ? "order" : "reservation")}
      />

      <main>
        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 -z-10">
            <img
              src="/images/hero.jpg"
              alt="Grillades au feu de bois et poissons braisés chez Chill and Grill Douala à Bonamoussadi"
              className="h-full w-full object-cover object-center scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/78 to-[#111111]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/40" />
          </div>

          <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8 lg:pb-32 lg:pt-32">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/35 bg-[#111111]/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#EAB308] backdrop-blur-sm">
                <Flame className="h-3.5 w-3.5 text-[#EA580C]" />
                Bonamoussadi · Douala · Ouvert 7j/7
              </div>

              <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.04] tracking-tight text-[#FAF9F6] sm:text-6xl lg:text-7xl">
                L&apos;art de la{" "}
                <span className="bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#EAB308] bg-clip-text text-transparent">
                  braise vive
                </span>{" "}
                &amp; des soirées lounge.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
                Poissons braisés au charbon de bois, brochettes soya, burgers
                fumés à la flamme et cocktails tropicaux glacés. Le rendez-vous
                incontournable des afterworks, dîners entre amis et célébrations
                à Bonamoussadi.
              </p>

              {/* Hero CTAs */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToBooking("reservation")}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#EA580C] px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C2410C] ember-glow"
                >
                  <UtensilsCrossed className="h-4 w-4" />
                  Réserver une Table
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToBooking("order")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF9F6]/25 bg-[#111111]/60 px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#FAF9F6] backdrop-blur-sm transition hover:border-[#EAB308] hover:text-[#EAB308]"
                >
                  Commander à Emporter
                </button>

                <a
                  href="#suivi"
                  className="inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-[#EAB308] underline-offset-4 hover:underline"
                >
                  Suivre ma commande
                </a>
              </div>

              {/* Trust Strip */}
              <div className="mt-14 grid max-w-2xl grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#EAB308]">
                      Quartier
                    </span>
                    <span className="text-sm text-[#FAF9F6]/90">
                      Bonamoussadi, Douala
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#EAB308]">
                      Horaires
                    </span>
                    <span className="text-sm text-[#FAF9F6]/90">
                      12h00 – 01h00 · 7j/7
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" />
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#EAB308]">
                      Ligne Directe
                    </span>
                    <a
                      href={buildWhatsAppLink("Bonjour Chill and Grill Douala !")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#FAF9F6]/90 hover:text-[#EAB308]"
                    >
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE MENU SECTION */}
        <MenuSection
          cart={cart}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onProceedToOrder={() => scrollToBooking("order")}
        />

        {/* TERRACE & LOUNGE AMBIANCE SECTION */}
        <section
          id="ambiance"
          className="relative overflow-hidden border-t border-white/10 bg-[#141210] py-20 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="relative lg:col-span-6">
                <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                  <img
                    src="/images/lounge.jpg"
                    alt="Terrasse afterwork et bar à cocktails Chill and Grill Douala"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#111111]/85 p-4 backdrop-blur-md">
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#EAB308]">
                        Happy Hour Afterwork
                      </span>
                      <span className="font-display text-base font-bold text-[#FAF9F6]">
                        Tous les jours · 17h30 à 20h30
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EA580C] px-3 py-1 text-xs font-bold text-white">
                      <Star className="h-3.5 w-3.5 fill-white" />
                      4,9 / 5
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/30 bg-[#EAB308]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAB308]">
                  <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                  L&apos;Expérience Chill &amp; Grill
                </div>
                <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#FAF9F6] sm:text-5xl">
                  Du parfum des braises à la fraîcheur des cocktails.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#FAF9F6]/70">
                  Pensé comme le refuge chaleureux de Bonamoussadi,{" "}
                  <strong className="text-[#FAF9F6]">{BUSINESS_NAME}</strong>{" "}
                  marie la générosité des grillades camerounaises au confort
                  d&apos;un cocktail lounge contemporain. Venez décompresser
                  après le bureau, célébrer un anniversaire ou savourer un bar
                  braisé sous les lumières de la terrasse.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: Flame,
                      title: "100% Charbon de Bois",
                      text: "Poissons frais du jour et viandes marinées saisies minute.",
                    },
                    {
                      icon: Wine,
                      title: "Mixologie Tropicale",
                      text: "Cocktails maison, bissap-gingembre et seaux de bières glacées.",
                    },
                    {
                      icon: UtensilsCrossed,
                      title: "Plateaux Conviviaux",
                      text: "Des formats Duo et Table Royale pensés pour le partage.",
                    },
                    {
                      icon: Sparkles,
                      title: "Terrasse & Carré VIP",
                      text: "Ambiance musicale soignée, écrans matchs et service attentif.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-white/10 bg-[#1B1816] p-5"
                      >
                        <Icon className="h-5 w-5 text-[#EA580C]" />
                        <h3 className="font-display mt-3 text-base font-bold text-[#FAF9F6]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#FAF9F6]/65">
                          {item.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOOKING & TAKEAWAY ORDER SECTION */}
        <BookingSection
          mode={bookingMode}
          onModeChange={setBookingMode}
          cart={cart}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        {/* LIVE ORDER / RESERVATION TRACKER */}
        <TrackerSection />

        {/* GROUP / AFTERWORK / PRIVATE PARTY INQUIRY */}
        <InquirySection />
      </main>

      {/* EDITORIAL FOOTER */}
      <footer className="border-t border-white/10 bg-[#0C0B0A] py-16 text-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#EA580C] to-[#9A3412] text-white">
                  <Flame className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-display block text-xl font-extrabold">
                    CHILL <span className="text-[#EA580C]">&amp;</span> GRILL
                    DOUALA
                  </span>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-[#EAB308]">
                    {BUSINESS_LOCATION}
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF9F6]/65">
                Grillades au feu de bois, poissons braisés, burgers fumés et
                terrasse lounge afterwork au cœur de Bonamoussadi, Douala.
              </p>
              <a
                href={buildWhatsAppLink("Bonjour Chill and Grill Douala !")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600/20 px-4 py-2 text-xs font-bold text-emerald-300 ring-1 ring-emerald-500/40 transition hover:bg-emerald-600 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp : {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#EAB308]">
                Navigation
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/70">
                <li>
                  <a href="#carte" className="hover:text-[#FAF9F6]">
                    La Carte &amp; Tarifs XAF
                  </a>
                </li>
                <li>
                  <a href="#ambiance" className="hover:text-[#FAF9F6]">
                    Terrasse &amp; Lounge
                  </a>
                </li>
                <li>
                  <a href="#reserver" className="hover:text-[#FAF9F6]">
                    Réserver / Emporter
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-[#FAF9F6]">
                    Suivi en direct
                  </a>
                </li>
                <li>
                  <a href="#groupes" className="hover:text-[#FAF9F6]">
                    Afterwork &amp; Anniversaires
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#EAB308]">
                Infos Pratiques
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#FAF9F6]/70">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>Bonamoussadi, Douala, Cameroun</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>
                    Lun – Dim : 12h00 – 01h00 (Happy Hour 17h30 – 20h30)
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>{BUSINESS_PHONE_DISPLAY}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#FAF9F6]/45 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits
              réservés.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[#FAF9F6]/55 transition hover:text-[#EAB308]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Portail Staff / Administration
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
