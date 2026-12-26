"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  TIME_SLOTS,
  TREATMENTS,
  TREATMENT_CATEGORIES,
  formatXaf,
  type TreatmentCategoryId,
} from "@/lib/catalog";

interface BookingResult {
  reference_code: string;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0] ?? "2026-05-01";
}

export function TreatmentBookingClient() {
  const [activeCategory, setActiveCategory] =
    useState<TreatmentCategoryId>("visage");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "hydrafacial-signature",
  ]);
  const [bookingKind, setBookingKind] = useState<"treatment" | "consultation">(
    "treatment"
  );

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>("11:00");
  const [skinConcern, setSkinConcern] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(
    null
  );

  const currentCategory = useMemo(
    () =>
      TREATMENT_CATEGORIES.find((cat) => cat.id === activeCategory) ??
      TREATMENT_CATEGORIES[0],
    [activeCategory]
  );

  const categoryTreatments = useMemo(
    () => TREATMENTS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const selectedTreatments = useMemo(
    () =>
      selectedIds
        .map((id) => TREATMENTS.find((item) => item.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [selectedIds]
  );

  const totalXaf = useMemo(
    () => selectedTreatments.reduce((sum, item) => sum + item.priceXaf, 0),
    [selectedTreatments]
  );

  function toggleTreatment(id: string) {
    setBookingResult(null);
    setErrorMsg(null);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function selectConsultationMode() {
    setBookingKind("consultation");
    if (!selectedIds.includes("diagnostic-peau-visia")) {
      setSelectedIds((prev) => ["diagnostic-peau-visia", ...prev]);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (selectedTreatments.length === 0) {
      setErrorMsg(
        "Veuillez sélectionner au moins un soin ou une consultation dans la carte."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          booking_kind: bookingKind,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          skin_concern: skinConcern,
          notes,
          treatments: selectedTreatments.map((t) => ({ id: t.id, quantity: 1 })),
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible de confirmer votre rendez-vous pour le moment."
        );
        return;
      }

      setBookingResult({
        reference_code: payload.reference_code,
        status: payload.status,
        total_xaf: payload.total_xaf,
        summary: payload.summary,
        scheduled_date: payload.scheduled_date,
        scheduled_time: payload.scheduled_time,
        whatsapp_url: payload.whatsapp_url,
      });
    } catch {
      setErrorMsg(
        "Erreur de connexion. Veuillez vérifier votre réseau et réessayer."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Interactive Treatment Menu */}
      <section id="carte-soins" className="bg-[#FAF8F5] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C99A86]">
                La Carte des Soins · Bonapriso
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-medium text-[#1F1C1A] sm:text-5xl">
                Protocoles médicaux &amp; rituels{" "}
                <span className="italic text-[#233D38]">sur-mesure</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#6B625C] sm:text-base">
                Sélectionnez vos soins directement depuis notre carte pour
                composer votre séance. Tous nos tarifs sont indiqués en FCFA
                (XAF) TTC.
              </p>
            </div>
            <a
              href="#reservation"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#233D38]/25 bg-white px-5 py-2.5 text-xs font-medium text-[#233D38] shadow-xs transition-colors hover:bg-[#233D38] hover:text-[#FAF8F5] md:self-auto"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C99A86]" />
              <span>
                {selectedTreatments.length} soin
                {selectedTreatments.length > 1 ? "s" : ""} sélectionné
                {selectedTreatments.length > 1 ? "s" : ""} ·{" "}
                {formatXaf(totalXaf)}
              </span>
            </a>
          </div>

          {/* Category Tabs */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {TREATMENT_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-all sm:text-sm ${
                    isActive
                      ? "bg-[#233D38] text-[#FAF8F5] shadow-md shadow-[#233D38]/15"
                      : "border border-[#1F1C1A]/12 bg-white text-[#6B625C] hover:border-[#233D38]/40 hover:text-[#1F1C1A]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Active Category Showcase + Treatment Cards */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="sticky top-24 overflow-hidden rounded-[1.75rem] border border-[#1F1C1A]/10 bg-white shadow-sm">
                <div className="relative h-64 overflow-hidden bg-[#F2EDE6]">
                  <img
                    src={currentCategory.image}
                    alt={currentCategory.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F1C1A]/60 via-transparent to-transparent" />
                  <p className="font-editorial absolute bottom-4 left-5 right-5 text-2xl font-medium text-[#FAF8F5]">
                    {currentCategory.shortLabel}
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-[#6B625C]">
                    {currentCategory.subtitle}
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-[#1F1C1A]/8 pt-4 text-xs text-[#233D38]">
                    <span className="h-2 w-2 rounded-full bg-[#C99A86]" />
                    <span>
                      Diagnostic offert pour toute cure VIP réservée en ligne
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-8">
              {categoryTreatments.map((treatment) => {
                const isSelected = selectedIds.includes(treatment.id);
                return (
                  <div
                    key={treatment.id}
                    className={`group rounded-2xl border p-5 transition-all sm:p-6 ${
                      isSelected
                        ? "border-[#233D38] bg-white shadow-md shadow-[#233D38]/8"
                        : "border-[#1F1C1A]/10 bg-white/80 hover:border-[#C99A86]/60 hover:bg-white"
                    }`}
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-editorial text-2xl font-medium text-[#1F1C1A]">
                            {treatment.name}
                          </h3>
                          {treatment.tag && (
                            <span className="rounded-full bg-[#C99A86]/18 px-2.5 py-0.5 text-[11px] font-medium text-[#233D38]">
                              {treatment.tag}
                            </span>
                          )}
                        </div>
                        <p className="max-w-xl text-sm leading-relaxed text-[#6B625C]">
                          {treatment.description}
                        </p>
                        <div className="flex items-center gap-4 pt-1 text-xs text-[#6B625C]">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#C99A86]" />
                            {treatment.duration}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-row items-center justify-between gap-4 border-t border-[#1F1C1A]/8 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                        <p className="font-editorial whitespace-nowrap text-2xl font-semibold text-[#233D38]">
                          {formatXaf(treatment.priceXaf)}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleTreatment(treatment.id)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                            isSelected
                              ? "bg-[#233D38] text-[#FAF8F5] hover:bg-[#182C28]"
                              : "border border-[#233D38]/30 bg-[#FAF8F5] text-[#233D38] hover:bg-[#233D38] hover:text-[#FAF8F5]"
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#C99A86]" />
                              Sélectionné
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              Choisir ce soin
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Online Appointment & Skin Consultation Booking Form */}
      <section
        id="reservation"
        className="border-t border-[#1F1C1A]/8 bg-[#F2EDE6]/65 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C99A86]">
              Réservation en Ligne
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-medium text-[#1F1C1A] sm:text-5xl">
              Réservez votre{" "}
              <span className="italic text-[#233D38]">instant BOON</span>
            </h2>
            <p className="mt-3 text-sm text-[#6B625C] sm:text-base">
              Recevez immédiatement votre code de suivi personnel{" "}
              <span className="font-medium text-[#1F1C1A]">BMS-2026-XXXX</span>{" "}
              et confirmez si vous le souhaitez sur WhatsApp.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Booking Form */}
            <div className="rounded-[2rem] border border-[#1F1C1A]/10 bg-white p-6 shadow-sm sm:p-9 lg:col-span-7">
              {bookingResult ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#233D38]/10 text-[#233D38]">
                    <CheckCircle2 className="h-7 w-7 text-[#233D38]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C99A86]">
                      Demande de rendez-vous enregistrée
                    </p>
                    <h3 className="font-editorial mt-2 text-3xl font-medium text-[#1F1C1A]">
                      Votre référence :{" "}
                      <span className="text-[#233D38]">
                        {bookingResult.reference_code}
                      </span>
                    </h3>
                    <p className="mt-2 text-sm text-[#6B625C]">
                      Conservez ce code pour suivre la confirmation de votre
                      séance en direct dans la section « Suivi RDV ».
                    </p>
                  </div>

                  <div className="space-y-2.5 rounded-2xl border border-[#1F1C1A]/10 bg-[#FAF8F5] p-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6B625C]">Date &amp; Heure</span>
                      <span className="font-medium text-[#1F1C1A]">
                        {bookingResult.scheduled_date} à{" "}
                        {bookingResult.scheduled_time}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#6B625C]">Prestation</span>
                      <span className="text-right font-medium text-[#1F1C1A]">
                        {bookingResult.summary}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-[#1F1C1A]/10 pt-2.5">
                      <span className="text-[#6B625C]">Estimation totale</span>
                      <span className="font-editorial text-xl font-semibold text-[#233D38]">
                        {formatXaf(bookingResult.total_xaf)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={bookingResult.whatsapp_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#233D38] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF8F5] hover:bg-[#182C28]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C99A86]" />
                      Confirmer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setBookingResult(null);
                        setCustomerName("");
                        setCustomerPhone("");
                        setCustomerEmail("");
                        setSkinConcern("");
                        setNotes("");
                      }}
                      className="rounded-full border border-[#1F1C1A]/18 px-5 py-3 text-xs font-medium text-[#1F1C1A] hover:bg-[#FAF8F5]"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Booking Kind Toggle */}
                  <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#FAF8F5] p-1.5">
                    <button
                      type="button"
                      onClick={() => setBookingKind("treatment")}
                      className={`rounded-xl py-2.5 text-xs font-medium transition-all sm:text-sm ${
                        bookingKind === "treatment"
                          ? "bg-[#233D38] text-[#FAF8F5] shadow-xs"
                          : "text-[#6B625C] hover:text-[#1F1C1A]"
                      }`}
                    >
                      Rendez-vous Soin
                    </button>
                    <button
                      type="button"
                      onClick={selectConsultationMode}
                      className={`rounded-xl py-2.5 text-xs font-medium transition-all sm:text-sm ${
                        bookingKind === "consultation"
                          ? "bg-[#233D38] text-[#FAF8F5] shadow-xs"
                          : "text-[#6B625C] hover:text-[#1F1C1A]"
                      }`}
                    >
                      Consultation Cutanée
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="ex. Nadine Mbarga"
                        className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none transition-colors focus:border-[#233D38] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none transition-colors focus:border-[#233D38] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                        E-mail (optionnel)
                      </label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="vous@exemple.com"
                        className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none transition-colors focus:border-[#233D38] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                        Date souhaitée *
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none transition-colors focus:border-[#233D38] focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                      Créneau horaire souhaité *
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setScheduledTime(slot)}
                          className={`rounded-xl border py-2 text-xs font-medium transition-all ${
                            scheduledTime === slot
                              ? "border-[#233D38] bg-[#233D38] text-[#FAF8F5]"
                              : "border-[#1F1C1A]/12 bg-[#FAF8F5]/60 text-[#1F1C1A] hover:border-[#233D38]/40"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                      Objectif peau ou besoin particulier
                    </label>
                    <input
                      type="text"
                      value={skinConcern}
                      onChange={(e) => setSkinConcern(e.target.value)}
                      placeholder="Éclat du teint, taches pigmentaires, hydratation, détente..."
                      className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none transition-colors focus:border-[#233D38] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-[#6B625C]">
                      Précisions pour votre praticienne
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Allergies, grossesse, événement proche..."
                      className="w-full rounded-xl border border-[#1F1C1A]/15 bg-[#FAF8F5]/60 px-4 py-3 text-sm text-[#1F1C1A] outline-none transition-colors focus:border-[#233D38] focus:bg-white"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#233D38] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F5] shadow-md shadow-[#233D38]/15 transition-all hover:bg-[#182C28] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enregistrement en cours...
                      </>
                    ) : (
                      <>
                        <Calendar className="h-4 w-4 text-[#C99A86]" />
                        Confirmer ma Demande de Rendez-vous
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Selected Treatments Summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-[2rem] border border-[#1F1C1A]/10 bg-[#233D38] p-6 text-[#FAF8F5] shadow-lg sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C99A86]">
                  Votre Sélection BOON
                </p>
                <h3 className="font-editorial mt-2 text-3xl font-medium">
                  Récapitulatif de la séance
                </h3>

                {selectedTreatments.length === 0 ? (
                  <div className="mt-6 rounded-2xl border border-dashed border-[#FAF8F5]/20 p-6 text-center text-sm text-[#FAF8F5]/70">
                    Aucun soin sélectionné. Choisissez une prestation dans la
                    carte ci-dessus pour l&apos;ajouter à votre rendez-vous.
                  </div>
                ) : (
                  <ul className="mt-6 space-y-3">
                    {selectedTreatments.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-start justify-between gap-3 rounded-2xl border border-[#FAF8F5]/12 bg-[#FAF8F5]/6 p-4"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#FAF8F5]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#FAF8F5]/65">
                            {item.duration}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="whitespace-nowrap text-sm font-medium text-[#C99A86]">
                            {formatXaf(item.priceXaf)}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleTreatment(item.id)}
                            aria-label={`Retirer ${item.name}`}
                            className="text-[#FAF8F5]/50 transition-colors hover:text-red-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex items-baseline justify-between border-t border-[#FAF8F5]/15 pt-5">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#FAF8F5]/70">
                    Total estimé
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-[#FAF8F5]">
                    {formatXaf(totalXaf)}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#FAF8F5]/65">
                  Règlement sur place après votre soin (Espèces, Orange Money,
                  MTN MoMo ou Carte Bancaire). Annulation gratuite jusqu&apos;à
                  12h avant le rendez-vous.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
