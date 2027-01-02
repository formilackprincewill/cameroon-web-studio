"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Baby,
  BadgeCheck,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  HeartHandshake,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Pill,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONES,
  CATALOG_CATEGORIES,
  PHARMACY_CATALOG,
  SAMPLE_REFERENCE_CODE,
  WHATSAPP_BASE_URL,
  type CatalogCategory,
  type PharmacyCatalogItem,
  formatXaf,
} from "@/lib/catalog";

interface OrderReceipt {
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
  record_kind?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getStatusMeta(status?: string): {
  label: string;
  badgeClass: string;
  step: number;
} {
  const normalized = (status || "pending").toLowerCase();
  if (normalized === "completed" || normalized === "resolved") {
    return {
      label: "Prête / Délivrée",
      badgeClass: "bg-emerald-100 text-[#064E3B] border-emerald-200",
      step: 3,
    };
  }
  if (normalized === "confirmed" || normalized === "reviewed") {
    return {
      label: "Confirmée · En préparation",
      badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
      step: 2,
    };
  }
  if (normalized === "cancelled") {
    return {
      label: "Annulée",
      badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
      step: 0,
    };
  }
  return {
    label: "Reçue · En attente de validation",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    step: 1,
  };
}

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Médicaments Authentiques & Contrôlés",
    desc: "Approvisionnement exclusif auprès de grossistes agréés avec traçabilité et chaîne du froid rigoureuse.",
  },
  {
    icon: FileText,
    title: "Préparation & Renouvellement d'Ordonnances",
    desc: "Réservez votre ordonnance en ligne pour un retrait rapide et confidentiel au comptoir Beka Hosseré.",
  },
  {
    icon: Activity,
    title: "Prise de Tension & Glycémie",
    desc: "Suivi officinal de la tension artérielle et glycémie capillaire avec accompagnement personnalisé.",
  },
  {
    icon: Baby,
    title: "Parapharmacie & Santé Mère-Enfant",
    desc: "Soins pédiatriques, maternité, dermocosmétique et cures immunité adaptés au climat de l'Adamaoua.",
  },
] as const;

const TIME_SLOTS = [
  "08h00",
  "09h30",
  "11h00",
  "13h00",
  "15h00",
  "17h00",
  "18h30",
  "19h30",
];

const INQUIRY_TOPICS = [
  "Vérification de Disponibilité Médicament",
  "Prise en Charge Mutuelle / Assurance Santé",
  "Conseil Pharmaceutique & Posologie",
  "Approvisionnement Clinique, ONG ou Entreprise",
];

export function PharmacyHomeClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<CatalogCategory>("Tous");
  const [selectedItem, setSelectedItem] = useState<PharmacyCatalogItem>(
    PHARMACY_CATALOG[0]
  );

  // Order / Prescription Form state
  const [quantity, setQuantity] = useState<number>(1);
  const [pickupMode, setPickupMode] = useState<
    "retrait_express" | "preparation_ordonnance" | "conseil_comptoir"
  >("retrait_express");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayIso());
  const [scheduledTime, setScheduledTime] = useState("11h00");
  const [prescriptionNote, setPrescriptionNote] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Lookup state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupRecord, setLookupRecord] = useState<LookupRecord | null>(null);

  // Inquiry state
  const [inquiryTopic, setInquiryTopic] = useState(INQUIRY_TOPICS[0]);
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState<string | null>(null);

  const orderFormRef = useRef<HTMLDivElement | null>(null);

  const filteredCatalog = useMemo(() => {
    if (selectedCategory === "Tous") return PHARMACY_CATALOG;
    return PHARMACY_CATALOG.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const estimatedTotal = selectedItem.priceXaf * quantity;

  function handleSelectCatalogItem(item: PharmacyCatalogItem) {
    setSelectedItem(item);
    setReceipt(null);
    setOrderError(null);
    if (item.requiresRx) {
      setPickupMode("preparation_ordonnance");
    } else if (item.category === "Suivi Clinique") {
      setPickupMode("conseil_comptoir");
    } else {
      setPickupMode("retrait_express");
    }
    orderFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleOrderSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOrderError(null);
    setOrderSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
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

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setOrderError(
          payload.error || "Impossible d'enregistrer votre commande."
        );
        return;
      }

      setReceipt(payload as OrderReceipt);
      setLookupCode(payload.reference_code);
      setPrescriptionNote("");
      setOrderNotes("");
    } catch {
      setOrderError(
        "Erreur de connexion. Veuillez vérifier votre réseau ou nous écrire sur WhatsApp."
      );
    } finally {
      setOrderSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  }

  async function performLookup(codeToCheck: string) {
    const cleaned = codeToCheck.trim().toUpperCase();
    if (!cleaned) {
      setLookupError("Veuillez saisir un code de référence (ex. PBH-2027-8601).");
      return;
    }

    setLookupCode(cleaned);
    setLookupError(null);
    setLookupRecord(null);
    setLookupLoading(true);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setLookupError(
          payload.error || "Aucune commande trouvée pour ce code."
        );
        return;
      }
      setLookupRecord(payload.record as LookupRecord);
    } catch {
      setLookupError("Impossible de contacter le serveur de suivi.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInquiryError(null);
    setInquirySuccess(null);
    setInquirySubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: inquiryTopic,
          insurance_provider: insuranceProvider,
          customer_name: inquiryName,
          customer_phone: inquiryPhone,
          customer_email: inquiryEmail,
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

      setInquirySuccess(
        payload.message || "Votre demande a bien été transmise à l'officine."
      );
      setInquiryMessage("");
      setInsuranceProvider("");
    } catch {
      setInquiryError("Erreur réseau. Veuillez réessayer ou appeler l'officine.");
    } finally {
      setInquirySubmitting(false);
    }
  }

  const lookupMeta = getStatusMeta(lookupRecord?.status);

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#0F241D]">
      {/* Top Clinical Info Bar */}
      <div className="bg-[#064E3B] text-emerald-50 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
              Quartier Ndelbé / Beka Hosseré · Ngaoundéré
            </span>
            <span className="hidden items-center gap-1.5 text-emerald-100/90 md:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#10B981]" />
              {BUSINESS_HOURS}
            </span>
          </div>
          <a
            href={`tel:${BUSINESS_PHONES[0].tel}`}
            className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-[#C59B5F]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
            {BUSINESS_PHONES[0].display}
          </a>
        </div>
      </div>

      {/* Sticky Editorial Navigation */}
      <header className="sticky top-0 z-40 border-b border-emerald-950/10 bg-[#F8FAF9]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#064E3B] text-white shadow-sm ring-1 ring-[#C59B5F]/40 transition group-hover:bg-[#04382B]">
              <Pill className="h-5 w-5 text-[#10B981]" />
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold leading-tight tracking-tight text-[#064E3B] sm:text-xl">
                {BUSINESS_NAME}
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#52675F]">
                Officine · Parapharmacie · Adamaoua
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#354E45] lg:flex">
            <a href="#services" className="transition hover:text-[#064E3B]">
              Engagements
            </a>
            <a href="#catalogue" className="transition hover:text-[#064E3B]">
              Catalogue &amp; Commande
            </a>
            <a href="#suivi" className="transition hover:text-[#064E3B]">
              Suivi Ordonnance
            </a>
            <a href="#disponibilite" className="transition hover:text-[#064E3B]">
              Disponibilité &amp; Mutuelles
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="hidden items-center gap-1.5 rounded-full border border-[#064E3B]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#064E3B] transition hover:border-[#064E3B]/40 hover:bg-emerald-50 sm:inline-flex"
            >
              <Lock className="h-3.5 w-3.5 text-[#C59B5F]" />
              Portail Officine
            </Link>
            <a
              href="#catalogue"
              className="inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#04382B] sm:text-sm"
            >
              Commander
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* SECTION 1: Editorial Pharmacy Hero */}
      <section className="relative overflow-hidden border-b border-emerald-950/10 bg-[#04382B] text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero.jpg"
            alt="Pharmacie de Beka Hosseré à Ngaoundéré — officine moderne et conseil pharmaceutique"
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04382B] via-[#064E3B]/92 to-[#064E3B]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04382B] via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-50 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                Quartier Beka Hosseré · Ngaoundéré, Adamaoua
              </div>

              <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Votre officine de confiance au cœur de{" "}
                <span className="italic text-[#E4C99A]">Beka Hosseré</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-100/90 sm:text-lg">
                À proximité immédiate du CSI Beka Hosseré, notre équipe officinale
                vous accompagne chaque jour avec des médicaments authentiques et
                contrôlés, la préparation rapide de vos ordonnances et un suivi
                santé attentif pour toute la famille.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#catalogue"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#10B981] px-6 py-3.5 text-sm font-semibold text-[#04382B] shadow-lg shadow-emerald-950/30 transition hover:bg-[#34D399]"
                >
                  Commander / Réserver une Ordonnance
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#10B981]" />
                  WhatsApp Officine
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-emerald-100/80">
                <span className="inline-flex items-center gap-1.5">
                  <BadgeCheck className="h-4 w-4 text-[#10B981]" />
                  BP 147 · Ngaoundéré
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#C59B5F]" />
                  Lun–Sam 07h30–20h30
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  Gardes &amp; Urgences selon calendrier officiel
                </span>
              </div>
            </div>

            {/* Editorial Visual Card on Desktop */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src="/images/hero.jpg"
                    alt="Comptoir et espace officinal Pharmacie de Beka Hosseré"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04382B]/95 via-[#04382B]/60 to-transparent p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E4C99A]">
                      Conseil &amp; Dispensation
                    </p>
                    <p className="font-editorial mt-1 text-xl font-medium text-white">
                      Retrait Express &amp; Accompagnement Clinique
                    </p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-[#04382B]/80 p-3.5 border border-white/10">
                    <p className="text-[11px] uppercase tracking-wider text-emerald-200/80">
                      Préparation
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Ordonnance prête en 15 min
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#04382B]/80 p-3.5 border border-white/10">
                    <p className="text-[11px] uppercase tracking-wider text-emerald-200/80">
                      Urgences &amp; Gardes
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      3 lignes directes actives
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Clinical Highlights */}
          <div
            id="services"
            className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/12 bg-white/[0.07] p-5 backdrop-blur-sm transition hover:bg-white/[0.11]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10B981]/20 text-[#34D399]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-sm font-semibold leading-snug text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-emerald-100/80">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Parapharmacy, Wellness Kits & Prescription Pre-Order Catalog */}
      <section
        id="catalogue"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#064E3B]">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
              Catalogue Officinal &amp; Pré-Commande
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#064E3B] sm:text-4xl">
              Ordonnances, Kits Santé &amp; Parapharmacie
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52675F] sm:text-base">
              Sélectionnez un service ou un pack santé ci-dessous pour pré-remplir
              votre réservation. Vous recevez instantanément un reçu officiel{" "}
              <span className="font-semibold text-[#064E3B]">PBH-2027-XXXX</span>{" "}
              et un lien direct WhatsApp pour le retrait au comptoir.
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATALOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-[#064E3B] text-white shadow-sm"
                    : "border border-emerald-950/15 bg-white text-[#354E45] hover:border-[#064E3B]/40 hover:bg-emerald-50/70"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Main Split Grid: Catalog Cards + Pre-filled Order Form */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* Catalog Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {filteredCatalog.map((item) => {
              const isSelected = selectedItem.id === item.id;
              return (
                <article
                  key={item.id}
                  onClick={() => handleSelectCatalogItem(item)}
                  className={`group cursor-pointer rounded-2xl border p-6 transition ${
                    isSelected
                      ? "border-[#064E3B] bg-white ring-2 ring-[#064E3B]/15 apothecary-shadow"
                      : "border-emerald-950/10 bg-white hover:border-[#10B981]/60 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-[#064E3B]">
                      {item.badge}
                    </span>
                    <span className="text-xs font-medium text-[#52675F]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-4 text-xl font-semibold leading-snug text-[#0F241D] group-hover:text-[#064E3B]">
                    {item.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#52675F]">
                    {item.summary}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#52675F]/90">
                    {item.details}
                  </p>

                  <div className="mt-5 flex items-end justify-between border-t border-emerald-950/8 pt-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#52675F]">
                        Tarif indicatif
                      </p>
                      <p className="text-lg font-bold text-[#064E3B]">
                        {formatXaf(item.priceXaf)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectCatalogItem(item);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                        isSelected
                          ? "bg-[#064E3B] text-white"
                          : "bg-emerald-50 text-[#064E3B] group-hover:bg-[#064E3B] group-hover:text-white"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Sélectionné
                        </>
                      ) : (
                        <>
                          Choisir
                          <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Order / Prescription Reservation Form */}
          <div ref={orderFormRef} className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-emerald-950/12 bg-white p-6 sm:p-7 apothecary-shadow">
              <div className="flex items-start justify-between gap-3 border-b border-emerald-950/10 pb-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
                    Réservation &amp; Retrait Comptoir
                  </span>
                  <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#064E3B]">
                    Commander / Préparer
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#064E3B]">
                  <Stethoscope className="h-5 w-5" />
                </div>
              </div>

              {receipt ? (
                <div className="mt-6 space-y-5">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
                    <div className="flex items-center gap-2 text-[#064E3B]">
                      <CheckCircle2 className="h-5 w-5 text-[#10B981]" />
                      <span className="text-sm font-bold">
                        Commande enregistrée avec succès
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#354E45]">
                      Présentez ce code au comptoir de la{" "}
                      <strong>{BUSINESS_NAME}</strong> ou transmettez-le sur
                      WhatsApp pour accélérer la préparation.
                    </p>

                    <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-900/15 bg-white px-4 py-3">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#52675F]">
                          Référence Officine
                        </p>
                        <p className="font-mono text-lg font-bold tracking-wide text-[#064E3B]">
                          {receipt.reference_code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(receipt.reference_code)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-950/15 px-3 py-1.5 text-xs font-semibold text-[#064E3B] hover:bg-emerald-50"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#10B981]" />
                            Copié
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copier
                          </>
                        )}
                      </button>
                    </div>

                    <dl className="mt-4 space-y-2 text-xs text-[#354E45]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#52675F]">Patient / Client</dt>
                        <dd className="font-semibold text-right">
                          {receipt.customer_name}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#52675F]">Sélection</dt>
                        <dd className="font-semibold text-right">
                          {receipt.quantity}× {receipt.item_name}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#52675F]">Créneau de retrait</dt>
                        <dd className="font-semibold text-right">
                          {receipt.scheduled_date} à {receipt.scheduled_time}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-t border-emerald-950/10 pt-2">
                        <dt className="font-semibold text-[#064E3B]">
                          Total indicatif
                        </dt>
                        <dd className="text-sm font-bold text-[#064E3B]">
                          {formatXaf(receipt.total_xaf)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#10B981] px-5 py-3 text-sm font-semibold text-[#04382B] transition hover:bg-[#34D399]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Partager mon reçu sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="inline-flex w-full items-center justify-center rounded-full border border-emerald-950/15 bg-white px-5 py-2.5 text-xs font-semibold text-[#064E3B] transition hover:bg-emerald-50"
                    >
                      Passer une autre commande
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleOrderSubmit} className="mt-5 space-y-4">
                  {/* Selected Item Summary Box */}
                  <div className="rounded-2xl border border-[#064E3B]/15 bg-[#F8FAF9] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#52675F]">
                          Article sélectionné
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-[#064E3B]">
                          {selectedItem.name}
                        </p>
                        <p className="mt-1 text-xs text-[#52675F]">
                          {selectedItem.deliveryNote}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg bg-[#064E3B] px-2.5 py-1 text-xs font-bold text-white">
                        {formatXaf(selectedItem.priceXaf)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#354E45]">
                        Quantité
                      </label>
                      <select
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3 py-2.5 text-sm text-[#0F241D] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} unité{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#354E45]">
                        Mode de retrait
                      </label>
                      <select
                        value={pickupMode}
                        onChange={(e) =>
                          setPickupMode(
                            e.target.value as
                              | "retrait_express"
                              | "preparation_ordonnance"
                              | "conseil_comptoir"
                          )
                        }
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3 py-2.5 text-sm text-[#0F241D] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                      >
                        <option value="retrait_express">Retrait Express</option>
                        <option value="preparation_ordonnance">
                          Préparation Ordonnance
                        </option>
                        <option value="conseil_comptoir">
                          Retrait + Conseil
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#354E45]">
                        Date souhaitée *
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3 py-2.5 text-sm text-[#0F241D] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#354E45]">
                        Créneau horaire *
                      </label>
                      <select
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3 py-2.5 text-sm text-[#0F241D] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#354E45]">
                      Nom complet du patient / client *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex. Aminatou Bello"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#354E45]">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#354E45]">
                        E-mail (optionnel)
                      </label>
                      <input
                        type="email"
                        placeholder="nom@exemple.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#354E45]">
                      Détails d&apos;ordonnance ou produits à préparer (optionnel)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Ex. Renouvellement antihypertenseur, nom du médecin ou dosage..."
                      value={prescriptionNote}
                      onChange={(e) => setPrescriptionNote(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#354E45]">
                      Précisions complémentaires (allergies, mutuelle)
                    </label>
                    <input
                      type="text"
                      placeholder="Optionnel"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {orderError && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                      {orderError}
                    </div>
                  )}

                  <div className="flex items-center justify-between rounded-xl bg-emerald-50/70 px-4 py-3">
                    <span className="text-xs font-semibold text-[#354E45]">
                      Estimation au comptoir
                    </span>
                    <span className="text-base font-bold text-[#064E3B]">
                      {formatXaf(estimatedTotal)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={orderSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#064E3B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#04382B] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {orderSubmitting
                      ? "Enregistrement en cours..."
                      : "Confirmer ma réservation"}
                    {!orderSubmitting && <ArrowRight className="h-4 w-4" />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Live Order / Prescription Tracker */}
      <section
        id="suivi"
        className="border-y border-emerald-950/10 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#064E3B]">
              <CalendarClock className="h-3.5 w-3.5 text-[#C59B5F]" />
              Suivi en Direct
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#064E3B] sm:text-4xl">
              Suivre mon Ordonnance ou ma Commande
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#52675F]">
              Saisissez votre code de référence{" "}
              <span className="font-mono font-semibold text-[#064E3B]">
                PBH-2027-XXXX
              </span>{" "}
              pour vérifier en temps réel l&apos;avancement de votre préparation
              à la Pharmacie de Beka Hosseré.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              performLookup(lookupCode);
            }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52675F]" />
              <input
                type="text"
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder={`Ex. ${SAMPLE_REFERENCE_CODE}`}
                className="w-full rounded-full border border-emerald-950/15 bg-[#F8FAF9] py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider text-[#0F241D] focus:border-[#064E3B] focus:bg-white focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={lookupLoading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#064E3B] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#04382B] disabled:opacity-60"
            >
              {lookupLoading ? "Recherche..." : "Vérifier le statut"}
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#52675F]">
            <span>Tester le suivi en un clic :</span>
            <button
              type="button"
              onClick={() => performLookup(SAMPLE_REFERENCE_CODE)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-[#F8FAF9] px-3.5 py-1 font-mono font-semibold text-[#064E3B] transition hover:border-[#064E3B] hover:bg-emerald-50"
            >
              {SAMPLE_REFERENCE_CODE}
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {lookupError && (
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center text-sm font-medium text-rose-700">
              {lookupError}
            </div>
          )}

          {lookupRecord && (
            <div className="mt-8 rounded-3xl border border-emerald-950/12 bg-[#F8FAF9] p-6 sm:p-8 apothecary-shadow">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-emerald-950/10 pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#52675F]">
                    Dossier Officinal
                  </p>
                  <p className="font-mono mt-1 text-xl font-bold text-[#064E3B]">
                    {lookupRecord.reference_code || lookupCode}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${lookupMeta.badgeClass}`}
                >
                  {lookupMeta.label}
                </span>
              </div>

              {/* 3-Step Visual Timeline */}
              {lookupMeta.step > 0 && (
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { step: 1, label: "Demande reçue" },
                    { step: 2, label: "En préparation" },
                    { step: 3, label: "Prête au comptoir" },
                  ].map((s) => {
                    const reached = lookupMeta.step >= s.step;
                    return (
                      <div
                        key={s.step}
                        className={`rounded-xl border p-3 text-center text-xs font-semibold ${
                          reached
                            ? "border-[#10B981]/50 bg-emerald-50 text-[#064E3B]"
                            : "border-emerald-950/10 bg-white text-[#52675F]/70"
                        }`}
                      >
                        <div className="mx-auto mb-1.5 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold bg-white border border-current">
                          {reached ? <Check className="h-3.5 w-3.5" /> : s.step}
                        </div>
                        {s.label}
                      </div>
                    );
                  })}
                </div>
              )}

              <dl className="mt-6 grid gap-4 sm:grid-cols-2 text-sm">
                <div className="rounded-xl bg-white p-4 border border-emerald-950/8">
                  <dt className="text-xs text-[#52675F]">Patient / Client</dt>
                  <dd className="mt-1 font-semibold text-[#0F241D]">
                    {lookupRecord.customer_name || "—"}
                  </dd>
                </div>
                <div className="rounded-xl bg-white p-4 border border-emerald-950/8">
                  <dt className="text-xs text-[#52675F]">
                    Retrait programmé
                  </dt>
                  <dd className="mt-1 font-semibold text-[#0F241D]">
                    {lookupRecord.scheduled_date || "—"}
                    {lookupRecord.scheduled_time
                      ? ` à ${lookupRecord.scheduled_time}`
                      : ""}
                  </dd>
                </div>
                <div className="rounded-xl bg-white p-4 border border-emerald-950/8 sm:col-span-2">
                  <dt className="text-xs text-[#52675F]">Détail de la commande</dt>
                  <dd className="mt-1 font-medium text-[#0F241D]">
                    {lookupRecord.summary || "Préparation officinale"}
                  </dd>
                  {typeof lookupRecord.total_xaf === "number" && (
                    <p className="mt-2 text-sm font-bold text-[#064E3B]">
                      Montant indicatif : {formatXaf(lookupRecord.total_xaf)}
                    </p>
                  )}
                </div>
              </dl>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4: Vérification de Disponibilité Médicament & Mutuelles + Location */}
      <section
        id="disponibilite"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-emerald-950/12 bg-white p-6 sm:p-8 apothecary-shadow">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#064E3B]">
                <HeartHandshake className="h-3.5 w-3.5 text-[#C59B5F]" />
                Stock &amp; Prise en Charge
              </span>
              <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                Vérification de Disponibilité Médicament &amp; Mutuelles
              </h2>
              <p className="mt-2 text-sm text-[#52675F]">
                Besoin de vérifier la disponibilité d&apos;une spécialité, un
                équivalent générique ou une prise en charge mutuelle ? Notre
                équipe vous répond rapidement.
              </p>

              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#354E45]">
                      Objet de votre demande *
                    </label>
                    <select
                      value={inquiryTopic}
                      onChange={(e) => setInquiryTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] focus:border-[#064E3B] focus:bg-white focus:outline-none"
                    >
                      {INQUIRY_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#354E45]">
                      Mutuelle / Assurance (optionnel)
                    </label>
                    <input
                      type="text"
                      placeholder="Ex. Allianz, Gras Savoye, Activa..."
                      value={insuranceProvider}
                      onChange={(e) => setInsuranceProvider(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#354E45]">
                      Votre nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex. Oumarou Sali"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#354E45]">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+237 6 XX XX XX XX"
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#354E45]">
                    E-mail (optionnel)
                  </label>
                  <input
                    type="email"
                    placeholder="nom@exemple.cm"
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#354E45]">
                    Médicament(s) recherché(s), dosage ou question *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Indiquez le nom du médicament, le dosage souhaité ou votre question concernant la prise en charge..."
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-emerald-950/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] placeholder:text-[#52675F]/60 focus:border-[#064E3B] focus:bg-white focus:outline-none"
                  />
                </div>

                {inquiryError && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                    {inquiryError}
                  </div>
                )}

                {inquirySuccess && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-[#064E3B]">
                    {inquirySuccess}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={inquirySubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#064E3B] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#04382B] disabled:opacity-60"
                >
                  {inquirySubmitting
                    ? "Envoi en cours..."
                    : "Vérifier la disponibilité"}
                  {!inquirySubmitting && <ArrowRight className="h-4 w-4" />}
                </button>
              </form>
            </div>
          </div>

          {/* Location & Direct Phones Card */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-[#064E3B] p-6 text-white sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/40 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#E4C99A]">
                  Accès &amp; Contacts Directs
                </span>
                <h3 className="font-editorial mt-4 text-2xl font-semibold text-white sm:text-3xl">
                  Nous trouver à Beka Hosseré
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-emerald-100/85">
                  {BUSINESS_ADDRESS}
                </p>

                <div className="mt-6 rounded-2xl border border-white/12 bg-white/[0.07] p-4">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C59B5F]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                        Horaires &amp; Gardes
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        Lun–Sam : 07h30 – 20h30
                      </p>
                      <p className="mt-1 text-xs text-emerald-100/80">
                        Gardes &amp; Urgences Pharmaceutiques assurées selon le
                        calendrier officiel de Ngaoundéré.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                    Nos 3 lignes téléphoniques
                  </p>
                  {BUSINESS_PHONES.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3 transition hover:bg-white/[0.12]"
                    >
                      <div>
                        <p className="text-[11px] text-emerald-200/85">
                          {phone.label}
                        </p>
                        <p className="text-sm font-bold text-white">
                          {phone.display}
                        </p>
                      </div>
                      <Phone className="h-4 w-4 text-[#10B981]" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-white/12 pt-6">
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#10B981] px-5 py-3.5 text-sm font-semibold text-[#04382B] transition hover:bg-[#34D399]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Écrire sur WhatsApp (+237 6 58 58 58 74)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-emerald-950/10 bg-[#04382B] text-emerald-100">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-editorial text-xl font-semibold text-white">
                {BUSINESS_NAME}
              </p>
              <p className="mt-1.5 max-w-lg text-xs leading-relaxed text-emerald-200/80">
                {BUSINESS_ADDRESS}
              </p>
              <p className="mt-1 text-xs text-emerald-200/70">
                {BUSINESS_HOURS}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
              <a
                href="#catalogue"
                className="text-emerald-100/85 transition hover:text-white"
              >
                Catalogue
              </a>
              <a
                href="#suivi"
                className="text-emerald-100/85 transition hover:text-white"
              >
                Suivi Ordonnance
              </a>
              <a
                href="#disponibilite"
                className="text-emerald-100/85 transition hover:text-white"
              >
                Disponibilité &amp; Mutuelles
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/40 bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20"
              >
                <Lock className="h-3.5 w-3.5 text-[#C59B5F]" />
                Portail Staff / Admin
              </Link>
            </div>
          </div>
          <div className="mt-8 border-t border-white/10 pt-6 text-xs text-emerald-200/60 flex flex-wrap items-center justify-between gap-2">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME} · Ngaoundéré,
              Adamaoua, Cameroun.
            </p>
            <p>Dispensation officinale contrôlée · BP 147 Ngaoundéré</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_BASE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter la Pharmacie de Beka Hosseré sur WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#10B981] px-4 py-3 text-sm font-semibold text-[#04382B] shadow-xl shadow-emerald-950/30 ring-2 ring-white transition hover:scale-105 hover:bg-[#34D399]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Officine</span>
      </a>
    </div>
  );
}
