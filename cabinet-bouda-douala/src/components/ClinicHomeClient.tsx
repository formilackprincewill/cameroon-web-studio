"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  HeartPulse,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ScanLine,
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
  BUSINESS_SHORT_ADDRESS,
  DEMO_LOOKUP_CODE,
  DENTAL_TREATMENTS,
  INSURANCE_PARTNERS,
  PHONE_PRIMARY,
  PHONE_PRIMARY_HREF,
  PHONE_SECONDARY,
  PHONE_SECONDARY_HREF,
  PRACTITIONER_NAME,
  TIME_SLOTS,
  TREATMENT_CATEGORIES,
  WHATSAPP_BASE_URL,
  type TreatmentCategory,
  buildWhatsAppLink,
  formatXaf,
} from "@/lib/clinic-data";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  treatment_name: string;
  duration_label: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  summary: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code: string;
  status: string;
  customer_name: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Stérilisation aux normes européennes",
    description: "Chaîne d'asepsie traçable par autoclave classe B entre chaque patient.",
  },
  {
    icon: ScanLine,
    title: "Radiographie numérique",
    description: "Imagerie haute définition à faible dose pour des diagnostics précis.",
  },
  {
    icon: HeartPulse,
    title: "Urgences dentaires",
    description: "Créneaux prioritaires et permanence téléphonique pour les douleurs aiguës.",
  },
  {
    icon: FileCheck2,
    title: "Prise en charge assurances",
    description: "Factures normalisées et accompagnement pour vos mutuelles et assurances.",
  },
];

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; helper: string }
> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "bg-[#C9A46C]/15 text-[#7C5A21] border-[#C9A46C]/40",
    helper:
      "Votre demande est enregistrée. Le secrétariat du cabinet vous confirmera votre créneau par téléphone ou WhatsApp.",
  },
  confirmed: {
    label: "Rendez-vous confirmé",
    badgeClass: "bg-[#0D9488]/12 text-[#0F766E] border-[#0D9488]/30",
    helper:
      "Votre créneau est réservé au Cabinet Dentaire Bouda Seidou. Merci de vous présenter 10 minutes avant l'heure.",
  },
  completed: {
    label: "Consultation réalisée",
    badgeClass: "bg-[#0B1F3A]/10 text-[#0B1F3A] border-[#0B1F3A]/20",
    helper:
      "Votre séance a été effectuée. N'hésitez pas à nous contacter pour tout suivi post-soin.",
  },
  cancelled: {
    label: "Rendez-vous annulé",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    helper:
      "Ce rendez-vous a été annulé. Vous pouvez programmer un nouveau créneau en ligne à tout moment.",
  },
};

function getTomorrowIsoDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split("T")[0];
}

export default function ClinicHomeClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Catalog & Booking State
  const [activeCategory, setActiveCategory] =
    useState<TreatmentCategory>("Tous");
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(
    DENTAL_TREATMENTS[0].id
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [patientType, setPatientType] = useState<"adulte" | "enfant">("adulte");
  const [scheduledDate, setScheduledDate] = useState(getTomorrowIsoDate);
  const [scheduledTime, setScheduledTime] = useState<string>(TIME_SLOTS[1]);
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [bookingNotes, setBookingNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);
  const bookingFormRef = useRef<HTMLDivElement | null>(null);

  // Tracker State
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupRecord, setLookupRecord] = useState<LookupRecord | null>(null);

  // Inquiry State
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqTopic, setInqTopic] = useState<
    | "Prise en charge assurance"
    | "Demande de devis prothèse / implant"
    | "Urgence dentaire"
    | "Orthodontie enfant / adulte"
    | "Autre renseignement"
  >("Prise en charge assurance");
  const [inqInsurance, setInqInsurance] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const filteredTreatments = useMemo(() => {
    if (activeCategory === "Tous") return DENTAL_TREATMENTS;
    return DENTAL_TREATMENTS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const selectedTreatment = useMemo(
    () =>
      DENTAL_TREATMENTS.find((t) => t.id === selectedTreatmentId) ??
      DENTAL_TREATMENTS[0],
    [selectedTreatmentId]
  );

  function handleSelectTreatment(treatmentId: string) {
    setSelectedTreatmentId(treatmentId);
    setConfirmation(null);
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
    setBookingLoading(true);
    setBookingError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          treatment_id: selectedTreatmentId,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          patient_type: patientType,
          insurance_provider: insuranceProvider,
          notes: bookingNotes,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setBookingError(
          json.error || "Impossible de valider votre rendez-vous."
        );
        return;
      }

      setConfirmation(json as BookingConfirmation);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setInsuranceProvider("");
      setBookingNotes("");
    } catch {
      setBookingError(
        "Erreur de connexion. Vous pouvez aussi nous joindre directement sur WhatsApp."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  }

  async function runLookup(codeToSearch: string) {
    const cleaned = codeToSearch.trim().toUpperCase();
    if (!cleaned) {
      setLookupError(`Veuillez saisir une référence (ex. ${DEMO_LOOKUP_CODE}).`);
      return;
    }
    setLookupCode(cleaned);
    setLookupLoading(true);
    setLookupError(null);
    setLookupRecord(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(cleaned)}`
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setLookupError(
          json.error || "Aucun rendez-vous trouvé pour cette référence."
        );
        return;
      }
      setLookupRecord(json.record as LookupRecord);
    } catch {
      setLookupError("Erreur réseau lors de la vérification du rendez-vous.");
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
    setInqLoading(true);
    setInqError(null);
    setInqSuccess(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inqName,
          customer_phone: inqPhone,
          customer_email: inqEmail,
          topic: inqTopic,
          insurance_name: inqInsurance,
          message: inqMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setInqError(json.error || "Impossible d'envoyer votre demande.");
        return;
      }

      setInqSuccess(
        json.message ||
          "Votre demande a bien été transmise au secrétariat du cabinet."
      );
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqInsurance("");
      setInqMessage("");
    } catch {
      setInqError(
        "Erreur de connexion. Merci de réessayer ou d'appeler directement le cabinet."
      );
    } finally {
      setInqLoading(false);
    }
  }

  const directWhatsAppUrl = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite prendre rendez-vous ou obtenir un renseignement à Akwa, Douala.`
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1F3A]">
      {/* Top Clinical Info Bar */}
      <div className="bg-[#0B1F3A] text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-[#C9A46C] shrink-0" />
            <span>{BUSINESS_SHORT_ADDRESS}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
              {BUSINESS_HOURS}
            </span>
            <a
              href={PHONE_PRIMARY_HREF}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#C9A46C] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C9A46C]" />
              {PHONE_PRIMARY}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#F8FAFC]/95 backdrop-blur-md border-b border-[#0B1F3A]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-2xl bg-[#0B1F3A] text-[#C9A46C] flex items-center justify-center shadow-sm group-hover:bg-[#0D9488] group-hover:text-white transition-colors">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <div className="font-editorial text-lg sm:text-xl font-semibold text-[#0B1F3A] leading-tight">
                Cabinet Bouda Seidou
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#0D9488] font-semibold">
                {PRACTITIONER_NAME} · Akwa, Douala
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#0B1F3A]/80">
            <a
              href="#soins"
              className="hover:text-[#0D9488] transition-colors"
            >
              Soins & Tarifs
            </a>
            <a
              href="#rendez-vous"
              className="hover:text-[#0D9488] transition-colors"
            >
              Prendre RDV
            </a>
            <a
              href="#suivi"
              className="hover:text-[#0D9488] transition-colors"
            >
              Suivi RDV
            </a>
            <a
              href="#assurances"
              className="hover:text-[#0D9488] transition-colors"
            >
              Assurances & Accès
            </a>
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#rendez-vous"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B1F3A] hover:bg-[#0D9488] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              Prendre Rendez-Vous
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Ouvrir le menu"
            className="lg:hidden p-2 rounded-xl border border-[#0B1F3A]/15 text-[#0B1F3A]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-[#0B1F3A]/10 px-4 py-4 space-y-3 shadow-lg">
            <a
              href="#soins"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#0B1F3A]"
            >
              Soins & Tarifs
            </a>
            <a
              href="#rendez-vous"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#0B1F3A]"
            >
              Prendre Rendez-Vous
            </a>
            <a
              href="#suivi"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#0B1F3A]"
            >
              Suivi de Rendez-Vous
            </a>
            <a
              href="#assurances"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#0B1F3A]"
            >
              Assurances & Localisation
            </a>
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={PHONE_PRIMARY_HREF}
                className="inline-flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#0B1F3A]/15 text-sm font-semibold text-[#0B1F3A]"
              >
                <Phone className="w-4 h-4 text-[#0D9488]" />
                {PHONE_PRIMARY}
              </a>
              <a
                href="#rendez-vous"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#0B1F3A] text-white text-sm font-semibold"
              >
                Prendre Rendez-Vous
              </a>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1: Editorial Swiss-Medical Hero */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[44rem] h-[44rem] rounded-full bg-[#0D9488]/6 blur-3xl -translate-y-1/3 translate-x-1/4"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0B1F3A]/10 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1F3A]">
                  Akwa, Douala · Immeuble Neuilly II
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.45rem] font-semibold text-[#0B1F3A] leading-[1.08] tracking-tight">
                  L&apos;exigence clinique au service de{" "}
                  <span className="text-[#0D9488] italic font-medium">
                    votre sourire.
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Dirigé par le{" "}
                  <strong className="font-semibold text-[#0B1F3A]">
                    {PRACTITIONER_NAME}
                  </strong>
                  , le {BUSINESS_NAME} vous accueille dans un cadre apaisant au
                  cœur d&apos;Akwa pour des soins dentaires conservateurs,
                  esthétiques, prothétiques et implantaires d&apos;une précision
                  irréprochable.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#rendez-vous"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#0B1F3A] hover:bg-[#0D9488] text-white text-sm font-semibold transition-all shadow-md shadow-[#0B1F3A]/15"
                >
                  Prendre Rendez-Vous
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#suivi"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white hover:bg-slate-50 border border-[#0B1F3A]/15 text-[#0B1F3A] text-sm font-semibold transition-colors"
                >
                  <Search className="w-4 h-4 text-[#0D9488]" />
                  Suivre un Rendez-Vous
                </a>
              </div>

              <div className="pt-4 border-t border-[#0B1F3A]/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#C9A46C]" />
                  <span>
                    <strong className="text-[#0B1F3A]">Tarifs transparents</strong>{" "}
                    affichés en FCFA
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0D9488]" />
                  <span>
                    Urgences :{" "}
                    <a
                      href={PHONE_PRIMARY_HREF}
                      className="font-semibold text-[#0B1F3A] hover:text-[#0D9488]"
                    >
                      {PHONE_PRIMARY}
                    </a>
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial Hero Image Frame */}
            <div className="lg:col-span-6">
              <div className="relative rounded-[2rem] overflow-hidden bg-[#0B1F3A] shadow-2xl shadow-[#0B1F3A]/15 border border-[#0B1F3A]/10">
                <img
                  src="/images/hero.jpg"
                  alt="Cabinet Dentaire Bouda Seidou à Akwa, Douala — Plateau technique moderne"
                  className="w-full h-[360px] sm:h-[460px] lg:h-[520px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/15 to-transparent" />

                {/* Floating Clinical Credential Card */}
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 rounded-2xl bg-white/95 backdrop-blur-md p-4 sm:p-5 border border-white/60 shadow-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#0D9488]">
                        Chirurgie Dentaire & Esthétique
                      </div>
                      <div className="font-editorial text-lg font-semibold text-[#0B1F3A]">
                        {PRACTITIONER_NAME}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        Immeuble Neuilly II · Bd de la Liberté / Av. Général de Gaulle
                      </div>
                    </div>
                    <div className="shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-[#C9A46C]/40">
                      <Sparkles className="w-4 h-4 text-[#C9A46C]" />
                      <div className="text-left">
                        <div className="text-[10px] uppercase tracking-wider text-slate-500">
                          Consultation dès
                        </div>
                        <div className="text-sm font-bold text-[#0B1F3A]">
                          20 000 FCFA
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Clinical Trust Highlights */}
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-[#0B1F3A]/8 p-5 shadow-2xs hover:border-[#0D9488]/35 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0D9488]/10 text-[#0D9488] flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-sm font-bold text-[#0B1F3A]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Dental Care Catalog & Online Appointment Form */}
      <section
        id="soins"
        className="py-16 lg:py-24 bg-white border-y border-[#0B1F3A]/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#0D9488]">
                Soins & Tarifs Transparents
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
                Choisissez votre soin et réservez votre créneau en ligne.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Cliquez sur un acte dentaire pour le présélectionner dans le
                formulaire de rendez-vous. Tous nos tarifs sont clairement
                affichés en Francs CFA.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {TREATMENT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#0B1F3A] text-white shadow-xs"
                        : "bg-[#F8FAFC] text-[#0B1F3A]/75 border border-[#0B1F3A]/10 hover:border-[#0D9488]/40"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Interactive Dental Treatments List */}
            <div className="lg:col-span-7 space-y-4">
              {filteredTreatments.map((treatment) => {
                const isSelected = treatment.id === selectedTreatmentId;
                return (
                  <button
                    key={treatment.id}
                    type="button"
                    onClick={() => handleSelectTreatment(treatment.id)}
                    className={`w-full text-left rounded-2xl p-5 sm:p-6 transition-all border cursor-pointer ${
                      isSelected
                        ? "bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-lg shadow-[#0B1F3A]/15"
                        : "bg-[#F8FAFC] hover:bg-white text-[#0B1F3A] border-[#0B1F3A]/10 hover:border-[#0D9488]/45"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[11px] uppercase tracking-[0.16em] font-semibold ${
                              isSelected ? "text-[#C9A46C]" : "text-[#0D9488]"
                            }`}
                          >
                            {treatment.category}
                          </span>
                          <span
                            className={`text-xs ${
                              isSelected ? "text-slate-300" : "text-slate-400"
                            }`}
                          >
                            · {treatment.durationLabel}
                          </span>
                          {treatment.badge && (
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                                isSelected
                                  ? "bg-[#0D9488] text-white"
                                  : "bg-[#C9A46C]/20 text-[#7C5A21]"
                              }`}
                            >
                              {treatment.badge}
                            </span>
                          )}
                        </div>
                        <h3 className="font-editorial text-xl font-semibold">
                          {treatment.name}
                        </h3>
                        <p
                          className={`text-sm leading-relaxed ${
                            isSelected ? "text-slate-200" : "text-slate-600"
                          }`}
                        >
                          {treatment.summary}
                        </p>
                        <p
                          className={`text-xs pt-1 ${
                            isSelected ? "text-slate-300" : "text-slate-500"
                          }`}
                        >
                          Protocole : {treatment.protocol}
                        </p>
                      </div>

                      <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
                        <div
                          className={`text-lg sm:text-xl font-bold whitespace-nowrap ${
                            isSelected ? "text-[#C9A46C]" : "text-[#0B1F3A]"
                          }`}
                        >
                          {formatXaf(treatment.priceXaf)}
                        </div>
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                            isSelected
                              ? "bg-white text-[#0B1F3A]"
                              : "bg-[#0D9488]/10 text-[#0F766E]"
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                              Sélectionné
                            </>
                          ) : (
                            "Choisir ce soin"
                          )}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Online Appointment Booking Form */}
            <div
              id="rendez-vous"
              ref={bookingFormRef}
              className="lg:col-span-5 lg:sticky lg:top-24"
            >
              <div className="rounded-3xl bg-[#F8FAFC] border border-[#0B1F3A]/12 p-6 sm:p-8 shadow-xl shadow-[#0B1F3A]/6">
                <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#0B1F3A]/10">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#0D9488]">
                      Rendez-vous en ligne
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#0B1F3A]">
                      Réserver votre consultation
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-[#0D9488]/12 text-[#0D9488] flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                </div>

                {/* Selected Treatment Summary Banner */}
                <div className="mt-5 rounded-2xl bg-[#0B1F3A] text-white p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#C9A46C] font-semibold">
                      Soin sélectionné
                    </div>
                    <div className="font-semibold text-sm sm:text-base">
                      {selectedTreatment.name}
                    </div>
                    <div className="text-xs text-slate-300">
                      Durée estimée : {selectedTreatment.durationLabel}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-base sm:text-lg font-bold text-[#C9A46C]">
                      {formatXaf(selectedTreatment.priceXaf)}
                    </div>
                  </div>
                </div>

                {confirmation ? (
                  <div className="mt-6 space-y-5">
                    <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5">
                      <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-base">
                        <CheckCircle2 className="w-5 h-5 text-[#0D9488] shrink-0" />
                        Demande de rendez-vous enregistrée
                      </div>
                      <p className="mt-2 text-xs text-emerald-900/80 leading-relaxed">
                        Conservez précieusement votre code de suivi pour
                        consulter l&apos;état de votre rendez-vous à tout moment.
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white border border-emerald-200 px-4 py-3">
                        <div>
                          <div className="text-[10px] uppercase tracking-wider text-slate-500">
                            Référence Patient
                          </div>
                          <div className="font-mono text-lg font-bold text-[#0B1F3A]">
                            {confirmation.reference_code}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyCode(confirmation.reference_code)
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-[#0B1F3A] cursor-pointer"
                        >
                          {copiedCode ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#0D9488]" />
                              Copié
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copier
                            </>
                          )}
                        </button>
                      </div>

                      <dl className="mt-4 space-y-1.5 text-xs text-slate-700">
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500">Soin :</dt>
                          <dd className="font-semibold text-[#0B1F3A] text-right">
                            {confirmation.treatment_name}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500">Date & Heure :</dt>
                          <dd className="font-semibold text-[#0B1F3A]">
                            {confirmation.scheduled_date} à{" "}
                            {confirmation.scheduled_time}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500">Tarif indicatif :</dt>
                          <dd className="font-semibold text-[#0D9488]">
                            {formatXaf(confirmation.total_xaf)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Confirmer sur WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmation(null);
                          runLookup(confirmation.reference_code);
                        }}
                        className="w-full py-3 rounded-full border border-[#0B1F3A]/15 hover:bg-white text-[#0B1F3A] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Prendre un autre rendez-vous
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleBookingSubmit}
                    className="mt-5 space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Acte dentaire
                      </label>
                      <select
                        value={selectedTreatmentId}
                        onChange={(e) => setSelectedTreatmentId(e.target.value)}
                        className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:outline-none focus:border-[#0D9488]"
                      >
                        {DENTAL_TREATMENTS.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} — {formatXaf(item.priceXaf)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Ex. Jean-Paul Kamga"
                          className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0D9488]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6 XX XX XX XX"
                          className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0D9488]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          Date souhaitée *
                        </label>
                        <input
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0D9488]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          Patient
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {(["adulte", "enfant"] as const).map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setPatientType(type)}
                              className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                                patientType === type
                                  ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                                  : "bg-white text-slate-700 border-[#0B1F3A]/15 hover:border-[#0D9488]"
                              }`}
                            >
                              {type === "adulte" ? "Adulte" : "Enfant"}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Créneau horaire *
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setScheduledTime(slot)}
                            className={`py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                              scheduledTime === slot
                                ? "bg-[#0D9488] text-white border-[#0D9488]"
                                : "bg-white text-[#0B1F3A] border-[#0B1F3A]/12 hover:border-[#0D9488]"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          E-mail (optionnel)
                        </label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="patient@exemple.cm"
                          className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0D9488]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                          Assurance / Mutuelle
                        </label>
                        <input
                          type="text"
                          value={insuranceProvider}
                          onChange={(e) => setInsuranceProvider(e.target.value)}
                          placeholder="Ex. Activa, Allianz..."
                          className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0D9488]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Symptômes ou précisions (optionnel)
                      </label>
                      <textarea
                        rows={2}
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                        placeholder="Sensibilité au froid, douleur molaire, contrôle annuel..."
                        className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>

                    {bookingError && (
                      <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-800">
                        {bookingError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={bookingLoading}
                      className="w-full py-3.5 px-6 rounded-full bg-[#0B1F3A] hover:bg-[#0D9488] disabled:opacity-60 text-white text-sm font-semibold transition-colors shadow-md cursor-pointer"
                    >
                      {bookingLoading
                        ? "Enregistrement du rendez-vous..."
                        : "Confirmer ma demande de rendez-vous"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Live Appointment Tracker */}
      <section id="suivi" className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0B1F3A] text-white p-7 sm:p-10 shadow-2xl shadow-[#0B1F3A]/15 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#0D9488]/20 blur-3xl"
            />
            <div className="relative">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#C9A46C]">
                    Suivi Patient en Temps Réel
                  </p>
                  <h2 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold">
                    Vérifier le statut de votre rendez-vous
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => runLookup(DEMO_LOOKUP_CODE)}
                  className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-[#C9A46C] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Tester : {DEMO_LOOKUP_CODE}
                </button>
              </div>

              <form
                onSubmit={handleLookupSubmit}
                className="mt-6 flex flex-col sm:flex-row gap-3"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={lookupCode}
                    onChange={(e) => setLookupCode(e.target.value.toUpperCase())}
                    placeholder={`Saisissez votre code (ex. ${DEMO_LOOKUP_CODE})`}
                    className="w-full rounded-full bg-white text-[#0B1F3A] pl-11 pr-5 py-3.5 text-sm font-mono uppercase tracking-wider placeholder:font-sans placeholder:normal-case placeholder:tracking-normal focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="px-7 py-3.5 rounded-full bg-[#0D9488] hover:bg-[#14B8A6] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
                >
                  {lookupLoading ? "Recherche..." : "Consulter"}
                </button>
              </form>

              {lookupError && (
                <div className="mt-5 rounded-2xl bg-rose-500/15 border border-rose-300/30 px-4 py-3 text-sm text-rose-100">
                  {lookupError}
                </div>
              )}

              {lookupRecord && (
                <div className="mt-6 rounded-2xl bg-white text-[#0B1F3A] p-5 sm:p-6 shadow-lg">
                  {(() => {
                    const meta =
                      STATUS_META[lookupRecord.status] ?? STATUS_META.pending;
                    return (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                          <div>
                            <div className="text-[11px] uppercase tracking-wider text-slate-500">
                              Référence Dossier
                            </div>
                            <div className="font-mono text-lg font-bold text-[#0B1F3A]">
                              {lookupRecord.reference_code}
                            </div>
                          </div>
                          <span
                            className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold border ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-4 text-sm">
                          <div>
                            <div className="text-xs text-slate-500">Patient</div>
                            <div className="font-semibold text-[#0B1F3A] mt-0.5">
                              {lookupRecord.customer_name}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500">
                              Date & Créneau
                            </div>
                            <div className="font-semibold text-[#0B1F3A] mt-0.5">
                              {lookupRecord.scheduled_date || "À confirmer"}{" "}
                              {lookupRecord.scheduled_time
                                ? `à ${lookupRecord.scheduled_time}`
                                : ""}
                            </div>
                          </div>
                          <div>
                            <div className="text-xs text-slate-500">
                              Tarif indicatif
                            </div>
                            <div className="font-semibold text-[#0D9488] mt-0.5">
                              {typeof lookupRecord.total_xaf === "number" &&
                              lookupRecord.total_xaf > 0
                                ? formatXaf(lookupRecord.total_xaf)
                                : "Selon bilan"}
                            </div>
                          </div>
                        </div>

                        {lookupRecord.summary && (
                          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 px-4 py-3 text-xs text-slate-700">
                            <span className="font-semibold text-[#0B1F3A]">
                              Détail :{" "}
                            </span>
                            {lookupRecord.summary}
                          </div>
                        )}

                        <p className="text-xs text-slate-600">{meta.helper}</p>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Patient Inquiry, Assurances & Akwa Location */}
      <section
        id="assurances"
        className="py-16 lg:py-24 bg-white border-t border-[#0B1F3A]/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Akwa Location, Hours, Direct Phones & Insurance */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#0D9488]">
                  Accès & Assurances
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
                  Votre cabinet dentaire au cœur d&apos;Akwa, Douala.
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Idéalement situé dans le quartier d&apos;affaires d&apos;Akwa,
                  à l&apos;angle du Boulevard de la Liberté et de l&apos;Avenue
                  du Général de Gaulle, le {BUSINESS_NAME} est facilement
                  accessible avec stationnement à proximité.
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-[#0B1F3A]/10 p-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0B1F3A] text-[#C9A46C] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                      Adresse du Cabinet
                    </div>
                    <p className="text-sm font-semibold text-[#0B1F3A] mt-0.5 leading-snug">
                      {BUSINESS_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0D9488]/12 text-[#0D9488] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                      Horaires d&apos;ouverture
                    </div>
                    <p className="text-sm font-medium text-[#0B1F3A] mt-0.5">
                      Lundi – Vendredi : 08h00 – 18h00
                    </p>
                    <p className="text-sm font-medium text-[#0B1F3A]">
                      Samedi : 08h30 – 14h00
                    </p>
                    <p className="text-xs font-semibold text-[#0D9488] mt-0.5">
                      Urgences dentaires sur appel
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#C9A46C]/20 text-[#7C5A21] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold text-slate-500">
                      Lignes Directes & Urgences
                    </div>
                    <div className="mt-1 flex flex-col gap-1">
                      <a
                        href={PHONE_PRIMARY_HREF}
                        className="text-sm font-bold text-[#0B1F3A] hover:text-[#0D9488]"
                      >
                        {PHONE_PRIMARY} (Secrétariat & WhatsApp)
                      </a>
                      <a
                        href={PHONE_SECONDARY_HREF}
                        className="text-sm font-bold text-[#0B1F3A] hover:text-[#0D9488]"
                      >
                        {PHONE_SECONDARY} (Ligne directe)
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Assurances & Mutuelles Card */}
              <div className="rounded-2xl bg-[#0B1F3A] text-white p-6">
                <div className="flex items-center gap-2 text-[#C9A46C] text-xs uppercase tracking-[0.18em] font-semibold">
                  <FileCheck2 className="w-4 h-4" />
                  Prise en charge Assurances & Mutuelles
                </div>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                  Nous fournissons devis normalisés, feuilles de soins et
                  factures détaillées pour vos démarches de remboursement ou de
                  prise en charge :
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {INSURANCE_PARTNERS.map((partner) => (
                    <span
                      key={partner}
                      className="px-3 py-1 rounded-full bg-white/10 border border-white/12 text-xs text-slate-100"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Patient Inquiry & Insurance Request Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#F8FAFC] border border-[#0B1F3A]/10 p-6 sm:p-8 lg:p-10">
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0D9488]">
                  Secrétariat & Devis Assurances
                </p>
                <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
                  Une question médicale, un devis ou une prise en charge ?
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Écrivez directement à l&apos;équipe du {PRACTITIONER_NAME}.
                  Nous répondons rapidement aux demandes de devis prothétiques,
                  implantaires et dossiers d&apos;assurances.
                </p>

                <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        placeholder="Ex. Nadège Mbarga"
                        className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Objet de la demande
                      </label>
                      <select
                        value={inqTopic}
                        onChange={(e) =>
                          setInqTopic(e.target.value as typeof inqTopic)
                        }
                        className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#0D9488]"
                      >
                        <option value="Prise en charge assurance">
                          Prise en charge assurance
                        </option>
                        <option value="Demande de devis prothèse / implant">
                          Demande de devis prothèse / implant
                        </option>
                        <option value="Urgence dentaire">
                          Urgence dentaire
                        </option>
                        <option value="Orthodontie enfant / adulte">
                          Orthodontie enfant / adulte
                        </option>
                        <option value="Autre renseignement">
                          Autre renseignement
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Votre assurance / mutuelle
                      </label>
                      <input
                        type="text"
                        value={inqInsurance}
                        onChange={(e) => setInqInsurance(e.target.value)}
                        placeholder="Ex. Allianz, Activa, ASCOMA..."
                        className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#0D9488]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Adresse e-mail (optionnel)
                    </label>
                    <input
                      type="email"
                      value={inqEmail}
                      onChange={(e) => setInqEmail(e.target.value)}
                      placeholder="votre.email@exemple.cm"
                      className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Votre message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                      placeholder="Décrivez votre besoin, le soin envisagé ou les modalités de votre assurance..."
                      className="w-full rounded-xl border border-[#0B1F3A]/15 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#0D9488]"
                    />
                  </div>

                  {inqError && (
                    <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-800">
                      {inqError}
                    </div>
                  )}

                  {inqSuccess && (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                      {inqSuccess}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={inqLoading}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B1F3A] hover:bg-[#0D9488] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      {inqLoading
                        ? "Envoi en cours..."
                        : "Envoyer au secrétariat"}
                    </button>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#0D9488]/35 text-[#0F766E] hover:bg-[#0D9488]/8 text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Écrire sur WhatsApp
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Clean Editorial Footer with /admin link */}
      <footer className="bg-[#0B1F3A] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#C9A46C] flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-editorial text-xl font-semibold text-white">
                    {BUSINESS_NAME}
                  </div>
                  <div className="text-xs text-[#C9A46C]">
                    {PRACTITIONER_NAME}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed max-w-xs">
                Excellence clinique, stérilisation européenne et soins
                personnalisés pour toute la famille à Akwa, Douala.
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="uppercase tracking-[0.18em] text-[#C9A46C] font-semibold mb-3">
                Coordonnées
              </div>
              <p className="text-slate-200">{BUSINESS_ADDRESS}</p>
              <p>
                Tél :{" "}
                <a
                  href={PHONE_PRIMARY_HREF}
                  className="text-white hover:text-[#C9A46C]"
                >
                  {PHONE_PRIMARY}
                </a>{" "}
                /{" "}
                <a
                  href={PHONE_SECONDARY_HREF}
                  className="text-white hover:text-[#C9A46C]"
                >
                  {PHONE_SECONDARY}
                </a>
              </p>
              <p className="text-slate-400">{BUSINESS_HOURS}</p>
            </div>

            <div className="space-y-2 text-xs md:text-right">
              <div className="uppercase tracking-[0.18em] text-[#C9A46C] font-semibold mb-3">
                Accès Rapide
              </div>
              <div className="flex flex-col md:items-end gap-2">
                <a href="#soins" className="hover:text-white transition-colors">
                  Soins & Tarifs FCFA
                </a>
                <a
                  href="#rendez-vous"
                  className="hover:text-white transition-colors"
                >
                  Prendre Rendez-Vous
                </a>
                <a href="#suivi" className="hover:text-white transition-colors">
                  Suivi Patient ({DEMO_LOOKUP_CODE})
                </a>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#C9A46C] hover:text-white font-semibold pt-1 transition-colors"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Portail Praticien (/admin)
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME} — Akwa, Douala,
              Cameroun. Tous droits réservés.
            </p>
            <Link
              href="/admin"
              className="hover:text-white transition-colors underline underline-offset-4"
            >
              Administration Cabinet
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_BASE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter le Cabinet Dentaire Bouda Seidou sur WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-xl shadow-[#0B1F3A]/25 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">
          WhatsApp Cabinet
        </span>
      </a>
    </div>
  );
}
