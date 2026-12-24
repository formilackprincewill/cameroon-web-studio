"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Briefcase,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Copy,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Tv,
  Users,
  UtensilsCrossed,
  Wifi,
  Wind,
  Wine,
  X,
} from "lucide-react";
import {
  AIRPORT_TRANSFER_XAF,
  HOTEL_CONTACT,
  ROOM_TIERS,
  STATUS_LABELS,
  formatCurrencyPair,
  formatEur,
  formatXaf,
  getRoomById,
  type Currency,
  type Lang,
} from "@/lib/hotel-data";

interface BookingConfirmation {
  reference_code: string;
  whatsapp_url: string;
  booking: {
    reference_code: string;
    customer_name: string;
    customer_phone: string;
    room_id: string;
    room_name_fr: string;
    room_name_en: string;
    check_in: string;
    check_out: string;
    nights: number;
    guests: number;
    airport_transfer: boolean;
    flight_number: string | null;
    nightly_rate_xaf: number;
    transfer_fee_xaf: number;
    amount_xaf: number;
    amount_eur: number;
    status: string;
  };
}

interface LookupRecord {
  reference_code?: string;
  customer_name?: string;
  service_name?: string;
  scheduled_date?: string;
  amount_xaf?: number;
  status?: string;
  notes?: string | null;
  metadata?: {
    room_name_fr?: string;
    room_name_en?: string;
    check_in?: string;
    check_out?: string;
    nights?: number;
    guests?: number;
    airport_transfer?: boolean;
    flight_number?: string | null;
  } | null;
}

function getDefaultDates(): { checkIn: string; checkOut: string } {
  const now = new Date();
  const inDate = new Date(now);
  inDate.setDate(inDate.getDate() + 1);
  const outDate = new Date(inDate);
  outDate.setDate(outDate.getDate() + 2);
  return {
    checkIn: inDate.toISOString().slice(0, 10),
    checkOut: outDate.toISOString().slice(0, 10),
  };
}

function calculateNights(checkIn: string, checkOut: string): number {
  const s = new Date(`${checkIn}T00:00:00Z`).getTime();
  const e = new Date(`${checkOut}T00:00:00Z`).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e <= s) return 1;
  return Math.max(1, Math.round((e - s) / (1000 * 60 * 60 * 24)));
}

export default function HotelExperience() {
  const [lang, setLang] = useState<Lang>("fr");
  const [currency, setCurrency] = useState<Currency>("XAF");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const defaultDates = useMemo(() => getDefaultDates(), []);

  // Direct booking form state
  const [roomId, setRoomId] = useState<string>("deluxe-king");
  const [checkIn, setCheckIn] = useState<string>(defaultDates.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaultDates.checkOut);
  const [guests, setGuests] = useState<number>(2);
  const [airportTransfer, setAirportTransfer] = useState<boolean>(false);
  const [flightNumber, setFlightNumber] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");
  const [bookingSubmitting, setBookingSubmitting] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Reservation lookup state
  const [lookupCode, setLookupCode] = useState<string>("");
  const [lookupLoading, setLookupLoading] = useState<boolean>(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupRecord | null>(null);

  // Corporate inquiry form state
  const [inqName, setInqName] = useState<string>("");
  const [inqPhone, setInqPhone] = useState<string>("");
  const [inqEmail, setInqEmail] = useState<string>("");
  const [inqCompany, setInqCompany] = useState<string>("");
  const [inqType, setInqType] = useState<
    "corporate" | "group" | "long_stay" | "airport" | "general"
  >("corporate");
  const [inqMessage, setInqMessage] = useState<string>("");
  const [inqSubmitting, setInqSubmitting] = useState<boolean>(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<boolean>(false);

  const selectedRoom = getRoomById(roomId) ?? ROOM_TIERS[2];
  const nights = calculateNights(checkIn, checkOut);
  const roomSubtotalXaf = selectedRoom.priceXaf * nights;
  const transferFeeXaf = airportTransfer ? AIRPORT_TRANSFER_XAF : 0;
  const totalXaf = roomSubtotalXaf + transferFeeXaf;
  const totalFormatted = formatCurrencyPair(totalXaf, currency, lang);

  const isFr = lang === "fr";

  const handleSelectRoom = (id: string) => {
    setRoomId(id);
    setConfirmation(null);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);
    setBookingSubmitting(true);

    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          room_id: roomId,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          airport_transfer: airportTransfer,
          flight_number: airportTransfer ? flightNumber : "",
          special_requests: specialRequests,
          lang,
          currency,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setBookingError(
          json.error ??
            (isFr
              ? "Impossible de finaliser la réservation."
              : "Unable to complete your reservation.")
        );
        return;
      }
      setConfirmation(json as BookingConfirmation);
    } catch {
      setBookingError(
        isFr
          ? "Erreur de connexion. Veuillez réessayer ou contacter la réception."
          : "Network error. Please retry or message our 24/7 reception."
      );
    } finally {
      setBookingSubmitting(false);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const runLookup = async (codeToSearch: string) => {
    const trimmed = codeToSearch.trim().toUpperCase();
    if (!trimmed) return;
    setLookupCode(trimmed);
    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await fetch(
        `/api/records/lookup?code=${encodeURIComponent(trimmed)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setLookupError(
          json.error ??
            (isFr
              ? `Aucune réservation trouvée pour ${trimmed}.`
              : `No reservation found for ${trimmed}.`)
        );
        return;
      }
      setLookupResult(json.record as LookupRecord);
    } catch {
      setLookupError(
        isFr
          ? "Erreur réseau lors de la vérification."
          : "Network error while checking reservation."
      );
    } finally {
      setLookupLoading(false);
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInqError(null);
    setInqSuccess(false);
    setInqSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: inqName,
          sender_phone: inqPhone,
          sender_email: inqEmail,
          company_name: inqCompany,
          inquiry_type: inqType,
          message: inqMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setInqError(
          json.error ??
            (isFr
              ? "Impossible d'envoyer votre demande."
              : "Unable to send your inquiry.")
        );
        return;
      }
      setInqSuccess(true);
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqCompany("");
      setInqMessage("");
    } catch {
      setInqError(
        isFr ? "Erreur réseau. Veuillez réessayer." : "Network error. Please retry."
      );
    } finally {
      setInqSubmitting(false);
    }
  };

  const amenities = [
    {
      icon: Plane,
      titleFr: "À quelques minutes de DLA",
      titleEn: "Minutes from DLA Airport",
      descFr: "Accès fluide depuis l'Aéroport International de Douala, navette privée sur demande.",
      descEn: "Effortless access from Douala International Airport, private transfer on request.",
    },
    {
      icon: Wind,
      titleFr: "Chambres Climatisées",
      titleEn: "Air-Conditioned Rooms",
      descFr: "Climatisation individuelle silencieuse, TV écran plat, bureau et minibar.",
      descEn: "Quiet individual AC, flat-screen TV, executive work desk, and stocked minibar.",
    },
    {
      icon: Wifi,
      titleFr: "Wi-Fi Haut Débit Gratuit",
      titleEn: "Free High-Speed Wi-Fi",
      descFr: "Connexion fiable dans chaque chambre, au restaurant et sur la terrasse.",
      descEn: "Reliable connectivity across all rooms, the restaurant, and the terrace.",
    },
    {
      icon: UtensilsCrossed,
      titleFr: "Restaurant sur Place",
      titleEn: "On-Site Restaurant",
      descFr: "Petit-déjeuner continental, américain ou à la carte, déjeuners et dîners.",
      descEn: "Continental, American, or à la carte breakfast, business lunches, and dinner.",
    },
    {
      icon: Wine,
      titleFr: "Bar Cocktail & Terrasse",
      titleEn: "Cocktail Bar & Terrace",
      descFr: "Terrasse extérieure ombragée au calme de la Rue Koloko à Bonapriso.",
      descEn: "Shaded outdoor terrace in the peaceful elegance of Rue Koloko, Bonapriso.",
    },
    {
      icon: Clock,
      titleFr: "Réception 24h/24 · 7j/7",
      titleEn: "24/7 Front Desk",
      descFr: "Arrivées tardives de vols internationaux accueillies avec attention jour et nuit.",
      descEn: "Late international flight arrivals welcomed warmly around the clock.",
    },
  ];

  const lowestRate = formatCurrencyPair(30000, currency, lang);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#141D29]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-[#BA9146]/20 bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#BA9146]/50 bg-[#141D29] text-[#D7B676] shadow-sm transition-transform group-hover:scale-105">
              <span className="font-editorial text-lg font-semibold tracking-wider">
                LP
              </span>
            </div>
            <div>
              <div className="font-editorial text-lg font-semibold leading-none tracking-wide text-[#141D29] sm:text-xl">
                LA PRINCIPAUTÉ
              </div>
              <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#BA9146]">
                Bonapriso · Douala
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-[#141D29]/80 lg:flex">
            <a
              href="#chambres"
              className="transition-colors hover:text-[#BA9146]"
            >
              {isFr ? "Chambres & Suites" : "Rooms & Suites"}
            </a>
            <a
              href="#restaurant"
              className="transition-colors hover:text-[#BA9146]"
            >
              {isFr ? "Table & Terrasse" : "Dining & Terrace"}
            </a>
            <a
              href="#reserver"
              className="transition-colors hover:text-[#BA9146]"
            >
              {isFr ? "Réserver" : "Book Direct"}
            </a>
            <a href="#suivi" className="transition-colors hover:text-[#BA9146]">
              {isFr ? "Suivi" : "Track Stay"}
            </a>
            <a href="#acces" className="transition-colors hover:text-[#BA9146]">
              {isFr ? "Accès & Corporate" : "Location & Corporate"}
            </a>
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Toggle */}
            <div
              className="flex items-center rounded-full border border-[#141D29]/15 bg-[#EFEAE0] p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  lang === "fr"
                    ? "bg-[#141D29] text-[#FAF8F4] shadow-xs"
                    : "text-[#141D29]/70 hover:text-[#141D29]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  lang === "en"
                    ? "bg-[#141D29] text-[#FAF8F4] shadow-xs"
                    : "text-[#141D29]/70 hover:text-[#141D29]"
                }`}
              >
                EN
              </button>
            </div>

            {/* Currency Toggle */}
            <div
              className="flex items-center rounded-full border border-[#141D29]/15 bg-[#EFEAE0] p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Currency"
            >
              <button
                type="button"
                onClick={() => setCurrency("XAF")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  currency === "XAF"
                    ? "bg-[#BA9146] text-white shadow-xs"
                    : "text-[#141D29]/70 hover:text-[#141D29]"
                }`}
              >
                XAF
              </button>
              <button
                type="button"
                onClick={() => setCurrency("EUR")}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  currency === "EUR"
                    ? "bg-[#BA9146] text-white shadow-xs"
                    : "text-[#141D29]/70 hover:text-[#141D29]"
                }`}
              >
                EUR
              </button>
            </div>

            <Link
              href="/admin"
              className="hidden rounded-full border border-[#141D29]/15 px-3 py-1.5 text-xs font-semibold text-[#141D29]/75 transition-colors hover:border-[#BA9146] hover:text-[#141D29] sm:inline-flex"
            >
              {isFr ? "Réception" : "Admin"}
            </Link>

            <a
              href="#reserver"
              className="hidden items-center gap-1.5 rounded-full bg-[#141D29] px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF8F4] transition-all hover:bg-[#1F2C3D] md:inline-flex"
            >
              <span>{isFr ? "Réserver" : "Book Now"}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#D7B676]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#141D29]/15 text-[#141D29] lg:hidden"
              aria-label="Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#BA9146]/20 bg-[#FAF8F4] px-6 py-5 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="#chambres"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#141D29]"
              >
                {isFr ? "Chambres & Suites" : "Rooms & Suites"}
              </a>
              <a
                href="#restaurant"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#141D29]"
              >
                {isFr ? "Table & Terrasse" : "Dining & Terrace"}
              </a>
              <a
                href="#reserver"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#141D29]"
              >
                {isFr ? "Réserver en Direct" : "Book Direct"}
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#141D29]"
              >
                {isFr ? "Suivi de Réservation" : "Track Reservation"}
              </a>
              <a
                href="#acces"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#141D29]"
              >
                {isFr ? "Accès & Corporate" : "Location & Corporate"}
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full border border-[#141D29]/20 py-2 text-xs font-semibold text-[#141D29]"
              >
                {isFr ? "Portail Réception (/admin)" : "Reception Portal (/admin)"}
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#141D29]">
        <div className="absolute inset-0">
          <img
            src="/images/hero-principaute.jpg"
            alt="Hôtel La Principauté Bonapriso Douala"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141D29]/95 via-[#141D29]/75 to-[#141D29]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141D29] via-transparent to-[#141D29]/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8 lg:pt-32">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#BA9146]/45 bg-[#141D29]/75 px-4 py-1.5 text-xs font-medium tracking-wide text-[#EFEAE0] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#D7B676]" />
              <span>
                {isFr
                  ? "Rue Koloko, Bonapriso · À quelques minutes de l'Aéroport de Douala (DLA)"
                  : "Rue Koloko, Bonapriso · Minutes from Douala International Airport (DLA)"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#BA9146]/25 px-2 py-0.5 text-[#F4DDA8]">
                <Star className="h-3 w-3 fill-[#D7B676] text-[#D7B676]" />
                {HOTEL_CONTACT.rating}★
              </span>
            </div>

            <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.06] tracking-tight text-[#FAF8F4] sm:text-6xl lg:text-[4.25rem]">
              {isFr ? (
                <>
                  L&apos;adresse intime de{" "}
                  <span className="italic text-[#D7B676]">Bonapriso</span>, au
                  rythme de Douala.
                </>
              ) : (
                <>
                  Bonapriso&apos;s intimate{" "}
                  <span className="italic text-[#D7B676]">boutique refuge</span>,
                  minutes from DLA.
                </>
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#EFEAE0]/85 sm:text-lg">
              {isFr
                ? "Un hôtel boutique à taille humaine sur la Rue Koloko : chambres climatisées, restaurant raffiné, bar cocktail, terrasse ombragée et réception 24h/24 pour vos voyages d'affaires ou escales à Douala."
                : "An intimate boutique hotel on Rue Koloko featuring air-conditioned rooms, on-site dining, cocktail bar, shaded terrace, and 24/7 reception—designed for seamless business trips and Douala stopovers."}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#reserver"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#BA9146] px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-[#BA9146]/25 transition-all hover:bg-[#a67e37]"
              >
                <span>
                  {isFr ? "Réserver en Direct" : "Book Direct Now"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={HOTEL_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#EFEAE0]/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#FAF8F4] backdrop-blur-sm transition-all hover:border-[#D7B676] hover:bg-white/15"
              >
                <MessageCircle className="h-4 w-4 text-[#D7B676]" />
                <span>
                  {isFr
                    ? `WhatsApp Réception (${HOTEL_CONTACT.whatsappDisplay})`
                    : `Reception WhatsApp (${HOTEL_CONTACT.whatsappDisplay})`}
                </span>
              </a>
            </div>
          </div>

          {/* Floating Hospitality Highlights Bar */}
          <div className="mt-14 grid grid-cols-1 gap-4 rounded-2xl border border-[#BA9146]/25 bg-[#141D29]/85 p-5 backdrop-blur-md sm:grid-cols-3 lg:mt-16">
            <div className="flex items-center gap-3.5 border-b border-white/10 pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#BA9146]/15 text-[#D7B676]">
                <BedDouble className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#EFEAE0]/60">
                  {isFr ? "Tarif Direct Dès" : "Direct Rates From"}
                </div>
                <div className="mt-0.5 text-lg font-semibold text-[#FAF8F4]">
                  {lowestRate.primary}{" "}
                  <span className="text-xs font-normal text-[#D7B676]">
                    ({lowestRate.secondary}) / {isFr ? "nuit" : "night"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 border-b border-white/10 pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#BA9146]/15 text-[#D7B676]">
                <Plane className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#EFEAE0]/60">
                  {isFr ? "Proximité Aéroport" : "Airport Proximity"}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[#FAF8F4]">
                  {isFr
                    ? "À quelques minutes de DLA · Navette sur demande"
                    : "Minutes from DLA · Private transfer on request"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#BA9146]/15 text-[#D7B676]">
                <Star className="h-5 w-5 fill-[#D7B676]/30" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#EFEAE0]/60">
                  {isFr ? "Appréciation Clients" : "Guest Reputation"}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-[#FAF8F4]">
                  {isFr
                    ? "3.9 ★ · Des centaines d'avis Google vérifiés"
                    : "3.9 ★ · Hundreds of verified Google reviews"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Booking Guarantee Banner */}
      <section className="border-y border-[#BA9146]/30 bg-[#1B2636] text-[#FAF8F4]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#BA9146]/20 text-[#D7B676]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="font-editorial text-xl font-semibold tracking-wide text-[#FAF8F4] sm:text-2xl">
                {isFr
                  ? "Réservez en Direct — Meilleur Tarif Garanti sans Frais d'Intermédiaire"
                  : "Book Direct — Best Rate Guaranteed, Zero Intermediary Fees"}
              </p>
              <p className="text-xs text-[#EFEAE0]/75 sm:text-sm">
                {isFr
                  ? "Confirmation instantanée par la réception · Aucun surcoût de plateforme · Facturation XAF ou EUR transparente"
                  : "Instant front-desk confirmation · Zero OTA markups · Transparent XAF or EUR pricing"}
              </p>
            </div>
          </div>
          <a
            href="#reserver"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D7B676]/60 bg-[#BA9146]/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4DDA8] transition-colors hover:bg-[#BA9146] hover:text-white"
          >
            <span>{isFr ? "Vérifier un Séjour" : "Reserve Direct"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Boutique Amenities Strip */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BA9146]">
              {isFr ? "L'Art de Recevoir à Bonapriso" : "Bonapriso Hospitality"}
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#141D29] sm:text-4xl">
              {isFr
                ? "Tout le confort essentiel, sans artifice."
                : "Every essential comfort, effortlessly delivered."}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5F6875]">
            {isFr
              ? "Que vous arriviez par un vol tardif à Douala ou que vous séjourniez pour vos rendez-vous à Bonapriso et Akwa, notre équipe veille à chaque détail."
              : "Whether arriving on a late Douala flight or hosting meetings across Bonapriso and Akwa, our reception team attends to every detail."}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.titleFr}
                className="group rounded-2xl border border-[#141D29]/10 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#BA9146]/45 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFEAE0] text-[#141D29] transition-colors group-hover:bg-[#141D29] group-hover:text-[#D7B676]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#141D29]">
                  {isFr ? item.titleFr : item.titleEn}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F6875]">
                  {isFr ? item.descFr : item.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4 Room Tiers Showcase */}
      <section
        id="chambres"
        className="border-y border-[#141D29]/10 bg-[#EFEAE0]/55 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BA9146]">
                {isFr ? "Nos Chambres & Suites" : "Rooms & Suites"}
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#141D29] sm:text-5xl">
                {isFr
                  ? "Quatre catégories, tarifs directs garantis."
                  : "Four refined tiers, direct rates guaranteed."}
              </h2>
            </div>
            <div className="rounded-full border border-[#BA9146]/35 bg-white px-4 py-2 text-xs font-medium text-[#141D29]">
              {isFr
                ? "Taux officiel fixe : 1 EUR = 655,957 XAF"
                : "Official fixed parity: 1 EUR = 655.957 XAF"}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {ROOM_TIERS.map((room) => {
              const price = formatCurrencyPair(room.priceXaf, currency, lang);
              const isSelected = roomId === room.id;

              return (
                <article
                  key={room.id}
                  className={`group overflow-hidden rounded-3xl border bg-white transition-all hover:shadow-xl ${
                    isSelected
                      ? "border-[#BA9146] ring-2 ring-[#BA9146]/20"
                      : "border-[#141D29]/10"
                  }`}
                >
                  <div className="relative h-64 overflow-hidden bg-[#141D29] sm:h-72">
                    <img
                      src={room.image}
                      alt={isFr ? room.nameFr : room.nameEn}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141D29]/80 via-[#141D29]/15 to-transparent" />

                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#141D29]/85 px-3 py-1 text-xs font-medium text-[#FAF8F4] backdrop-blur-sm">
                        {room.size}
                      </span>
                      {(room.badgeFr || room.badgeEn) && (
                        <span className="rounded-full bg-[#BA9146] px-3 py-1 text-xs font-semibold text-white shadow-sm">
                          {isFr ? room.badgeFr : room.badgeEn}
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#D7B676]">
                          {isFr ? room.subtitleFr : room.subtitleEn}
                        </p>
                        <h3 className="font-editorial mt-1 text-2xl font-semibold text-white sm:text-3xl">
                          {isFr ? room.nameFr : room.nameEn}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#141D29]/10 pb-5">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6875]">
                          {isFr ? "Tarif Direct / Nuit" : "Direct Nightly Rate"}
                        </div>
                        <div className="mt-1 flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-[#141D29]">
                            {price.primary}
                          </span>
                          <span className="text-sm font-medium text-[#BA9146]">
                            ({price.secondary})
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-[#5F6875]">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] px-3 py-1.5 font-medium text-[#141D29]">
                          <Users className="h-3.5 w-3.5 text-[#BA9146]" />
                          {isFr
                            ? `Jusqu'à ${room.maxGuests} pers.`
                            : `Up to ${room.maxGuests} guest${room.maxGuests > 1 ? "s" : ""}`}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] px-3 py-1.5 font-medium text-[#141D29]">
                          <BedDouble className="h-3.5 w-3.5 text-[#BA9146]" />
                          {isFr ? room.bedFr : room.bedEn}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#5F6875]">
                      {isFr ? room.descriptionFr : room.descriptionEn}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {(isFr ? room.highlightsFr : room.highlightsEn).map(
                        (feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2 text-xs font-medium text-[#141D29]/85"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#BA9146]" />
                            <span>{feat}</span>
                          </li>
                        )
                      )}
                    </ul>

                    <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-3 text-[#5F6875]">
                        <Wifi className="h-4 w-4" aria-label="Wi-Fi" />
                        <Wind className="h-4 w-4" aria-label="AC" />
                        <Tv className="h-4 w-4" aria-label="TV" />
                        <Coffee className="h-4 w-4" aria-label="Minibar" />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room.id)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#141D29] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FAF8F4] transition-all hover:bg-[#BA9146]"
                      >
                        <span>
                          {isFr
                            ? "Sélectionner & Réserver"
                            : "Select & Book Direct"}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Restaurant & Terrace Lounge Section */}
      <section
        id="restaurant"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#BA9146]/25 bg-[#141D29] shadow-xl">
              <img
                src="/images/terrace-suite.jpg"
                alt={
                  isFr
                    ? "Terrasse ombragée et restaurant Hôtel La Principauté Bonapriso"
                    : "Shaded terrace and dining at Hôtel La Principauté Bonapriso"
                }
                className="h-[380px] w-full object-cover sm:h-[460px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141D29]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/15 bg-[#141D29]/80 p-4 text-[#FAF8F4] backdrop-blur-md">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.16em] text-[#D7B676]">
                    {isFr
                      ? "Table & Bar Cocktail · Bonapriso"
                      : "Restaurant & Cocktail Bar · Bonapriso"}
                  </span>
                  <span className="text-[#EFEAE0]/80">06:30 – 23:00</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EFEAE0]/85">
                  {isFr
                    ? "Petit-déjeuner dès l'aube avant votre vol, déjeuners d'affaires au calme et cocktails en soirée sur la terrasse ombragée."
                    : "Early breakfast before your flight, quiet business lunches, and evening cocktails on our shaded outdoor terrace."}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BA9146]">
              {isFr ? "Gastronomie & Détente" : "Dining & Terrace Lounge"}
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold leading-tight text-[#141D29] sm:text-5xl">
              {isFr
                ? "La Table de La Principauté & sa Terrasse Ombragée"
                : "La Principauté Dining Room & Shaded Terrace"}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#5F6875] sm:text-base">
              {isFr
                ? "Notre restaurant sur place vous accueille du matin au soir avec une cuisine soignée mêlant classiques internationaux et saveurs camerounaises, prolongée par un bar cocktail convivial et une terrasse verdoyante à l'abri de l'agitation."
                : "Our on-site restaurant welcomes you from dawn to late evening with refined international classics and Cameroonian flavors, complemented by a convivial cocktail bar and a serene shaded outdoor terrace."}
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-2xl border border-[#141D29]/10 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEAE0] text-[#BA9146]">
                  <Coffee className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#141D29]">
                    {isFr
                      ? "Petits-Déjeuners Continental, Américain & À la Carte"
                      : "Continental, American & À la Carte Breakfast"}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5F6875]">
                    {isFr
                      ? "Viennoiseries fraîches, jus pressés, œufs préparés à la minute et café chaud avant vos rendez-vous ou vols matinaux."
                      : "Fresh pastries, pressed juices, made-to-order eggs, and hot coffee before morning meetings or departures."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#141D29]/10 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEAE0] text-[#BA9146]">
                  <UtensilsCrossed className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#141D29]">
                    {isFr
                      ? "Déjeuners d'Affaires & Dîners à la Carte"
                      : "Business Lunches & Evening Dining"}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5F6875]">
                    {isFr
                      ? "Service attentif et discret dans la salle climatisée ou en extérieur sur la terrasse de la Rue Koloko."
                      : "Attentive, discreet service in our air-conditioned dining room or al fresco on the Rue Koloko terrace."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#141D29]/10 bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFEAE0] text-[#BA9146]">
                  <Wine className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#141D29]">
                    {isFr
                      ? "Bar Cocktail & Terrasse Extérieure Ombragée"
                      : "Cocktail Bar & Shaded Outdoor Terrace"}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5F6875]">
                    {isFr
                      ? "Un cadre élégant pour un apéritif entre collègues ou un dernier verre au calme après votre vol."
                      : "An elegant setting for post-meeting drinks with colleagues or a relaxing nightcap after landing."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Direct Reservation Engine */}
      <section
        id="reserver"
        className="border-y border-[#BA9146]/25 bg-[#141D29] py-16 text-[#FAF8F4] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D7B676]">
              {isFr ? "Réservation Directe Officielle" : "Official Direct Booking"}
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-5xl">
              {isFr
                ? "Réservez votre séjour à Bonapriso en 60 secondes."
                : "Reserve your Bonapriso stay in 60 seconds."}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#EFEAE0]/75">
              {isFr
                ? "Tarifs officiels de l'hôtel sans commission d'intermédiaire. Recevez immédiatement votre référence HLP-2026 et confirmez en 1 clic sur WhatsApp."
                : "Official hotel rates with zero third-party commissions. Receive your instant HLP-2026 reference and confirm in 1 click via WhatsApp."}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Booking Form or Confirmation */}
            <div className="lg:col-span-7">
              {confirmation ? (
                <div className="rounded-3xl border border-[#BA9146]/45 bg-[#FAF8F4] p-7 text-[#141D29] shadow-2xl sm:p-9">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                        {isFr
                          ? "Demande de Réservation Enregistrée"
                          : "Direct Reservation Recorded"}
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold text-[#141D29] sm:text-3xl">
                        {isFr
                          ? `Merci, ${confirmation.booking.customer_name}`
                          : `Thank you, ${confirmation.booking.customer_name}`}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#BA9146]/35 bg-[#EFEAE0] p-4">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6875]">
                        {isFr
                          ? "Code de Référence Officiel"
                          : "Official Reference Code"}
                      </div>
                      <div className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#141D29]">
                        {confirmation.reference_code}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(confirmation.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#141D29]/20 bg-white px-4 py-2 text-xs font-semibold text-[#141D29] transition-colors hover:border-[#BA9146]"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{isFr ? "Copié" : "Copied"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{isFr ? "Copier le code" : "Copy code"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-3.5">
                      <dt className="text-xs text-[#5F6875]">
                        {isFr ? "Chambre" : "Room Category"}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#141D29]">
                        {isFr
                          ? confirmation.booking.room_name_fr
                          : confirmation.booking.room_name_en}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5">
                      <dt className="text-xs text-[#5F6875]">
                        {isFr ? "Dates du Séjour" : "Stay Dates"}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#141D29]">
                        {confirmation.booking.check_in} →{" "}
                        {confirmation.booking.check_out} (
                        {confirmation.booking.nights}{" "}
                        {isFr ? "nuit(s)" : "night(s)"})
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5">
                      <dt className="text-xs text-[#5F6875]">
                        {isFr ? "Transfert Aéroport DLA" : "DLA Airport Transfer"}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#141D29]">
                        {confirmation.booking.airport_transfer
                          ? isFr
                            ? `Oui${confirmation.booking.flight_number ? ` (Vol ${confirmation.booking.flight_number})` : ""}`
                            : `Yes${confirmation.booking.flight_number ? ` (Flight ${confirmation.booking.flight_number})` : ""}`
                          : isFr
                            ? "Non demandé"
                            : "Not requested"}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5">
                      <dt className="text-xs text-[#5F6875]">
                        {isFr ? "Total Direct Garanti" : "Guaranteed Direct Total"}
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#141D29]">
                        {formatXaf(confirmation.booking.amount_xaf, lang)}{" "}
                        <span className="font-medium text-[#BA9146]">
                          (~{formatEur(confirmation.booking.amount_xaf)})
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1C8C4E] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#167340]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>
                        {isFr
                          ? "Confirmer en 1 clic sur WhatsApp"
                          : "1-Click WhatsApp Confirmation"}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmation(null);
                        setCustomerName("");
                        setCustomerPhone("");
                        setCustomerEmail("");
                        setFlightNumber("");
                        setSpecialRequests("");
                      }}
                      className="rounded-full border border-[#141D29]/20 px-5 py-3.5 text-xs font-semibold text-[#141D29] hover:border-[#BA9146]"
                    >
                      {isFr ? "Nouvelle réservation" : "Book another stay"}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleBookingSubmit}
                  className="rounded-3xl border border-white/10 bg-[#FAF8F4] p-6 text-[#141D29] shadow-2xl sm:p-8"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6875]">
                        {isFr ? "Catégorie de Chambre" : "Room Category"}
                      </label>
                      <select
                        value={roomId}
                        onChange={(e) => setRoomId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-white px-4 py-3 text-sm font-medium text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                      >
                        {ROOM_TIERS.map((r) => {
                          const pair = formatCurrencyPair(
                            r.priceXaf,
                            currency,
                            lang
                          );
                          return (
                            <option key={r.id} value={r.id}>
                              {isFr ? r.nameFr : r.nameEn} — {pair.primary} (
                              {pair.secondary}) / {isFr ? "nuit" : "night"}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6875]">
                        {isFr ? "Date d'arrivée" : "Check-in Date"}
                      </label>
                      <input
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-white px-4 py-3 text-sm text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6875]">
                        {isFr ? "Date de départ" : "Check-out Date"}
                      </label>
                      <input
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-white px-4 py-3 text-sm text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6875]">
                        {isFr ? "Nom Complet *" : "Full Name *"}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={isFr ? "Ex: Jean-Marc Mbarga" : "e.g. Sarah Ndiaye"}
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-white px-4 py-3 text-sm text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6875]">
                        {isFr ? "Téléphone / WhatsApp *" : "Phone / WhatsApp *"}
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-white px-4 py-3 text-sm text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6875]">
                        {isFr ? "E-mail (Optionnel)" : "Email (Optional)"}
                      </label>
                      <input
                        type="email"
                        placeholder="vous@entreprise.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-white px-4 py-3 text-sm text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6875]">
                        {isFr ? "Voyageurs" : "Guests"}
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-white px-4 py-3 text-sm text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                      >
                        {[1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n}{" "}
                            {isFr
                              ? n > 1
                                ? "voyageurs"
                                : "voyageur"
                              : n > 1
                                ? "guests"
                                : "guest"}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Optional Douala Airport Transfer Toggle */}
                    <div className="sm:col-span-2">
                      <div
                        className={`rounded-2xl border p-4 transition-colors ${
                          airportTransfer
                            ? "border-[#BA9146] bg-[#EFEAE0]"
                            : "border-[#141D29]/15 bg-white"
                        }`}
                      >
                        <label className="flex cursor-pointer items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#141D29] text-[#D7B676]">
                              <Plane className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-[#141D29]">
                                {isFr
                                  ? "Ajouter la Navette Aéroport de Douala (DLA)"
                                  : "Add Douala International Airport (DLA) Transfer"}
                              </div>
                              <p className="mt-0.5 text-xs text-[#5F6875]">
                                {isFr
                                  ? `Accueil personnalisé avec pancarte à votre arrivée · +${formatXaf(AIRPORT_TRANSFER_XAF, lang)} (~${formatEur(AIRPORT_TRANSFER_XAF)})`
                                  : `Private meet-and-greet pickup at DLA arrivals · +${formatXaf(AIRPORT_TRANSFER_XAF, lang)} (~${formatEur(AIRPORT_TRANSFER_XAF)})`}
                              </p>
                            </div>
                          </div>
                          <input
                            type="checkbox"
                            checked={airportTransfer}
                            onChange={(e) => setAirportTransfer(e.target.checked)}
                            className="mt-1 h-5 w-5 rounded border-[#141D29]/30 accent-[#BA9146]"
                          />
                        </label>

                        {airportTransfer && (
                          <div className="mt-3.5 border-t border-[#BA9146]/25 pt-3.5">
                            <label className="block text-xs font-semibold text-[#141D29]">
                              {isFr
                                ? "Numéro de vol & heure d'arrivée estimée (optionnel)"
                                : "Flight number & estimated arrival time (optional)"}
                            </label>
                            <input
                              type="text"
                              placeholder={
                                isFr
                                  ? "Ex: AF 946 · Arrivée 20h15"
                                  : "e.g. AF 946 · Arriving 20:15"
                              }
                              value={flightNumber}
                              onChange={(e) => setFlightNumber(e.target.value)}
                              className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-white px-3.5 py-2.5 text-sm text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6875]">
                        {isFr
                          ? "Demandes Particulières (Optionnel)"
                          : "Special Requests (Optional)"}
                      </label>
                      <textarea
                        rows={2}
                        placeholder={
                          isFr
                            ? "Arrivée tardive, préférence d'étage, petit-déjeuner matinal..."
                            : "Late check-in, floor preference, early breakfast..."
                        }
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-white px-4 py-2.5 text-sm text-[#141D29] focus:border-[#BA9146] focus:outline-none"
                      />
                    </div>
                  </div>

                  {bookingError && (
                    <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                      {bookingError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={bookingSubmitting}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#141D29] px-6 py-4 text-sm font-semibold tracking-wide text-[#FAF8F4] shadow-lg transition-all hover:bg-[#BA9146] disabled:opacity-60"
                  >
                    <span>
                      {bookingSubmitting
                        ? isFr
                          ? "Enregistrement en cours..."
                          : "Recording your reservation..."
                        : isFr
                          ? "Confirmer ma Réservation Directe"
                          : "Confirm My Direct Reservation"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Live Stay Summary Card */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[#BA9146]/30 bg-[#1B2636] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D7B676]">
                    {isFr ? "Récapitulatif du Séjour" : "Stay Summary"}
                  </span>
                  <span className="rounded-full bg-[#BA9146]/20 px-3 py-1 text-[11px] font-semibold text-[#F4DDA8]">
                    {isFr ? "Tarif Direct" : "Direct Rate"}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-4 border-b border-white/10 pb-5">
                  <img
                    src={selectedRoom.image}
                    alt={isFr ? selectedRoom.nameFr : selectedRoom.nameEn}
                    className="h-18 w-22 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-white">
                      {isFr ? selectedRoom.nameFr : selectedRoom.nameEn}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#EFEAE0]/70">
                      {selectedRoom.size} ·{" "}
                      {isFr ? selectedRoom.bedFr : selectedRoom.bedEn}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-b border-white/10 pb-5 text-sm">
                  <div className="flex items-center justify-between text-[#EFEAE0]/80">
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#D7B676]" />
                      {isFr ? "Séjour" : "Dates"}
                    </span>
                    <span className="font-medium text-white">
                      {checkIn} → {checkOut}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[#EFEAE0]/80">
                    <span>
                      {formatCurrencyPair(selectedRoom.priceXaf, currency, lang).primary}{" "}
                      × {nights} {isFr ? "nuit(s)" : "night(s)"}
                    </span>
                    <span className="font-semibold text-white">
                      {formatCurrencyPair(roomSubtotalXaf, currency, lang).primary}
                    </span>
                  </div>

                  {airportTransfer && (
                    <div className="flex items-center justify-between text-[#F4DDA8]">
                      <span className="inline-flex items-center gap-1.5">
                        <Plane className="h-3.5 w-3.5" />
                        {isFr ? "Navette Aéroport DLA" : "DLA Airport Transfer"}
                      </span>
                      <span className="font-semibold">
                        +{formatCurrencyPair(transferFeeXaf, currency, lang).primary}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-end justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.15em] text-[#EFEAE0]/60">
                      {isFr ? "Total Estimé" : "Estimated Total"}
                    </div>
                    <div className="mt-0.5 text-xs text-[#D7B676]">
                      {totalFormatted.secondary}
                    </div>
                  </div>
                  <div className="text-right text-3xl font-bold text-white">
                    {totalFormatted.primary}
                  </div>
                </div>

                <div className="mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-[#141D29]/60 p-4 text-xs text-[#EFEAE0]/80">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#D7B676]" />
                    <span>
                      {isFr
                        ? "Aucun prépaiement requis en ligne — règlement à la réception."
                        : "No online prepayment required — settle directly at reception."}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#D7B676]" />
                    <span>
                      {isFr
                        ? "Check-in à partir de 14h00 · Accueil 24h/24 pour vols tardifs."
                        : "Check-in from 14:00 · 24/7 reception for late-night arrivals."}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Reservation Tracker */}
      <section
        id="suivi"
        className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="rounded-3xl border border-[#141D29]/10 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BA9146]">
                {isFr ? "Suivi en Temps Réel" : "Live Reservation Tracker"}
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#141D29] sm:text-4xl">
                {isFr
                  ? "Consultez le statut de votre réservation"
                  : "Check your reservation status"}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => runLookup(HOTEL_CONTACT.demoCode)}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#BA9146]/40 bg-[#EFEAE0] px-4 py-1.5 text-xs font-semibold text-[#141D29] transition-colors hover:bg-[#BA9146] hover:text-white"
            >
              <span>{isFr ? "Tester :" : "Try demo:"}</span>
              <span className="font-mono">{HOTEL_CONTACT.demoCode}</span>
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runLookup(lookupCode);
            }}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5F6875]" />
              <input
                type="text"
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder={
                  isFr
                    ? "Entrez votre référence (ex: HLP-2026-2401)"
                    : "Enter reference code (e.g. HLP-2026-2401)"
                }
                className="w-full rounded-full border border-[#141D29]/15 bg-[#FAF8F4] py-3.5 pl-11 pr-4 font-mono text-sm uppercase text-[#141D29] focus:border-[#BA9146] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={lookupLoading}
              className="rounded-full bg-[#141D29] px-7 py-3.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#BA9146] disabled:opacity-60"
            >
              {lookupLoading
                ? isFr
                  ? "Recherche..."
                  : "Checking..."
                : isFr
                  ? "Vérifier"
                  : "Track Stay"}
            </button>
          </form>

          {lookupError && (
            <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              {lookupError}
            </div>
          )}

          {lookupResult && (
            <div className="mt-6 rounded-2xl border border-[#BA9146]/35 bg-[#FAF8F4] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#141D29]/10 pb-4">
                <div>
                  <span className="font-mono text-lg font-bold text-[#141D29]">
                    {lookupResult.reference_code ?? lookupCode}
                  </span>
                  <p className="text-sm text-[#5F6875]">
                    {lookupResult.customer_name}
                  </p>
                </div>
                {(() => {
                  const st =
                    STATUS_LABELS[lookupResult.status ?? "pending"] ??
                    STATUS_LABELS.pending;
                  return (
                    <span
                      className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${st.colorClass}`}
                    >
                      {isFr ? st.fr : st.en}
                    </span>
                  );
                })()}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                <div>
                  <div className="text-xs text-[#5F6875]">
                    {isFr ? "Catégorie" : "Room"}
                  </div>
                  <div className="mt-0.5 font-semibold text-[#141D29]">
                    {isFr
                      ? lookupResult.metadata?.room_name_fr ??
                        lookupResult.service_name ??
                        "—"
                      : lookupResult.metadata?.room_name_en ??
                        lookupResult.service_name ??
                        "—"}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#5F6875]">
                    {isFr ? "Arrivée / Séjour" : "Check-in / Stay"}
                  </div>
                  <div className="mt-0.5 font-semibold text-[#141D29]">
                    {lookupResult.metadata?.check_in
                      ? `${lookupResult.metadata.check_in} → ${lookupResult.metadata.check_out ?? ""}`
                      : lookupResult.scheduled_date ?? "—"}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#5F6875]">
                    {isFr ? "Montant Direct" : "Direct Total"}
                  </div>
                  <div className="mt-0.5 font-semibold text-[#141D29]">
                    {typeof lookupResult.amount_xaf === "number"
                      ? `${formatCurrencyPair(lookupResult.amount_xaf, currency, lang).primary} (${formatCurrencyPair(lookupResult.amount_xaf, currency, lang).secondary})`
                      : "—"}
                  </div>
                </div>
              </div>

              {lookupResult.metadata?.airport_transfer && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#BA9146]/40 bg-[#EFEAE0] px-3.5 py-1.5 text-xs font-semibold text-[#141D29]">
                  <Plane className="h-3.5 w-3.5 text-[#BA9146]" />
                  <span>
                    {isFr
                      ? `Navette Aéroport DLA incluse${lookupResult.metadata.flight_number ? ` · Vol ${lookupResult.metadata.flight_number}` : ""}`
                      : `Douala Airport Transfer included${lookupResult.metadata.flight_number ? ` · Flight ${lookupResult.metadata.flight_number}` : ""}`}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Location & Corporate Inquiry Section */}
      <section
        id="acces"
        className="border-t border-[#141D29]/10 bg-[#EFEAE0]/60 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Location & Direct Reception Details */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BA9146]">
                {isFr ? "Accès & Contact Direct" : "Location & Direct Contact"}
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#141D29] sm:text-4xl">
                {isFr
                  ? "Rue Koloko, au cœur de Bonapriso"
                  : "Rue Koloko, in the heart of Bonapriso"}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5F6875]">
                {isFr
                  ? "Situé dans le quartier résidentiel et d'affaires le plus prisé de Douala, à quelques minutes seulement de l'Aéroport International de Douala (DLA), des consulats, banques et restaurants de Bonapriso."
                  : "Located in Douala's most sought-after residential and business district, just minutes from Douala International Airport (DLA), consulates, banks, and Bonapriso's dining scene."}
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#141D29]/10 bg-white p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#BA9146]" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                      {isFr ? "Adresse" : "Address"}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-[#141D29]">
                      {isFr ? HOTEL_CONTACT.addressFr : HOTEL_CONTACT.addressEn}
                    </div>
                    <a
                      href={HOTEL_CONTACT.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#BA9146] hover:underline"
                    >
                      <span>
                        {isFr ? "Ouvrir dans Google Maps" : "Open in Google Maps"}
                      </span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#141D29]/10 bg-white p-4">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1C8C4E]" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                      {isFr
                        ? "WhatsApp Réception Directe (24/7)"
                        : "Direct Reception WhatsApp (24/7)"}
                    </div>
                    <a
                      href={HOTEL_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-base font-bold text-[#141D29] hover:text-[#BA9146]"
                    >
                      {HOTEL_CONTACT.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#141D29]/10 bg-white p-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#BA9146]" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                      {isFr ? "Lignes Secondaires Réception" : "Secondary Reception Lines"}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-[#141D29]">
                      {HOTEL_CONTACT.secondaryPhones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="hover:text-[#BA9146]"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Corporate / Group Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#141D29]/10 bg-white p-6 shadow-sm sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#141D29] text-[#D7B676]">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#BA9146]">
                      {isFr ? "Entreprises & Délégations" : "Corporate & Group Stays"}
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#141D29] sm:text-3xl">
                      {isFr
                        ? "Tarifs Corporate, Longs Séjours & Groupes"
                        : "Corporate Rates, Long Stays & Groups"}
                    </h3>
                  </div>
                </div>

                {inqSuccess ? (
                  <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
                    <div className="flex items-center gap-2.5 font-semibold">
                      <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                      <span>
                        {isFr
                          ? "Votre demande a bien été envoyée à la direction."
                          : "Your inquiry has been received by our management team."}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-emerald-800/90">
                      {isFr
                        ? "Notre équipe commerciale vous répondra sous peu par téléphone ou WhatsApp."
                        : "Our corporate desk will respond shortly via phone or WhatsApp."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setInqSuccess(false)}
                      className="mt-4 rounded-full bg-emerald-800 px-4 py-2 text-xs font-semibold text-white"
                    >
                      {isFr ? "Envoyer une autre demande" : "Send another inquiry"}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                          {isFr ? "Votre Nom *" : "Your Name *"}
                        </label>
                        <input
                          type="text"
                          required
                          value={inqName}
                          onChange={(e) => setInqName(e.target.value)}
                          placeholder={isFr ? "Nom et prénom" : "Full name"}
                          className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm focus:border-[#BA9146] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                          {isFr ? "Téléphone / WhatsApp *" : "Phone / WhatsApp *"}
                        </label>
                        <input
                          type="tel"
                          required
                          value={inqPhone}
                          onChange={(e) => setInqPhone(e.target.value)}
                          placeholder="+237 6 XX XX XX XX"
                          className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm focus:border-[#BA9146] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                          {isFr ? "Société / Organisation" : "Company / Organization"}
                        </label>
                        <div className="relative mt-1.5">
                          <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5F6875]" />
                          <input
                            type="text"
                            value={inqCompany}
                            onChange={(e) => setInqCompany(e.target.value)}
                            placeholder={isFr ? "Nom de l'entreprise" : "Company name"}
                            className="w-full rounded-xl border border-[#141D29]/15 bg-[#FAF8F4] py-2.5 pl-10 pr-4 text-sm focus:border-[#BA9146] focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                          {isFr ? "Type de Demande" : "Inquiry Type"}
                        </label>
                        <select
                          value={inqType}
                          onChange={(e) =>
                            setInqType(
                              e.target.value as
                                | "corporate"
                                | "group"
                                | "long_stay"
                                | "airport"
                                | "general"
                            )
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm focus:border-[#BA9146] focus:outline-none"
                        >
                          <option value="corporate">
                            {isFr ? "Convention Corporate / Entreprise" : "Corporate Account"}
                          </option>
                          <option value="group">
                            {isFr ? "Réservation Groupe / Délégation" : "Group / Delegation"}
                          </option>
                          <option value="long_stay">
                            {isFr ? "Séjour Longue Durée (15+ nuits)" : "Extended Stay (15+ nights)"}
                          </option>
                          <option value="airport">
                            {isFr ? "Transfert DLA & Conciergerie" : "DLA Transfer & Concierge"}
                          </option>
                          <option value="general">
                            {isFr ? "Question Générale" : "General Question"}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                        {isFr ? "E-mail Professionnel (Optionnel)" : "Work Email (Optional)"}
                      </label>
                      <input
                        type="email"
                        value={inqEmail}
                        onChange={(e) => setInqEmail(e.target.value)}
                        placeholder="contact@entreprise.cm"
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm focus:border-[#BA9146] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#5F6875]">
                        {isFr ? "Détails de votre besoin *" : "Inquiry Details *"}
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={inqMessage}
                        onChange={(e) => setInqMessage(e.target.value)}
                        placeholder={
                          isFr
                            ? "Nombre de chambres, dates souhaitées, besoins de navette DLA ou facturation entreprise..."
                            : "Number of rooms, preferred dates, DLA airport shuttle needs, or corporate billing..."
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#141D29]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm focus:border-[#BA9146] focus:outline-none"
                      />
                    </div>

                    {inqError && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-800">
                        {inqError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={inqSubmitting}
                      className="inline-flex items-center gap-2 rounded-full bg-[#141D29] px-7 py-3 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#BA9146] disabled:opacity-60"
                    >
                      <span>
                        {inqSubmitting
                          ? isFr
                            ? "Envoi en cours..."
                            : "Sending..."
                          : isFr
                            ? "Transmettre à la Direction"
                            : "Send to Management"}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#141D29] text-[#EFEAE0]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="font-editorial text-2xl font-semibold tracking-wide text-white">
                HÔTEL LA PRINCIPAUTÉ BONAPRISO
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#EFEAE0]/70">
                {isFr
                  ? "Boutique hôtel intime sur la Rue Koloko à Bonapriso, Douala. À quelques minutes de l'Aéroport International de Douala (DLA), réception 24h/24, restaurant, bar cocktail et terrasse ombragée."
                  : "Intimate boutique hotel on Rue Koloko in Bonapriso, Douala. Minutes from Douala International Airport (DLA), with 24/7 reception, restaurant, cocktail bar, and shaded outdoor terrace."}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D7B676]">
                {isFr ? "Navigation" : "Explore"}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EFEAE0]/80">
                <li>
                  <a href="#chambres" className="hover:text-[#D7B676]">
                    {isFr ? "Chambres & Suites" : "Rooms & Suites"}
                  </a>
                </li>
                <li>
                  <a href="#restaurant" className="hover:text-[#D7B676]">
                    {isFr ? "Restaurant & Terrasse" : "Dining & Terrace"}
                  </a>
                </li>
                <li>
                  <a href="#reserver" className="hover:text-[#D7B676]">
                    {isFr ? "Réservation Directe" : "Book Direct"}
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-[#D7B676]">
                    {isFr ? "Suivi de Réservation" : "Track Reservation"}
                  </a>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-[#D7B676]">
                    {isFr ? "Portail Réception (/admin)" : "Reception Portal (/admin)"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D7B676]">
                {isFr ? "Réception 24/7" : "24/7 Reception"}
              </h4>
              <ul className="mt-4 space-y-2 text-sm text-[#EFEAE0]/80">
                <li>{isFr ? HOTEL_CONTACT.addressFr : HOTEL_CONTACT.addressEn}</li>
                <li>
                  <a
                    href={HOTEL_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#D7B676] hover:underline"
                  >
                    WhatsApp : {HOTEL_CONTACT.whatsappDisplay}
                  </a>
                </li>
                {HOTEL_CONTACT.secondaryPhones.map((phone) => (
                  <li key={phone}>{phone}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="hairline-gold my-8 h-px w-full" />

          <div className="flex flex-col items-center justify-between gap-3 text-xs text-[#EFEAE0]/55 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Hôtel La Principauté Bonapriso · Douala,{" "}
              {isFr ? "Cameroun" : "Cameroon"}
            </p>
            <p>
              {isFr
                ? "Réservation Directe Officielle · XAF & EUR"
                : "Official Direct Booking · XAF & EUR"}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Reception Button */}
      <a
        href={HOTEL_CONTACT.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Réception Hôtel La Principauté"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1C8C4E] px-4 py-3 text-xs font-semibold text-white shadow-xl shadow-black/25 transition-transform hover:scale-105 hover:bg-[#167340]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">
          {isFr ? "WhatsApp Réception 24/7" : "24/7 Reception WhatsApp"}
        </span>
      </a>
    </div>
  );
}
