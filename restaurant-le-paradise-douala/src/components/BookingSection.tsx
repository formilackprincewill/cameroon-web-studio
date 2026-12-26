"use client";

import { useState, FormEvent } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  DINING_ZONES,
  EVENT_PACKAGES,
  formatXaf,
  getEventPackageById,
  getMenuItemById,
} from "@/lib/catalog";

interface BookingSectionProps {
  preselectedIds: string[];
  onRemovePreselect: (id: string) => void;
  onClearPreselect: () => void;
}

interface BookingResult {
  reference_code: string;
  record_kind: string;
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
  return d.toISOString().split("T")[0];
}

export function BookingSection({
  preselectedIds,
  onRemovePreselect,
  onClearPreselect,
}: BookingSectionProps) {
  const [mode, setMode] = useState<"table" | "event">("table");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("19:30");

  // Table fields
  const [tableGuests, setTableGuests] = useState(4);
  const [seatingZone, setSeatingZone] = useState(DINING_ZONES[0].id);
  const [occasion, setOccasion] = useState("");

  // Event fields
  const [eventGuests, setEventGuests] = useState(25);
  const [packageId, setPackageId] = useState(EVENT_PACKAGES[1].id);
  const [eventType, setEventType] = useState("Dîner d'Anniversaire");

  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [copied, setCopied] = useState(false);

  const preselectedItems = preselectedIds
    .map((id) => getMenuItemById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const selectedPackage = getEventPackageById(packageId) ?? EVENT_PACKAGES[0];
  const eventEstimate =
    selectedPackage.basePriceXaf +
    Math.max(0, eventGuests - selectedPackage.includedGuests) *
      selectedPackage.extraGuestXaf;

  const tablePreselectTotal = preselectedItems.reduce(
    (sum, item) => sum + item.priceXaf,
    0
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const payload =
        mode === "table"
          ? {
              record_kind: "table",
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              guest_count: Number(tableGuests),
              seating_zone: seatingZone,
              occasion,
              preselected_item_ids: preselectedIds,
              notes,
            }
          : {
              record_kind: "event",
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              guest_count: Number(eventGuests),
              package_id: packageId,
              event_type: eventType,
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(
          json.error ||
            "Impossible de confirmer la réservation. Vérifiez vos informations."
        );
        return;
      }

      setResult(json as BookingResult);
      if (mode === "table") {
        onClearPreselect();
      }
    } catch {
      setError("Erreur réseau. Veuillez réessayer dans un instant.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => null);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <section id="reservation" className="bg-[#FAF7F2] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C89B3C]">
            Réservations en Ligne
          </span>
          <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#102A24] sm:text-4xl lg:text-[2.75rem]">
            Réservez Votre Table ou Événement Privé
          </h2>
          <p className="mt-3 text-sm text-[#5A6560] sm:text-base">
            Enregistrement instantané avec code de suivi{" "}
            <strong className="text-[#102A24]">RLP-2026-XXXX</strong> et
            confirmation rapide par notre maître d&apos;hôtel à Bonapriso.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          {/* Mode Switcher */}
          <div className="mb-8 flex justify-center">
            <div className="inline-flex rounded-full border border-[#102A24]/15 bg-[#F1EBE0] p-1.5">
              <button
                type="button"
                onClick={() => {
                  setMode("table");
                  setResult(null);
                  setError(null);
                }}
                className={`rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                  mode === "table"
                    ? "bg-[#102A24] text-[#FAF7F2] shadow-sm"
                    : "text-[#102A24]/75 hover:text-[#102A24]"
                }`}
              >
                Table &amp; Terrasse
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("event");
                  setResult(null);
                  setError(null);
                }}
                className={`rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                  mode === "event"
                    ? "bg-[#102A24] text-[#FAF7F2] shadow-sm"
                    : "text-[#102A24]/75 hover:text-[#102A24]"
                }`}
              >
                Événement Privé &amp; Gala
              </button>
            </div>
          </div>

          {result ? (
            <div className="rounded-3xl border border-[#C89B3C]/40 bg-[#102A24] p-8 text-[#FAF7F2] shadow-2xl sm:p-10">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C89B3C]/20 text-[#DFBA67]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#C89B3C]">
                  Réservation Enregistrée
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold sm:text-3xl">
                  Nous avons hâte de vous accueillir au Paradise
                </h3>

                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#C89B3C]/50 bg-[#0A1C18] px-6 py-4">
                  <span className="font-mono text-2xl font-bold tracking-wider text-[#DFBA67]">
                    {result.reference_code}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(result.reference_code)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#FAF7F2]/20 px-3 py-1.5 text-xs text-[#FAF7F2]/85 hover:border-[#C89B3C] hover:text-[#DFBA67]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? "Copié" : "Copier"}
                  </button>
                </div>

                <div className="mt-6 w-full max-w-xl rounded-2xl border border-[#FAF7F2]/12 bg-[#183D35]/40 p-5 text-left text-sm">
                  <p className="text-[#FAF7F2]/90">
                    <strong className="text-[#DFBA67]">Résumé :</strong>{" "}
                    {result.summary}
                  </p>
                  <p className="mt-2 text-[#FAF7F2]/80">
                    <strong className="text-[#DFBA67]">Date &amp; Heure :</strong>{" "}
                    {result.scheduled_date} à {result.scheduled_time}
                  </p>
                  {result.total_xaf > 0 && (
                    <p className="mt-2 text-[#FAF7F2]/80">
                      <strong className="text-[#DFBA67]">Estimation :</strong>{" "}
                      {formatXaf(result.total_xaf)}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <a
                    href={result.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A1C18] transition-transform hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirmer sur WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setResult(null)}
                    className="rounded-full border border-[#FAF7F2]/30 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] hover:border-[#C89B3C] hover:text-[#DFBA67]"
                  >
                    Nouvelle Réservation
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#102A24]/12 bg-white p-6 shadow-xl sm:p-10"
            >
              {mode === "table" ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#102A24]">
                      Choisissez Votre Espace
                    </label>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {DINING_ZONES.map((zone) => {
                        const active = seatingZone === zone.id;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => setSeatingZone(zone.id)}
                            className={`rounded-xl border p-4 text-left transition-all ${
                              active
                                ? "border-[#C89B3C] bg-[#102A24] text-[#FAF7F2] shadow-md"
                                : "border-[#102A24]/12 bg-[#FAF7F2]/60 text-[#1A1F1D] hover:border-[#C89B3C]/60"
                            }`}
                          >
                            <p className="font-editorial text-base font-semibold">
                              {zone.label}
                            </p>
                            <p
                              className={`mt-1 text-xs leading-relaxed ${
                                active ? "text-[#FAF7F2]/75" : "text-[#5A6560]"
                              }`}
                            >
                              {zone.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {preselectedItems.length > 0 && (
                    <div className="rounded-2xl border border-[#C89B3C]/40 bg-[#FAF7F2] p-4">
                      <div className="flex items-center justify-between">
                        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#102A24]">
                          <Sparkles className="h-3.5 w-3.5 text-[#C89B3C]" />
                          Plats pré-sélectionnés ({preselectedItems.length})
                        </p>
                        <span className="text-xs font-semibold text-[#102A24]">
                          {formatXaf(tablePreselectTotal)}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {preselectedItems.map((item) => (
                          <span
                            key={item.id}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs text-[#102A24] shadow-xs border border-[#102A24]/10"
                          >
                            {item.name}
                            <button
                              type="button"
                              onClick={() => onRemovePreselect(item.id)}
                              aria-label={`Retirer ${item.name}`}
                              className="text-[#5A6560] hover:text-red-600"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#102A24]">
                      Formule Événementielle
                    </label>
                    <div className="mt-3 grid gap-3 sm:grid-cols-3">
                      {EVENT_PACKAGES.map((pkg) => {
                        const active = packageId === pkg.id;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => {
                              setPackageId(pkg.id);
                              setEventGuests(pkg.includedGuests);
                            }}
                            className={`rounded-xl border p-4 text-left transition-all ${
                              active
                                ? "border-[#C89B3C] bg-[#102A24] text-[#FAF7F2] shadow-md"
                                : "border-[#102A24]/12 bg-[#FAF7F2]/60 text-[#1A1F1D] hover:border-[#C89B3C]/60"
                            }`}
                          >
                            <p className="font-editorial text-base font-semibold">
                              {pkg.name}
                            </p>
                            <p
                              className={`mt-1 text-xs font-semibold ${
                                active ? "text-[#DFBA67]" : "text-[#C89B3C]"
                              }`}
                            >
                              Dès {formatXaf(pkg.basePriceXaf)} ({pkg.includedGuests}{" "}
                              pers.)
                            </p>
                            <p
                              className={`mt-1.5 text-xs leading-relaxed ${
                                active ? "text-[#FAF7F2]/75" : "text-[#5A6560]"
                              }`}
                            >
                              {pkg.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#C89B3C]/35 bg-[#FAF7F2] px-4 py-3 text-sm text-[#102A24] flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Estimation pour <strong>{eventGuests} invités</strong> ({selectedPackage.name}) :
                    </span>
                    <span className="font-editorial text-lg font-semibold text-[#102A24]">
                      {formatXaf(eventEstimate)}
                    </span>
                  </div>
                </div>
              )}

              {/* Common Fields */}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                    Nom Complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex. Sandrine Moukoko"
                    className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6 XX XX XX XX"
                    className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                    <Calendar className="h-3.5 w-3.5 text-[#C89B3C]" />
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                    <Clock className="h-3.5 w-3.5 text-[#C89B3C]" />
                    Heure *
                  </label>
                  <select
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                  >
                    {[
                      "12:00",
                      "12:30",
                      "13:00",
                      "13:30",
                      "14:00",
                      "18:30",
                      "19:00",
                      "19:30",
                      "20:00",
                      "20:30",
                      "21:00",
                      "21:30",
                    ].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                    <Users className="h-3.5 w-3.5 text-[#C89B3C]" />
                    Nombre de Convives *
                  </label>
                  {mode === "table" ? (
                    <input
                      type="number"
                      min={1}
                      max={20}
                      required
                      value={tableGuests}
                      onChange={(e) => setTableGuests(Number(e.target.value))}
                      className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                    />
                  ) : (
                    <input
                      type="number"
                      min={8}
                      max={200}
                      required
                      value={eventGuests}
                      onChange={(e) => setEventGuests(Number(e.target.value))}
                      className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                    {mode === "table"
                      ? "Occasion (Optionnel)"
                      : "Type d'Événement *"}
                  </label>
                  {mode === "table" ? (
                    <input
                      type="text"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      placeholder="Ex. Déjeuner d'affaires, Dîner romantique..."
                      className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                    />
                  ) : (
                    <input
                      type="text"
                      required
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      placeholder="Ex. Cocktail Corporate, Anniversaire, Baptême..."
                      className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                    Adresse E-mail (Optionnel)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#102A24]">
                    Allergies ou Demandes Spéciales
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Table près du jardin, chaise haute, vin frais..."
                    className="mt-2 w-full rounded-xl border border-[#102A24]/18 bg-[#FAF7F2]/50 px-4 py-3 text-sm text-[#1A1F1D] outline-none transition-colors focus:border-[#C89B3C] focus:bg-white"
                  />
                </div>
              </div>

              {error && (
                <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#102A24]/10 pt-6 sm:flex-row">
                <p className="text-xs text-[#5A6560]">
                  Aucun prépaiement requis en ligne · Confirmation par notre
                  équipe de Bonapriso.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[#102A24] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] shadow-lg transition-all hover:bg-[#183D35] disabled:opacity-60 sm:w-auto"
                >
                  {submitting
                    ? "Enregistrement en cours..."
                    : mode === "table"
                      ? "Confirmer Ma Table"
                      : "Demander Cet Événement"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
