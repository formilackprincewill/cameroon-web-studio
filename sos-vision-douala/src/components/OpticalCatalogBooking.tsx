"use client";

import { useMemo, useRef, useState, type FormEvent } from "react";
import {
  Check,
  Clock,
  CalendarCheck,
  Sparkles,
  Glasses,
  ShieldCheck,
  MessageCircle,
  Copy,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
} from "lucide-react";
import {
  INSURANCE_PARTNERS,
  OPTICAL_SERVICES,
  SERVICE_CATEGORIES,
  formatXaf,
  type OpticalService,
  type ServiceCategory,
} from "@/lib/catalog";

interface BookingReceipt {
  reference_code: string;
  service_name: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

const TIME_SLOTS = [
  "08:30",
  "09:30",
  "10:30",
  "11:30",
  "13:00",
  "14:30",
  "16:00",
  "17:15",
];

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export default function OpticalCatalogBooking() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("all");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    OPTICAL_SERVICES[0].id
  );
  const [visitType, setVisitType] = useState<OpticalService["defaultVisitType"]>(
    OPTICAL_SERVICES[0].defaultVisitType
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getTomorrowIso);
  const [scheduledTime, setScheduledTime] = useState("10:30");
  const [hasPrescription, setHasPrescription] = useState(false);
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLDivElement | null>(null);

  const filteredServices = useMemo(() => {
    if (activeCategory === "all") return OPTICAL_SERVICES;
    return OPTICAL_SERVICES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedService = useMemo(
    () =>
      OPTICAL_SERVICES.find((item) => item.id === selectedServiceId) ??
      OPTICAL_SERVICES[0],
    [selectedServiceId]
  );

  function handleSelectService(service: OpticalService) {
    setSelectedServiceId(service.id);
    setVisitType(service.defaultVisitType);
    setReceipt(null);
    setError(null);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencieux si le presse-papiers est bloqué
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: selectedServiceId,
          visit_type: visitType,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          has_prescription: hasPrescription,
          insurance_provider: insuranceProvider,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(
          data.error ||
            "Impossible de confirmer le rendez-vous. Veuillez vérifier les champs."
        );
        return;
      }

      setReceipt({
        reference_code: data.reference_code,
        service_name: data.service_name,
        total_xaf: data.total_xaf,
        summary: data.summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        whatsapp_url: data.whatsapp_url,
      });
    } catch {
      setError(
        "Erreur réseau lors de la réservation. Veuillez réessayer ou nous écrire sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="prestations" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#2563EB]/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
              <Glasses className="h-3.5 w-3.5" />
              Catalogue Optique &amp; Rendez-vous
            </span>
            <h2 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-[#1E1B4B] sm:text-4xl">
              Soins visuels, verres de précision &amp; équipements sur mesure
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1E1B4B]/70 sm:text-base">
              Sélectionnez une prestation ci-dessous pour pré-remplir
              instantanément votre rendez-vous au Centre Optique SOS Vision de
              Bonamoussadi. Tarifs transparents en FCFA.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filtrer les prestations optiques"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#1E1B4B] text-white shadow-sm"
                      : "border border-[#1E1B4B]/15 bg-white text-[#1E1B4B]/75 hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Services Catalog */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {filteredServices.map((service) => {
              const isSelected = service.id === selectedServiceId;
              return (
                <article
                  key={service.id}
                  onClick={() => handleSelectService(service)}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-5 transition-all duration-200 ${
                    isSelected
                      ? "border-[#2563EB] bg-white shadow-lg shadow-[#2563EB]/10 ring-1 ring-[#2563EB]"
                      : "border-[#1E1B4B]/10 bg-white hover:border-[#2563EB]/40 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center rounded-md bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                        {service.categoryLabel}
                      </span>
                      {service.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-semibold text-[#92400E]">
                          <Sparkles className="h-3 w-3 text-[#D97706]" />
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial mt-3.5 text-lg font-semibold leading-snug text-[#1E1B4B] group-hover:text-[#2563EB]">
                      {service.name}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#1E1B4B]/70">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {service.includes.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-[#1E1B4B]/80"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#1E1B4B]/10 pt-4">
                    <div>
                      <p className="text-lg font-bold text-[#1E1B4B]">
                        {formatXaf(service.priceXaf)}
                      </p>
                      <p className="inline-flex items-center gap-1 text-[11px] text-[#1E1B4B]/55">
                        <Clock className="h-3 w-3" />
                        Durée estimée : {service.duration}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectService(service);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-[#2563EB] text-white"
                          : "bg-[#F8FAFC] text-[#1E1B4B] group-hover:bg-[#1E1B4B] group-hover:text-white"
                      }`}
                    >
                      <span>{isSelected ? "Sélectionné" : "Choisir"}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Online Booking Form */}
          <div
            id="reservation"
            ref={formRef}
            className="scroll-mt-24 rounded-3xl border border-[#1E1B4B]/12 bg-white p-6 shadow-xl shadow-[#1E1B4B]/5 sm:p-7 lg:sticky lg:top-24 lg:col-span-5"
          >
            {receipt ? (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                      Rendez-vous enregistré
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#1E1B4B]">
                      Reçu de Confirmation
                    </h3>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#2563EB]/25 bg-[#F8FAFC] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E1B4B]/55">
                    Numéro de suivi dossier
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-2xl font-bold tracking-wider text-[#2563EB]">
                      {receipt.reference_code}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E1B4B]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E1B4B] hover:border-[#2563EB]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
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
                </div>

                <dl className="space-y-2.5 rounded-2xl border border-[#1E1B4B]/10 p-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#1E1B4B]/60">Prestation</dt>
                    <dd className="text-right font-semibold text-[#1E1B4B]">
                      {receipt.service_name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#1E1B4B]/60">Date &amp; Heure</dt>
                    <dd className="text-right font-semibold text-[#1E1B4B]">
                      {receipt.scheduled_date} à {receipt.scheduled_time}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-[#1E1B4B]/10 pt-2.5">
                    <dt className="text-[#1E1B4B]/60">Tarif indicatif</dt>
                    <dd className="text-right text-base font-bold text-[#2563EB]">
                      {formatXaf(receipt.total_xaf)}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={receipt.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Confirmer sur WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setNotes("");
                    }}
                    className="w-full rounded-xl border border-[#1E1B4B]/15 bg-white px-5 py-3 text-sm font-semibold text-[#1E1B4B] hover:bg-[#F8FAFC]"
                  >
                    Prendre un autre rendez-vous
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="border-b border-[#1E1B4B]/10 pb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D97706]">
                    <CalendarCheck className="h-3.5 w-3.5" />
                    Prise de Rendez-vous en Ligne
                  </span>
                  <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#1E1B4B]">
                    Réserver votre visite optique
                  </h3>
                  <p className="mt-1 text-xs text-[#1E1B4B]/65">
                    Confirmation immédiate avec code de suivi{" "}
                    <span className="font-mono font-semibold text-[#1E1B4B]">
                      SVB-2027-XXXX
                    </span>
                    .
                  </p>
                </div>

                {/* Selected service highlight */}
                <div className="mt-4 rounded-2xl border border-[#2563EB]/20 bg-[#2563EB]/[0.04] p-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                        Prestation sélectionnée
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#1E1B4B]">
                        {selectedService.name}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#1E1B4B] shadow-xs">
                      {formatXaf(selectedService.priceXaf)}
                    </span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold text-[#1E1B4B]"
                    >
                      Prestation ou Pack Optique
                    </label>
                    <select
                      id="booking-service"
                      value={selectedServiceId}
                      onChange={(e) => {
                        const found = OPTICAL_SERVICES.find(
                          (item) => item.id === e.target.value
                        );
                        setSelectedServiceId(e.target.value);
                        if (found) setVisitType(found.defaultVisitType);
                      }}
                      className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    >
                      {OPTICAL_SERVICES.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name} — {formatXaf(item.priceXaf)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-visit-type"
                      className="block text-xs font-semibold text-[#1E1B4B]"
                    >
                      Motif de la visite
                    </label>
                    <select
                      id="booking-visit-type"
                      value={visitType}
                      onChange={(e) =>
                        setVisitType(
                          e.target.value as OpticalService["defaultVisitType"]
                        )
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    >
                      <option value="examen_et_essayage">
                        Examen Complet + Essayage Montures
                      </option>
                      <option value="examen_vue">
                        Examen de la Vue &amp; Réfraction
                      </option>
                      <option value="essayage_montures">
                        Essayage Montures &amp; Solaires UV400
                      </option>
                      <option value="adaptation_lentilles">
                        Adaptation Lentilles de Contact
                      </option>
                      <option value="atelier_ajustage">
                        Entretien &amp; Ajustage Express
                      </option>
                    </select>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold text-[#1E1B4B]"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex. Clarisse Ndongo"
                        className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold text-[#1E1B4B]"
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
                        className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold text-[#1E1B4B]"
                      >
                        Date souhaitée *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold text-[#1E1B4B]"
                      >
                        Créneau horaire *
                      </label>
                      <select
                        id="booking-time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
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
                        className="block text-xs font-semibold text-[#1E1B4B]"
                      >
                        E-mail (optionnel)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="vous@exemple.cm"
                        className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-insurance"
                        className="block text-xs font-semibold text-[#1E1B4B]"
                      >
                        Assurance / Mutuelle
                      </label>
                      <select
                        id="booking-insurance"
                        value={insuranceProvider}
                        onChange={(e) => setInsuranceProvider(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1E1B4B] focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                      >
                        <option value="">Paiement direct / Sans assurance</option>
                        {INSURANCE_PARTNERS.map((partner) => (
                          <option key={partner} value={partner}>
                            {partner}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#1E1B4B]/10 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#1E1B4B]/80">
                    <input
                      type="checkbox"
                      checked={hasPrescription}
                      onChange={(e) => setHasPrescription(e.target.checked)}
                      className="h-4 w-4 rounded border-[#1E1B4B]/30 text-[#2563EB] focus:ring-[#2563EB]"
                    />
                    <span>
                      Je dispose déjà d&apos;une ordonnance ophtalmologique
                      récente
                    </span>
                  </label>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold text-[#1E1B4B]"
                    >
                      Précisions (correction, style de monture...)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex. fatigue sur écrans, recherche monture légère titane..."
                      className="mt-1.5 w-full rounded-xl border border-[#1E1B4B]/15 bg-[#F8FAFC] px-3.5 py-2 text-sm text-[#1E1B4B] placeholder:text-[#1E1B4B]/40 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-[#2563EB]/20 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/20 transition-all hover:bg-[#1D4ED8] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Validation en cours...</span>
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="h-4 w-4" />
                        <span>Confirmer mon Rendez-vous</span>
                      </>
                    )}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#1E1B4B]/55">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#D97706]" />
                    <span>
                      Sans prépaiement en ligne · Règlement au centre après
                      bilan
                    </span>
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
