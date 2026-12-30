"use client";

import { useState, type FormEvent } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Minus,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import {
  EXPERIENCE_OPTIONS,
  formatXaf,
  getCatalogItemById,
  getExperienceById,
} from "@/lib/catalog";

interface BookingSectionProps {
  selectedItems: Record<string, number>;
  onUpdateQuantity: (id: string, delta: number) => void;
  onClearItems: () => void;
  onBookingCreated: (referenceCode: string) => void;
}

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
  const now = new Date();
  now.setDate(now.getDate() + 1);
  return now.toISOString().split("T")[0];
}

export function BookingSection({
  selectedItems,
  onUpdateQuantity,
  onClearItems,
  onBookingCreated,
}: BookingSectionProps) {
  const [experienceId, setExperienceId] = useState<string>(
    EXPERIENCE_OPTIONS[0].id
  );
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("19:30");
  const [guestCount, setGuestCount] = useState(2);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingResult | null>(null);

  const selectedList = Object.entries(selectedItems)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = getCatalogItemById(id);
      return item ? { item, qty } : null;
    })
    .filter(
      (entry): entry is { item: NonNullable<ReturnType<typeof getCatalogItemById>>; qty: number } =>
        Boolean(entry)
    );

  const currentExperience =
    getExperienceById(experienceId) ?? EXPERIENCE_OPTIONS[0];

  const baseCost =
    currentExperience.id === "visite-degustation"
      ? currentExperience.baseDepositXaf * guestCount
      : currentExperience.baseDepositXaf;

  const itemsCost = selectedList.reduce(
    (sum, { item, qty }) => sum + item.priceXaf * qty,
    0
  );
  const estimatedTotal = baseCost + itemsCost;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          experience_id: experienceId,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          guest_count: guestCount,
          selected_items: selectedList.map(({ item, qty }) => ({
            id: item.id,
            quantity: qty,
          })),
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          data.error || "Impossible de confirmer la réservation pour le moment."
        );
        return;
      }

      setConfirmation(data as BookingResult);
      onBookingCreated(data.reference_code);
      onClearItems();
      setNotes("");
    } catch {
      setError(
        "Erreur de connexion au serveur. Veuillez réessayer dans un instant."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="reserver"
      className="relative border-t border-[#171513]/10 bg-[#171513] py-20 text-[#FAF7F2] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#B8924A]">
              Réservation en Ligne
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-semibold leading-[1.08] text-[#FAF7F2] sm:text-5xl">
              Réservez votre table ou votre visite guidée
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#FAF7F2]/75">
              Que vous souhaitiez dîner au milieu des toiles contemporaines,
              profiter de notre terrasse lounge à Bastos ou découvrir la
              collection lors d&apos;une visite privée, votre code de suivi{" "}
              <span className="font-semibold text-[#B8924A]">KAJ-2026</span> est
              généré instantanément.
            </p>

            {/* Space Options Preview */}
            <div className="mt-8 space-y-3">
              {EXPERIENCE_OPTIONS.map((exp) => {
                const active = exp.id === experienceId;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setExperienceId(exp.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#B8924A] bg-[#26221E]"
                        : "border-[#FAF7F2]/12 bg-[#FAF7F2]/[0.03] hover:border-[#FAF7F2]/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-editorial text-xl font-semibold text-[#FAF7F2]">
                        {exp.label}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#B8924A]">
                        {exp.baseDepositXaf > 0
                          ? formatXaf(exp.baseDepositXaf)
                          : "Sans acompte"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#FAF7F2]/65">
                      {exp.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Form / Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#FAF7F2]/12 bg-[#FAF7F2] p-6 text-[#171513] shadow-2xl sm:p-9">
              {confirmation ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C2592E]/15 text-[#C2592E]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C2592E]">
                        Réservation enregistrée
                      </p>
                      <h3 className="mt-1 font-editorial text-3xl font-semibold text-[#171513]">
                        Nous avons hâte de vous accueillir
                      </h3>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#B8924A]/40 bg-[#F1EAE0]/70 p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-[#5F5850]">
                      Votre code de référence Kajazoma
                    </p>
                    <p className="mt-1 font-editorial text-4xl font-bold tracking-wide text-[#171513]">
                      {confirmation.reference_code}
                    </p>
                    <p className="mt-2 text-sm text-[#5F5850]">
                      {confirmation.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-4 border-t border-[#171513]/10 pt-3 text-xs font-medium text-[#171513]">
                      <span>Date : {confirmation.scheduled_date}</span>
                      <span>Heure : {confirmation.scheduled_time}</span>
                      {confirmation.total_xaf > 0 && (
                        <span>
                          Estimation : {formatXaf(confirmation.total_xaf)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#C2592E] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#9E431E]"
                    >
                      Confirmer sur WhatsApp
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <a
                      href="#suivi"
                      className="inline-flex items-center gap-2 rounded-full border border-[#171513]/20 px-6 py-3 text-sm font-semibold text-[#171513] transition-colors hover:bg-[#171513] hover:text-[#FAF7F2]"
                    >
                      Suivre ma réservation
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-[#5F5850] hover:text-[#171513] cursor-pointer"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-[#171513]/10 pb-4">
                    <h3 className="font-editorial text-3xl font-semibold text-[#171513]">
                      Détails de votre venue
                    </h3>
                    <p className="mt-1 text-sm text-[#5F5850]">
                      Espace sélectionné :{" "}
                      <span className="font-semibold text-[#171513]">
                        {currentExperience.label}
                      </span>
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex. Nadine Mbarga"
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-white px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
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
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-white px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#C2592E]" />
                        Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-white px-3.5 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#C2592E]" />
                        Heure *
                      </label>
                      <select
                        id="booking-time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-white px-3.5 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E]"
                      >
                        {[
                          "12:00",
                          "13:00",
                          "14:30",
                          "16:00",
                          "18:00",
                          "19:30",
                          "20:30",
                          "21:30",
                        ].map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                      >
                        <Users className="h-3.5 w-3.5 text-[#C2592E]" />
                        Convives *
                      </label>
                      <input
                        id="booking-guests"
                        type="number"
                        min={1}
                        max={40}
                        required
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(
                            Math.max(1, Math.min(40, Number(e.target.value) || 1))
                          )
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-white px-3.5 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                    >
                      E-mail (optionnel)
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="nom@exemple.cm"
                      className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-white px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E]"
                    />
                  </div>

                  {/* Pre-selected dishes / experiences */}
                  {selectedList.length > 0 && (
                    <div className="rounded-xl border border-[#B8924A]/35 bg-[#F1EAE0]/65 p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#171513]">
                          Pré-sélection Carte &amp; Galerie
                        </p>
                        <button
                          type="button"
                          onClick={onClearItems}
                          className="inline-flex items-center gap-1 text-xs text-[#C2592E] hover:underline cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Vider
                        </button>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {selectedList.map(({ item, qty }) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-2 text-sm"
                          >
                            <span className="text-[#171513]">
                              {item.name}{" "}
                              <span className="text-xs text-[#5F5850]">
                                ({formatXaf(item.priceXaf)})
                              </span>
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full border border-[#171513]/20 hover:bg-[#171513] hover:text-[#FAF7F2] cursor-pointer"
                                aria-label={`Retirer un ${item.name}`}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center font-semibold">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full border border-[#171513]/20 hover:bg-[#171513] hover:text-[#FAF7F2] cursor-pointer"
                                aria-label={`Ajouter un ${item.name}`}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5F5850]"
                    >
                      Allergies, occasion spéciale ou préférence de table
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex. Anniversaire, table proche des sculptures, préférence terrasse..."
                      className="mt-1.5 w-full rounded-xl border border-[#171513]/15 bg-white px-4 py-3 text-sm text-[#171513] outline-none transition focus:border-[#C2592E]"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col gap-4 border-t border-[#171513]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#5F5850]">
                        Estimation sur place
                      </p>
                      <p className="font-editorial text-2xl font-semibold text-[#171513]">
                        {estimatedTotal > 0
                          ? formatXaf(estimatedTotal)
                          : "À la carte sur place"}
                      </p>
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C2592E] px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#FAF7F2] transition-colors hover:bg-[#9E431E] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      {submitting
                        ? "Enregistrement..."
                        : "Confirmer ma réservation"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
