"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Baby,
  BedDouble,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  FlaskConical,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
  X,
} from "lucide-react";
import {
  ACCEPTED_INSURANCES,
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONES,
  BUSINESS_SHORT_ADDRESS,
  DEMO_LOOKUP_CODE,
  DEPARTMENTS,
  HOURS_CONSULTATIONS,
  HOURS_EMERGENCY,
  MEDICAL_SERVICES,
  TIME_SLOTS,
  WHATSAPP_BASE_URL,
  type MedicalDepartment,
  type MedicalService,
  formatXaf,
} from "@/lib/clinic-data";

interface BookingReceipt {
  reference_code: string;
  status: string;
  service_name: string;
  department: string;
  duration_label: string;
  scheduled_date: string;
  scheduled_time: string;
  total_xaf: number;
  summary: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code?: string;
  status?: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const HIGHLIGHTS = [
  {
    icon: HeartPulse,
    title: "Urgences 24h/24 & 7j/7",
    subtitle: "Médecin & équipe de garde en continu",
  },
  {
    icon: FlaskConical,
    title: "Laboratoire d'Analyses",
    subtitle: "Biologie médicale fiable & rapide",
  },
  {
    icon: Baby,
    title: "Maternité & Pédiatrie",
    subtitle: "Suivi prénatal, accouchement & vaccins",
  },
  {
    icon: BedDouble,
    title: "Hospitalisation Confortable",
    subtitle: "Chambres climatisées & surveillance continue",
  },
  {
    icon: ShieldCheck,
    title: "Prise en Charge Assurances",
    subtitle: "Assurances santé & conventions entreprises",
  },
];

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; note: string }
> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "bg-[#C59B5F]/15 text-[#85622A] border-[#C59B5F]/40",
    note: "Votre demande est enregistrée. Notre secrétariat médical confirme votre créneau par appel ou WhatsApp.",
  },
  confirmed: {
    label: "Rendez-vous confirmé",
    badgeClass: "bg-[#0F766E]/12 text-[#0F766E] border-[#0F766E]/30",
    note: "Votre créneau est validé. Merci de vous présenter 10 minutes avant l'heure à l'accueil de Logpom.",
  },
  completed: {
    label: "Consultation effectuée",
    badgeClass: "bg-[#064E3B]/10 text-[#064E3B] border-[#064E3B]/25",
    note: "Merci de votre confiance envers le Centre Médical le Samaritain.",
  },
  cancelled: {
    label: "Rendez-vous annulé",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    note: "Ce dossier a été annulé. Vous pouvez reprendre un nouveau rendez-vous à tout moment.",
  },
};

function getDefaultDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export default function ClinicPortal() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Catalog & Booking State
  const [activeDepartment, setActiveDepartment] =
    useState<MedicalDepartment>("Tous");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    MEDICAL_SERVICES[0].id
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(
    getDefaultDateString
  );
  const [scheduledTime, setScheduledTime] = useState<string>("09:00");
  const [patientCategory, setPatientCategory] = useState<
    "adulte" | "enfant" | "maternite" | "entreprise"
  >("adulte");
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingReceipt, setBookingReceipt] = useState<BookingReceipt | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const bookingFormRef = useRef<HTMLDivElement | null>(null);

  // Lookup State
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupRecord | null>(null);

  // Inquiry State
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqSubject, setInqSubject] = useState("Prise en Charge Assurance");
  const [inqMessage, setInqMessage] = useState("");
  const [inqSubmitting, setInqSubmitting] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const filteredServices = useMemo(() => {
    if (activeDepartment === "Tous") return MEDICAL_SERVICES;
    return MEDICAL_SERVICES.filter((s) => s.department === activeDepartment);
  }, [activeDepartment]);

  const selectedService: MedicalService = useMemo(() => {
    return (
      MEDICAL_SERVICES.find((s) => s.id === selectedServiceId) ??
      MEDICAL_SERVICES[0]
    );
  }, [selectedServiceId]);

  function handleSelectService(service: MedicalService) {
    setSelectedServiceId(service.id);
    setBookingReceipt(null);
    setBookingError(null);

    if (service.id === "consultation-pediatrie-vaccination") {
      setPatientCategory("enfant");
    } else if (
      service.id === "suivi-prenatal-echographie" ||
      service.id === "consultation-gynecologie-obstetrique"
    ) {
      setPatientCategory("maternite");
    } else if (service.id === "visite-medicale-entreprise") {
      setPatientCategory("entreprise");
    } else {
      setPatientCategory("adulte");
    }

    bookingFormRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingSubmitting(true);
    setBookingError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: selectedService.id,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          patient_category: patientCategory,
          insurance_provider: insuranceProvider,
          notes,
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setBookingError(
          json.error ||
            "Impossible de valider votre rendez-vous. Veuillez vérifier les champs."
        );
        return;
      }

      setBookingReceipt(json as BookingReceipt);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setInsuranceProvider("");
      setNotes("");
    } catch {
      setBookingError(
        "Erreur de connexion au serveur. Veuillez réessayer ou nous appeler au +237 6 99 80 72 33."
      );
    } finally {
      setBookingSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Fallback ignored silently
    }
  }

  async function runLookup(codeToSearch: string) {
    const clean = codeToSearch.trim().toUpperCase();
    if (!clean) {
      setLookupError(
        `Veuillez saisir votre code de rendez-vous (ex. ${DEMO_LOOKUP_CODE}).`
      );
      return;
    }

    setLookupLoading(true);
    setLookupError(null);
    setLookupResult(null);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`,
        { method: "GET" }
      );
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setLookupError(
          json.error || "Aucun rendez-vous trouvé pour cette référence."
        );
        return;
      }
      setLookupResult(json.record as LookupRecord);
    } catch {
      setLookupError("Erreur réseau lors de la vérification du dossier.");
    } finally {
      setLookupLoading(false);
    }
  }

  function handleLookupSubmit(e: React.FormEvent) {
    e.preventDefault();
    runLookup(lookupCode);
  }

  function handleDemoLookup() {
    setLookupCode(DEMO_LOOKUP_CODE);
    runLookup(DEMO_LOOKUP_CODE);
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInqSubmitting(true);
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
          subject: inqSubject,
          message: inqMessage,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setInqError(
          json.error ||
            "Impossible d'envoyer votre demande. Veuillez vérifier vos informations."
        );
        return;
      }

      setInqSuccess(
        json.message || "Votre message a bien été enregistré par notre accueil."
      );
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqMessage("");
    } catch {
      setInqError("Erreur de connexion. Merci de réessayer dans un instant.");
    } finally {
      setInqSubmitting(false);
    }
  }

  const lookupStatusInfo = lookupResult?.status
    ? STATUS_META[lookupResult.status] ?? {
        label: lookupResult.status,
        badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
        note: "Dossier suivi par l'équipe du Centre Médical le Samaritain.",
      }
    : null;

  return (
    <div className="min-h-screen bg-[#F8FAF9] text-[#0F241E]">
      {/* Top Emergency & Location Bar */}
      <div className="bg-[#064E3B] text-[#F8FAF9] text-xs sm:text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#C59B5F] animate-pulse" />
            <span className="font-medium tracking-wide">
              {HOURS_EMERGENCY}
            </span>
            <span className="hidden md:inline text-[#F8FAF9]/40">|</span>
            <span className="hidden md:inline text-[#F8FAF9]/85">
              {BUSINESS_SHORT_ADDRESS} — Carrefour Menuiserie / Bassong
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_PHONES[0].href}
              className="inline-flex items-center gap-1.5 font-semibold text-[#F8FAF9] hover:text-[#C59B5F] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
              <span>{BUSINESS_PHONES[0].display}</span>
            </a>
            <a
              href={BUSINESS_PHONES[1].href}
              className="hidden sm:inline-flex items-center gap-1.5 text-[#F8FAF9]/85 hover:text-[#C59B5F] transition-colors"
            >
              <span>{BUSINESS_PHONES[1].display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[#064E3B]/10 bg-[#F8FAF9]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#064E3B] text-[#F8FAF9] shadow-sm ring-1 ring-[#C59B5F]/40 transition-transform group-hover:scale-[1.03]">
              <Stethoscope className="h-5 w-5 text-[#C59B5F]" />
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold leading-tight text-[#064E3B] sm:text-xl">
                {BUSINESS_NAME}
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#0F766E]">
                Logpom · Douala, Cameroun
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#0F241E]/80 lg:flex">
            <a
              href="#services"
              className="hover:text-[#064E3B] transition-colors"
            >
              Services & Tarifs
            </a>
            <a
              href="#rendez-vous"
              className="hover:text-[#064E3B] transition-colors"
            >
              Rendez-Vous
            </a>
            <a
              href="#suivi"
              className="hover:text-[#064E3B] transition-colors"
            >
              Suivi RDV
            </a>
            <a
              href="#contact"
              className="hover:text-[#064E3B] transition-colors"
            >
              Assurances & Contact
            </a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#rendez-vous"
              className="inline-flex items-center gap-2 rounded-full bg-[#064E3B] px-5 py-2.5 text-sm font-semibold text-[#F8FAF9] shadow-sm transition-all hover:bg-[#0F766E] hover:shadow-md"
            >
              <Calendar className="h-4 w-4 text-[#C59B5F]" />
              <span>Prendre Rendez-Vous</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Ouvrir le menu"
            className="inline-flex items-center justify-center rounded-lg border border-[#064E3B]/15 p-2 text-[#064E3B] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#064E3B]/10 bg-[#F8FAF9] px-4 pb-5 pt-3 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#0F241E]">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#064E3B]/5"
              >
                Services & Tarifs
              </a>
              <a
                href="#rendez-vous"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#064E3B]/5"
              >
                Prendre Rendez-Vous
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#064E3B]/5"
              >
                Suivi de Rendez-Vous
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-[#064E3B]/5"
              >
                Assurances & Contact
              </a>
              <a
                href="#rendez-vous"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#064E3B] px-5 py-3 text-sm font-semibold text-[#F8FAF9]"
              >
                <Calendar className="h-4 w-4 text-[#C59B5F]" />
                <span>Prendre Rendez-Vous</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* SECTION 1: EDITORIAL CLINICAL HERO */}
        <section className="relative overflow-hidden border-b border-[#064E3B]/10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(15,118,110,0.08),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(197,155,95,0.09),transparent_45%)]" />

          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-white px-4 py-1.5 text-xs font-semibold tracking-wide text-[#064E3B] shadow-xs">
                  <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                  <span>Logpom, Douala · Carrefour Menuiserie / Bassong</span>
                </div>

                <h1 className="mt-6 font-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-[#064E3B] sm:text-5xl lg:text-[3.35rem]">
                  L&apos;excellence médicale au cœur de{" "}
                  <span className="italic text-[#0F766E]">Logpom</span>, avec
                  bienveillance et rigueur.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#0F241E]/75 sm:text-lg">
                  Le <strong>{BUSINESS_NAME}</strong> accueille les familles,
                  les futures mamans et les entreprises de Douala{" "}
                  <strong>24h/24 et 7j/7</strong> pour les urgences,
                  l&apos;hospitalisation, le laboratoire d&apos;analyses et les
                  consultations spécialisées.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#rendez-vous"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#064E3B] px-7 py-3.5 text-sm font-semibold text-[#F8FAF9] shadow-md transition-all hover:bg-[#0F766E] hover:-translate-y-0.5"
                  >
                    <span>Prendre Rendez-Vous</span>
                    <ArrowRight className="h-4 w-4 text-[#C59B5F]" />
                  </a>
                  <a
                    href="#suivi"
                    className="inline-flex items-center gap-2 rounded-full border border-[#064E3B]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#064E3B] transition-all hover:border-[#0F766E] hover:text-[#0F766E]"
                  >
                    <Search className="h-4 w-4" />
                    <span>Suivre mon RDV</span>
                  </a>
                </div>

                <div className="mt-9 grid grid-cols-2 gap-4 border-t border-[#064E3B]/10 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#064E3B]">
                      24h/24
                    </p>
                    <p className="text-xs font-medium text-[#0F241E]/65">
                      Urgences & Garde médicale
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#064E3B]">
                      7j/7
                    </p>
                    <p className="text-xs font-medium text-[#0F241E]/65">
                      Maternité & Hospitalisation
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="font-editorial text-2xl font-semibold text-[#0F766E]">
                      100%
                    </p>
                    <p className="text-xs font-medium text-[#0F241E]/65">
                      Tarifs transparents en FCFA
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative">
                  <div className="overflow-hidden rounded-3xl border border-[#064E3B]/12 bg-white p-2 shadow-xl">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <img
                        src="/images/hero.jpg"
                        alt="Centre Médical le Samaritain à Logpom, Douala — accueil médical moderne"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/65 via-[#064E3B]/10 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                        <div className="rounded-xl bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                            Permanence Médicale
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#064E3B]">
                            Urgences & Hospitalisation 24h/24
                          </p>
                        </div>
                        <a
                          href={BUSINESS_PHONES[0].href}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-4 py-3 text-xs font-semibold text-[#F8FAF9] shadow-md ring-1 ring-[#C59B5F]/50 hover:bg-[#0F766E] transition-colors"
                        >
                          <Phone className="h-4 w-4 text-[#C59B5F]" />
                          <span>{BUSINESS_PHONES[0].display}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Clinical Highlights Strip */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-[#064E3B]/10 bg-white p-5 shadow-xs transition-all hover:border-[#0F766E]/35 hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#064E3B]/7 text-[#0F766E] transition-colors group-hover:bg-[#064E3B] group-hover:text-[#C59B5F]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-sans text-sm font-bold text-[#064E3B]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#0F241E]/65">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 2: MEDICAL SERVICES CATALOG & ONLINE APPOINTMENT BOOKING */}
        <section id="services" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E]">
                Soins & Tarifs Transparents
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#064E3B] sm:text-4xl">
                Nos pôles médicaux & prise de rendez-vous en ligne
              </h2>
              <p className="mt-3 text-base text-[#0F241E]/72">
                Sélectionnez un service médical pour pré-remplir votre demande
                de rendez-vous et recevoir immédiatement votre code de suivi{" "}
                <span className="font-semibold text-[#064E3B]">CMS-2027</span>.
              </p>
            </div>

            {/* Department Filter Pills */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {DEPARTMENTS.map((dept) => {
                const isActive = activeDepartment === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setActiveDepartment(dept)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? "bg-[#064E3B] text-[#F8FAF9] shadow-sm"
                        : "border border-[#064E3B]/15 bg-white text-[#064E3B] hover:border-[#0F766E] hover:text-[#0F766E]"
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
              {/* Left: Filterable Services List */}
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                {filteredServices.map((service) => {
                  const isSelected = service.id === selectedService.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleSelectService(service)}
                      className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                        isSelected
                          ? "border-[#064E3B] bg-[#064E3B]/[0.03] shadow-md ring-1 ring-[#064E3B]"
                          : "border-[#064E3B]/10 bg-white hover:border-[#0F766E]/40 hover:shadow-sm"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="inline-flex rounded-full bg-[#0F766E]/10 px-2.5 py-1 text-[11px] font-semibold text-[#0F766E]">
                            {service.department}
                          </span>
                          {service.badge && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#C59B5F]/15 px-2.5 py-1 text-[11px] font-semibold text-[#85622A]">
                              <Sparkles className="h-3 w-3" />
                              {service.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3.5 font-editorial text-lg font-semibold text-[#064E3B] group-hover:text-[#0F766E] transition-colors">
                          {service.name}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#0F241E]/70 sm:text-sm">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#064E3B]/10 pt-4">
                        <div>
                          <p className="text-base font-bold text-[#064E3B]">
                            {formatXaf(service.priceXaf)}
                          </p>
                          <p className="flex items-center gap-1 text-[11px] text-[#0F241E]/60">
                            <Clock className="h-3 w-3" />
                            <span>{service.durationLabel}</span>
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            isSelected
                              ? "bg-[#064E3B] text-[#F8FAF9]"
                              : "bg-[#F8FAF9] text-[#064E3B] group-hover:bg-[#064E3B] group-hover:text-[#F8FAF9]"
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#C59B5F]" />
                              <span>Sélectionné</span>
                            </>
                          ) : (
                            <>
                              <span>Choisir</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </>
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Online Appointment Booking Card */}
              <div
                id="rendez-vous"
                ref={bookingFormRef}
                className="scroll-mt-24 rounded-3xl border border-[#064E3B]/12 bg-white p-6 shadow-lg sm:p-8 lg:col-span-5"
              >
                <div className="flex items-center justify-between border-b border-[#064E3B]/10 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
                      Réservation Rapide
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#064E3B]">
                      Prendre Rendez-Vous
                    </h3>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#064E3B]/8 text-[#064E3B]">
                    <Calendar className="h-5 w-5" />
                  </div>
                </div>

                {bookingReceipt ? (
                  <div className="mt-6 space-y-5">
                    <div className="rounded-2xl border border-[#0F766E]/30 bg-[#0F766E]/6 p-5">
                      <div className="flex items-center gap-2.5 text-[#064E3B]">
                        <CheckCircle2 className="h-6 w-6 text-[#0F766E]" />
                        <p className="font-semibold">
                          Rendez-vous enregistré avec succès !
                        </p>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#0F241E]/75">
                        Conservez précieusement votre code de suivi pour
                        consulter la confirmation de votre dossier à tout
                        moment.
                      </p>

                      <div className="mt-4 flex items-center justify-between rounded-xl bg-white px-4 py-3 border border-[#064E3B]/15">
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-wider text-[#0F241E]/60">
                            Code de suivi
                          </p>
                          <p className="font-mono text-lg font-bold tracking-wider text-[#064E3B]">
                            {bookingReceipt.reference_code}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyCode(bookingReceipt.reference_code)
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#064E3B]/15 px-3 py-1.5 text-xs font-semibold text-[#064E3B] hover:bg-[#064E3B]/5"
                        >
                          {copiedCode ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                              <span>Copié</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copier</span>
                            </>
                          )}
                        </button>
                      </div>

                      <dl className="mt-4 space-y-2 text-xs text-[#0F241E]/80">
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#0F241E]/60">Service :</dt>
                          <dd className="font-semibold text-right text-[#064E3B]">
                            {bookingReceipt.service_name}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#0F241E]/60">Date & Heure :</dt>
                          <dd className="font-semibold text-[#064E3B]">
                            {bookingReceipt.scheduled_date} à{" "}
                            {bookingReceipt.scheduled_time}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#0F241E]/60">
                            Tarif indicatif :
                          </dt>
                          <dd className="font-semibold text-[#064E3B]">
                            {formatXaf(bookingReceipt.total_xaf)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-col gap-3">
                      <a
                        href={bookingReceipt.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#064E3B] transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Confirmer sur WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setLookupCode(bookingReceipt.reference_code);
                          setBookingReceipt(null);
                        }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#064E3B]/20 bg-white px-5 py-3 text-sm font-semibold text-[#064E3B] hover:bg-[#F8FAF9]"
                      >
                        <span>Prendre un autre rendez-vous</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="mt-5 space-y-4">
                    {/* Selected Service Summary */}
                    <div className="rounded-2xl border border-[#C59B5F]/35 bg-[#F8FAF9] p-4">
                      <label
                        htmlFor="booking-service"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]"
                      >
                        Service médical choisi
                      </label>
                      <select
                        id="booking-service"
                        value={selectedService.id}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-white px-3 py-2.5 text-sm font-semibold text-[#064E3B] focus:border-[#0F766E] focus:outline-none"
                      >
                        {MEDICAL_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {svc.name} — {formatXaf(svc.priceXaf)}
                          </option>
                        ))}
                      </select>
                      <div className="mt-2 flex items-center justify-between text-xs text-[#0F241E]/70">
                        <span>{selectedService.department}</span>
                        <span className="font-bold text-[#064E3B]">
                          {formatXaf(selectedService.priceXaf)}
                        </span>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="booking-name"
                          className="block text-xs font-semibold text-[#064E3B]"
                        >
                          Nom complet du patient *
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Ex. Mme Clarisse Ndongo"
                          className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] placeholder:text-[#0F241E]/40 focus:border-[#0F766E] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-semibold text-[#064E3B]"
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
                          className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] placeholder:text-[#0F241E]/40 focus:border-[#0F766E] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-category"
                          className="block text-xs font-semibold text-[#064E3B]"
                        >
                          Profil patient
                        </label>
                        <select
                          id="booking-category"
                          value={patientCategory}
                          onChange={(e) =>
                            setPatientCategory(
                              e.target.value as
                                | "adulte"
                                | "enfant"
                                | "maternite"
                                | "entreprise"
                            )
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                        >
                          <option value="adulte">Adulte</option>
                          <option value="enfant">Enfant / Pédiatrie</option>
                          <option value="maternite">Maternité</option>
                          <option value="entreprise">Entreprise</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-xs font-semibold text-[#064E3B]"
                        >
                          Date souhaitée *
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-time"
                          className="block text-xs font-semibold text-[#064E3B]"
                        >
                          Créneau horaire *
                        </label>
                        <select
                          id="booking-time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] focus:border-[#0F766E] focus:bg-white focus:outline-none"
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
                          htmlFor="booking-insurance"
                          className="block text-xs font-semibold text-[#064E3B]"
                        >
                          Assurance / Mutuelle (optionnel)
                        </label>
                        <select
                          id="booking-insurance"
                          value={insuranceProvider}
                          onChange={(e) => setInsuranceProvider(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                        >
                          <option value="">
                            Paiement direct (Espèces / Mobile Money)
                          </option>
                          {ACCEPTED_INSURANCES.map((ins) => (
                            <option key={ins} value={ins}>
                              {ins}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="booking-email"
                          className="block text-xs font-semibold text-[#064E3B]"
                        >
                          Adresse e-mail (optionnel)
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="patient@exemple.cm"
                          className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] placeholder:text-[#0F241E]/40 focus:border-[#0F766E] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="booking-notes"
                          className="block text-xs font-semibold text-[#064E3B]"
                        >
                          Motif ou précisions médicales (optionnel)
                        </label>
                        <textarea
                          id="booking-notes"
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Ex. Bilan annuel à jeun, renouvellement d'ordonnance..."
                          className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] placeholder:text-[#0F241E]/40 focus:border-[#0F766E] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    {bookingError && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                        {bookingError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={bookingSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3.5 text-sm font-semibold text-[#F8FAF9] shadow-sm transition-all hover:bg-[#0F766E] disabled:opacity-60"
                    >
                      {bookingSubmitting ? (
                        <span>Enregistrement en cours...</span>
                      ) : (
                        <>
                          <span>Confirmer ma demande de RDV</span>
                          <ArrowRight className="h-4 w-4 text-[#C59B5F]" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-[11px] text-[#0F241E]/60">
                      En cas d&apos;urgence vitale, appelez directement le{" "}
                      <a
                        href={BUSINESS_PHONES[0].href}
                        className="font-semibold text-[#064E3B] underline"
                      >
                        {BUSINESS_PHONES[0].display}
                      </a>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: LIVE APPOINTMENT TRACKER */}
        <section
          id="suivi"
          className="border-y border-[#064E3B]/10 bg-[#064E3B] py-16 text-[#F8FAF9] sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
                Suivi Patient en Temps Réel
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-white sm:text-4xl">
                Suivre l&apos;état de votre rendez-vous
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[#F8FAF9]/80 sm:text-base">
                Saisissez votre code de référence (ex.{" "}
                <span className="font-mono font-semibold text-[#C59B5F]">
                  {DEMO_LOOKUP_CODE}
                </span>
                ) pour consulter la confirmation et les détails de votre passage
                au centre.
              </p>
            </div>

            <div className="mt-8 rounded-3xl border border-white/15 bg-white p-6 text-[#0F241E] shadow-2xl sm:p-8">
              <form
                onSubmit={handleLookupSubmit}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#064E3B]/50" />
                  <input
                    type="text"
                    value={lookupCode}
                    onChange={(e) => setLookupCode(e.target.value)}
                    placeholder={`Entrez votre code (ex. ${DEMO_LOOKUP_CODE})`}
                    className="w-full rounded-xl border border-[#064E3B]/20 bg-[#F8FAF9] py-3.5 pl-11 pr-4 font-mono text-sm font-semibold uppercase tracking-wider text-[#064E3B] placeholder:font-sans placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-[#0F241E]/45 focus:border-[#0F766E] focus:bg-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E] disabled:opacity-60"
                >
                  {lookupLoading ? "Recherche..." : "Vérifier mon dossier"}
                </button>
              </form>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0F241E]/65">
                <span>
                  Vous souhaitez tester le suivi en direct ?
                </span>
                <button
                  type="button"
                  onClick={handleDemoLookup}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/45 bg-[#C59B5F]/12 px-3.5 py-1.5 font-semibold text-[#7C5A21] transition-colors hover:bg-[#C59B5F]/22"
                >
                  <Activity className="h-3.5 w-3.5" />
                  <span>Tester le dossier démo : {DEMO_LOOKUP_CODE}</span>
                </button>
              </div>

              {lookupError && (
                <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                  {lookupError}
                </div>
              )}

              {lookupResult && (
                <div className="mt-6 rounded-2xl border border-[#064E3B]/15 bg-[#F8FAF9] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#064E3B]/10 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                        Dossier Patient
                      </p>
                      <p className="font-mono text-lg font-bold text-[#064E3B]">
                        {lookupResult.reference_code || lookupCode.toUpperCase()}
                      </p>
                    </div>
                    {lookupStatusInfo && (
                      <span
                        className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${lookupStatusInfo.badgeClass}`}
                      >
                        {lookupStatusInfo.label}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-[#0F241E]/60">Patient</p>
                      <p className="mt-0.5 font-semibold text-[#064E3B]">
                        {lookupResult.customer_name || "Patient enregistré"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#0F241E]/60">
                        Date & Créneau
                      </p>
                      <p className="mt-0.5 font-semibold text-[#064E3B]">
                        {lookupResult.scheduled_date || "—"}{" "}
                        {lookupResult.scheduled_time
                          ? `à ${lookupResult.scheduled_time}`
                          : ""}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#0F241E]/60">
                        Tarif indicatif
                      </p>
                      <p className="mt-0.5 font-semibold text-[#064E3B]">
                        {typeof lookupResult.total_xaf === "number"
                          ? formatXaf(lookupResult.total_xaf)
                          : "Sur place"}
                      </p>
                    </div>
                  </div>

                  {lookupResult.summary && (
                    <div className="mt-4 rounded-xl bg-white px-4 py-3 text-xs text-[#0F241E]/80 border border-[#064E3B]/10">
                      <span className="font-semibold text-[#064E3B]">
                        Détails :{" "}
                      </span>
                      {lookupResult.summary}
                    </div>
                  )}

                  {lookupStatusInfo && (
                    <p className="mt-3 text-xs text-[#0F241E]/70">
                      {lookupStatusInfo.note}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 4: PATIENT, INSURANCE & CORPORATE INQUIRY + LOGPOM LOCATION */}
        <section id="contact" className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Left: Location, Emergency Phones & Insurances */}
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F766E]">
                    Accès, Urgences & Assurances
                  </p>
                  <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#064E3B]">
                    Nous trouver à Logpom, Douala
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#0F241E]/75">
                    Facilement accessible depuis le{" "}
                    <strong>Carrefour Menuiserie</strong> et le{" "}
                    <strong>Carrefour Bassong</strong>, notre établissement vous
                    accueille jour et nuit dans un cadre calme et sécurisé.
                  </p>
                </div>

                {/* Location & Hours Card */}
                <div className="rounded-3xl border border-[#064E3B]/10 bg-white p-6 shadow-xs space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#064E3B]/8 text-[#064E3B]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                        Adresse
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#064E3B]">
                        {BUSINESS_ADDRESS}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-[#064E3B]/10 pt-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#064E3B]/8 text-[#064E3B]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                        Horaires d&apos;ouverture
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#064E3B]">
                        {HOURS_EMERGENCY}
                      </p>
                      <p className="mt-0.5 text-xs text-[#0F241E]/70">
                        {HOURS_CONSULTATIONS}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#064E3B]/10 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                      Numéros d&apos;urgence & accueil 24h/24
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {BUSINESS_PHONES.map((phone) => (
                        <a
                          key={phone.display}
                          href={phone.href}
                          className="flex items-center justify-between rounded-xl border border-[#064E3B]/10 bg-[#F8FAF9] px-4 py-2.5 transition-colors hover:border-[#0F766E]/40 hover:bg-white"
                        >
                          <div className="flex items-center gap-2.5">
                            <Phone className="h-4 w-4 text-[#0F766E]" />
                            <span className="text-sm font-bold text-[#064E3B]">
                              {phone.display}
                            </span>
                          </div>
                          <span className="text-[11px] font-medium text-[#0F241E]/60">
                            {phone.label}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Accepted Insurances Card */}
                <div className="rounded-3xl border border-[#C59B5F]/30 bg-white p-6 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-[#C59B5F]" />
                    <h3 className="font-editorial text-lg font-semibold text-[#064E3B]">
                      Assurances & Conventions Entreprises
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#0F241E]/70">
                    Nous accompagnons les assurés et proposons des conventions
                    santé sur mesure pour les PME et grandes entreprises de
                    Douala.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ACCEPTED_INSURANCES.map((ins) => (
                      <span
                        key={ins}
                        className="inline-flex items-center rounded-full border border-[#064E3B]/12 bg-[#F8FAF9] px-3 py-1 text-xs font-medium text-[#064E3B]"
                      >
                        {ins}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Patient, Insurance & Corporate Health Inquiry Form */}
              <div className="rounded-3xl border border-[#064E3B]/12 bg-white p-6 shadow-lg sm:p-8 lg:col-span-7">
                <div className="flex items-center justify-between border-b border-[#064E3B]/10 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
                      Accueil Patients, Assurances & Entreprises
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#064E3B]">
                      Écrire au Centre Médical
                    </h3>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F766E]/10 text-[#0F766E]">
                    <Building2 className="h-5 w-5" />
                  </div>
                </div>

                <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold text-[#064E3B]"
                      >
                        Nom complet / Entreprise *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        placeholder="Votre nom ou société"
                        className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] placeholder:text-[#0F241E]/40 focus:border-[#0F766E] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-semibold text-[#064E3B]"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] placeholder:text-[#0F241E]/40 focus:border-[#0F766E] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-semibold text-[#064E3B]"
                      >
                        Adresse e-mail (optionnel)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={inqEmail}
                        onChange={(e) => setInqEmail(e.target.value)}
                        placeholder="contact@exemple.cm"
                        className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] placeholder:text-[#0F241E]/40 focus:border-[#0F766E] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inq-subject"
                        className="block text-xs font-semibold text-[#064E3B]"
                      >
                        Objet de la demande *
                      </label>
                      <select
                        id="inq-subject"
                        value={inqSubject}
                        onChange={(e) => setInqSubject(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241E] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                      >
                        <option value="Prise en Charge Assurance">
                          Prise en Charge Assurance / Mutuelle
                        </option>
                        <option value="Convention Santé Entreprise">
                          Convention Santé Entreprise & Visites Médicales
                        </option>
                        <option value="Renseignement Maternité & Hospitalisation">
                          Renseignement Maternité & Hospitalisation
                        </option>
                        <option value="Laboratoire & Résultats d'Analyses">
                          Laboratoire & Résultats d&apos;Analyses
                        </option>
                        <option value="Question Médicale Générale">
                          Question Médicale Générale
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-semibold text-[#064E3B]"
                    >
                      Votre message *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                      placeholder="Précisez votre demande (type d'assurance, nombre de collaborateurs, renseignement sur une consultation ou une hospitalisation)..."
                      className="mt-1.5 w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-3 text-sm text-[#0F241E] placeholder:text-[#0F241E]/40 focus:border-[#0F766E] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {inqError && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800">
                      {inqError}
                    </div>
                  )}

                  {inqSuccess && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-[#0F766E]/30 bg-[#0F766E]/8 px-4 py-3 text-sm font-medium text-[#064E3B]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span>{inqSuccess}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="flex items-center gap-1.5 text-xs text-[#0F241E]/60">
                      <FileText className="h-3.5 w-3.5 text-[#C59B5F]" />
                      <span>Réponse rapide par notre secrétariat médical</span>
                    </p>
                    <button
                      type="submit"
                      disabled={inqSubmitting}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#064E3B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0F766E] disabled:opacity-60"
                    >
                      {inqSubmitting ? (
                        <span>Envoi en cours...</span>
                      ) : (
                        <>
                          <span>Envoyer ma demande</span>
                          <ArrowRight className="h-4 w-4 text-[#C59B5F]" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* CLEAN EDITORIAL FOOTER */}
      <footer className="border-t border-[#064E3B]/15 bg-[#064E3B] text-[#F8FAF9]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-[#C59B5F]/40">
                  <Stethoscope className="h-5 w-5 text-[#C59B5F]" />
                </div>
                <div>
                  <p className="font-editorial text-lg font-semibold text-white">
                    {BUSINESS_NAME}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#C59B5F]">
                    Logpom · Douala, Cameroun
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8FAF9]/75">
                Établissement de santé moderne dédié aux urgences 24h/24, à la
                maternité, à la pédiatrie, aux analyses biologiques et à la
                médecine d&apos;entreprise à Logpom.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8FAF9]/80">
                <li>
                  <a href="#services" className="hover:text-white">
                    Services & Tarifs
                  </a>
                </li>
                <li>
                  <a href="#rendez-vous" className="hover:text-white">
                    Prendre Rendez-Vous
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-white">
                    Suivi de Rendez-Vous
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Assurances & Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
                Urgences & Accueil 24h/24
              </p>
              <p className="mt-4 text-sm text-[#F8FAF9]/80">
                {BUSINESS_ADDRESS}
              </p>
              <div className="mt-3 space-y-1.5 text-sm font-semibold">
                {BUSINESS_PHONES.map((p) => (
                  <div key={p.display}>
                    <a
                      href={p.href}
                      className="text-white hover:text-[#C59B5F] transition-colors"
                    >
                      {p.display}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-[#F8FAF9]/65">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME} — Tous droits
              réservés.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 font-semibold text-[#F8FAF9] transition-colors hover:border-[#C59B5F] hover:text-[#C59B5F]"
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>Portail Personnel (/admin)</span>
            </Link>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={WHATSAPP_BASE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter le Centre Médical le Samaritain sur WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#0F766E] px-4 py-3 text-sm font-semibold text-white shadow-xl ring-2 ring-white/80 transition-all hover:bg-[#064E3B] hover:scale-105"
      >
        <MessageCircle className="h-5 w-5 text-[#C59B5F]" />
        <span className="hidden sm:inline">WhatsApp 24h/24</span>
      </a>
    </div>
  );
}
