"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  Users,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  BOOKING_ZONES,
  MENU_ITEMS,
  formatXaf,
  type MenuItem,
} from "@/lib/catalog";

interface ReservationSectionProps {
  preselectedItem: MenuItem | null;
  onClearPreselected: () => void;
  onBookingCreated?: (code: string) => void;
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

const TIME_SLOTS = [
  "12:30",
  "13:30",
  "17:30 (Afterwork)",
  "19:00",
  "20:00",
  "21:00",
  "22:00 (Lounge VIP)",
  "23:00 (Soirée)",
];

const OCCASIONS = [
  "",
  "Dîner en couple",
  "Afterwork entre collègues",
  "Anniversaire",
  "Dîner d'affaires",
  "Soirée entre amis",
  "Célébration VIP",
];

function getDefaultDate(): string {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

export function ReservationSection({
  preselectedItem,
  onClearPreselected,
  onBookingCreated,
}: ReservationSectionProps) {
  const [zoneId, setZoneId] = useState(BOOKING_ZONES[0].id);
  const [packageId, setPackageId] = useState("");
  const [guestCount, setGuestCount] = useState(4);
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("20:00");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [occasion, setOccasion] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedItem) {
      setPackageId(preselectedItem.id);
      if (
        preselectedItem.category === "cocktails-vip" ||
        preselectedItem.category === "plateaux-soirees"
      ) {
        setZoneId("carre-vip-velvet");
      }
    }
  }, [preselectedItem]);

  const activeZone =
    BOOKING_ZONES.find((z) => z.id === zoneId) ?? BOOKING_ZONES[0];
  const selectedPackage = MENU_ITEMS.find((m) => m.id === packageId);
  const estimatedTotal = selectedPackage
    ? Math.max(activeZone.minSpendXaf, selectedPackage.priceXaf)
    : activeZone.minSpendXaf;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          zone_id: zoneId,
          package_id: packageId,
          guest_count: guestCount,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          occasion,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error ||
            "Impossible de confirmer la réservation. Vérifiez vos informations."
        );
        return;
      }

      setResult(payload as BookingResult);
      onBookingCreated?.(payload.reference_code);
    } catch {
      setError(
        "Erreur de connexion. Veuillez réessayer ou nous contacter sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode() {
    if (!result) return;
    navigator.clipboard.writeText(result.reference_code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      id="reserver"
      className="relative border-t border-[#D4AF37]/15 bg-[#0B0A0E] py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-[#D4AF37]/6 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
            Réservation en Ligne
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#FAF8F5] sm:text-5xl">
            Réservez votre Table ou{" "}
            <span className="italic text-[#EBCF70]">Carré VIP</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B6AEA0] sm:text-base">
            Confirmation immédiate avec code de suivi personnel{" "}
            <span className="font-mono text-[#EBCF70]">TSV-2026-XXXX</span>.
            Notre hôtesse prépare votre accueil près du Rond-Point Maetur.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Zone selection */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              1. Choisissez votre ambiance
            </h3>
            <div className="space-y-3">
              {BOOKING_ZONES.map((zone) => {
                const selected = zone.id === zoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setZoneId(zone.id)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all ${
                      selected
                        ? "border-[#D4AF37] bg-gradient-to-br from-[#1C1826] to-[#14111B] shadow-lg shadow-[#D4AF37]/10"
                        : "border-white/10 bg-[#131118] hover:border-[#D4AF37]/40"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-editorial text-lg font-semibold text-[#FAF8F5]">
                          {zone.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#B6AEA0]">
                          {zone.description}
                        </p>
                      </div>
                      <span
                        className={`mt-1 h-4 w-4 shrink-0 rounded-full border-2 ${
                          selected
                            ? "border-[#D4AF37] bg-[#D4AF37]"
                            : "border-white/25"
                        }`}
                      />
                    </div>
                    <div className="mt-3.5 flex items-center justify-between border-t border-white/5 pt-3 text-xs">
                      <span className="text-[#B6AEA0]">
                        {zone.capacityLabel}
                      </span>
                      <span className="font-semibold text-[#EBCF70]">
                        Dès {formatXaf(zone.minSpendXaf)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Booking Form or Confirmation */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#D4AF37]/25 bg-[#131118] p-6 sm:p-8">
              {result ? (
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                        Réservation Enregistrée
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold text-[#FAF8F5]">
                        Votre table vous attend chez The Seven
                      </h3>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#0B0A0E] p-5">
                    <p className="text-xs uppercase tracking-widest text-[#B6AEA0]">
                      Votre Code de Référence
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-2xl font-bold tracking-wider text-[#EBCF70] sm:text-3xl">
                        {result.reference_code}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyCode}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 px-4 py-1.5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#D4AF37]/15"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            Copié
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#D4AF37]" />
                            Copier le code
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-3 text-sm sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                      <p className="text-xs text-[#B6AEA0]">Détails</p>
                      <p className="mt-1 font-medium text-[#FAF8F5]">
                        {result.summary}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                      <p className="text-xs text-[#B6AEA0]">Date &amp; Heure</p>
                      <p className="mt-1 font-medium text-[#FAF8F5]">
                        {result.scheduled_date} · {result.scheduled_time}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-4 py-3 text-sm">
                    <span className="text-[#B6AEA0]">
                      Estimation / Minimum de consommation
                    </span>
                    <span className="font-editorial text-lg font-bold text-[#EBCF70]">
                      {formatXaf(result.total_xaf)}
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={result.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Envoyer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setNotes("");
                        onClearPreselected();
                      }}
                      className="rounded-full border border-[#D4AF37]/40 px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] hover:bg-white/5"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                      2. Vos informations &amp; préférences
                    </h3>
                    <span className="text-xs text-[#B6AEA0]">
                      Estimation :{" "}
                      <strong className="text-[#EBCF70]">
                        {formatXaf(estimatedTotal)}
                      </strong>
                    </span>
                  </div>

                  {preselectedItem && (
                    <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-2.5 text-xs text-[#EBCF70]">
                      <span>
                        Pré-sélectionné :{" "}
                        <strong>{preselectedItem.name}</strong> (
                        {formatXaf(preselectedItem.priceXaf)})
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setPackageId("");
                          onClearPreselected();
                        }}
                        className="underline hover:text-white"
                      >
                        Retirer
                      </button>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B6AEA0]">
                        <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B6AEA0]">
                        <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                        Heure *
                      </label>
                      <select
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#D4AF37] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B6AEA0]">
                        <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
                        Convives *
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={60}
                        required
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                        Formule / Bouteille souhaitée (optionnel)
                      </label>
                      <select
                        value={packageId}
                        onChange={(e) => setPackageId(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#D4AF37] focus:outline-none"
                      >
                        <option value="">Commande à la carte sur place</option>
                        {MENU_ITEMS.filter(
                          (m) =>
                            m.category === "cocktails-vip" ||
                            m.category === "plateaux-soirees" ||
                            m.badge
                        ).map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} — {formatXaf(item.priceXaf)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                        Occasion (optionnel)
                      </label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:border-[#D4AF37] focus:outline-none"
                      >
                        <option value="">Aucune occasion particulière</option>
                        {OCCASIONS.filter(Boolean).map((occ) => (
                          <option key={occ} value={occ}>
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex. Franck Ndongo"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-white/25 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-white/25 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                        E-mail (optionnel)
                      </label>
                      <input
                        type="email"
                        placeholder="vous@exemple.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-white/25 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#B6AEA0]">
                        Demande particulière
                      </label>
                      <input
                        type="text"
                        placeholder="Table calme, gâteau d'anniversaire..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0B0A0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-white/25 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs text-red-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E2BE4C] to-[#D97706] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#0B0A0E] shadow-lg shadow-[#D4AF37]/20 transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirmation en cours...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Confirmer ma Réservation
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
