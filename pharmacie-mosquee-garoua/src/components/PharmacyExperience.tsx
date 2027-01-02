"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Baby,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Pill,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONES,
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  SAMPLE_REFERENCE_CODE,
  WHATSAPP_BASE_URL,
  buildWhatsAppLink,
  formatXaf,
  type CatalogCategory,
  type CatalogItem,
} from "@/lib/catalog";

interface BookingReceipt {
  reference_code: string;
  item_name: string;
  quantity: number;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  customer_name: string;
  status: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  customer_phone?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
  details?: Record<string, unknown>;
}

const STATUS_LABELS: Record<
  string,
  { label: string; badgeClass: string; step: number }
> = {
  pending: {
    label: "En attente de validation",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    step: 1,
  },
  confirmed: {
    label: "Validée par l'officine",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    step: 2,
  },
  in_progress: {
    label: "En cours de préparation",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    step: 2,
  },
  ready: {
    label: "Prête au comptoir",
    badgeClass: "bg-[#059669] text-white border-[#059669]",
    step: 3,
  },
  completed: {
    label: "Retirée / Délivrée",
    badgeClass: "bg-[#064E3B] text-white border-[#064E3B]",
    step: 4,
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    step: 0,
  },
};

const TIME_SLOTS = [
  "08h00",
  "09h30",
  "11h00",
  "12h30",
  "14h30",
  "16h00",
  "17h30",
  "19h00",
];

const INQUIRY_TOPICS = [
  "Vérification de disponibilité médicament",
  "Prise en charge Mutuelle / Assurance",
  "Conseil pharmaceutique & posologie",
  "Pharmacie de garde & urgence",
];

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function PharmacyExperience() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Catalog & Order state
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>("Tous");
  const [selectedItemId, setSelectedItemId] = useState<string>(
    CATALOG_ITEMS[0].id
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [pickupMode, setPickupMode] = useState<
    "retrait_express" | "preparation_ordonnance" | "conseil_comptoir"
  >("preparation_ordonnance");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayIsoDate);
  const [scheduledTime, setScheduledTime] = useState("11h00");
  const [prescriptionNote, setPrescriptionNote] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Lookup state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupRecord | null>(null);

  // Inquiry state
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqTopic, setInqTopic] = useState(INQUIRY_TOPICS[0]);
  const [inqInsurance, setInqInsurance] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const orderFormRef = useRef<HTMLDivElement | null>(null);
  const trackerRef = useRef<HTMLElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Tous") return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedItem: CatalogItem = useMemo(() => {
    return (
      CATALOG_ITEMS.find((item) => item.id === selectedItemId) ||
      CATALOG_ITEMS[0]
    );
  }, [selectedItemId]);

  const estimatedTotal = selectedItem.priceXaf * quantity;

  function handleSelectCatalogItem(item: CatalogItem) {
    setSelectedItemId(item.id);
    setQuantity(1);
    setPickupMode(
      item.requiresRx ? "preparation_ordonnance" : "retrait_express"
    );
    setReceipt(null);
    setOrderError(null);
    orderFormRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  async function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOrderError(null);
    setOrderLoading(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          item_id: selectedItem.id,
          quantity,
          pickup_mode: pickupMode,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          prescription_note: prescriptionNote,
          notes: orderNotes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setOrderError(
          payload.error ||
            "Impossible de valider votre commande. Vérifiez les champs saisis."
        );
        return;
      }

      setReceipt(payload as BookingReceipt);
      setLookupCode(payload.reference_code);
    } catch {
      setOrderError(
        "Erreur de connexion au serveur. Veuillez réessayer ou nous contacter sur WhatsApp."
      );
    } finally {
      setOrderLoading(false);
    }
  }

  async function runLookup(codeToSearch: string) {
    const normalized = codeToSearch.trim().toUpperCase();
    if (!normalized) {
      setLookupError(
        `Veuillez saisir votre référence (ex. ${SAMPLE_REFERENCE_CODE}).`
      );
      return;
    }

    setLookupCode(normalized);
    setLookupError(null);
    setLookupResult(null);
    setLookupLoading(true);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(normalized)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setLookupError(
          payload.error || "Aucune commande trouvée pour cette référence."
        );
        return;
      }
      setLookupResult(payload.record as LookupRecord);
    } catch {
      setLookupError("Impossible de joindre le service de suivi actuellement.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleLookupSubmit(e: React.FormEvent) {
    e.preventDefault();
    await runLookup(lookupCode);
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInqError(null);
    setInqSuccess(null);
    setInqLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inqName,
          customer_phone: inqPhone,
          customer_email: inqEmail,
          topic: inqTopic,
          insurance_provider: inqInsurance,
          message: inqMessage,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setInqError(
          payload.error || "Impossible d'envoyer votre demande pour le moment."
        );
        return;
      }

      setInqSuccess(
        payload.message ||
          "Votre demande a bien été transmise à notre équipe officinale."
      );
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqInsurance("");
      setInqMessage("");
    } catch {
      setInqError(
        "Erreur réseau. Vous pouvez nous joindre directement par téléphone ou WhatsApp."
      );
    } finally {
      setInqLoading(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    }
  }

  const heroHighlights = [
    {
      icon: ShieldCheck,
      title: "Médicaments Authentiques & Certifiés",
      desc: "Traçabilité rigoureuse, chaîne du froid respectée et approvisionnement agréé.",
    },
    {
      icon: FileText,
      title: "Préparation Express d'Ordonnances",
      desc: "Réservez à l'avance et retirez votre traitement au comptoir sans attente.",
    },
    {
      icon: HeartPulse,
      title: "Prise de Tension & Glycémie",
      desc: "Contrôle rapide au comptoir et accompagnement personnalisé des patients.",
    },
    {
      icon: Baby,
      title: "Parapharmacie & Santé Mère-Enfant",
      desc: "Soins pédiatriques, dermo-cosmétique et cures adaptées au climat du Nord.",
    },
  ];

  const lookupStatusMeta =
    STATUS_LABELS[lookupResult?.status || "pending"] || STATUS_LABELS.pending;

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#0F241D]">
      {/* Top Announcement Bar */}
      <div className="bg-[#064E3B] text-[#F8FAF9] text-xs sm:text-[13px] py-2.5 px-4 border-b border-[#C59B5F]/25">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#C59B5F]" />
            <span className="font-medium tracking-wide">
              Quartier Poumpoumré · En face de la Grande Mosquée, Garoua
            </span>
          </div>
          <div className="flex items-center gap-4 text-[#D9EFE6]">
            <span className="hidden md:inline">
              Lun–Sam 07h30–20h30 · Gardes selon calendrier officiel
            </span>
            <a
              href="tel:+237694799979"
              className="font-semibold text-white hover:text-[#C59B5F] transition-colors"
            >
              +237 6 94 79 99 79
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 glass-nav border-b border-[#064E3B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-xl bg-[#064E3B] text-white flex items-center justify-center shadow-sm ring-1 ring-[#C59B5F]/40 group-hover:bg-[#059669] transition-colors">
              <span className="relative flex items-center justify-center w-6 h-6">
                <span className="absolute w-5 h-1.5 bg-white rounded-full" />
                <span className="absolute h-5 w-1.5 bg-white rounded-full" />
              </span>
            </div>
            <div>
              <p className="font-display text-lg sm:text-xl font-semibold text-[#064E3B] leading-tight">
                {BUSINESS_NAME}
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#4B6159] font-medium">
                Officine · Poumpoumré, Garoua
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#2C463D]">
            <a
              href="#catalogue"
              className="hover:text-[#059669] transition-colors"
            >
              Catalogue & Kits
            </a>
            <a
              href="#commander"
              className="hover:text-[#059669] transition-colors"
            >
              Ordonnance Express
            </a>
            <a
              href="#suivi"
              className="hover:text-[#059669] transition-colors"
            >
              Suivi Commande
            </a>
            <a
              href="#disponibilite"
              className="hover:text-[#059669] transition-colors"
            >
              Disponibilité & Mutuelles
            </a>
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href={buildWhatsAppLink(
                "Bonjour Pharmacie de La Grande Mosquée (Garoua), j'aimerais vérifier la disponibilité d'un médicament."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#064E3B]/20 text-sm font-semibold text-[#064E3B] hover:border-[#059669] hover:bg-[#059669]/5 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#059669]" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => handleSelectCatalogItem(CATALOG_ITEMS[0])}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#059669] transition-colors shadow-sm cursor-pointer"
            >
              Ordonnance
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg border border-[#064E3B]/15 text-[#064E3B]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#064E3B]/10 bg-[#F8FAF9] px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2.5 text-sm font-medium text-[#064E3B]">
              <a
                href="#catalogue"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                Catalogue & Kits Santé
              </a>
              <a
                href="#commander"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                Commander / Ordonnance Express
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                Suivi de Commande
              </a>
              <a
                href="#disponibilite"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                Disponibilité Médicament & Mutuelles
              </a>
            </div>
            <div className="pt-2 flex gap-2">
              <a
                href="tel:+237694799979"
                className="flex-1 text-center py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold"
              >
                Appeler l&apos;officine
              </a>
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2.5 rounded-xl border border-[#059669] text-[#059669] text-sm font-semibold"
              >
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1: Editorial Pharmacy Hero */}
      <section className="relative overflow-hidden editorial-grid-bg pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#C59B5F]/40 shadow-xs">
                <MapPin className="w-4 h-4 text-[#C59B5F]" />
                <span className="text-xs sm:text-sm font-semibold text-[#064E3B] tracking-wide">
                  Quartier Poumpoumré · En face de la Grande Mosquée, Garoua
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#064E3B] leading-[1.1] tracking-tight">
                L&apos;exigence officinale au cœur de{" "}
                <span className="text-[#059669] italic font-medium">
                  Garoua
                </span>
                .
              </h1>

              <p className="text-base sm:text-lg text-[#4B6159] leading-relaxed max-w-xl">
                À la <strong className="text-[#064E3B]">{BUSINESS_NAME}</strong>
                , nos pharmaciens vous accompagnent chaque jour avec des
                médicaments authentiques certifiés, une préparation prioritaire
                de vos ordonnances et des conseils santé adaptés à toute la
                famille dans la Région du Nord.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectCatalogItem(CATALOG_ITEMS[0])}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#064E3B] text-white font-semibold text-sm sm:text-base hover:bg-[#059669] transition-all shadow-md shadow-[#064E3B]/15 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Commander / Réserver une Ordonnance
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#suivi"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white border border-[#064E3B]/15 text-[#064E3B] font-semibold text-sm sm:text-base hover:border-[#059669] hover:text-[#059669] transition-colors"
                >
                  <Search className="w-4 h-4" />
                  Suivre ma référence
                </a>
              </div>

              {/* Clinical Trust Strip */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {heroHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/95 border border-[#064E3B]/8 shadow-xs hover:border-[#059669]/30 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#059669]/10 text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-sm font-semibold text-[#064E3B] leading-snug">
                          {item.title}
                        </h2>
                        <p className="text-xs text-[#4B6159] mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Hero Editorial Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-[28px] overflow-hidden border border-[#064E3B]/15 shadow-2xl shadow-[#064E3B]/12 bg-[#064E3B]">
                <img
                  src="/images/hero.jpg"
                  alt="Pharmacie de La Grande Mosquée à Garoua — Officine moderne au Quartier Poumpoumré"
                  className="w-full h-[380px] sm:h-[490px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/85 via-[#064E3B]/20 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-xs font-semibold text-[#064E3B] shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#059669] animate-pulse" />
                    Officine Ouverte · Garoua
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#064E3B]/85 text-[#F6EFE2] text-xs font-medium border border-[#C59B5F]/40">
                    <Sparkles className="w-3.5 h-3.5 text-[#C59B5F]" />
                    Conseil Pharmacien
                  </span>
                </div>

                {/* Bottom Overlay Info Card */}
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/60 shadow-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#C59B5F] font-bold">
                        Horaires & Permanences
                      </p>
                      <p className="text-sm font-semibold text-[#064E3B] mt-0.5">
                        Lun–Sam 07h30–20h30
                      </p>
                      <p className="text-xs text-[#4B6159] mt-0.5">
                        Gardes & Urgences Pharmaceutiques selon calendrier
                        officiel
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href="tel:+237694799979"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] text-white text-xs sm:text-sm font-semibold hover:bg-[#064E3B] transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        +237 6 94 79 99 79
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Parapharmacy, Wellness Kits & Prescription Pre-Order Catalog */}
      <section
        id="catalogue"
        className="py-16 sm:py-24 bg-white border-y border-[#064E3B]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#C59B5F] mb-2">
                Catalogue Officinal & Pré-Commande
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#064E3B]">
                Ordonnances Express, Kits Santé & Parapharmacie
              </h2>
              <p className="text-sm sm:text-base text-[#4B6159] mt-3 leading-relaxed">
                Sélectionnez un service ou un pack santé ci-dessous pour
                pré-remplir votre réservation. Vous recevez instantanément un
                reçu officiel{" "}
                <span className="font-semibold text-[#064E3B]">
                  PGM-2027-XXXX
                </span>{" "}
                prêt à partager sur WhatsApp.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATALOG_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#064E3B] text-white shadow-sm"
                        : "bg-[#F8FAF9] text-[#4B6159] border border-[#064E3B]/12 hover:border-[#059669] hover:text-[#064E3B]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Catalog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {filteredItems.map((item) => {
              const isSelected = selectedItem.id === item.id;
              return (
                <article
                  key={item.id}
                  onClick={() => handleSelectCatalogItem(item)}
                  className={`group rounded-3xl p-6 border transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#F8FAF9] border-[#059669] ring-2 ring-[#059669]/20 shadow-lg shadow-[#064E3B]/8"
                      : "bg-white border-[#064E3B]/12 hover:border-[#059669]/50 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#059669]/10 text-[#064E3B]">
                        <Pill className="w-3 h-3 text-[#059669]" />
                        {item.category}
                      </span>
                      <span className="text-[11px] font-medium text-[#C59B5F] bg-[#F6EFE2] px-2.5 py-1 rounded-full">
                        {item.prepTime}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#064E3B] group-hover:text-[#059669] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs font-medium text-[#4B6159] mt-1">
                      {item.tag}
                    </p>

                    <p className="text-sm text-[#4B6159] mt-3 leading-relaxed">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.contents.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2 text-xs text-[#2C463D]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#064E3B]/10 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#4B6159]">
                        Tarif indicatif
                      </p>
                      <p className="text-lg font-bold text-[#064E3B]">
                        {formatXaf(item.priceXaf)}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                        isSelected
                          ? "bg-[#059669] text-white"
                          : "bg-[#064E3B]/8 text-[#064E3B] group-hover:bg-[#064E3B] group-hover:text-white"
                      }`}
                    >
                      {isSelected ? "Sélectionné" : "Choisir"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Order / Prescription Pre-Order Form */}
          <div
            id="commander"
            ref={orderFormRef}
            className="scroll-mt-24 rounded-[32px] bg-[#F8FAF9] border border-[#064E3B]/15 p-6 sm:p-10 shadow-sm"
          >
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
              {/* Left Summary Sidebar */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#064E3B] text-white text-xs font-semibold">
                    <Stethoscope className="w-3.5 h-3.5 text-[#C59B5F]" />
                    Préparation & Retrait Comptoir
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#064E3B] mt-3">
                    Finaliser votre réservation officinale
                  </h3>
                  <p className="text-sm text-[#4B6159] mt-2 leading-relaxed">
                    Notre équipe prépare votre commande ou ordonnance à
                    l&apos;avance. Le règlement s&apos;effectue au retrait au
                    comptoir (Espèces, Orange Money, MTN MoMo ou prise en charge
                    mutuelle).
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-5 border border-[#064E3B]/12 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#C59B5F] font-bold">
                        Article sélectionné
                      </p>
                      <p className="font-display text-lg font-semibold text-[#064E3B] mt-0.5">
                        {selectedItem.name}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#059669] whitespace-nowrap">
                      {formatXaf(selectedItem.priceXaf)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#064E3B]/10">
                    <span className="text-sm font-medium text-[#4B6159]">
                      Quantité
                    </span>
                    <div className="inline-flex items-center gap-3 bg-[#F8FAF9] border border-[#064E3B]/15 rounded-full px-2 py-1">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-7 h-7 rounded-full bg-white text-[#064E3B] font-bold shadow-xs hover:bg-[#064E3B] hover:text-white transition-colors cursor-pointer"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-bold text-[#064E3B]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                        className="w-7 h-7 rounded-full bg-white text-[#064E3B] font-bold shadow-xs hover:bg-[#064E3B] hover:text-white transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#064E3B]/10">
                    <span className="text-sm font-semibold text-[#064E3B]">
                      Total indicatif
                    </span>
                    <span className="text-xl font-bold text-[#064E3B]">
                      {formatXaf(estimatedTotal)}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#064E3B] text-white p-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-[#C59B5F] text-xs font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    Confidentialité Médicale
                  </div>
                  <p className="text-xs text-[#D9EFE6] leading-relaxed">
                    Vos ordonnances et données patients sont traitées en toute
                    discrétion par nos pharmaciens diplômés. Pour envoyer une
                    photo d&apos;ordonnance, utilisez le bouton WhatsApp dès la
                    confirmation.
                  </p>
                </div>
              </div>

              {/* Right Form or Receipt */}
              <div className="lg:col-span-7">
                {receipt ? (
                  <div className="rounded-3xl bg-white border-2 border-[#059669] p-6 sm:p-8 shadow-md space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#059669]/12 text-[#059669] flex items-center justify-center">
                          <CheckCircle2 className="w-7 h-7" />
                        </div>
                        <div>
                          <p className="text-xs uppercase tracking-wider font-bold text-[#059669]">
                            Commande Enregistrée
                          </p>
                          <h4 className="font-display text-2xl font-semibold text-[#064E3B]">
                            Reçu Officinal Confirmé
                          </h4>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyCode(receipt.reference_code)}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F8FAF9] border border-[#064E3B]/15 text-xs font-bold text-[#064E3B] hover:border-[#059669] cursor-pointer"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#059669]" />
                            Copié !
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            {receipt.reference_code}
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#F8FAF9] border border-[#064E3B]/10 text-sm">
                      <div>
                        <p className="text-xs text-[#4B6159]">
                          Référence de suivi
                        </p>
                        <p className="font-bold text-[#064E3B] text-base">
                          {receipt.reference_code}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#4B6159]">
                          Patient / Client
                        </p>
                        <p className="font-semibold text-[#064E3B]">
                          {receipt.customer_name}
                        </p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs text-[#4B6159]">
                          Résumé de la commande
                        </p>
                        <p className="font-semibold text-[#064E3B]">
                          {receipt.summary}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#4B6159]">
                          Retrait souhaité
                        </p>
                        <p className="font-semibold text-[#064E3B]">
                          {receipt.scheduled_date} à {receipt.scheduled_time}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#4B6159]">
                          Montant indicatif
                        </p>
                        <p className="font-bold text-[#059669] text-base">
                          {formatXaf(receipt.total_xaf)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={receipt.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 min-w-[220px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#059669] text-white font-semibold text-sm hover:bg-[#064E3B] transition-colors shadow-sm"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Envoyer sur WhatsApp (avec photo ordonnance)
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          trackerRef.current?.scrollIntoView({
                            behavior: "smooth",
                          });
                          runLookup(receipt.reference_code);
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-[#064E3B]/20 text-[#064E3B] font-semibold text-sm hover:bg-[#F8FAF9] cursor-pointer"
                      >
                        <Search className="w-4 h-4" />
                        Suivre cette référence
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="text-xs font-semibold text-[#4B6159] hover:text-[#064E3B] underline underline-offset-4 cursor-pointer"
                    >
                      Passer une autre commande ou ordonnance
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleOrderSubmit}
                    className="rounded-3xl bg-white border border-[#064E3B]/12 p-6 sm:p-8 space-y-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="order-item"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                        >
                          Service ou Pack sélectionné
                        </label>
                        <select
                          id="order-item"
                          value={selectedItemId}
                          onChange={(e) => setSelectedItemId(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm font-medium text-[#064E3B] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15"
                        >
                          {CATALOG_ITEMS.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.name} — {formatXaf(item.priceXaf)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-2">
                          Mode de prise en charge au comptoir
                        </span>
                        <div className="grid sm:grid-cols-3 gap-2.5">
                          {[
                            {
                              value: "preparation_ordonnance" as const,
                              label: "Préparation Ordonnance",
                            },
                            {
                              value: "retrait_express" as const,
                              label: "Retrait Express",
                            },
                            {
                              value: "conseil_comptoir" as const,
                              label: "Avec Conseil Pharmacien",
                            },
                          ].map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setPickupMode(opt.value)}
                              className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                                pickupMode === opt.value
                                  ? "bg-[#064E3B] text-white border-[#064E3B]"
                                  : "bg-[#F8FAF9] text-[#2C463D] border-[#064E3B]/15 hover:border-[#059669]"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="order-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                        >
                          Nom complet *
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          required
                          placeholder="Ex. Aminatou Bello"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="order-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                        >
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          id="order-phone"
                          type="tel"
                          required
                          placeholder="Ex. +237 6 94 00 00 00"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="order-date"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                        >
                          Date de retrait *
                        </label>
                        <input
                          id="order-date"
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="order-time"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                        >
                          Créneau souhaité *
                        </label>
                        <select
                          id="order-time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="order-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                        >
                          E-mail (optionnel)
                        </label>
                        <input
                          id="order-email"
                          type="email"
                          placeholder="nom@exemple.cm"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="order-rx"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                        >
                          Détails de l&apos;ordonnance ou produits souhaités
                        </label>
                        <textarea
                          id="order-rx"
                          rows={3}
                          placeholder="Indiquez le nom des médicaments, dosages, nom du médecin prescripteur ou votre mutuelle..."
                          value={prescriptionNote}
                          onChange={(e) => setPrescriptionNote(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="order-notes"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                        >
                          Notes complémentaires (allergies, âge enfant, etc.)
                        </label>
                        <input
                          id="order-notes"
                          type="text"
                          placeholder="Optionnel"
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm text-[#0F241D] focus:outline-none focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15"
                        />
                      </div>
                    </div>

                    {orderError && (
                      <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-700 font-medium">
                        {orderError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={orderLoading}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#064E3B] text-white font-semibold text-sm sm:text-base hover:bg-[#059669] disabled:opacity-60 transition-all shadow-md shadow-[#064E3B]/15 cursor-pointer"
                    >
                      {orderLoading
                        ? "Enregistrement en cours..."
                        : `Valider la réservation · ${formatXaf(estimatedTotal)}`}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Live Order / Prescription Tracker */}
      <section
        id="suivi"
        ref={trackerRef}
        className="py-16 sm:py-24 bg-[#064E3B] text-white relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.22em] font-bold text-[#C59B5F] mb-2">
              Suivi Officinal en Temps Réel
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Vérifier l&apos;état de votre ordonnance ou commande
            </h2>
            <p className="text-sm sm:text-base text-[#D9EFE6] mt-3">
              Saisissez votre code de référence{" "}
              <span className="font-semibold text-white">PGM-2027-XXXX</span>{" "}
              pour savoir si votre préparation est prête au comptoir du Quartier
              Poumpoumré.
            </p>
          </div>

          <div className="rounded-3xl bg-white/8 backdrop-blur-md border border-white/15 p-5 sm:p-8">
            <form
              onSubmit={handleLookupSubmit}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-[#9CC5B5] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value.toUpperCase())}
                  placeholder={`Ex. ${SAMPLE_REFERENCE_CODE}`}
                  className="w-full rounded-full bg-white text-[#0F241D] pl-12 pr-5 py-3.5 text-sm sm:text-base font-semibold tracking-wide placeholder:text-[#6B8279] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]"
                />
              </div>
              <button
                type="submit"
                disabled={lookupLoading}
                className="px-7 py-3.5 rounded-full bg-[#C59B5F] text-[#043629] font-bold text-sm sm:text-base hover:bg-[#d6ad72] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {lookupLoading ? "Recherche..." : "Rechercher"}
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs text-[#D9EFE6]">
              <span>Vous souhaitez tester le suivi instantanément ?</span>
              <button
                type="button"
                onClick={() => runLookup(SAMPLE_REFERENCE_CODE)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 hover:bg-white/20 text-white font-semibold border border-white/20 transition-colors cursor-pointer"
              >
                <Activity className="w-3.5 h-3.5 text-[#C59B5F]" />
                Essayer la démo : {SAMPLE_REFERENCE_CODE}
              </button>
            </div>

            {lookupError && (
              <div className="mt-6 rounded-2xl bg-rose-950/50 border border-rose-400/40 px-5 py-4 text-sm text-rose-100">
                {lookupError}
              </div>
            )}

            {lookupResult && (
              <div className="mt-6 rounded-2xl bg-white text-[#0F241D] p-6 shadow-xl space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#064E3B]/10">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#4B6159] font-semibold">
                      Référence Officinale
                    </p>
                    <p className="font-display text-2xl font-bold text-[#064E3B]">
                      {lookupResult.reference_code || lookupCode}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border ${lookupStatusMeta.badgeClass}`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {lookupStatusMeta.label}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#4B6159]">Patient / Client</p>
                    <p className="font-semibold text-[#064E3B] mt-0.5">
                      {lookupResult.customer_name || "Patient Officine"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4B6159]">Retrait prévu</p>
                    <p className="font-semibold text-[#064E3B] mt-0.5">
                      {lookupResult.scheduled_date || "—"}{" "}
                      {lookupResult.scheduled_time
                        ? `à ${lookupResult.scheduled_time}`
                        : ""}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4B6159]">Montant indicatif</p>
                    <p className="font-bold text-[#059669] mt-0.5">
                      {typeof lookupResult.total_xaf === "number"
                        ? formatXaf(lookupResult.total_xaf)
                        : "Au comptoir"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4B6159]">Comptoir</p>
                    <p className="font-semibold text-[#064E3B] mt-0.5">
                      Poumpoumré, Garoua
                    </p>
                  </div>
                </div>

                {lookupResult.summary && (
                  <div className="rounded-xl bg-[#F8FAF9] border border-[#064E3B]/10 px-4 py-3 text-sm text-[#2C463D]">
                    <span className="font-semibold text-[#064E3B]">
                      Détail :{" "}
                    </span>
                    {lookupResult.summary}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: Vérification de Disponibilité Médicament & Mutuelles + Location & 3 Phones */}
      <section id="disponibilite" className="py-16 sm:py-24 bg-[#F8FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Inquiry Form */}
            <div className="lg:col-span-7 rounded-[28px] bg-white border border-[#064E3B]/12 p-6 sm:p-9 shadow-xs">
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-[#C59B5F] mb-2">
                Service Pharmacien · Réponse Rapide
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#064E3B]">
                Vérification de Disponibilité Médicament & Mutuelles
              </h2>
              <p className="text-sm text-[#4B6159] mt-2 leading-relaxed">
                Recherchez un médicament spécifique, une spécialité pédiatrique
                ou vérifiez la prise en charge de votre mutuelle santé avant de
                vous déplacer à Poumpoumré.
              </p>

              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                    >
                      Votre nom *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="Ex. Oumarou Moussa"
                      value={inqName}
                      onChange={(e) => setInqName(e.target.value)}
                      className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm focus:outline-none focus:border-[#059669]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                    >
                      Téléphone *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+237 6 XX XX XX XX"
                      value={inqPhone}
                      onChange={(e) => setInqPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm focus:outline-none focus:border-[#059669]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-topic"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                    >
                      Objet de la demande *
                    </label>
                    <select
                      id="inq-topic"
                      value={inqTopic}
                      onChange={(e) => setInqTopic(e.target.value)}
                      className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm text-[#064E3B] font-medium focus:outline-none focus:border-[#059669]"
                    >
                      {INQUIRY_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-insurance"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                    >
                      Mutuelle / Assurance (optionnel)
                    </label>
                    <input
                      id="inq-insurance"
                      type="text"
                      placeholder="Ex. AXA, Allianz, Ascoma, Activa..."
                      value={inqInsurance}
                      onChange={(e) => setInqInsurance(e.target.value)}
                      className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm focus:outline-none focus:border-[#059669]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                  >
                    E-mail (optionnel)
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    placeholder="nom@exemple.cm"
                    value={inqEmail}
                    onChange={(e) => setInqEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm focus:outline-none focus:border-[#059669]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4B6159] mb-1.5"
                  >
                    Médicament(s) recherché(s) ou question *
                  </label>
                  <textarea
                    id="inq-message"
                    rows={4}
                    required
                    placeholder="Précisez le nom du médicament, le dosage ou votre question sur une prise en charge mutuelle..."
                    value={inqMessage}
                    onChange={(e) => setInqMessage(e.target.value)}
                    className="w-full rounded-xl border border-[#064E3B]/18 bg-[#F8FAF9] px-4 py-3 text-sm focus:outline-none focus:border-[#059669]"
                  />
                </div>

                {inqError && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-700 font-medium">
                    {inqError}
                  </div>
                )}

                {inqSuccess && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 text-xs sm:text-sm text-[#064E3B] font-medium flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                    <span>{inqSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={inqLoading}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#059669] text-white font-semibold text-sm sm:text-base hover:bg-[#064E3B] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {inqLoading
                    ? "Envoi en cours..."
                    : "Vérifier la disponibilité"}
                </button>
              </form>
            </div>

            {/* Poumpoumré Location & All 3 Phones Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[28px] bg-[#064E3B] text-white p-7 sm:p-8 shadow-lg space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#C59B5F] text-xs font-bold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" />
                    Localisation Officine
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-3">
                    Quartier Poumpoumré, Garoua
                  </h3>
                  <p className="text-sm text-[#D9EFE6] mt-2 leading-relaxed">
                    {BUSINESS_ADDRESS}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/8 border border-white/12 p-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C59B5F] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C59B5F]">
                      Horaires d&apos;ouverture
                    </p>
                    <p className="text-sm text-white font-medium mt-1">
                      {BUSINESS_HOURS}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C59B5F]">
                    Nos 3 Lignes Directes
                  </p>
                  {BUSINESS_PHONES.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 hover:bg-white/16 border border-white/12 px-4 py-3.5 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#059669] text-white flex items-center justify-center shrink-0">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[11px] text-[#D9EFE6]">
                            {phone.label}
                          </p>
                          <p className="text-sm sm:text-base font-bold text-white">
                            {phone.display}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#C59B5F]" />
                    </a>
                  ))}
                </div>

                <a
                  href={buildWhatsAppLink(
                    "Bonjour Pharmacie de La Grande Mosquée (Quartier Poumpoumré, Garoua), je souhaite joindre un pharmacien."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full bg-[#C59B5F] text-[#043629] font-bold text-sm hover:bg-[#d8b076] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Discuter sur WhatsApp (+237 6 94 79 99 79)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Clean Editorial Footer */}
      <footer className="bg-[#043629] text-[#D9EFE6] border-t border-[#C59B5F]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
            <div className="space-y-3">
              <p className="font-display text-xl font-semibold text-white">
                {BUSINESS_NAME}
              </p>
              <p className="text-xs sm:text-sm text-[#B8D7CA] leading-relaxed">
                Votre officine de proximité au Quartier Poumpoumré (En face de
                la Grande Mosquée), Garoua — Région du Nord, Cameroun.
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <p className="text-xs uppercase tracking-widest font-bold text-[#C59B5F] mb-2">
                Navigation
              </p>
              <div className="flex flex-col space-y-1.5">
                <a
                  href="#catalogue"
                  className="hover:text-white transition-colors"
                >
                  Catalogue & Kits Santé
                </a>
                <a
                  href="#commander"
                  className="hover:text-white transition-colors"
                >
                  Ordonnance Express
                </a>
                <a href="#suivi" className="hover:text-white transition-colors">
                  Suivi de Commande
                </a>
                <a
                  href="#disponibilite"
                  className="hover:text-white transition-colors"
                >
                  Disponibilité & Mutuelles
                </a>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <p className="text-xs uppercase tracking-widest font-bold text-[#C59B5F] mb-2">
                Contacts Officine
              </p>
              <p className="text-xs text-[#B8D7CA]">{BUSINESS_HOURS}</p>
              <div className="pt-1 space-y-1 text-xs font-medium text-white">
                {BUSINESS_PHONES.map((p) => (
                  <p key={p.tel}>
                    <a
                      href={`tel:${p.tel}`}
                      className="hover:text-[#C59B5F] transition-colors"
                    >
                      {p.display}
                    </a>
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CC5B5]">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME} — Garoua. Tous droits
              réservés.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/8 hover:bg-white/15 text-white font-medium border border-white/12 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#C59B5F]" />
              Portail Officine (Équipe)
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppLink(
          "Bonjour Pharmacie de La Grande Mosquée (Garoua), j'ai une question concernant une ordonnance ou un produit."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter la Pharmacie de La Grande Mosquée sur WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#059669] text-white font-semibold text-sm shadow-xl shadow-[#064E3B]/30 hover:bg-[#064E3B] hover:scale-[1.02] transition-all"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Officine</span>
      </a>
    </div>
  );
}
