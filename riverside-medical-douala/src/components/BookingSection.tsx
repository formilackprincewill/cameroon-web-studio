"use client";

import { useRef, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Shield,
  Sparkles,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import {
  CONSULTATION_MODES,
  INSURANCE_PROVIDERS,
  MEDICAL_SERVICES,
  SERVICE_CATEGORIES,
  TIME_SLOTS,
  formatXaf,
  type MedicalService,
  type ServiceCategory,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  service_name: string;
  department: string;
  total_xaf: number;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultDate(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  return now.toISOString().split("T")[0] ?? "2027-01-15";
}

export function BookingSection() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("tous");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    MEDICAL_SERVICES[0].id
  );
  const [consultationMode, setConsultationMode] = useState<string>(
    "consultation_cabinet"
  );
  const [patientAgeGroup, setPatientAgeGroup] = useState<string>("adulte");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>("09:30");
  const [insuranceProvider, setInsuranceProvider] = useState<string>(
    INSURANCE_PROVIDERS[0]
  );
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLDivElement | null>(null);

  const filteredServices =
    activeCategory === "tous"
      ? MEDICAL_SERVICES
      : MEDICAL_SERVICES.filter((item) => item.category === activeCategory);

  const selectedService: MedicalService =
    MEDICAL_SERVICES.find((item) => item.id === selectedServiceId) ??
    MEDICAL_SERVICES[0];

  function handleSelectService(service: MedicalService) {
    setSelectedServiceId(service.id);
    setConfirmation(null);
    setErrorMessage(null);
    if (service.id === "pediatrie-suivi") {
      setPatientAgeGroup("enfant");
    }
    if (service.id === "visite-corporate") {
      setConsultationMode("visite_entreprise");
    } else if (service.id === "bilan-sante-complet" || service.id === "laboratoire-analyses") {
      setConsultationMode("bilan_preventif");
    } else {
      setConsultationMode("consultation_cabinet");
    }
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: selectedService.id,
          consultation_mode: consultationMode,
          patient_age_group: patientAgeGroup,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          insurance_provider: insuranceProvider,
          notes,
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setErrorMessage(
          payload.error ||
            "Impossible de confirmer le rendez-vous. Veuillez vérifier vos informations."
        );
        return;
      }

      setConfirmation({
        reference_code: payload.reference_code,
        service_name: payload.service_name,
        department: payload.department,
        total_xaf: payload.total_xaf,
        scheduled_date: payload.scheduled_date,
        scheduled_time: payload.scheduled_time,
        whatsapp_url: payload.whatsapp_url,
      });

      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setNotes("");
    } catch {
      setErrorMessage(
        "Erreur réseau. Veuillez réessayer ou nous contacter directement par téléphone."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="rendez-vous"
      className="scroll-mt-24 border-t border-slate-200/80 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/35 bg-[#FBF7F0] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#8F6A32]">
              <Stethoscope className="h-3.5 w-3.5 text-[#C59B5F]" />
              Catalogue Médical & Rendez-Vous en Ligne
            </span>
            <h2 className="mt-4 font-editorial text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Prestations Cliniques & Tarifs Transparents
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Sélectionnez une consultation ou un bilan ci-dessous pour pré-remplir
              votre demande de rendez-vous et recevoir immédiatement votre reçu
              de dossier médical.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                    active
                      ? "bg-[#0F172A] text-white shadow-sm"
                      : "border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#0E7490]/40 hover:text-[#0E7490]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-column layout: Services + Booking form */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Services Catalog */}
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
                      ? "border-[#0E7490] bg-[#ECFEFF]/50 shadow-md ring-2 ring-[#0E7490]/15"
                      : "border-slate-200 bg-[#F8FAFC]/70 hover:border-[#0E7490]/40 hover:bg-white hover:shadow-sm"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0E7490] ring-1 ring-slate-200/80">
                        {service.department}
                      </span>
                      {service.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF7F0] px-2.5 py-1 text-[11px] font-semibold text-[#9A7234] ring-1 ring-[#C59B5F]/30">
                          <Sparkles className="h-3 w-3" />
                          Recommandé
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3.5 font-editorial text-lg font-semibold leading-snug text-[#0F172A] group-hover:text-[#0E7490]">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {service.description}
                    </p>

                    <ul className="mt-3.5 space-y-1.5">
                      {service.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-2 text-xs text-slate-700"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#0E7490]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4">
                    <div>
                      <p className="text-lg font-bold text-[#0F172A]">
                        {formatXaf(service.priceXaf)}
                      </p>
                      <p className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Clock className="h-3 w-3" />
                        Durée estimée : {service.duration}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        isSelected
                          ? "bg-[#0E7490] text-white"
                          : "bg-white text-[#0F172A] ring-1 ring-slate-200 group-hover:bg-[#0F172A] group-hover:text-white"
                      }`}
                    >
                      {isSelected ? "Sélectionné" : "Choisir"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Booking Card */}
          <div
            ref={formRef}
            className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-lg sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
          >
            {confirmation ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                      Rendez-vous enregistré
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#0F172A]">
                      Votre reçu de dossier médical
                    </h3>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#0E7490]/25 bg-white p-5">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Code de référence
                      </p>
                      <p className="mt-0.5 font-mono text-xl font-bold tracking-wider text-[#0E7490]">
                        {confirmation.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(confirmation.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      {copied ? (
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

                  <dl className="mt-4 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Prestation</dt>
                      <dd className="text-right font-semibold text-[#0F172A]">
                        {confirmation.service_name}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Pôle clinique</dt>
                      <dd className="text-right font-medium text-slate-700">
                        {confirmation.department}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Date & Heure</dt>
                      <dd className="text-right font-semibold text-[#0F172A]">
                        {confirmation.scheduled_date} à{" "}
                        {confirmation.scheduled_time}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-slate-100 pt-2.5">
                      <dt className="text-slate-500">Tarif indicatif</dt>
                      <dd className="text-right text-base font-bold text-[#0E7490]">
                        {formatXaf(confirmation.total_xaf)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={confirmation.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirmer sur WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-50"
                  >
                    Prendre un autre rendez-vous
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-slate-200 pb-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0E7490]">
                    Réservation Prioritaire
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#0F172A]">
                    Planifier votre Consultation
                  </h3>
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-[#0E7490]/25 bg-white px-4 py-3">
                    <div className="min-w-0 pr-3">
                      <p className="truncate text-sm font-semibold text-[#0F172A]">
                        {selectedService.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {selectedService.department} · {selectedService.duration}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-[#ECFEFF] px-2.5 py-1 text-sm font-bold text-[#0E7490]">
                      {formatXaf(selectedService.priceXaf)}
                    </span>
                  </div>
                </div>

                {errorMessage && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                    {errorMessage}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Nom complet du patient *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Dr. Clarisse Ndoumbe / Jean-Paul Mbah"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      E-mail (optionnel)
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="patient@exemple.cm"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Date souhaitée *
                    </label>
                    <div className="relative mt-1.5">
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/15"
                      />
                    </div>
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
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/15"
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
                      htmlFor="booking-mode"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Type de visite
                    </label>
                    <select
                      id="booking-mode"
                      value={consultationMode}
                      onChange={(e) => setConsultationMode(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/15"
                    >
                      {CONSULTATION_MODES.map((mode) => (
                        <option key={mode.value} value={mode.value}>
                          {mode.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-age"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Profil patient
                    </label>
                    <select
                      id="booking-age"
                      value={patientAgeGroup}
                      onChange={(e) => setPatientAgeGroup(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/15"
                    >
                      <option value="adulte">Adulte</option>
                      <option value="enfant">Enfant / Nourrisson</option>
                      <option value="senior">Senior (+60 ans)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-insurance"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Assurance / Mode de règlement
                    </label>
                    <select
                      id="booking-insurance"
                      value={insuranceProvider}
                      onChange={(e) => setInsuranceProvider(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/15"
                    >
                      {INSURANCE_PROVIDERS.map((ins) => (
                        <option key={ins} value={ins}>
                          {ins}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Symptômes ou précisions médicales (optionnel)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex. À jeun pour prise de sang, carte d'assurance disponible..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#0E7490] focus:ring-2 focus:ring-[#0E7490]/15"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0E7490] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0A566B] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Calendar className="h-4 w-4" />
                  {submitting
                    ? "Enregistrement du dossier..."
                    : "Confirmer le Rendez-Vous"}
                </button>

                <div className="flex items-center justify-center gap-4 pt-1 text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Shield className="h-3.5 w-3.5 text-[#C59B5F]" />
                    Secret médical garanti
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <UserCheck className="h-3.5 w-3.5 text-[#0E7490]" />
                    Confirmation immédiate
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
