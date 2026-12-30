"use client";

import { useState, type FormEvent } from "react";
import {
  Calendar,
  Clock,
  Users,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  LOUNGE_ZONES,
  MENU_ITEMS,
  formatXaf,
  getMenuItemById,
  getZoneById,
} from "@/lib/catalog";

interface BookingSectionProps {
  selectedPackageId: string;
  onSelectPackage: (itemId: string) => void;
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

const OCCASIONS = [
  "Soirée Lounge & Cocktails",
  "Carré VIP & Service Bouteilles",
  "Anniversaire",
  "Afterwork Entre Amis",
  "Rendez-vous / Affaires",
  "Célébration Spéciale",
];

const TIME_SLOTS = [
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
  "23:00",
  "00:00",
  "01:00",
];

function getDefaultDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  selectedPackageId,
  onSelectPackage,
}: BookingSectionProps) {
  const [zoneId, setZoneId] = useState(LOUNGE_ZONES[0].id);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("21:00");
  const [guestCount, setGuestCount] = useState(4);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedZone = getZoneById(zoneId) ?? LOUNGE_ZONES[0];
  const selectedPkg = selectedPackageId
    ? getMenuItemById(selectedPackageId)
    : undefined;

  const estimatedTotal = selectedPkg
    ? Math.max(selectedPkg.priceXaf, selectedZone.minSpendXaf)
    : selectedZone.minSpendXaf;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          zone_id: zoneId,
          package_id: selectedPackageId,
          occasion,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          guest_count: Number(guestCount),
          notes,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Impossible de valider votre réservation. Vérifiez vos champs."
        );
        return;
      }

      setResult({
        reference_code: data.reference_code,
        status: data.status,
        total_xaf: data.total_xaf,
        summary: data.summary,
        scheduled_date: data.scheduled_date,
        scheduled_time: data.scheduled_time,
        whatsapp_url: data.whatsapp_url,
      });
    } catch {
      setErrorMsg(
        "Erreur de connexion. Merci de réessayer ou de nous écrire sur WhatsApp."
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
      // Clipboard fallback ignored
    }
  }

  return (
    <section
      id="reserver"
      className="relative border-t border-white/10 bg-[#09090D] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-[#9F1239]/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#EAB308]">
            Réservation en Ligne
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF9F6] sm:text-5xl">
            Réservez votre Carré VIP ou Table Lounge.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF9F6]/75 sm:text-base">
            Recevez immédiatement votre code de référence{" "}
            <span className="font-mono text-[#EAB308]">OPL-2026-XXXX</span> pour
            suivre la confirmation de votre table en temps réel.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Space Selection */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#EAB308]">
              1. Choisissez votre espace
            </h3>

            <div className="space-y-3">
              {LOUNGE_ZONES.map((zone) => {
                const active = zone.id === zoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setZoneId(zone.id)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all ${
                      active
                        ? "border-[#EAB308] bg-gradient-to-br from-[#1C170D] to-[#1A0B12] shadow-[0_0_28px_rgba(234,179,8,0.14)]"
                        : "border-white/10 bg-[#12121A] hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-base font-bold text-[#FAF9F6]">
                          {zone.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#EAB308]/90">
                          {zone.capacity}
                        </p>
                      </div>
                      <span className="rounded-full border border-white/15 bg-[#09090D]/70 px-3 py-1 text-[11px] font-semibold text-[#FAF9F6]/90">
                        Min. {formatXaf(zone.minSpendXaf)}
                      </span>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#FAF9F6]/65">
                      {zone.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Live Summary Card */}
            <div className="rounded-2xl border border-[#EAB308]/30 bg-[#12121A] p-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/60">
                <span>Estimation Table / Pack</span>
                <Sparkles className="h-4 w-4 text-[#EAB308]" />
              </div>
              <p className="font-display mt-2 text-2xl font-extrabold text-[#EAB308]">
                {formatXaf(estimatedTotal)}
              </p>
              <p className="mt-1 text-xs text-[#FAF9F6]/65">
                {selectedPkg
                  ? `Inclut : ${selectedPkg.name} (${formatXaf(selectedPkg.priceXaf)})`
                  : `Minimum de consommation pour ${selectedZone.name}. Règlement sur place.`}
              </p>
            </div>
          </div>

          {/* Right: Booking Form or Confirmation */}
          <div className="lg:col-span-7">
            {result ? (
              <div className="rounded-3xl border border-[#EAB308]/50 bg-gradient-to-br from-[#161620] to-[#1A0C14] p-7 sm:p-9 shadow-[0_20px_70px_rgba(0,0,0,0.65)]">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EAB308]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#EAB308]">
                  <CheckCircle2 className="h-4 w-4" />
                  Réservation Enregistrée
                </div>

                <h3 className="font-display mt-4 text-2xl font-bold text-[#FAF9F6] sm:text-3xl">
                  Votre table est en cours de confirmation !
                </h3>
                <p className="mt-2 text-sm text-[#FAF9F6]/75">
                  Conservez précieusement votre code de référence pour suivre
                  l&apos;état de votre réservation dans la section Suivi.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EAB308]/40 bg-[#09090D] p-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#FAF9F6]/50">
                      Code de Référence Opiom
                    </p>
                    <p className="font-mono mt-1 text-2xl font-bold tracking-wider text-[#EAB308] sm:text-3xl">
                      {result.reference_code}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(result.reference_code)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FAF9F6] hover:border-[#EAB308]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#EAB308]" />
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

                <dl className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-[#09090D]/60 p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#FAF9F6]/50">Résumé</dt>
                    <dd className="mt-0.5 font-medium text-[#FAF9F6]">
                      {result.summary}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#FAF9F6]/50">Date &amp; Heure</dt>
                    <dd className="mt-0.5 font-medium text-[#FAF9F6]">
                      {result.scheduled_date} à {result.scheduled_time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#FAF9F6]/50">Statut actuel</dt>
                    <dd className="mt-0.5 font-semibold text-[#EAB308]">
                      En attente de validation hôtesse
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#FAF9F6]/50">Estimation</dt>
                    <dd className="mt-0.5 font-bold text-[#FAF9F6]">
                      {formatXaf(result.total_xaf)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={result.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#EAB308] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#09090D] hover:bg-[#facc15]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirmer sur WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setResult(null);
                      setNotes("");
                    }}
                    className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] hover:border-[#EAB308]"
                  >
                    Nouvelle Réservation
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/10 bg-[#12121A] p-6 sm:p-8"
              >
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#EAB308]">
                  2. Vos coordonnées &amp; préférences
                </h3>

                {errorMsg && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#9F1239] bg-[#9F1239]/20 p-4 text-sm text-[#FAF9F6]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#fb7185]" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex : Junior Mbarga"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EAB308] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6 XX XX XX XX"
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EAB308] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                      <Calendar className="h-3.5 w-3.5 text-[#EAB308]" />
                      Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 py-3 text-sm text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                      <Clock className="h-3.5 w-3.5 text-[#EAB308]" />
                      Heure *
                    </label>
                    <select
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 py-3 text-sm text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                      <Users className="h-3.5 w-3.5 text-[#EAB308]" />
                      Invités *
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={40}
                      required
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 py-3 text-sm text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                      Pack Bouteille / Plateau (optionnel)
                    </label>
                    <select
                      value={selectedPackageId}
                      onChange={(e) => onSelectPackage(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 py-3 text-sm text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none"
                    >
                      <option value="">Choisir sur place à la carte</option>
                      {MENU_ITEMS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name} — {formatXaf(item.priceXaf)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                      Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-3.5 py-3 text-sm text-[#FAF9F6] focus:border-[#EAB308] focus:outline-none"
                    >
                      {OCCASIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                    E-mail (optionnel)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EAB308] focus:outline-none"
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6]/70">
                    Demandes spéciales (bouteille souhaitée, gâteau, placement DJ...)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex : Table proche du DJ, anniversaire à minuit avec étincelles..."
                    className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090D] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EAB308] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EAB308] px-7 py-4 text-sm font-bold uppercase tracking-[0.14em] text-[#09090D] shadow-[0_0_28px_rgba(234,179,8,0.3)] transition-all hover:bg-[#facc15] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enregistrement en cours...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Confirmer ma Réservation VIP
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
