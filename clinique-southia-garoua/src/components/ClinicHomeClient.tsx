"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileSearch,
  HeartPulse,
  Loader2,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
  X,
} from "lucide-react";
import {
  CLINIC_INFO,
  HERO_HIGHLIGHTS,
  INQUIRY_SUBJECTS,
  INSURANCE_OPTIONS,
  MEDICAL_SERVICES,
  SERVICE_CATEGORIES,
  TIME_SLOTS,
  buildWhatsAppBookingUrl,
  formatDateFr,
  formatStatusLabel,
  formatXAF,
  getServiceById,
  getStatusBadgeClass,
  type ServiceCategory,
} from "@/lib/clinic-data";

interface BookingReceipt {
  reference_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  service_name: string;
  scheduled_date: string;
  scheduled_time: string;
  amount_xaf: number;
  insurance_mode?: string;
  status: string;
  notes?: string | null;
}

interface LookupResult {
  reference_code?: string;
  customer_name?: string;
  customer_phone?: string;
  service_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  amount_xaf?: number;
  status?: string;
  notes?: string | null;
  created_at?: string;
  metadata?: {
    insurance_mode?: string;
    service_category?: string;
    duration?: string;
  } | null;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function ClinicHomeClient() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Services filter & selection
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("Tous");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    MEDICAL_SERVICES[0].id
  );
  const bookingFormRef = useRef<HTMLDivElement | null>(null);

  // Booking form state
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTodayIso());
  const [scheduledTime, setScheduledTime] = useState(TIME_SLOTS[1]);
  const [insuranceMode, setInsuranceMode] = useState(INSURANCE_OPTIONS[0]);
  const [bookingNotes, setBookingNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Live lookup state
  const [lookupCode, setLookupCode] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null);

  // Inquiry form state
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqSubject, setInqSubject] = useState(INQUIRY_SUBJECTS[0]);
  const [inqMessage, setInqMessage] = useState("");
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const filteredServices = useMemo(() => {
    if (activeCategory === "Tous") return MEDICAL_SERVICES;
    return MEDICAL_SERVICES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const selectedService = useMemo(
    () => getServiceById(selectedServiceId) ?? MEDICAL_SERVICES[0],
    [selectedServiceId]
  );

  function handleSelectService(serviceId: string) {
    setSelectedServiceId(serviceId);
    setReceipt(null);
    setBookingError(null);
    bookingFormRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  async function handleBookingSubmit(e: FormEvent) {
    e.preventDefault();
    setBookingLoading(true);
    setBookingError(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: patientName,
          customer_phone: patientPhone,
          customer_email: patientEmail,
          service_id: selectedServiceId,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          insurance_mode: insuranceMode,
          notes: bookingNotes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setBookingError(
          payload.error ?? "Impossible de confirmer le rendez-vous."
        );
      } else {
        setReceipt(payload.booking);
        setLookupCode(payload.reference_code);
        setPatientName("");
        setPatientPhone("");
        setPatientEmail("");
        setBookingNotes("");
      }
    } catch {
      setBookingError(
        "Erreur de connexion au serveur. Veuillez réessayer ou appeler le +237 6 96 54 90 70."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  async function runLookup(codeToSearch: string) {
    const clean = codeToSearch.trim().toUpperCase();
    if (!clean) {
      setLookupError(
        `Veuillez saisir votre code dossier (ex. ${CLINIC_INFO.demoLookupCode}).`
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
      const payload = await res.json();

      if (!res.ok || !payload.ok) {
        setLookupError(
          payload.error ?? `Aucun rendez-vous trouvé pour « ${clean} ».`
        );
      } else {
        setLookupResult(payload.booking);
      }
    } catch {
      setLookupError("Impossible de joindre le service de suivi.");
    } finally {
      setLookupLoading(false);
    }
  }

  function handleLookupSubmit(e: FormEvent) {
    e.preventDefault();
    void runLookup(lookupCode);
  }

  function handleDemoLookup() {
    setLookupCode(CLINIC_INFO.demoLookupCode);
    void runLookup(CLINIC_INFO.demoLookupCode);
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  }

  async function handleInquirySubmit(e: FormEvent) {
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
          subject: inqSubject,
          message: inqMessage,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setInqError(
          payload.error ?? "Impossible d'envoyer votre demande pour le moment."
        );
      } else {
        setInqSuccess(
          payload.message ??
            "Votre demande a bien été transmise à la direction de la Clinique Southia."
        );
        setInqName("");
        setInqPhone("");
        setInqEmail("");
        setInqMessage("");
      }
    } catch {
      setInqError("Erreur réseau lors de l'envoi de votre demande.");
    } finally {
      setInqLoading(false);
    }
  }

  const highlightIcons = [
    HeartPulse,
    Stethoscope,
    Activity,
    Microscope,
    ShieldCheck,
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Emergency Bar */}
      <div className="bg-[#0F172A] text-slate-200 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium tracking-wide text-white">
              Urgences &amp; Hospitalisation 24h/24 et 7j/7
            </span>
            <span className="hidden text-slate-400 md:inline">
              • Quartier Marouaré (Rue de la Grande Mosquée), Garoua
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+237696549070"
              className="inline-flex items-center gap-1.5 font-semibold text-[#DFC394] transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              +237 6 96 54 90 70
            </a>
            <a
              href="tel:+237222272133"
              className="hidden items-center gap-1.5 text-slate-300 transition hover:text-white sm:inline-flex"
            >
              Fixe : +237 2 22 27 21 33
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] text-[#C59B5F] shadow-sm ring-1 ring-[#C59B5F]/30 transition group-hover:bg-[#0369A1] group-hover:text-white">
              <HeartPulse className="h-6 w-6" />
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold leading-tight tracking-tight text-[#0F172A] sm:text-xl">
                Clinique Southia
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0369A1]">
                Garoua • Région du Nord
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-700 lg:flex">
            <a
              href="#services"
              className="transition hover:text-[#0369A1]"
            >
              Services &amp; Tarifs
            </a>
            <a
              href="#rendez-vous"
              className="transition hover:text-[#0369A1]"
            >
              Rendez-Vous
            </a>
            <a
              href="#suivi"
              className="transition hover:text-[#0369A1]"
            >
              Suivi Dossier
            </a>
            <a
              href="#assurances"
              className="transition hover:text-[#0369A1]"
            >
              Assurances &amp; Contact
            </a>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#0369A1] hover:text-[#0369A1]"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              WhatsApp 24h/24
            </a>
            <a
              href="#rendez-vous"
              className="inline-flex items-center gap-2 rounded-full bg-[#0369A1] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#075985]"
            >
              Prendre Rendez-Vous
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-800">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Services &amp; Tarifs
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
                Suivi de Rendez-Vous
              </a>
              <a
                href="#assurances"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-slate-50"
              >
                Assurances, Entreprises &amp; Contact
              </a>
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
                <a
                  href="#rendez-vous"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0369A1] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Prendre Rendez-Vous
                </a>
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#0F172A]"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Urgences WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1: EDITORIAL CLINICAL HERO */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero.jpg"
            alt="Clinique Southia Garoua — Centre médical régional au Quartier Marouaré"
            className="h-full w-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/88 to-[#0F172A]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#0F172A]/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
          <div className="grid items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-[#C59B5F]/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#DFC394] backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#C59B5F]" />
                <span>Quartier Marouaré • Rue de la Grande Mosquée, Garoua</span>
              </div>

              <h1 className="font-editorial mt-6 text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                L&apos;excellence médicale au cœur du{" "}
                <span className="text-[#DFC394]">Nord-Cameroun</span>.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                La <strong className="font-semibold text-white">Clinique Southia</strong>{" "}
                accueille patients, familles et entreprises de Garoua{" "}
                <strong className="font-semibold text-white">24h/24 et 7j/7</strong>{" "}
                dans un cadre hospitalier rigoureux : urgences, consultations
                spécialisées, maternité, pédiatrie, laboratoire d&apos;analyses
                et échographie sur place.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#rendez-vous"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#0369A1] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0369A1]/30 transition hover:bg-[#075985]"
                >
                  Prendre Rendez-Vous
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#suivi"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <FileSearch className="h-4 w-4 text-[#DFC394]" />
                  Suivre mon RDV
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-7 sm:grid-cols-3">
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#DFC394]">
                    24h/24
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Garde médicale &amp; urgences 7j/7
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#DFC394]">
                    7 Pôles
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Consultations, maternité &amp; labo
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-editorial text-2xl font-semibold text-[#DFC394]">
                    Assurances
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Prise en charge &amp; conventions
                  </p>
                </div>
              </div>
            </div>

            {/* Right Clinical Highlights Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#0F172A]/80 p-6 shadow-2xl backdrop-blur-md sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
                      Plateau Technique &amp; Soins
                    </p>
                    <h2 className="font-editorial mt-1 text-xl font-semibold text-white">
                      Nos Engagements Cliniques
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                    <Clock className="h-3.5 w-3.5" />
                    Ouvert
                  </span>
                </div>

                <ul className="mt-5 space-y-4">
                  {HERO_HIGHLIGHTS.map((item, idx) => {
                    const Icon = highlightIcons[idx] ?? HeartPulse;
                    return (
                      <li key={item.title} className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0369A1]/25 text-[#DFC394] ring-1 ring-[#0369A1]/40">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: MEDICAL SERVICES CATALOG & ONLINE APPOINTMENT BOOKING */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0369A1]">
              Prestations &amp; Tarifs Transparents (XAF)
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Catalogue Médical &amp; Prise de Rendez-Vous
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Sélectionnez une consultation ou un bilan ci-dessous pour le
              pré-remplir instantanément dans votre formulaire de rendez-vous en
              ligne.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0F172A] text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#0369A1] hover:text-[#0369A1]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const isSelected = selectedServiceId === service.id;
            return (
              <div
                key={service.id}
                onClick={() => handleSelectService(service.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelectService(service.id);
                  }
                }}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-6 transition ${
                  isSelected
                    ? "border-[#0369A1] bg-white shadow-lg shadow-[#0369A1]/10 ring-2 ring-[#0369A1]/20"
                    : "border-slate-200 bg-white hover:border-[#0369A1]/50 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700">
                      {service.category}
                    </span>
                    {service.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C59B5F]/15 px-2.5 py-1 text-[11px] font-semibold text-[#8A6733]">
                        <Sparkles className="h-3 w-3" />
                        {service.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial mt-4 text-xl font-semibold leading-snug text-[#0F172A] group-hover:text-[#0369A1]">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                    {service.includes.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0369A1]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                      Tarif indicatif • {service.duration}
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-[#0F172A]">
                      {formatXAF(service.priceXaf)}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                      isSelected
                        ? "bg-[#0369A1] text-white"
                        : "bg-slate-100 text-[#0F172A] group-hover:bg-[#0369A1] group-hover:text-white"
                    }`}
                  >
                    {isSelected ? "Sélectionné" : "Choisir"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Online Appointment Booking Box */}
        <div
          id="rendez-vous"
          ref={bookingFormRef}
          className="mt-14 scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Summary Column */}
            <div className="flex flex-col justify-between bg-[#0F172A] p-7 text-white sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B5F]">
                  Rendez-Vous en Ligne
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-semibold sm:text-3xl">
                  Réservez votre consultation à Garoua
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Confirmation immédiate avec code dossier{" "}
                  <span className="font-semibold text-[#DFC394]">
                    CSG-2027-XXXX
                  </span>{" "}
                  et partage direct sur le WhatsApp d&apos;accueil de la clinique.
                </p>

                <div className="mt-7 rounded-2xl border border-white/15 bg-white/5 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#DFC394]">
                    Prestation sélectionnée
                  </p>
                  <p className="font-editorial mt-1.5 text-lg font-semibold text-white">
                    {selectedService.name}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-sm">
                    <span className="text-slate-300">
                      Durée : {selectedService.duration}
                    </span>
                    <span className="font-bold text-[#DFC394]">
                      {formatXAF(selectedService.priceXaf)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-[#C59B5F]" />
                  <span>
                    Dossier médical confidentiel &amp; accueil prioritaire
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#C59B5F]" />
                  <span>
                    Urgences vitales reçues immédiatement 24h/24 sans RDV
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#C59B5F]" />
                  <span>Assistance accueil : +237 6 96 54 90 70</span>
                </div>
              </div>
            </div>

            {/* Right Form / Confirmation Column */}
            <div className="p-7 sm:p-10 lg:col-span-7">
              {receipt ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Rendez-Vous Enregistré
                      </p>
                      <h4 className="font-editorial mt-1 text-2xl font-semibold text-[#0F172A]">
                        Reçu de Confirmation Patient
                      </h4>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3.5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Code Dossier (à conserver)
                      </p>
                      <p className="mt-0.5 font-mono text-xl font-bold tracking-wider text-[#0369A1]">
                        {receipt.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          Copié
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copier le code
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-3.5 border border-slate-100">
                      <dt className="text-xs text-slate-500">Patient</dt>
                      <dd className="mt-0.5 font-semibold text-[#0F172A]">
                        {receipt.customer_name}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5 border border-slate-100">
                      <dt className="text-xs text-slate-500">Téléphone</dt>
                      <dd className="mt-0.5 font-semibold text-[#0F172A]">
                        {receipt.customer_phone}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5 border border-slate-100 sm:col-span-2">
                      <dt className="text-xs text-slate-500">Prestation</dt>
                      <dd className="mt-0.5 font-semibold text-[#0F172A]">
                        {receipt.service_name}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5 border border-slate-100">
                      <dt className="text-xs text-slate-500">Date &amp; Heure</dt>
                      <dd className="mt-0.5 font-semibold text-[#0F172A]">
                        {formatDateFr(receipt.scheduled_date)} •{" "}
                        {receipt.scheduled_time}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5 border border-slate-100">
                      <dt className="text-xs text-slate-500">Tarif indicatif</dt>
                      <dd className="mt-0.5 font-bold text-[#0369A1]">
                        {formatXAF(receipt.amount_xaf)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppBookingUrl({
                        referenceCode: receipt.reference_code,
                        patientName: receipt.customer_name,
                        serviceName: receipt.service_name,
                        date: receipt.scheduled_date,
                        time: receipt.scheduled_time,
                        amountXaf: receipt.amount_xaf,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Partager sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Nouveau RDV
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Nom complet du patient *
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Ex. Aminatou Bello"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Téléphone (WhatsApp) *
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        required
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="Ex. +237 6 96 00 00 00"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="service-select"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Prestation médicale *
                      </label>
                      <select
                        id="service-select"
                        value={selectedServiceId}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      >
                        {MEDICAL_SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.id}>
                            {svc.name} — {formatXAF(svc.priceXaf)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="insurance-mode"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Mode de prise en charge
                      </label>
                      <select
                        id="insurance-mode"
                        value={insuranceMode}
                        onChange={(e) => setInsuranceMode(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      >
                        {INSURANCE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Date souhaitée *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        min={getTodayIso()}
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Créneau horaire *
                      </label>
                      <select
                        id="booking-time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="patient-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        E-mail (optionnel)
                      </label>
                      <input
                        id="patient-email"
                        type="email"
                        value={patientEmail}
                        onChange={(e) => setPatientEmail(e.target.value)}
                        placeholder="patient@exemple.cm"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Motif / Précisions médicales (optionnel)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={bookingNotes}
                      onChange={(e) => setBookingNotes(e.target.value)}
                      placeholder="Symptômes, nom de votre assurance ou besoins particuliers..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                    />
                  </div>

                  {bookingError && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                      {bookingError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={bookingLoading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0369A1] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0369A1]/20 transition hover:bg-[#075985] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {bookingLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enregistrement du rendez-vous...
                      </>
                    ) : (
                      <>
                        <Calendar className="h-4 w-4" />
                        Confirmer le Rendez-Vous ({formatXAF(selectedService.priceXaf)})
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE APPOINTMENT TRACKER */}
      <section
        id="suivi"
        className="border-y border-slate-200 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0369A1]">
              Suivi Dossier Patient en Temps Réel
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A] sm:text-4xl">
              Vérifier le Statut de Votre Rendez-Vous
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
              Saisissez votre code de référence{" "}
              <span className="font-mono font-semibold text-[#0F172A]">
                CSG-2027-XXXX
              </span>{" "}
              pour consulter la confirmation de l&apos;accueil médical.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-7">
            <form
              onSubmit={handleLookupSubmit}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="text"
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder={`Ex. ${CLINIC_INFO.demoLookupCode}`}
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono text-sm uppercase tracking-wider text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:ring-2 focus:ring-[#0369A1]/20"
              />
              <button
                type="submit"
                disabled={lookupLoading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0369A1] disabled:opacity-60"
              >
                {lookupLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <FileSearch className="h-4 w-4" />
                )}
                Rechercher
              </button>
            </form>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>Vous souhaitez tester le suivi en direct ?</span>
              <button
                type="button"
                onClick={handleDemoLookup}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-[#C59B5F]/10 px-3.5 py-1.5 font-semibold text-[#8A6733] transition hover:bg-[#C59B5F]/20"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Essayer le dossier démo : {CLINIC_INFO.demoLookupCode}
              </button>
            </div>

            {lookupError && (
              <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {lookupError}
              </div>
            )}

            {lookupResult && (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Dossier Médical
                    </p>
                    <p className="mt-0.5 font-mono text-lg font-bold text-[#0369A1]">
                      {lookupResult.reference_code}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${getStatusBadgeClass(
                      lookupResult.status
                    )}`}
                  >
                    {formatStatusLabel(lookupResult.status)}
                  </span>
                </div>

                <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">Patient</dt>
                    <dd className="mt-0.5 font-semibold text-[#0F172A]">
                      {lookupResult.customer_name || "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Prestation</dt>
                    <dd className="mt-0.5 font-semibold text-[#0F172A]">
                      {lookupResult.service_name || "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Date &amp; Horaire</dt>
                    <dd className="mt-0.5 font-medium text-slate-800">
                      {formatDateFr(lookupResult.scheduled_date)}{" "}
                      {lookupResult.scheduled_time
                        ? `à ${lookupResult.scheduled_time}`
                        : ""}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Tarif indicatif</dt>
                    <dd className="mt-0.5 font-bold text-[#0369A1]">
                      {typeof lookupResult.amount_xaf === "number"
                        ? formatXAF(lookupResult.amount_xaf)
                        : "—"}
                    </dd>
                  </div>
                </dl>

                {lookupResult.notes && (
                  <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">
                      Note dossier :{" "}
                    </span>
                    {lookupResult.notes}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: ASSURANCES, ENTREPRISES & LOCATION / PHONES */}
      <section
        id="assurances"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Location & 24/7 Contact Info */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0369A1]">
                Assurances, Entreprises &amp; Accueil 24h/24
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A]">
                Nous Trouver à Marouaré, Garoua
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Nous accompagnons les compagnies d&apos;assurances, ONG,
                administrations et sociétés de la Région du Nord pour la prise
                en charge médicale de leurs personnels et bénéficiaires.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0369A1]/10 text-[#0369A1]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Adresse de la Clinique
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                    {CLINIC_INFO.address}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {CLINIC_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Lignes Directes 24h/24 &amp; 7j/7
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {CLINIC_INFO.phones.map((p) => (
                    <a
                      key={p.display}
                      href={p.href}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 transition hover:border-[#0369A1] hover:bg-white"
                    >
                      <span className="text-xs font-medium text-slate-600">
                        {p.label}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#0F172A]">
                        {p.display}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#0F172A] p-4 text-white">
                <Building2 className="h-5 w-5 shrink-0 text-[#C59B5F]" />
                <p className="text-xs leading-relaxed text-slate-200">
                  <strong className="text-white">Conventions entreprises :</strong>{" "}
                  visites d&apos;embauche, bilans annuels et facturation tiers
                  payant sur mesure.
                </p>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-slate-200/50 sm:p-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#8A6733]">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F172A]">
                    Assurances, Entreprises &amp; Demandes Médicales
                  </h3>
                  <p className="text-xs text-slate-500">
                    Réponse rapide par notre direction administrative et médicale
                  </p>
                </div>
              </div>

              {inqSuccess ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="font-semibold text-emerald-900">
                        Demande transmise avec succès
                      </p>
                      <p className="mt-1 text-sm text-emerald-800">
                        {inqSuccess}
                      </p>
                      <button
                        type="button"
                        onClick={() => setInqSuccess(null)}
                        className="mt-4 inline-flex items-center rounded-lg bg-white px-4 py-2 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100/50"
                      >
                        Envoyer une autre demande
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Nom / Entreprise / Assurance *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        placeholder="Ex. Direction RH — Société Nord"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Téléphone *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        E-mail (optionnel)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={inqEmail}
                        onChange={(e) => setInqEmail(e.target.value)}
                        placeholder="contact@entreprise.cm"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-subject"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Objet de la demande *
                      </label>
                      <select
                        id="inq-subject"
                        value={inqSubject}
                        onChange={(e) => setInqSubject(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                      >
                        {INQUIRY_SUBJECTS.map((subj) => (
                          <option key={subj} value={subj}>
                            {subj}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Votre message *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      value={inqMessage}
                      onChange={(e) => setInqMessage(e.target.value)}
                      placeholder="Précisez votre besoin (convention assurance, effectif pour visites médicales, devis maternité ou hospitalisation)..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-[#0369A1]/20"
                    />
                  </div>

                  {inqError && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                      {inqError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={inqLoading}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0369A1] disabled:opacity-60"
                  >
                    {inqLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Envoyer la Demande
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FOOTER WITH /admin LINK */}
      <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#C59B5F]">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-editorial text-lg font-semibold text-white">
                    Clinique Southia
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#DFC394]">
                    Garoua • Région du Nord
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                {CLINIC_INFO.address}. {CLINIC_INFO.hours}.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white">
                Navigation Rapide
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                <li>
                  <a href="#services" className="hover:text-[#DFC394]">
                    Services &amp; Tarifs (FCFA)
                  </a>
                </li>
                <li>
                  <a href="#rendez-vous" className="hover:text-[#DFC394]">
                    Prendre Rendez-Vous en Ligne
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-[#DFC394]">
                    Suivi Dossier Patient ({CLINIC_INFO.demoLookupCode})
                  </a>
                </li>
                <li>
                  <a href="#assurances" className="hover:text-[#DFC394]">
                    Assurances &amp; Médecine d&apos;Entreprise
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white">
                Urgences &amp; Administration
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                <li>Urgences / WhatsApp : +237 6 96 54 90 70</li>
                <li>Accueil : +237 6 51 88 88 93</li>
                <li>Permanence : +237 6 99 21 68 83</li>
                <li>Standard Fixe : +237 2 22 27 21 33</li>
              </ul>
              <div className="mt-4">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#DFC394] transition hover:bg-white/10"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Staff &amp; Direction (/admin)
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} Clinique Southia — Garoua. Tous
              droits réservés.
            </p>
            <p>Quartier Marouaré • Rue de la Grande Mosquée • Cameroun</p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter la Clinique Southia sur WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-emerald-900/30 transition hover:scale-105 hover:bg-emerald-700"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp 24h/24</span>
      </a>
    </div>
  );
}
