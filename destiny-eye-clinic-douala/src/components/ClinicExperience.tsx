"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  FileText,
  Glasses,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_RAW,
  BUSINESS_SUBTITLE,
  DEMO_LOOKUP_CODE,
  EYE_CARE_SERVICES,
  INQUIRY_TOPICS,
  SERVICE_CATEGORIES,
  TIME_SLOTS,
  VISIT_REASONS,
  buildWhatsAppLink,
  formatXaf,
  getServiceById,
  getStatusMeta,
  type ServiceCategory,
} from "@/lib/clinic-data";

interface BookingReceipt {
  reference_code: string;
  service_name: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  status: string;
  whatsapp_url: string;
}

interface LookupRecord {
  id?: string;
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string | null;
  scheduled_time?: string | null;
  total_xaf?: number | null;
  summary?: string | null;
  created_at?: string;
}

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  if (date.getDay() === 0) {
    date.setDate(date.getDate() + 1);
  }
  return date.toISOString().split("T")[0];
}

export default function ClinicExperience() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Catalog & Booking state
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    EYE_CARE_SERVICES[0].id
  );
  const [visitReason, setVisitReason] = useState<string>(VISIT_REASONS[0].id);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>(TIME_SLOTS[1]);
  const [hasPrescription, setHasPrescription] = useState(false);
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [bookingNotes, setBookingNotes] = useState("");
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Lookup state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupRecord | null>(null);

  // Inquiry state
  const [inquiryTopic, setInquiryTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryInsurance, setInquiryInsurance] = useState("");
  const [inquiryPrescription, setInquiryPrescription] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState<string | null>(null);

  const bookingFormRef = useRef<HTMLDivElement | null>(null);

  const filteredServices = useMemo(() => {
    if (activeCategory === "all") return EYE_CARE_SERVICES;
    return EYE_CARE_SERVICES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedService = useMemo(
    () => getServiceById(selectedServiceId) ?? EYE_CARE_SERVICES[0],
    [selectedServiceId]
  );

  function handleSelectService(serviceId: string) {
    setSelectedServiceId(serviceId);
    setReceipt(null);
    setBookingError(null);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      bookingFormRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingError(null);
    setBookingSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: selectedServiceId,
          visit_reason: visitReason,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          has_prescription: hasPrescription,
          insurance_provider: insuranceProvider,
          notes: bookingNotes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setBookingError(
          payload.error ||
            "Impossible de confirmer le rendez-vous. Veuillez vérifier vos informations."
        );
        return;
      }

      setReceipt({
        reference_code: payload.reference_code,
        service_name: payload.service_name,
        total_xaf: payload.total_xaf,
        summary: payload.summary,
        scheduled_date: payload.scheduled_date,
        scheduled_time: payload.scheduled_time,
        status: payload.status,
        whatsapp_url: payload.whatsapp_url,
      });
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setInsuranceProvider("");
      setBookingNotes("");
    } catch {
      setBookingError(
        "Erreur de connexion au serveur. Veuillez réessayer ou nous contacter sur WhatsApp."
      );
    } finally {
      setBookingSubmitting(false);
    }
  }

  async function performLookup(codeToSearch: string) {
    const cleanCode = codeToSearch.trim().toUpperCase();
    if (!cleanCode) {
      setLookupError(
        `Veuillez saisir un code de référence (ex. ${DEMO_LOOKUP_CODE}).`
      );
      return;
    }

    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const response = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleanCode)}`
      );
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setLookupError(
          payload.error || "Aucun dossier trouvé pour cette référence."
        );
        return;
      }
      setLookupResult(payload.record);
    } catch {
      setLookupError("Impossible de consulter votre dossier pour le moment.");
    } finally {
      setLookupLoading(false);
    }
  }

  function handleLookupSubmit(e: React.FormEvent) {
    e.preventDefault();
    performLookup(lookupCode);
  }

  function handleDemoLookup() {
    setLookupCode(DEMO_LOOKUP_CODE);
    performLookup(DEMO_LOOKUP_CODE);
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInquiryError(null);
    setInquirySuccess(null);
    setInquirySubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: inquiryTopic,
          customer_name: inquiryName,
          customer_phone: inquiryPhone,
          customer_email: inquiryEmail,
          insurance_provider: inquiryInsurance,
          prescription_details: inquiryPrescription,
          message: inquiryMessage,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setInquiryError(
          payload.error || "Veuillez vérifier les champs de votre demande."
        );
        return;
      }

      setInquirySuccess(
        payload.message ||
          "Votre demande a bien été transmise à notre équipe médicale."
      );
      setInquiryName("");
      setInquiryPhone("");
      setInquiryEmail("");
      setInquiryInsurance("");
      setInquiryPrescription("");
      setInquiryMessage("");
    } catch {
      setInquiryError("Erreur réseau. Veuillez réessayer dans un instant.");
    } finally {
      setInquirySubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    }
  }

  const directWhatsAppUrl = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME} (Clinique des Yeux Logpom), je souhaite prendre un rendez-vous ophtalmologique ou obtenir un renseignement.`
  );

  const lookupStatus = lookupResult ? getStatusMeta(lookupResult.status) : null;

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#0C1B33]">
      {/* Top Clinical Info Strip */}
      <div className="border-b border-[#0C1B33]/10 bg-[#0C1B33] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-200">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
              Logpom · En face de Tradex Logpom, à côté du Centre Lobeké
            </span>
            <span className="hidden text-slate-400 sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#F59E0B]" />
              {BUSINESS_HOURS}
            </span>
          </div>
          <a
            href={`tel:+${BUSINESS_PHONE_RAW}`}
            className="inline-flex items-center gap-1.5 font-semibold text-[#38BDF8] transition hover:text-white"
          >
            <Phone className="h-3.5 w-3.5" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
        </div>
      </div>

      {/* Sticky Editorial Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#0C1B33]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#accueil" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C1B33] text-white shadow-sm ring-1 ring-[#0284C7]/30">
              <Eye className="h-5 w-5 text-[#38BDF8]" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold leading-tight tracking-tight text-[#0C1B33]">
                {BUSINESS_NAME}
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0284C7]">
                {BUSINESS_SUBTITLE}
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-700 lg:flex">
            <a href="#soins" className="transition hover:text-[#0284C7]">
              Soins &amp; Tarifs
            </a>
            <a href="#rendez-vous" className="transition hover:text-[#0284C7]">
              Rendez-Vous
            </a>
            <a href="#suivi" className="transition hover:text-[#0284C7]">
              Suivi Dossier
            </a>
            <a href="#ordonnance" className="transition hover:text-[#0284C7]">
              Assurances &amp; Devis
            </a>
            <a href="#acces" className="transition hover:text-[#0284C7]">
              Accès Logpom
            </a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#rendez-vous"
              className="inline-flex items-center gap-2 rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369A1]"
            >
              Prendre Rendez-Vous
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0C1B33] lg:hidden"
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#0C1B33]">
              <a
                href="#soins"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Soins &amp; Tarifs
              </a>
              <a
                href="#rendez-vous"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Prendre Rendez-Vous
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Suivi de Dossier &amp; Lunettes
              </a>
              <a
                href="#ordonnance"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Ordonnances, Assurances &amp; Entreprises
              </a>
              <a
                href="#acces"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Accès Logpom
              </a>
              <a
                href="#rendez-vous"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0284C7] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Prendre Rendez-Vous Ophtalmo
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1: Editorial Ophthalmology Hero */}
      <section
        id="accueil"
        className="relative overflow-hidden border-b border-[#0C1B33]/10 bg-white optic-grid-bg"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0284C7]/25 bg-sky-50/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0284C7]">
              <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
              Logpom · Face Tradex · Douala
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-[#0C1B33] sm:text-5xl lg:text-[3.25rem]">
              La précision ophtalmologique au service de votre{" "}
              <span className="italic text-[#0284C7]">clarté visuelle</span>.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Au cœur de Logpom, <strong>{BUSINESS_NAME}</strong> réunit
              consultations ophtalmologiques spécialisées, dépistage précoce du
              glaucome et de la cataracte, optométrie de haute précision et
              lunetterie médicale sur mesure pour toute la famille.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#rendez-vous"
                className="inline-flex items-center gap-2 rounded-full bg-[#0C1B33] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0284C7]"
              >
                Prendre Rendez-Vous Ophtalmo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#suivi"
                className="inline-flex items-center gap-2 rounded-full border border-[#0C1B33]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#0C1B33] transition hover:border-[#0284C7] hover:text-[#0284C7]"
              >
                <Search className="h-4 w-4 text-[#0284C7]" />
                Suivre mon dossier
              </a>
            </div>

            {/* 4 Clinical Pillars */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Stethoscope,
                  title: "Consultations Ophtalmologiques",
                  desc: "Bilan médical complet adulte & enfant",
                },
                {
                  icon: ShieldCheck,
                  title: "Dépistage Glaucome & Cataracte",
                  desc: "Tonométrie & surveillance du nerf optique",
                },
                {
                  icon: Eye,
                  title: "Optométrie & Réfraction Précise",
                  desc: "Mesures digitales et ordonnance exacte",
                },
                {
                  icon: Glasses,
                  title: "Lunetterie Médicale & Lentilles",
                  desc: "Anti-lumière bleue, progressifs & contactologie",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-xs"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0C1B33]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editorial Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-[#0C1B33]/10 bg-[#0C1B33] lens-ring">
                <img
                  src="/images/hero.jpg"
                  alt="Destiny Eye Clinic — Clinique des Yeux Logpom à Douala"
                  className="h-[380px] w-full object-cover object-center sm:h-[470px]"
                />
                <div className="bg-gradient-to-t from-[#0C1B33] via-[#0C1B33]/85 to-transparent p-6 text-white sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
                        Clinique des Yeux Logpom
                      </p>
                      <p className="mt-1 font-display text-xl font-medium text-white">
                        Diagnostic haute précision &amp; prise en charge rapide
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
                      <p className="text-[11px] uppercase tracking-wider text-slate-300">
                        Urgences sur appel
                      </p>
                      <p className="text-sm font-bold text-[#FBBF24]">
                        {BUSINESS_PHONE_DISPLAY}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Optical Precision Badge */}
              <div className="mt-4 grid grid-cols-3 gap-3 sm:mt-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-center shadow-xs">
                  <p className="font-display text-xl font-bold text-[#0C1B33]">
                    Lun–Sam
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">08h00 – 18h00</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-center shadow-xs">
                  <p className="font-display text-xl font-bold text-[#0284C7]">
                    12 000+
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    FCFA · Examen vue
                  </p>
                </div>
                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3.5 text-center shadow-xs">
                  <p className="font-display text-xl font-bold text-[#D97706]">
                    Logpom
                  </p>
                  <p className="mt-0.5 text-xs text-amber-900/80">
                    Face Tradex
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Eye Care & Optical Catalog + Online Appointment Booking */}
      <section id="soins" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0284C7]">
                Catalogue Médical &amp; Optique
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0C1B33] sm:text-4xl">
                Soins ophtalmologiques &amp; lunetterie transparente en FCFA
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Sélectionnez une consultation, un dépistage ou un équipement
                optique pour pré-remplir immédiatement votre demande de
                rendez-vous en ligne.
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? "bg-[#0C1B33] text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-[#0284C7] hover:text-[#0284C7]"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
            {/* Services List */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {filteredServices.map((service) => {
                const isSelected = service.id === selectedServiceId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleSelectService(service.id)}
                    className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition ${
                      isSelected
                        ? "border-[#0284C7] bg-sky-50/40 ring-2 ring-[#0284C7]/20"
                        : "border-slate-200/90 bg-white hover:border-[#0284C7]/50 hover:shadow-md"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                          {service.categoryLabel}
                        </span>
                        {service.badge && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-[#D97706]">
                            <Sparkles className="h-3 w-3" />
                            {service.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-[#0C1B33] group-hover:text-[#0284C7]">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {service.description}
                      </p>

                      <ul className="mt-3.5 space-y-1.5">
                        {service.includes.map((point) => (
                          <li
                            key={point}
                            className="flex items-center gap-2 text-xs text-slate-600"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-base font-bold text-[#0C1B33]">
                          {formatXaf(service.priceXaf)}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Durée estimée : {service.duration}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          isSelected
                            ? "bg-[#0284C7] text-white"
                            : "bg-[#0C1B33]/5 text-[#0C1B33] group-hover:bg-[#0C1B33] group-hover:text-white"
                        }`}
                      >
                        {isSelected ? "Sélectionné" : "Choisir"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Online Appointment Booking Panel */}
            <div
              id="rendez-vous"
              ref={bookingFormRef}
              className="lg:sticky lg:top-24 lg:col-span-5"
            >
              <div className="overflow-hidden rounded-3xl border border-[#0C1B33]/12 bg-white shadow-xl shadow-[#0C1B33]/5">
                <div className="bg-[#0C1B33] px-6 py-5 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#38BDF8]">
                        Rendez-Vous en Ligne
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold">
                        Réserver votre créneau
                      </h3>
                    </div>
                    <Calendar className="h-7 w-7 text-[#F59E0B]" />
                  </div>

                  {/* Selected Service Summary */}
                  <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-slate-300">
                      Soin sélectionné
                    </p>
                    <div className="mt-1 flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-white">
                        {selectedService.name}
                      </p>
                      <span className="shrink-0 text-sm font-bold text-[#FBBF24]">
                        {formatXaf(selectedService.priceXaf)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {receipt ? (
                    <div className="space-y-5">
                      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                          <div>
                            <p className="text-sm font-bold text-emerald-950">
                              Rendez-vous enregistré avec succès !
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                              Conservez votre numéro de dossier pour suivre
                              l&apos;avancement de votre consultation ou de vos
                              lunettes.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-[#F9FAFB] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                              Code de référence dossier
                            </p>
                            <p className="mt-0.5 font-mono text-xl font-bold tracking-wider text-[#0C1B33]">
                              {receipt.reference_code}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyCode(receipt.reference_code)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0C1B33] hover:border-[#0284C7] hover:text-[#0284C7]"
                          >
                            {copiedCode ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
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

                        <dl className="mt-4 space-y-2 border-t border-slate-200 pt-3 text-xs">
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">Prestation</dt>
                            <dd className="text-right font-semibold text-[#0C1B33]">
                              {receipt.service_name}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">Date &amp; Heure</dt>
                            <dd className="font-semibold text-[#0C1B33]">
                              {receipt.scheduled_date} à {receipt.scheduled_time}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">Tarif indicatif</dt>
                            <dd className="font-bold text-[#0284C7]">
                              {formatXaf(receipt.total_xaf)}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <a
                          href={receipt.whatsapp_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D]"
                        >
                          <MessageCircle className="h-4.5 w-4.5" />
                          Confirmer sur WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setLookupCode(receipt.reference_code);
                            performLookup(receipt.reference_code);
                            document
                              .getElementById("suivi")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0C1B33] hover:border-[#0284C7] hover:text-[#0284C7]"
                        >
                          <Search className="h-4 w-4" />
                          Voir ce dossier dans le suivi en direct
                        </button>
                        <button
                          type="button"
                          onClick={() => setReceipt(null)}
                          className="text-center text-xs font-medium text-slate-500 underline underline-offset-4 hover:text-[#0C1B33]"
                        >
                          Prendre un autre rendez-vous
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div>
                        <label
                          htmlFor="booking-service"
                          className="block text-xs font-semibold text-[#0C1B33]"
                        >
                          Soin ou équipement optique *
                        </label>
                        <select
                          id="booking-service"
                          value={selectedServiceId}
                          onChange={(e) => setSelectedServiceId(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                        >
                          {EYE_CARE_SERVICES.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.name} — {formatXaf(item.priceXaf)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-reason"
                          className="block text-xs font-semibold text-[#0C1B33]"
                        >
                          Motif de la visite *
                        </label>
                        <select
                          id="booking-reason"
                          value={visitReason}
                          onChange={(e) => setVisitReason(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                        >
                          {VISIT_REASONS.map((reason) => (
                            <option key={reason.id} value={reason.id}>
                              {reason.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="booking-name"
                            className="block text-xs font-semibold text-[#0C1B33]"
                          >
                            Nom complet du patient *
                          </label>
                          <input
                            id="booking-name"
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="Ex. Dr Mireille Ngono"
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="booking-phone"
                            className="block text-xs font-semibold text-[#0C1B33]"
                          >
                            Téléphone / WhatsApp *
                          </label>
                          <input
                            id="booking-phone"
                            type="tel"
                            required
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            placeholder="+237 6 XX XX XX XX"
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="booking-date"
                            className="block text-xs font-semibold text-[#0C1B33]"
                          >
                            Date souhaitée *
                          </label>
                          <input
                            id="booking-date"
                            type="date"
                            required
                            value={scheduledDate}
                            onChange={(e) => setScheduledDate(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="booking-time"
                            className="block text-xs font-semibold text-[#0C1B33]"
                          >
                            Créneau horaire *
                          </label>
                          <select
                            id="booking-time"
                            value={scheduledTime}
                            onChange={(e) => setScheduledTime(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                          >
                            {TIME_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="booking-email"
                            className="block text-xs font-semibold text-[#0C1B33]"
                          >
                            E-mail (optionnel)
                          </label>
                          <input
                            id="booking-email"
                            type="email"
                            value={customerEmail}
                            onChange={(e) => setCustomerEmail(e.target.value)}
                            placeholder="patient@exemple.cm"
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="booking-insurance"
                            className="block text-xs font-semibold text-[#0C1B33]"
                          >
                            Assurance / Mutuelle
                          </label>
                          <input
                            id="booking-insurance"
                            type="text"
                            value={insuranceProvider}
                            onChange={(e) =>
                              setInsuranceProvider(e.target.value)
                            }
                            placeholder="Ex. Activa, Allianz, Saham..."
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-xs text-slate-700">
                        <input
                          type="checkbox"
                          checked={hasPrescription}
                          onChange={(e) => setHasPrescription(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 text-[#0284C7] focus:ring-[#0284C7]"
                        />
                        <span>
                          Je dispose déjà d&apos;une ordonnance ophtalmologique
                          récente
                        </span>
                      </label>

                      <div>
                        <label
                          htmlFor="booking-notes"
                          className="block text-xs font-semibold text-[#0C1B33]"
                        >
                          Symptômes ou précisions (optionnel)
                        </label>
                        <textarea
                          id="booking-notes"
                          rows={2}
                          value={bookingNotes}
                          onChange={(e) => setBookingNotes(e.target.value)}
                          placeholder="Fatigue visuelle devant écrans, vision floue, renouvellement lunettes..."
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                        />
                      </div>

                      {bookingError && (
                        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                          {bookingError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={bookingSubmitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369A1] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {bookingSubmitting
                          ? "Enregistrement du rendez-vous..."
                          : "Confirmer mon Rendez-Vous"}
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <p className="text-center text-[11px] text-slate-500">
                        Confirmation instantanée avec référence dossier{" "}
                        <span className="font-mono font-semibold text-[#0C1B33]">
                          DEC-2027-XXXX
                        </span>
                        . Paiement sur place ou tiers-payant mutuelle.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Live Appointment / Eyewear Order Tracker */}
      <section
        id="suivi"
        className="border-y border-[#0C1B33]/10 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0284C7]">
              Suivi Patient &amp; Atelier Optique
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0C1B33] sm:text-4xl">
              Suivre mon rendez-vous ou mes lunettes en direct
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
              Saisissez votre code de référence dossier pour consulter le statut
              de votre rendez-vous ophtalmologique ou du montage de vos verres.
            </p>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-[#F9FAFB] p-5 shadow-xs sm:p-7">
            <form
              onSubmit={handleLookupSubmit}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  placeholder={`Ex. ${DEMO_LOOKUP_CODE}`}
                  className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pr-4 pl-11 font-mono text-sm uppercase text-[#0C1B33] placeholder:font-sans placeholder:normal-case placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={lookupLoading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C1B33] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0284C7] disabled:opacity-60"
              >
                {lookupLoading ? "Recherche..." : "Consulter le dossier"}
              </button>
            </form>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Besoin de tester le suivi en un clic ?</span>
              <button
                type="button"
                onClick={handleDemoLookup}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#0284C7]/30 bg-sky-50 px-3.5 py-1 font-semibold text-[#0284C7] transition hover:bg-[#0284C7] hover:text-white"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Tester le dossier démo {DEMO_LOOKUP_CODE}
              </button>
            </div>

            {lookupError && (
              <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {lookupError}
              </div>
            )}

            {lookupResult && lookupStatus && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Dossier Patient
                    </p>
                    <p className="mt-0.5 font-mono text-xl font-bold text-[#0C1B33]">
                      {lookupResult.reference_code}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${lookupStatus.badgeClass}`}
                  >
                    {lookupStatus.label}
                  </span>
                </div>

                {/* Progress Steps */}
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {[
                    "Enregistré",
                    "Confirmé",
                    "Examen / Montage",
                    "Prêt / Terminé",
                  ].map((stepLabel, idx) => {
                    const active = idx <= lookupStatus.stepIndex;
                    return (
                      <div key={stepLabel} className="text-center">
                        <div
                          className={`mx-auto h-1.5 rounded-full ${
                            active ? "bg-[#0284C7]" : "bg-slate-200"
                          }`}
                        />
                        <p
                          className={`mt-2 text-[11px] font-medium ${
                            active ? "text-[#0C1B33]" : "text-slate-400"
                          }`}
                        >
                          {stepLabel}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <dl className="mt-6 grid gap-4 rounded-xl bg-[#F9FAFB] p-4 text-sm sm:grid-cols-2">
                  {lookupResult.customer_name && (
                    <div>
                      <dt className="text-xs text-slate-500">Patient</dt>
                      <dd className="mt-0.5 font-semibold text-[#0C1B33]">
                        {lookupResult.customer_name}
                      </dd>
                    </div>
                  )}
                  {lookupResult.summary && (
                    <div>
                      <dt className="text-xs text-slate-500">Prestation</dt>
                      <dd className="mt-0.5 font-semibold text-[#0C1B33]">
                        {lookupResult.summary}
                      </dd>
                    </div>
                  )}
                  {(lookupResult.scheduled_date ||
                    lookupResult.scheduled_time) && (
                    <div>
                      <dt className="text-xs text-slate-500">
                        Créneau programmé
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0C1B33]">
                        {lookupResult.scheduled_date || "—"}{" "}
                        {lookupResult.scheduled_time
                          ? `à ${lookupResult.scheduled_time}`
                          : ""}
                      </dd>
                    </div>
                  )}
                  {typeof lookupResult.total_xaf === "number" && (
                    <div>
                      <dt className="text-xs text-slate-500">
                        Tarif indicatif
                      </dt>
                      <dd className="mt-0.5 font-bold text-[#0284C7]">
                        {formatXaf(lookupResult.total_xaf)}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: Prescription / Insurance / Corporate Vision Screening Inquiry + Logpom Location */}
      <section id="ordonnance" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Inquiry Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0284C7]">
                  Ordonnances, Mutuelles &amp; Entreprises
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#0C1B33] sm:text-3xl">
                  Devis optique, assurance santé ou dépistage en entreprise
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Transmettez les détails de votre ordonnance, votre mutuelle
                  santé ou votre projet de dépistage visuel pour vos équipes à
                  Douala.
                </p>
              </div>
              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-[#0284C7] sm:flex">
                <FileText className="h-5 w-5" />
              </div>
            </div>

            <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="inquiry-topic"
                  className="block text-xs font-semibold text-[#0C1B33]"
                >
                  Objet de votre demande *
                </label>
                <select
                  id="inquiry-topic"
                  value={inquiryTopic}
                  onChange={(e) => setInquiryTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                >
                  {INQUIRY_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold text-[#0C1B33]"
                  >
                    Nom complet ou Entreprise *
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="Ex. Jean-Paul Fotso / Société XYZ"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-xs font-semibold text-[#0C1B33]"
                  >
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    required
                    value={inquiryPhone}
                    onChange={(e) => setInquiryPhone(e.target.value)}
                    placeholder="+237 6 XX XX XX XX"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-semibold text-[#0C1B33]"
                  >
                    E-mail (optionnel)
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="contact@entreprise.cm"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inquiry-insurance"
                    className="block text-xs font-semibold text-[#0C1B33]"
                  >
                    Assurance / Mutuelle (si applicable)
                  </label>
                  <input
                    id="inquiry-insurance"
                    type="text"
                    value={inquiryInsurance}
                    onChange={(e) => setInquiryInsurance(e.target.value)}
                    placeholder="Ex. Activa, Allianz, Zenithe, Sanlam..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-prescription"
                  className="block text-xs font-semibold text-[#0C1B33]"
                >
                  Correction / Ordonnance (optionnel)
                </label>
                <input
                  id="inquiry-prescription"
                  type="text"
                  value={inquiryPrescription}
                  onChange={(e) => setInquiryPrescription(e.target.value)}
                  placeholder="Ex. OD -1.50 / OG -1.25 · Verres anti-lumière bleue ou progressifs"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-semibold text-[#0C1B33]"
                >
                  Détails de votre demande *
                </label>
                <textarea
                  id="inquiry-message"
                  rows={3}
                  required
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Précisez votre besoin (devis proforma mutuelle, nombre de collaborateurs pour un dépistage, type de verres souhaités)..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#0C1B33] placeholder:text-slate-400 focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              {inquiryError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {inquiryError}
                </div>
              )}

              {inquirySuccess && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
                  {inquirySuccess}
                </div>
              )}

              <button
                type="submit"
                disabled={inquirySubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0C1B33] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0284C7] disabled:opacity-60"
              >
                {inquirySubmitting
                  ? "Envoi en cours..."
                  : "Envoyer ma demande à la clinique"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Logpom Location & Access Card */}
          <div
            id="acces"
            className="flex flex-col justify-between rounded-3xl bg-[#0C1B33] p-6 text-white shadow-xl sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-[#38BDF8]">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                Logpom · Douala, Cameroun
              </span>

              <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                {BUSINESS_NAME}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#38BDF8]">
                {BUSINESS_SUBTITLE}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Facilement accessible sur l&apos;axe principal de Logpom, notre
                clinique vous accueille dans un cadre calme, climatisé et équipé
                d&apos;instruments de diagnostic ophtalmologique modernes.
              </p>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
                  <div>
                    <p className="font-semibold text-white">Adresse exacte</p>
                    <p className="mt-0.5 text-slate-300">{BUSINESS_ADDRESS}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                  <div>
                    <p className="font-semibold text-white">
                      Horaires d&apos;ouverture
                    </p>
                    <p className="mt-0.5 text-slate-300">
                      Lundi – Samedi : 08h00 – 18h00
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#FBBF24]">
                      Urgences ophtalmologiques sur appel
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
                  <div>
                    <p className="font-semibold text-white">
                      Ligne directe &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:+${BUSINESS_PHONE_RAW}`}
                      className="mt-0.5 block font-semibold text-[#38BDF8] hover:underline"
                    >
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Écrire sur WhatsApp
              </a>
              <a
                href={`tel:+${BUSINESS_PHONE_RAW}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-[#38BDF8]" />
                Appeler la clinique
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Clean Editorial Footer with /admin link */}
      <footer className="border-t border-[#0C1B33]/10 bg-[#0C1B33] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2.5">
                <Eye className="h-5 w-5 text-[#38BDF8]" />
                <span className="font-display text-lg font-semibold text-white">
                  {BUSINESS_NAME}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                {BUSINESS_SUBTITLE} · {BUSINESS_ADDRESS}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
              <a href="#soins" className="hover:text-white">
                Soins &amp; Tarifs
              </a>
              <a href="#rendez-vous" className="hover:text-white">
                Rendez-Vous
              </a>
              <a href="#suivi" className="hover:text-white">
                Suivi Dossier
              </a>
              <a href="#ordonnance" className="hover:text-white">
                Assurances &amp; Devis
              </a>
              <Link
                href="/admin"
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-slate-200 transition hover:border-[#38BDF8] hover:text-white"
              >
                Espace Personnel
              </Link>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME} ({BUSINESS_SUBTITLE}
              ). Tous droits réservés.
            </p>
            <p>Tél. : {BUSINESS_PHONE_DISPLAY} · Logpom, Douala, Cameroun</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={directWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Destiny Eye Clinic sur WhatsApp"
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/25 transition hover:scale-105 hover:bg-[#15803D]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
