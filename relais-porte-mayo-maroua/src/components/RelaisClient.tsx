"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Flame,
  Loader2,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  UtensilsCrossed,
  Wind,
  X,
} from "lucide-react";
import {
  ADDONS,
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  DEMO_LOOKUP_CODE,
  PHONES,
  STAY_TIERS,
  buildWhatsAppLink,
  calculateNights,
  formatXaf,
  getDefaultDates,
} from "@/lib/hotel";

interface BookingReceipt {
  reference_code: string;
  tier_name: string;
  check_in: string;
  check_out: string;
  arrival_time: string;
  nights: number;
  guests: number;
  room_subtotal_xaf: number;
  transfer_xaf: number;
  dinner_xaf: number;
  total_xaf: number;
  summary: string;
  status: string;
  whatsapp_url: string;
}

interface LookupRecord {
  id?: string;
  reference_code?: string;
  record_kind?: string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  details?: Record<string, unknown>;
  created_at?: string;
}

const STATUS_LABELS: Record<string, { label: string; badgeClass: string }> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "border-terracotta/30 bg-terracotta-soft text-terracotta-dark",
  },
  confirmed: {
    label: "Réservation confirmée",
    badgeClass: "border-emerald-300 bg-emerald-50 text-emerald-800",
  },
  in_progress: {
    label: "Séjour en cours",
    badgeClass: "border-amber-300 bg-amber-50 text-amber-800",
  },
  completed: {
    label: "Séjour terminé",
    badgeClass: "border-stone-300 bg-stone-100 text-stone-700",
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "border-red-300 bg-red-50 text-red-800",
  },
};

function getStatusDisplay(status?: string) {
  const key = (status || "pending").toLowerCase();
  return (
    STATUS_LABELS[key] ?? {
      label: status || "En attente",
      badgeClass: "border-terracotta/30 bg-terracotta-soft text-terracotta-dark",
    }
  );
}

const INQUIRY_TOPICS = [
  "Mission ONG & Hébergement Longue Durée",
  "Séminaire, Atelier & Restauration",
  "Excursion Paysage de Rhumsiki",
  "Safari Parc National de Waza",
  "Transfert Aéroport Maroua-Salak & Logistique",
] as const;

export default function RelaisClient() {
  const defaultDates = useMemo(() => getDefaultDates(), []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Booking engine state
  const [selectedTierId, setSelectedTierId] = useState<string>(
    STAY_TIERS[1].id
  );
  const [checkIn, setCheckIn] = useState(defaultDates.checkIn);
  const [checkOut, setCheckOut] = useState(defaultDates.checkOut);
  const [arrivalTime, setArrivalTime] = useState("14:00");
  const [guests, setGuests] = useState(1);
  const [includeTransfer, setIncludeTransfer] = useState(false);
  const [includeDinner, setIncludeDinner] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Lookup state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupRecord | null>(null);

  // Inquiry state
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryTopic, setInquiryTopic] = useState<
    (typeof INQUIRY_TOPICS)[number]
  >(INQUIRY_TOPICS[0]);
  const [inquiryOrg, setInquiryOrg] = useState("");
  const [inquiryGroupSize, setInquiryGroupSize] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState<string | null>(null);

  const selectedTier = useMemo(
    () => STAY_TIERS.find((t) => t.id === selectedTierId) ?? STAY_TIERS[0],
    [selectedTierId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const roomSubtotal = selectedTier.pricePerNightXaf * nights;
  const transferSubtotal = includeTransfer
    ? ADDONS.airportTransfer.priceXaf
    : 0;
  const dinnerSubtotal = includeDinner ? ADDONS.terroirDinner.priceXaf : 0;
  const estimatedTotal = roomSubtotal + transferSubtotal + dinnerSubtotal;

  function handleSelectTier(tierId: string) {
    setSelectedTierId(tierId);
    setReceipt(null);
    setBookingError(null);
    const el = document.getElementById("reservation");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleBookingSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBookingError(null);
    setBookingLoading(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tier_id: selectedTierId,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          check_in: checkIn,
          check_out: checkOut,
          arrival_time: arrivalTime,
          guests,
          include_airport_transfer: includeTransfer,
          include_terroir_dinner: includeDinner,
          organization,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setBookingError(
          payload.error || "Impossible d'enregistrer votre réservation."
        );
        return;
      }

      setReceipt(payload as BookingReceipt);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setOrganization("");
      setNotes("");
    } catch {
      setBookingError(
        "Erreur de connexion. Merci de réessayer ou de nous contacter par WhatsApp."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  async function runLookup(codeToSearch: string) {
    const clean = codeToSearch.trim().toUpperCase();
    if (!clean) {
      setLookupError(
        `Veuillez saisir votre code de réservation (ex. ${DEMO_LOOKUP_CODE}).`
      );
      return;
    }

    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setLookupError(
          payload.error || "Aucune réservation trouvée pour ce code."
        );
        return;
      }
      setLookupResult(payload.record as LookupRecord);
    } catch {
      setLookupError(
        "Service de suivi temporairement indisponible. Réessayez dans un instant."
      );
    } finally {
      setLookupLoading(false);
    }
  }

  function handleLookupSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void runLookup(lookupCode);
  }

  function handleDemoLookup() {
    setLookupCode(DEMO_LOOKUP_CODE);
    void runLookup(DEMO_LOOKUP_CODE);
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2400);
    } catch {
      // Clipboard not available
    }
  }

  async function handleInquirySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setInquiryError(null);
    setInquirySuccess(null);
    setInquiryLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inquiryName,
          customer_phone: inquiryPhone,
          customer_email: inquiryEmail,
          topic: inquiryTopic,
          organization: inquiryOrg,
          group_size: inquiryGroupSize,
          message: inquiryMessage,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setInquiryError(
          payload.error || "Impossible d'envoyer votre demande."
        );
        return;
      }

      setInquirySuccess(payload.message);
      setInquiryName("");
      setInquiryPhone("");
      setInquiryEmail("");
      setInquiryOrg("");
      setInquiryGroupSize("");
      setInquiryMessage("");
    } catch {
      setInquiryError(
        "Erreur réseau lors de l'envoi. Vous pouvez nous joindre directement par téléphone."
      );
    } finally {
      setInquiryLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-sand text-espresso">
      {/* Top Editorial Navigation */}
      <header className="sticky top-0 z-40 border-b border-sand-line/80 bg-sand/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#accueil" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-espresso text-gold shadow-sm transition-transform group-hover:scale-105">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-xl font-semibold leading-none tracking-tight text-espresso sm:text-2xl">
                {BUSINESS_NAME}
              </p>
              <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-terracotta">
                Domayo · Maroua
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-espresso-soft md:flex">
            <a
              href="#chambres"
              className="transition-colors hover:text-terracotta"
            >
              Chambres & Tarifs
            </a>
            <a
              href="#reservation"
              className="transition-colors hover:text-terracotta"
            >
              Réservation
            </a>
            <a
              href="#suivi"
              className="transition-colors hover:text-terracotta"
            >
              Suivi Séjour
            </a>
            <a
              href="#missions"
              className="transition-colors hover:text-terracotta"
            >
              Missions & Excursions
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-terracotta"
            >
              Accès
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={buildWhatsAppLink(
                `Bonjour ${BUSINESS_NAME}, je souhaite des renseignements sur vos chambres à Maroua.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-sand-line bg-white px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:border-terracotta/40 hover:text-terracotta"
            >
              <MessageCircle className="h-4 w-4 text-emerald-700" />
              WhatsApp
            </a>
            <a
              href="#reservation"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-terracotta-dark"
            >
              Réserver
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Ouvrir le menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sand-line bg-white text-espresso md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-sand-line bg-sand px-4 pb-5 pt-3 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-espresso">
              <a
                href="#chambres"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-sand-deep"
              >
                Chambres & Tarifs
              </a>
              <a
                href="#reservation"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-sand-deep"
              >
                Réservation Directe
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-sand-deep"
              >
                Suivi de Réservation
              </a>
              <a
                href="#missions"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-sand-deep"
              >
                Missions ONG & Excursions
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-sand-deep"
              >
                Localisation Domayo
              </a>
              <a
                href="#reservation"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Réserver votre Séjour
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1: EDITORIAL SAHEL HERO */}
      <section
        id="accueil"
        className="relative overflow-hidden bg-espresso text-sand"
      >
        <div className="absolute inset-0">
          <img
            src="/images/hero.jpg"
            alt="Relais de la Porte Mayo au Quartier Domayo à Maroua"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A110B]/95 via-[#231811]/82 to-[#231811]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#231811] via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-espresso/75 px-4 py-1.5 text-xs font-medium tracking-wide text-gold backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5" />
              <span>Quartier Domayo · Maroua · Extrême-Nord, Cameroun</span>
            </div>

            <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.06] tracking-tight text-sand sm:text-6xl lg:text-[4.25rem]">
              L&apos;art de l&apos;hospitalité sahélienne, au calme de Domayo.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-sand/85 sm:text-lg">
              Entre ombre fraîche, terre cuite et accueil chaleureux du Grand
              Nord, le <strong className="font-semibold text-gold">{BUSINESS_NAME}</strong>{" "}
              accueille voyageurs, cadres en mission ONG et explorateurs de
              Rhumsiki et du Parc de Waza dans un havre paisible à Maroua.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#reservation"
                className="inline-flex items-center gap-2.5 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-all hover:bg-terracotta-dark"
              >
                Réserver votre Séjour
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#suivi"
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-espresso/55 px-6 py-3.5 text-sm font-medium text-sand backdrop-blur-sm transition-colors hover:border-gold hover:bg-espresso/80"
              >
                <Search className="h-4 w-4 text-gold" />
                Suivre une Réservation
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-sand/75">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-gold" />
                Réception 24h/24
              </span>
              <span className="inline-flex items-center gap-2">
                <UtensilsCrossed className="h-3.5 w-3.5 text-gold" />
                Restaurant & Grillades du Terroir 07h00–22h30
              </span>
              <span className="inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-gold" />
                {PHONES.whatsappDisplay}
              </span>
            </div>
          </div>

          {/* 4 Signature Highlights */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Wind,
                title: "Chambres Climatisées & Calmes",
                desc: "Fraîcheur constante, literie soignée et sérénité résidentielle à Domayo.",
              },
              {
                icon: Flame,
                title: "Restaurant Grillades & Terroir",
                desc: "Saveurs authentiques de l'Extrême-Nord, grillades au feu de bois et jus locaux.",
              },
              {
                icon: Plane,
                title: "Transfert Aéroport Maroua-Salak",
                desc: "Accueil ponctuel dès votre atterrissage avec navette climatisée vers le Relais.",
              },
              {
                icon: Compass,
                title: "Excursions Rhumsiki & Parc de Waza",
                desc: "Logistique et guides locaux fiables pour découvrir les merveilles du Grand Nord.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gold/25 bg-espresso/70 p-5 backdrop-blur-md transition-colors hover:border-gold/55"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-terracotta/25 text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-xl font-semibold text-sand">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-sand/75">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: ROOMS, DINING & DIRECT BOOKING ENGINE */}
      <section id="chambres" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
              Hébergement & Séjours à Maroua
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-espresso sm:text-5xl">
              Chambres, Suites & Formules Mission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ochre-muted sm:text-base">
              Chaque chambre a été pensée pour offrir fraîcheur, repos et
              fonctionnalité après une journée sur le terrain ou une traversée
              des monts Mandara.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sand-line bg-white px-4 py-2 text-xs font-medium text-espresso-soft">
            <ShieldCheck className="h-4 w-4 text-terracotta" />
            Tarifs directs en Francs CFA (XAF) · Sans frais cachés
          </div>
        </div>

        {/* 4 Stay Tier Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {STAY_TIERS.map((tier) => {
            const isSelected = selectedTierId === tier.id;
            return (
              <article
                key={tier.id}
                className={`group overflow-hidden rounded-3xl border bg-white transition-all ${
                  isSelected
                    ? "border-terracotta ring-2 ring-terracotta/20 shadow-lg"
                    : "border-sand-line hover:border-gold shadow-sm hover:shadow-md"
                }`}
              >
                <div className="relative h-60 overflow-hidden bg-espresso">
                  <img
                    src={tier.image}
                    alt={tier.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full bg-sand/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-espresso">
                      {tier.badge}
                    </span>
                    <span className="rounded-full bg-espresso/80 px-3 py-1 text-[11px] font-medium text-gold backdrop-blur-sm">
                      {tier.sizeLabel}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-sand">
                    <div>
                      <p className="text-xs text-sand/80">À partir de</p>
                      <p className="font-display text-2xl font-semibold text-white">
                        {formatXaf(tier.pricePerNightXaf)}
                        <span className="font-sans text-xs font-normal text-sand/80">
                          {" "}
                          / nuit
                        </span>
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur-sm">
                      <Users className="h-3.5 w-3.5 text-gold" />
                      Jusqu&apos;à {tier.maxGuests} pers.
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-espresso">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ochre-muted">
                    {tier.description}
                  </p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {tier.amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="flex items-start gap-2 text-xs text-espresso-soft"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between border-t border-sand-line/70 pt-4">
                    <span className="text-xs font-medium text-ochre-muted">
                      {isSelected
                        ? "Sélectionnée dans le calculateur"
                        : "Disponible immédiatement"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectTier(tier.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        isSelected
                          ? "bg-espresso text-gold"
                          : "bg-terracotta text-white hover:bg-terracotta-dark"
                      }`}
                    >
                      {isSelected ? "Sélectionnée" : "Choisir cette offre"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Restaurant & Grillades du Terroir Editorial Strip */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-gold/35 bg-espresso text-sand shadow-lg">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-8 sm:p-10 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-terracotta/25 px-3.5 py-1 text-xs font-medium text-gold">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                Restaurant & Grillades du Terroir · 07h00–22h30
              </div>
              <h3 className="font-display mt-4 text-3xl font-semibold text-sand sm:text-4xl">
                Les saveurs généreuses de l&apos;Extrême-Nord, servies sous la
                brise du soir.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-sand/80">
                Petit-déjeuner complet dès 07h00, brochettes de bœuf et poulet
                braisé aux épices du Sahel, capitaine grillé, accompagnements
                maison et jus frais de foléré, gingembre ou baobab.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs">
                <span className="rounded-full border border-gold/30 bg-white/5 px-3.5 py-1.5 text-gold">
                  Dîner Terroir & Grillades : {formatXaf(ADDONS.terroirDinner.priceXaf)}
                </span>
                <span className="rounded-full border border-gold/30 bg-white/5 px-3.5 py-1.5 text-sand/90">
                  Service en terrasse ou en chambre
                </span>
              </div>
            </div>
            <div className="relative h-64 lg:col-span-5 lg:h-full">
              <img
                src="/images/suite.jpg"
                alt="Ambiance chaleureuse et table du terroir au Relais de la Porte Mayo"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-espresso/75 via-transparent to-transparent lg:from-espresso/90" />
            </div>
          </div>
        </div>

        {/* DIRECT BOOKING ENGINE */}
        <div
          id="reservation"
          className="mt-16 scroll-mt-24 rounded-3xl border border-sand-line bg-white p-6 shadow-xl shadow-espresso/5 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-sand-line pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
                Réservation Directe · Confirmation Immédiate
              </p>
              <h2 className="font-display mt-1.5 text-3xl font-semibold text-espresso sm:text-4xl">
                Planifiez votre séjour à Domayo
              </h2>
            </div>
            <p className="text-xs text-ochre-muted">
              Code de dossier généré instantanément (format{" "}
              <span className="font-semibold text-espresso">RPM-2027-XXXX</span>)
            </p>
          </div>

          {receipt ? (
            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-700" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                      Réservation enregistrée avec succès
                    </p>
                    <h3 className="font-display mt-1 text-3xl font-semibold text-espresso">
                      Merci ! Votre séjour est pré-réservé.
                    </h3>
                    <p className="mt-1 text-sm text-espresso-soft">
                      Conservez votre code de référence pour suivre votre
                      dossier ou le partager directement avec notre réception
                      24h/24 sur WhatsApp.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl border border-emerald-300 bg-white px-5 py-3 text-center shadow-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-ochre-muted">
                    Code Réservation
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-espresso">
                    {receipt.reference_code}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(receipt.reference_code)}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:text-terracotta-dark"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedCode ? "Copié !" : "Copier le code"}
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 rounded-2xl border border-emerald-200/80 bg-white p-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-ochre-muted">Hébergement</p>
                  <p className="mt-0.5 text-sm font-semibold text-espresso">
                    {receipt.tier_name}
                  </p>
                  <p className="mt-0.5 text-xs text-ochre-muted">
                    {receipt.nights} nuit{receipt.nights > 1 ? "s" : ""} ·{" "}
                    {receipt.guests} personne{receipt.guests > 1 ? "s" : ""}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ochre-muted">Dates & Arrivée</p>
                  <p className="mt-0.5 text-sm font-semibold text-espresso">
                    Du {receipt.check_in} au {receipt.check_out}
                  </p>
                  <p className="mt-0.5 text-xs text-ochre-muted">
                    Arrivée estimée : {receipt.arrival_time}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ochre-muted">Total Estimé</p>
                  <p className="font-display mt-0.5 text-2xl font-bold text-terracotta">
                    {formatXaf(receipt.total_xaf)}
                  </p>
                  <p className="text-[11px] text-ochre-muted">
                    Règlement sur place ou par Mobile Money
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={receipt.whatsapp_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" />
                  Confirmer sur WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setLookupCode(receipt.reference_code);
                    void runLookup(receipt.reference_code);
                    document
                      .getElementById("suivi")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-sand-line bg-white px-5 py-3 text-sm font-medium text-espresso transition-colors hover:border-terracotta"
                >
                  <Search className="h-4 w-4 text-terracotta" />
                  Voir dans le suivi
                </button>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="ml-auto text-xs font-medium text-ochre-muted underline hover:text-espresso"
                >
                  Effectuer une nouvelle réservation
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleBookingSubmit}
              className="mt-8 grid gap-8 lg:grid-cols-12"
            >
              {/* Form Inputs */}
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <label
                    htmlFor="tier_id"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                  >
                    Catégorie d&apos;hébergement
                  </label>
                  <select
                    id="tier_id"
                    value={selectedTierId}
                    onChange={(e) => setSelectedTierId(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-3 text-sm font-medium text-espresso outline-none transition-colors focus:border-terracotta focus:bg-white"
                  >
                    {STAY_TIERS.map((tier) => (
                      <option key={tier.id} value={tier.id}>
                        {tier.name} — {formatXaf(tier.pricePerNightXaf)} / nuit
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="check_in"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      Arrivée
                    </label>
                    <input
                      id="check_in"
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="check_out"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      Départ
                    </label>
                    <input
                      id="check_out"
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label
                        htmlFor="arrival_time"
                        className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                      >
                        Heure
                      </label>
                      <input
                        id="arrival_time"
                        type="time"
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-2.5 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                      >
                        Pers.
                      </label>
                      <select
                        id="guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-2.5 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Optional Add-ons */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-espresso-soft">
                    Options confort & terroir
                  </p>
                  <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all ${
                        includeTransfer
                          ? "border-terracotta bg-terracotta-soft/60"
                          : "border-sand-line bg-sand/40 hover:border-gold"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={includeTransfer}
                        onChange={(e) => setIncludeTransfer(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-terracotta"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-espresso">
                            {ADDONS.airportTransfer.label}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-ochre-muted">
                          {ADDONS.airportTransfer.description}
                        </p>
                        <p className="mt-1.5 text-xs font-bold text-terracotta">
                          +{formatXaf(ADDONS.airportTransfer.priceXaf)}
                        </p>
                      </div>
                    </label>

                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all ${
                        includeDinner
                          ? "border-terracotta bg-terracotta-soft/60"
                          : "border-sand-line bg-sand/40 hover:border-gold"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={includeDinner}
                        onChange={(e) => setIncludeDinner(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-terracotta"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-espresso">
                            {ADDONS.terroirDinner.label}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-ochre-muted">
                          {ADDONS.terroirDinner.description}
                        </p>
                        <p className="mt-1.5 text-xs font-bold text-terracotta">
                          +{formatXaf(ADDONS.terroirDinner.priceXaf)}
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="customer_name"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="customer_name"
                      type="text"
                      required
                      placeholder="Ex. Aminatou Bello"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="customer_phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="customer_phone"
                      type="tel"
                      required
                      placeholder="+237 6XX XX XX XX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="customer_email"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      E-mail (optionnel)
                    </label>
                    <input
                      id="customer_email"
                      type="email"
                      placeholder="nom@organisation.org"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="organization"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      ONG / Entreprise (optionnel)
                    </label>
                    <input
                      id="organization"
                      type="text"
                      placeholder="Ex. UNICEF, CICR, Cabinet..."
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                  >
                    Demandes particulières (vol Salak, régime alimentaire, lit
                    bébé...)
                  </label>
                  <textarea
                    id="notes"
                    rows={2}
                    placeholder="Indiquez votre numéro de vol Camair-Co ou toute préférence pour votre séjour..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                  />
                </div>
              </div>

              {/* Live XAF Calculator Sidebar */}
              <div className="lg:col-span-5">
                <div className="sticky top-24 rounded-2xl border border-gold/40 bg-sand-deep/75 p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                      Récapitulatif Tarifaire
                    </p>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-espresso">
                      {nights} nuit{nights > 1 ? "s" : ""}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-semibold text-espresso">
                    {selectedTier.name}
                  </h3>
                  <p className="mt-1 text-xs text-ochre-muted">
                    Du {checkIn} au {checkOut} · {guests} personne
                    {guests > 1 ? "s" : ""}
                  </p>

                  <div className="my-5 space-y-3 border-y border-sand-line py-4 text-sm">
                    <div className="flex items-center justify-between text-espresso-soft">
                      <span>
                        {formatXaf(selectedTier.pricePerNightXaf)} × {nights}{" "}
                        nuit{nights > 1 ? "s" : ""}
                      </span>
                      <span className="font-semibold text-espresso">
                        {formatXaf(roomSubtotal)}
                      </span>
                    </div>

                    {includeTransfer && (
                      <div className="flex items-center justify-between text-espresso-soft">
                        <span>Transfert Aéroport Salak</span>
                        <span className="font-semibold text-espresso">
                          {formatXaf(transferSubtotal)}
                        </span>
                      </div>
                    )}

                    {includeDinner && (
                      <div className="flex items-center justify-between text-espresso-soft">
                        <span>Dîner Terroir & Grillades</span>
                        <span className="font-semibold text-espresso">
                          {formatXaf(dinnerSubtotal)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-ochre-muted">
                      Total Estimé (XAF)
                    </span>
                    <span className="font-display text-3xl font-bold text-terracotta">
                      {formatXaf(estimatedTotal)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-ochre-muted">
                    Paiement flexible à l&apos;arrivée (Espèces FCFA, Orange
                    Money, MTN MoMo ou facturation ONG).
                  </p>

                  {bookingError && (
                    <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                      {bookingError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={bookingLoading}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-terracotta-dark disabled:opacity-60"
                  >
                    {bookingLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enregistrement en cours...
                      </>
                    ) : (
                      <>
                        Confirmer ma Réservation
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-ochre-muted">
                    <Sparkles className="h-3.5 w-3.5 text-terracotta" />
                    Reçu instantané + lien de confirmation WhatsApp
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      <div className="sahel-divider mx-auto max-w-5xl" />

      {/* SECTION 3: LIVE RESERVATION TRACKER */}
      <section
        id="suivi"
        className="mx-auto max-w-5xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-sand-line bg-white p-6 shadow-lg shadow-espresso/5 sm:p-10">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
              Suivi en Temps Réel
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-espresso sm:text-4xl">
              Consulter votre Réservation
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-ochre-muted">
              Entrez votre code de dossier{" "}
              <span className="font-mono font-semibold text-espresso">
                RPM-2027-XXXX
              </span>{" "}
              pour vérifier le statut de votre chambre ou de votre transfert
              aéroport.
            </p>
          </div>

          <form
            onSubmit={handleLookupSubmit}
            className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              placeholder={`Ex. ${DEMO_LOOKUP_CODE}`}
              className="flex-1 rounded-full border border-sand-line bg-sand/50 px-5 py-3 text-sm font-mono uppercase text-espresso outline-none focus:border-terracotta focus:bg-white"
            />
            <button
              type="submit"
              disabled={lookupLoading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-espresso-soft disabled:opacity-60"
            >
              {lookupLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              Vérifier
            </button>
          </form>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={handleDemoLookup}
              className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold-soft px-4 py-1.5 text-xs font-medium text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <Sparkles className="h-3.5 w-3.5 text-terracotta" />
              Tester avec le code démo :{" "}
              <span className="font-mono font-bold">{DEMO_LOOKUP_CODE}</span>
            </button>
          </div>

          {lookupError && (
            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-200 bg-red-50 px-5 py-3.5 text-center text-sm text-red-700">
              {lookupError}
            </div>
          )}

          {lookupResult && (
            <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-gold/40 bg-sand/60 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand-line pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-ochre-muted">
                    Dossier Relais de la Porte Mayo
                  </p>
                  <p className="mt-0.5 font-mono text-xl font-bold text-espresso">
                    {lookupResult.reference_code || lookupCode}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${
                    getStatusDisplay(lookupResult.status).badgeClass
                  }`}
                >
                  {getStatusDisplay(lookupResult.status).label}
                </span>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-ochre-muted">Client</p>
                  <p className="mt-0.5 text-sm font-semibold text-espresso">
                    {lookupResult.customer_name || "Client du Relais"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ochre-muted">Date & Arrivée</p>
                  <p className="mt-0.5 text-sm font-semibold text-espresso">
                    {lookupResult.scheduled_date || "—"}
                    {lookupResult.scheduled_time
                      ? ` à ${lookupResult.scheduled_time}`
                      : ""}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-ochre-muted">Prestation réservée</p>
                  <p className="mt-0.5 text-sm font-medium text-espresso">
                    {lookupResult.summary || "Séjour au Relais de la Porte Mayo"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ochre-muted">Montant total</p>
                  <p className="font-display mt-0.5 text-2xl font-bold text-terracotta">
                    {formatXaf(Number(lookupResult.total_xaf || 0))}
                  </p>
                </div>
                <div className="flex items-end sm:justify-end">
                  <a
                    href={buildWhatsAppLink(
                      `Bonjour ${BUSINESS_NAME}, je souhaite un renseignement concernant ma réservation ${lookupResult.reference_code || lookupCode}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Écrire à la Réception
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="sahel-divider mx-auto max-w-5xl" />

      {/* SECTION 4: MISSIONS ONG, SEMINAIRES & EXCURSIONS + DOMAYO LOCATION */}
      <section
        id="missions"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="rounded-3xl border border-sand-line bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-terracotta-soft px-3.5 py-1 text-xs font-semibold text-terracotta-dark">
              <Building2 className="h-3.5 w-3.5" />
              Missions ONG · Séminaires · Excursions
            </div>
            <h2 className="font-display mt-3 text-3xl font-semibold text-espresso sm:text-4xl">
              Devis Groupes, Rhumsiki & Parc de Waza
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ochre-muted">
              Vous organisez une mission humanitaire, un atelier institutionnel
              ou une découverte du paysage lunaire de Rhumsiki et de la faune du
              Parc National de Waza ? Recevez une proposition sur mesure sous
              24h.
            </p>

            {inquirySuccess && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <p>{inquirySuccess}</p>
              </div>
            )}

            {inquiryError && (
              <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {inquiryError}
              </div>
            )}

            <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="inquiry_topic"
                  className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                >
                  Objet de la demande
                </label>
                <select
                  id="inquiry_topic"
                  value={inquiryTopic}
                  onChange={(e) =>
                    setInquiryTopic(
                      e.target.value as (typeof INQUIRY_TOPICS)[number]
                    )
                  }
                  className="mt-1.5 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                >
                  {INQUIRY_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry_name"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                  >
                    Nom & Prénom *
                  </label>
                  <input
                    id="inquiry_name"
                    type="text"
                    required
                    placeholder="Ex. Dr. Oumarou Sali"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry_phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                  >
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="inquiry_phone"
                    type="tel"
                    required
                    placeholder="+237 6XX XX XX XX"
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="inquiry_email"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                  >
                    E-mail
                  </label>
                  <input
                    id="inquiry_email"
                    type="email"
                    placeholder="contact@ong.org"
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-sand-line bg-sand/50 px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry_org"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                  >
                    Organisation
                  </label>
                  <input
                    id="inquiry_org"
                    type="text"
                    placeholder="ONG / Société"
                    value={inquiryOrg}
                    onChange={(e) => setInquiryOrg(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-sand-line bg-sand/50 px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry_group"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                  >
                    Participants
                  </label>
                  <input
                    id="inquiry_group"
                    type="text"
                    placeholder="Ex. 12 pers."
                    value={inquiryGroupSize}
                    onChange={(e) => setInquiryGroupSize(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-sand-line bg-sand/50 px-3.5 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry_message"
                  className="block text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                >
                  Détails de votre projet (dates, chambres, restauration,
                  véhicule 4×4...) *
                </label>
                <textarea
                  id="inquiry_message"
                  rows={4}
                  required
                  placeholder="Précisez vos dates souhaitées, le nombre de chambres ou l'itinéraire d'excursion envisagé (Rhumsiki, Parc de Waza, Monts Mandara)..."
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-sand-line bg-sand/50 px-4 py-2.5 text-sm text-espresso outline-none focus:border-terracotta focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={inquiryLoading}
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-sm font-semibold text-gold transition-colors hover:bg-espresso-soft disabled:opacity-60"
              >
                {inquiryLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    Envoyer ma Demande de Devis
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quartier Domayo Location & Contact Card */}
          <div
            id="contact"
            className="flex flex-col justify-between rounded-3xl border border-gold/35 bg-espresso p-7 text-sand shadow-lg sm:p-9 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Accès & Coordonnées
              </p>
              <h3 className="font-display mt-2 text-3xl font-semibold text-sand">
                Nous trouver à Maroua
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-sand/80">
                Situé dans le quartier résidentiel et calme de{" "}
                <strong className="text-gold">Domayo</strong>, le Relais de la
                Porte Mayo offre un accès rapide au centre-ville, aux bureaux
                des organisations internationales et à l&apos;axe menant vers
                l&apos;Aéroport de Maroua-Salak.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta/25 text-gold">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Adresse
                    </p>
                    <p className="mt-0.5 text-sm text-sand">{BUSINESS_ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta/25 text-gold">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Horaires
                    </p>
                    <p className="mt-0.5 text-sm text-sand">{BUSINESS_HOURS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta/25 text-gold">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Ligne Réception & WhatsApp
                    </p>
                    <div className="mt-1 space-y-1 text-sm">
                      <a
                        href={buildWhatsAppLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block font-semibold text-white hover:text-gold"
                      >
                        {PHONES.whatsappDisplay} (WhatsApp Direct)
                      </a>
                      <a
                        href={`tel:${PHONES.secondary1.replace(/\s+/g, "")}`}
                        className="block text-sand/80 hover:text-gold"
                      >
                        {PHONES.secondary1}
                      </a>
                      <a
                        href={`tel:${PHONES.secondary2.replace(/\s+/g, "")}`}
                        className="block text-sand/80 hover:text-gold"
                      >
                        {PHONES.secondary2}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-gold/25 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                Repères de distance depuis le Relais
              </p>
              <ul className="mt-3 space-y-2 text-xs text-sand/85">
                <li className="flex items-center justify-between">
                  <span>Aéroport Maroua-Salak</span>
                  <span className="font-semibold text-gold">~25 min</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Centre-ville & Marché Artisanal</span>
                  <span className="font-semibold text-gold">~8 min</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Excursion Rhumsiki (Monts Mandara)</span>
                  <span className="font-semibold text-gold">Journée</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Parc National de Waza</span>
                  <span className="font-semibold text-gold">Excursion</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FOOTER WITH /ADMIN LINK */}
      <footer className="border-t border-sand-line bg-sand-deep/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row lg:px-8">
          <div className="text-center md:text-left">
            <p className="font-display text-2xl font-semibold text-espresso">
              {BUSINESS_NAME}
            </p>
            <p className="mt-1 text-xs text-ochre-muted">{BUSINESS_ADDRESS}</p>
            <p className="mt-1 text-xs text-ochre-muted">
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits
              réservés.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-espresso-soft">
            <a href="#chambres" className="hover:text-terracotta">
              Chambres
            </a>
            <a href="#reservation" className="hover:text-terracotta">
              Réservation
            </a>
            <a href="#suivi" className="hover:text-terracotta">
              Suivi
            </a>
            <a href="#missions" className="hover:text-terracotta">
              Missions & Excursions
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-sand-line bg-white px-3.5 py-1.5 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <Calendar className="h-3.5 w-3.5 text-terracotta" />
              Espace Personnel
            </Link>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={buildWhatsAppLink(
          `Bonjour ${BUSINESS_NAME} (Maroua), je souhaite réserver ou obtenir un renseignement.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter le Relais de la Porte Mayo sur WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-black/25 transition-transform hover:scale-105 hover:bg-emerald-800"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Réception</span>
      </a>
    </div>
  );
}
