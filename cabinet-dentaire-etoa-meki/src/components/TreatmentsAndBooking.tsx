"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  APPOINTMENT_TIME_SLOTS,
  PATIENT_TYPES,
  TREATMENTS,
  TREATMENT_CATEGORIES,
  formatXaf,
  type TreatmentCategoryId,
} from "@/lib/catalog";

interface BookingReceipt {
  reference_code: string;
  treatment_name: string;
  total_xaf: number;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export default function TreatmentsAndBooking() {
  const [activeCategory, setActiveCategory] =
    useState<TreatmentCategoryId>("consultations");
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>(
    "consultation-bilan"
  );
  const [patientType, setPatientType] = useState<
    "nouveau" | "suivi" | "enfant" | "urgence"
  >("nouveau");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("09:30");
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const visibleTreatments = useMemo(
    () => TREATMENTS.filter((t) => t.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => TREATMENT_CATEGORIES.find((c) => c.id === activeCategory)!,
    [activeCategory]
  );

  const selectedTreatment = useMemo(
    () =>
      TREATMENTS.find((t) => t.id === selectedTreatmentId) || TREATMENTS[0],
    [selectedTreatmentId]
  );

  function handleSelectTreatment(id: string) {
    setSelectedTreatmentId(id);
    if (id === "urgence-douleur") {
      setPatientType("urgence");
    } else if (id === "bilan-pediatrique") {
      setPatientType("enfant");
    }
    const formEl = document.getElementById("rendez-vous");
    if (formEl && window.innerWidth < 1024) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          treatment_id: selectedTreatmentId,
          patient_type: patientType,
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
            "Impossible de valider votre rendez-vous. Vérifiez vos champs."
        );
        return;
      }

      setReceipt({
        reference_code: payload.reference_code,
        treatment_name: payload.treatment_name,
        total_xaf: payload.total_xaf,
        scheduled_date: payload.scheduled_date,
        scheduled_time: payload.scheduled_time,
        whatsapp_url: payload.whatsapp_url,
      });
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setInsuranceProvider("");
      setNotes("");
    } catch {
      setErrorMessage(
        "Erreur réseau. Veuillez réessayer ou nous appeler au +237 6 99 99 71 63."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  }

  return (
    <section id="tarifs" className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
              Soins Dentaires &amp; Tarifs Indicatifs
            </p>
            <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#0F2D4A] sm:text-4xl">
              Catalogue des actes &amp; prise de rendez-vous en ligne
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Sélectionnez le soin souhaité pour pré-remplir votre demande de
              rendez-vous. Un devis précis est systématiquement remis après
              examen clinique au fauteuil.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-medium text-slate-600">
            <FileText className="h-4 w-4 text-[#0D9488]" />
            Honoraires indicatifs en Francs CFA (XAF)
          </div>
        </div>

        {/* 4 Category Tabs */}
        <div
          role="tablist"
          aria-label="Catégories de soins dentaires"
          className="mt-8 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
        >
          {TREATMENT_CATEGORIES.map((category) => {
            const active = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-xl border px-4 py-3.5 text-left transition ${
                  active
                    ? "border-[#0D9488] bg-[#0F2D4A] text-white shadow-sm"
                    : "border-[#E2E8F0] bg-white text-[#0F2D4A] hover:border-teal-300 hover:bg-teal-50/40"
                }`}
              >
                <p className="text-xs font-semibold leading-snug sm:text-sm">
                  {category.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Split Layout: Treatments List + Online Booking Form */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Treatments in Active Tab */}
          <div className="lg:col-span-7">
            <div className="mb-4 rounded-xl border border-teal-100 bg-teal-50/60 px-4 py-3 text-sm text-[#0F2D4A]">
              <span className="font-semibold text-[#0D9488]">
                {activeCategoryMeta.label} :
              </span>{" "}
              {activeCategoryMeta.description}
            </div>

            <div className="space-y-3.5">
              {visibleTreatments.map((item) => {
                const isSelected = item.id === selectedTreatmentId;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border bg-white p-5 transition ${
                      isSelected
                        ? "border-[#0D9488] ring-2 ring-teal-500/15"
                        : "border-[#E2E8F0] hover:border-slate-300"
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-lg font-semibold text-[#0F2D4A]">
                            {item.name}
                          </h3>
                          {item.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0D9488]">
                              <Sparkles className="h-3 w-3" />
                              Fréquent
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {item.subtitle}
                        </p>
                        <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                            Durée estimée : {item.duration}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-row items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                        <div className="text-left sm:text-right">
                          {item.priceNote && (
                            <p className="text-[11px] font-medium text-slate-500">
                              {item.priceNote}
                            </p>
                          )}
                          <p className="text-lg font-bold text-[#0F2D4A]">
                            {formatXaf(item.priceXaf)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectTreatment(item.id)}
                          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                            isSelected
                              ? "bg-[#0D9488] text-white"
                              : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F2D4A] hover:border-[#0D9488] hover:text-[#0D9488]"
                          }`}
                        >
                          {isSelected ? "Soin sélectionné" : "Choisir ce soin"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Patient Online Appointment Booking Form */}
          <div
            id="rendez-vous"
            className="scroll-mt-24 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-lg shadow-slate-200/60 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                  Réservation en ligne 24h/24
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#0F2D4A]">
                  Prendre rendez-vous
                </h3>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                <CalendarCheck className="h-5 w-5" />
              </div>
            </div>

            {receipt ? (
              <div className="mt-5 space-y-5">
                <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" />
                    <div>
                      <p className="text-sm font-semibold text-[#0F2D4A]">
                        Demande de rendez-vous enregistrée
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Conservez votre code de suivi pour vérifier la
                        confirmation du secrétariat à tout moment.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Votre code de suivi patient
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-2xl font-bold tracking-wider text-[#0F2D4A]">
                      {receipt.reference_code}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2D4A] hover:border-[#0D9488]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copied ? "Copié" : "Copier"}
                    </button>
                  </div>
                  <dl className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Motif de soin</dt>
                      <dd className="text-right font-semibold text-[#0F2D4A]">
                        {receipt.treatment_name}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Date souhaitée</dt>
                      <dd className="font-semibold text-[#0F2D4A]">
                        {receipt.scheduled_date} à {receipt.scheduled_time}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Tarif indicatif</dt>
                      <dd className="font-semibold text-[#0D9488]">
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
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0B7C72]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Envoyer la confirmation sur WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2D4A] hover:bg-slate-50"
                  >
                    Réserver un autre rendez-vous
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {/* Selected treatment */}
                <div>
                  <label
                    htmlFor="treatment_id"
                    className="block text-xs font-semibold text-[#0F2D4A]"
                  >
                    Motif de consultation / Soin *
                  </label>
                  <select
                    id="treatment_id"
                    value={selectedTreatmentId}
                    onChange={(e) => setSelectedTreatmentId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                  >
                    {TREATMENT_CATEGORIES.map((cat) => (
                      <optgroup key={cat.id} label={cat.label}>
                        {TREATMENTS.filter((t) => t.category === cat.id).map(
                          (item) => (
                            <option key={item.id} value={item.id}>
                              {item.name} — {formatXaf(item.priceXaf)}
                            </option>
                          )
                        )}
                      </optgroup>
                    ))}
                  </select>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Tarif indicatif :{" "}
                    <span className="font-semibold text-[#0D9488]">
                      {formatXaf(selectedTreatment.priceXaf)}
                    </span>{" "}
                    · Durée : {selectedTreatment.duration}
                  </p>
                </div>

                {/* Patient type */}
                <div>
                  <span className="block text-xs font-semibold text-[#0F2D4A]">
                    Profil du patient
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {PATIENT_TYPES.map((pt) => (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => setPatientType(pt.id)}
                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                          patientType === pt.id
                            ? "border-[#0D9488] bg-teal-50 text-[#0F2D4A]"
                            : "border-[#E2E8F0] bg-white text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        {pt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Phone */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="customer_name"
                      className="block text-xs font-semibold text-[#0F2D4A]"
                    >
                      Nom &amp; Prénom *
                    </label>
                    <input
                      id="customer_name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Mme Clarisse Ndongo"
                      className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="customer_phone"
                      className="block text-xs font-semibold text-[#0F2D4A]"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="customer_phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="scheduled_date"
                      className="block text-xs font-semibold text-[#0F2D4A]"
                    >
                      Date souhaitée *
                    </label>
                    <div className="relative mt-1.5">
                      <Calendar className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="scheduled_date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2.5 pr-3 pl-9 text-sm text-[#0F2D4A] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="scheduled_time"
                      className="block text-xs font-semibold text-[#0F2D4A]"
                    >
                      Créneau horaire *
                    </label>
                    <select
                      id="scheduled_time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                    >
                      {APPOINTMENT_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Email & Insurance */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="customer_email"
                      className="block text-xs font-semibold text-[#0F2D4A]"
                    >
                      E-mail (optionnel)
                    </label>
                    <input
                      id="customer_email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="nom@exemple.cm"
                      className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="insurance_provider"
                      className="block text-xs font-semibold text-[#0F2D4A]"
                    >
                      Assurance / Mutuelle
                    </label>
                    <input
                      id="insurance_provider"
                      type="text"
                      value={insuranceProvider}
                      onChange={(e) => setInsuranceProvider(e.target.value)}
                      placeholder="Ex. Sanlam, AXA, Activa..."
                      className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label
                    htmlFor="booking_notes"
                    className="block text-xs font-semibold text-[#0F2D4A]"
                  >
                    Symptômes ou précisions (optionnel)
                  </label>
                  <textarea
                    id="booking_notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Sensibilité au froid, douleur molaire, préférence de créneau..."
                    className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F2D4A] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F2D4A] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#163D63] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enregistrement en cours...
                    </>
                  ) : (
                    <>
                      <UserCheck className="h-4 w-4 text-teal-300" />
                      Confirmer ma demande de rendez-vous
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
                  Données patient confidentielles · Aucun prépaiement requis
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
