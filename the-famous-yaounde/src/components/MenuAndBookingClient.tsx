"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  Sparkles,
  Users,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  SEATING_SPACES,
  formatXaf,
  type MenuCategoryId,
} from "@/lib/catalog";

interface BookingSuccess {
  reference_code: string;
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
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
];

const OCCASIONS = [
  "Dîner Gastronomique",
  "Déjeuner d'Affaires",
  "Dîner Diplomatique",
  "Soirée Romantique",
  "Anniversaire / Célébration",
  "Afterwork & Cocktails Terrasse",
];

function getDefaultDate(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  return now.toISOString().slice(0, 10);
}

export function MenuAndBookingClient() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("entrees");
  const [selectedQty, setSelectedQty] = useState<Record<string, number>>({});

  // Reservation form state
  const [seatingSpace, setSeatingSpace] = useState<
    "salle_gastronomique" | "terrasse_bastos" | "salon_vip_cave" | "lounge_cocktails"
  >("salle_gastronomique");
  const [scheduledDate, setScheduledDate] = useState<string>(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState<string>("20:00");
  const [guestCount, setGuestCount] = useState<number>(2);
  const [occasion, setOccasion] = useState<string>(OCCASIONS[0]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<BookingSuccess | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const visibleItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((cat) => cat.id === activeCategory),
    [activeCategory]
  );

  const selectedEntries = useMemo(() => {
    return Object.entries(selectedQty)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        return item ? { item, qty } : null;
      })
      .filter((entry): entry is { item: (typeof MENU_ITEMS)[number]; qty: number } =>
        Boolean(entry)
      );
  }, [selectedQty]);

  const preselectTotalXaf = useMemo(
    () =>
      selectedEntries.reduce(
        (sum, entry) => sum + entry.item.priceXaf * entry.qty,
        0
      ),
    [selectedEntries]
  );

  const currentSpace = useMemo(
    () => SEATING_SPACES.find((s) => s.id === seatingSpace) ?? SEATING_SPACES[0],
    [seatingSpace]
  );

  const estimatedTotalXaf =
    preselectTotalXaf > 0
      ? preselectTotalXaf
      : currentSpace.depositPerGuestXaf * guestCount;

  function adjustQty(id: string, delta: number) {
    setSelectedQty((prev) => {
      const next = Math.max(0, Math.min(20, (prev[id] ?? 0) + delta));
      if (next === 0) {
        const clone = { ...prev };
        delete clone[id];
        return clone;
      }
      return { ...prev, [id]: next };
    });
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const payload = {
        customer_name: customerName,
        customer_phone: customerPhone,
        customer_email: customerEmail,
        scheduled_date: scheduledDate,
        scheduled_time: scheduledTime,
        guest_count: guestCount,
        seating_space: seatingSpace,
        occasion,
        selected_items: selectedEntries.map(({ item, qty }) => ({
          id: item.id,
          quantity: qty,
        })),
        notes,
      };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        reference_code?: string;
        status?: string;
        total_xaf?: number;
        summary?: string;
        scheduled_date?: string;
        scheduled_time?: string;
        whatsapp_url?: string;
      };

      if (!res.ok || !json.ok || !json.reference_code) {
        setError(
          json.error ||
            "Impossible de confirmer la réservation. Vérifiez vos informations."
        );
        return;
      }

      setBookingResult({
        reference_code: json.reference_code,
        status: json.status || "pending",
        total_xaf: json.total_xaf || estimatedTotalXaf,
        summary: json.summary || "",
        scheduled_date: json.scheduled_date || scheduledDate,
        scheduled_time: json.scheduled_time || scheduledTime,
        whatsapp_url: json.whatsapp_url || "",
      });
    } catch {
      setError(
        "Erreur de connexion réseau. Veuillez réessayer dans quelques instants."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* SECTION 1: LA CARTE GASTRONOMIQUE */}
      <section
        id="carte"
        className="relative border-t border-[#D4AF37]/15 bg-[#13100F] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Feature Banner with /images/dining.jpg */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                La Carte Gastronomique
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#FAF7F2] sm:text-5xl">
                Saveurs de Haute Table &amp; Grands Crus
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/75 sm:text-base">
                Notre Chef compose une carte internationale exigeante où les
                produits nobles — Saint-Jacques, foie gras, bœuf maturé,
                gambas sauvages de Kribi et cacao grand cru du Cameroun —
                s&apos;accordent aux cuvées de notre cave climatisée.
              </p>
              <p className="mt-3 text-xs text-[#D4AF37]/90">
                Astuce : vous pouvez pré-sélectionner vos plats ou un Menu
                Dégustation ci-dessous pour préparer votre table à l&apos;avance.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 shadow-2xl shadow-black/60">
                <img
                  src="/images/dining.jpg"
                  alt="Dressage gastronomique et service de vin chez The Famous Restaurant & Lounge à Bastos"
                  className="h-72 w-full object-cover object-center sm:h-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0B]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                      Service du Midi &amp; du Soir
                    </p>
                    <p className="font-editorial text-lg text-[#FAF7F2]">
                      Accords Mets &amp; Vins par notre Sommelier
                    </p>
                  </div>
                  <span className="rounded-full border border-[#D4AF37]/50 bg-[#0E0C0B]/80 px-3 py-1 text-xs font-medium text-[#D4AF37]">
                    Bastos, Yaoundé
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Category Tabs */}
          <div className="mt-14 flex flex-wrap gap-2.5 border-b border-[#D4AF37]/15 pb-5">
            {MENU_CATEGORIES.map((category) => {
              const active = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-all sm:text-sm ${
                    active
                      ? "bg-[#D4AF37] text-[#0E0C0B] shadow-lg shadow-[#D4AF37]/20"
                      : "border border-[#D4AF37]/25 bg-[#1B1615] text-[#FAF7F2]/80 hover:border-[#D4AF37]/60 hover:text-[#FAF7F2]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {activeCategoryMeta && (
            <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <p className="text-sm text-[#FAF7F2]/70">
                {activeCategoryMeta.subtitle}
              </p>
              {selectedEntries.length > 0 && (
                <a
                  href="#reserver"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#7A1E2E]/35 px-4 py-1.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#7A1E2E]/55"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {selectedEntries.reduce((s, e) => s + e.qty, 0)} sélection(s) ·{" "}
                  {formatXaf(preselectTotalXaf)} → Réserver
                </a>
              )}
            </div>
          )}

          {/* Menu Cards Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleItems.map((item) => {
              const qty = selectedQty[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
                    qty > 0
                      ? "border-[#D4AF37]/70 bg-[#1E1716] shadow-lg shadow-[#D4AF37]/10"
                      : "border-[#D4AF37]/15 bg-[#181312] hover:border-[#D4AF37]/40"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-editorial text-xl font-semibold text-[#FAF7F2]">
                            {item.name}
                          </h3>
                          {item.badge && (
                            <span className="rounded-full bg-[#7A1E2E]/50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E6C96E]">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/70">
                          {item.description}
                        </p>
                      </div>
                      <p className="shrink-0 font-editorial text-lg font-semibold text-[#D4AF37]">
                        {formatXaf(item.priceXaf)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#D4AF37]/10 pt-4">
                    <div className="text-xs text-[#FAF7F2]/55">
                      {item.pairing ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Wine className="h-3.5 w-3.5 text-[#D4AF37]/80" />
                          Accord conseillé : {item.pairing}
                        </span>
                      ) : (
                        <span>Préparé minute par notre brigade</span>
                      )}
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => adjustQty(item.id, 1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 px-3.5 py-1.5 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0E0C0B]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Pré-sélectionner
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0E0C0B] px-2 py-1">
                        <button
                          type="button"
                          onClick={() => adjustQty(item.id, -1)}
                          aria-label={`Retirer ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#FAF7F2] hover:bg-[#D4AF37]/20"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-semibold text-[#D4AF37]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustQty(item.id, 1)}
                          aria-label={`Ajouter ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[#FAF7F2] hover:bg-[#D4AF37]/20"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: RÉSERVATION DE TABLE & TERRASSE VIP */}
      <section
        id="reserver"
        className="relative border-t border-[#D4AF37]/15 bg-[#0E0C0B] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
              <Calendar className="h-3.5 w-3.5" />
              Réservation en Ligne
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#FAF7F2] sm:text-5xl">
              Réservez Votre Table ou Terrasse VIP
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/72 sm:text-base">
              Choisissez votre espace privilégié — salle gastronomique, terrasse
              extérieure de Bastos, salon privé cave ou lounge cocktails. Vous
              recevrez immédiatement un code de suivi personnalisé{" "}
              <span className="font-semibold text-[#D4AF37]">
                TFY-2026-XXXX
              </span>
              .
            </p>
          </div>

          {bookingResult ? (
            <div className="mt-10 rounded-3xl border border-[#D4AF37]/50 bg-gradient-to-br from-[#1D1615] via-[#151110] to-[#261217] p-8 shadow-2xl sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Demande de Réservation Enregistrée
                  </div>
                  <h3 className="font-editorial mt-4 text-3xl font-semibold text-[#FAF7F2]">
                    Votre Table est Pré-Réservée
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-[#FAF7F2]/75">
                    Conservez votre référence unique ci-dessous pour suivre la
                    confirmation de notre Maître d&apos;Hôtel en temps réel dans
                    la section Suivi.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#0E0C0B]/85 px-6 py-5 text-center">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Code de Réservation
                  </p>
                  <p className="font-editorial mt-1 text-3xl font-semibold tracking-wider text-[#FAF7F2]">
                    {bookingResult.reference_code}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(bookingResult.reference_code)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 px-3.5 py-1 text-xs font-medium text-[#D4AF37] hover:bg-[#D4AF37]/10"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Code copié
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copier le code
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#D4AF37]/15 py-6 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
                    Date &amp; Service
                  </p>
                  <p className="mt-1 font-medium text-[#FAF7F2]">
                    {bookingResult.scheduled_date} à{" "}
                    {bookingResult.scheduled_time}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
                    Détails
                  </p>
                  <p className="mt-1 font-medium text-[#FAF7F2]">
                    {bookingResult.summary}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
                    Estimation
                  </p>
                  <p className="mt-1 font-semibold text-[#D4AF37]">
                    {formatXaf(bookingResult.total_xaf)}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                {bookingResult.whatsapp_url && (
                  <a
                    href={bookingResult.whatsapp_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E0C0B] hover:bg-[#E6C96E]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirmer sur WhatsApp
                  </a>
                )}
                <a
                  href="#suivi"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  Suivre ma Réservation
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setBookingResult(null);
                    setSelectedQty({});
                    setNotes("");
                  }}
                  className="text-xs font-medium text-[#FAF7F2]/65 underline underline-offset-4 hover:text-[#FAF7F2]"
                >
                  Effectuer une autre réservation
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Left 8 cols: Form inputs */}
              <div className="space-y-7 rounded-3xl border border-[#D4AF37]/20 bg-[#151110] p-6 sm:p-8 lg:col-span-8">
                {/* Seating Space Picker */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                    1. Choisissez votre Espace
                  </label>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SEATING_SPACES.map((space) => {
                      const active = seatingSpace === space.id;
                      return (
                        <button
                          key={space.id}
                          type="button"
                          onClick={() => setSeatingSpace(space.id)}
                          className={`rounded-2xl border p-4 text-left transition-all ${
                            active
                              ? "border-[#D4AF37] bg-[#7A1E2E]/25 shadow-md shadow-[#D4AF37]/10"
                              : "border-[#D4AF37]/15 bg-[#1B1615] hover:border-[#D4AF37]/45"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-editorial text-base font-semibold text-[#FAF7F2]">
                              {space.label}
                            </p>
                            {active && (
                              <span className="h-2.5 w-2.5 rounded-full bg-[#D4AF37]" />
                            )}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F2]/65">
                            {space.subtitle}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Date, Time, Guests, Occasion */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                    >
                      Date souhaitée *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                    >
                      Horaire de service *
                    </label>
                    <select
                      id="booking-time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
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
                      htmlFor="booking-guests"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                    >
                      Nombre de convives *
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
                      className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-occasion"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                    >
                      Occasion
                    </label>
                    <select
                      id="booking-occasion"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
                    >
                      {OCCASIONS.map((occ) => (
                        <option key={occ} value={occ}>
                          {occ}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      placeholder="Ex. M. Jean-Marc Essomba"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                    >
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      placeholder="+237 6 XX XX XX XX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                    >
                      E-mail (optionnel)
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      placeholder="nom@domaine.cm"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2]/80"
                  >
                    Préférences de table, allergies ou cuvée souhaitée
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    placeholder="Table en terrasse calme, champagne servi à l'arrivée, allergies alimentaires..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#D4AF37]/25 bg-[#0E0C0B] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#0E0C0B] shadow-xl shadow-[#D4AF37]/15 transition-all hover:bg-[#E6C96E] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enregistrement en cours...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Confirmer ma Demande de Table
                    </>
                  )}
                </button>
              </div>

              {/* Right 4 cols: Live Summary Card */}
              <aside className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#1C1514] to-[#120E0D] p-6 sm:p-7 lg:col-span-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Récapitulatif de Table
                  </p>
                  <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#FAF7F2]">
                    {currentSpace.label}
                  </h3>

                  <div className="mt-5 space-y-3 border-y border-[#D4AF37]/15 py-4 text-sm">
                    <div className="flex items-center justify-between text-[#FAF7F2]/80">
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-[#D4AF37]" />
                        Date
                      </span>
                      <span className="font-medium text-[#FAF7F2]">
                        {scheduledDate}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#FAF7F2]/80">
                      <span className="inline-flex items-center gap-2">
                        <Clock className="h-4 w-4 text-[#D4AF37]" />
                        Service
                      </span>
                      <span className="font-medium text-[#FAF7F2]">
                        {scheduledTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[#FAF7F2]/80">
                      <span className="inline-flex items-center gap-2">
                        <Users className="h-4 w-4 text-[#D4AF37]" />
                        Convives
                      </span>
                      <span className="font-medium text-[#FAF7F2]">
                        {guestCount} personne{guestCount > 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>

                  {selectedEntries.length > 0 ? (
                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                        Plats &amp; Cuvées Pré-sélectionnés
                      </p>
                      <ul className="mt-3 space-y-2 text-xs text-[#FAF7F2]/80">
                        {selectedEntries.map(({ item, qty }) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-2"
                          >
                            <span className="truncate">
                              {qty}× {item.name}
                            </span>
                            <span className="shrink-0 font-medium text-[#D4AF37]">
                              {formatXaf(item.priceXaf * qty)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p className="mt-5 text-xs leading-relaxed text-[#FAF7F2]/60">
                      Vous pourrez commander librement sur place à la carte ou
                      demander conseil à notre sommelier dès votre arrivée.
                    </p>
                  )}
                </div>

                <div className="mt-8 rounded-2xl border border-[#D4AF37]/25 bg-[#0E0C0B]/80 p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#FAF7F2]/70">
                      {preselectTotalXaf > 0
                        ? "Estimation sélection"
                        : "Estimation table"}
                    </span>
                    <span className="font-editorial text-xl font-semibold text-[#D4AF37]">
                      {formatXaf(estimatedTotalXaf)}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-[#FAF7F2]/55">
                    Aucun paiement en ligne requis. Le règlement s&apos;effectue
                    sur place par carte, espèces ou Mobile Money.
                  </p>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
