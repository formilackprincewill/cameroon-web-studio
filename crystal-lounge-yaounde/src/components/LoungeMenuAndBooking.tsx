"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Loader2,
  MessageCircle,
  Plus,
  Sparkles,
  Trash2,
  Users,
  Wine,
} from "lucide-react";
import {
  LOUNGE_MENU_ITEMS,
  LOUNGE_ZONES,
  MENU_CATEGORIES,
  formatXaf,
  getMenuItemById,
  getZoneById,
  type LoungeZoneId,
  type MenuCategoryId,
} from "@/lib/catalog";

interface BookingSuccess {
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
  "17:30",
  "18:30",
  "19:30",
  "20:30",
  "21:30",
  "22:30",
  "23:30",
  "00:30",
  "01:30",
];

const OCCASIONS = [
  "Soirée Lounge",
  "Table VIP & Bouteilles",
  "Anniversaire",
  "Afterwork Bastos",
  "Dîner & Grillades",
  "Célébration Privée",
];

function getDefaultDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function LoungeMenuAndBooking() {
  const [activeTab, setActiveTab] = useState<MenuCategoryId>("cocktails");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Form state
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [zoneId, setZoneId] = useState<LoungeZoneId>("carre_vip");
  const [guestCount, setGuestCount] = useState(4);
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("21:30");
  const [occasion, setOccasion] = useState("Table VIP & Bouteilles");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [bookingResult, setBookingResult] = useState<BookingSuccess | null>(
    null
  );

  const visibleItems = useMemo(
    () => LOUNGE_MENU_ITEMS.filter((item) => item.category === activeTab),
    [activeTab]
  );

  const activeCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeTab) ?? MENU_CATEGORIES[0],
    [activeTab]
  );

  const selectedItems = useMemo(
    () =>
      selectedIds
        .map((id) => getMenuItemById(id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [selectedIds]
  );

  const selectedZone = useMemo(() => getZoneById(zoneId), [zoneId]);

  const estimatedTotal = useMemo(() => {
    const itemsSum = selectedItems.reduce((acc, item) => acc + item.priceXaf, 0);
    if (itemsSum > 0) return itemsSum;
    return selectedZone?.minSpendXaf ?? 0;
  }, [selectedItems, selectedZone]);

  function toggleItemSelection(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleBookingSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          zone_id: zoneId,
          guest_count: guestCount,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          selected_item_ids: selectedIds,
          occasion,
          notes,
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setErrorMessage(
          payload.error ||
            "Impossible de confirmer la réservation. Vérifiez vos informations."
        );
        return;
      }

      setBookingResult(payload as BookingSuccess);
      setSelectedIds([]);
      setNotes("");
    } catch {
      setErrorMessage(
        "Erreur de connexion au serveur. Veuillez réessayer ou nous écrire sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="carte-vip" className="relative py-20 sm:py-24">
      <div className="crystal-glow-sapphire pointer-events-none absolute right-0 top-24 h-[460px] w-[460px] rounded-full blur-3xl opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Culinary / Grill Visual */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              Carte Lounge & Carrés VIP
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Cocktails, Grillades &{" "}
              <span className="text-[#D4AF37]">Packs Bouteilles</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#94A3B8]">
              Parcourez nos 4 univers gastronomiques et nocturnes. Cliquez sur vos
              cocktails, grillades ou packs bouteilles VIP pour les pré-sélectionner
              directement sur votre table avant votre arrivée au Carrefour Bastos.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#0F1526] shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
              <img
                src="/images/grill.jpg"
                alt="Grillades au charbon, tapas et cocktails signature au Crystal Lounge Bastos"
                className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B14] via-[#080B14]/35 to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] backdrop-blur-md">
                    <Flame className="h-3.5 w-3.5" />
                    Cuisine & Braise jusqu&apos;à 03h
                  </span>
                  <p className="font-display mt-2 text-lg font-bold text-white">
                    Grillades de Bastos & Service VIP
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Interactive Category Tabs */}
        <div className="mt-12 flex flex-wrap gap-2.5 border-b border-white/10 pb-5">
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveTab(category.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition sm:text-sm sm:normal-case sm:tracking-normal ${
                  isActive
                    ? "bg-gradient-to-r from-[#D4AF37] to-[#E6C55C] text-[#080B14] shadow-[0_0_25px_rgba(212,175,55,0.3)]"
                    : "border border-white/12 bg-white/[0.04] text-[#CBD5E1] hover:border-[#2563EB]/60 hover:bg-[#2563EB]/15 hover:text-white"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <p className="text-sm text-[#94A3B8]">{activeCategoryMeta.subtitle}</p>
          {selectedIds.length > 0 && (
            <a
              href="#reservation"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold text-[#D4AF37]"
            >
              <Crown className="h-3.5 w-3.5" />
              {selectedIds.length} choix pré-sélectionné(s) · Aller à la réservation
            </a>
          )}
        </div>

        {/* Menu Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`crystal-surface flex flex-col justify-between rounded-2xl p-6 transition duration-300 ${
                  isSelected
                    ? "border-[#D4AF37] ring-1 ring-[#D4AF37]/50"
                    : "hover:border-white/25"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.tag && (
                        <span className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                          {item.tag}
                        </span>
                      )}
                      {item.serves && (
                        <span className="rounded-full border border-[#2563EB]/35 bg-[#2563EB]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#93C5FD]">
                          {item.serves}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display mt-3.5 text-lg font-bold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-[#64748B]">
                      Tarif
                    </span>
                    <span className="font-display text-lg font-bold text-[#D4AF37]">
                      {formatXaf(item.priceXaf)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleItemSelection(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                      isSelected
                        ? "bg-[#D4AF37] text-[#080B14]"
                        : "border border-white/15 bg-white/5 text-white hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/15 hover:text-[#D4AF37]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Sélectionné
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Ajouter à ma table
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Online VIP Table & Lounge Reservation Form */}
        <div
          id="reservation"
          className="mt-20 scroll-mt-24 overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#0F162B] via-[#0B1020] to-[#090D18] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-10"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info & Live Pre-selection Summary */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/40 bg-[#2563EB]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#93C5FD]">
                <Wine className="h-3.5 w-3.5" />
                Réservation En Ligne Instantanée
              </span>
              <h3 className="font-display mt-4 text-3xl font-bold text-white">
                Réservez Votre Table VIP
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Bloquez votre carré VIP, terrasse chicha ou table lounge au
                Carrefour Bastos. Vous recevez immédiatement un code de suivi{" "}
                <span className="font-mono font-semibold text-[#D4AF37]">
                  CRL-2026-XXXX
                </span>{" "}
                enregistré auprès de notre équipe d&apos;accueil.
              </p>

              {/* Selected items box */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#080B14]/75 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                    Votre Pré-sélection ({selectedItems.length})
                  </p>
                  {selectedItems.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedIds([])}
                      className="text-xs text-[#94A3B8] transition hover:text-red-400"
                    >
                      Tout effacer
                    </button>
                  )}
                </div>

                {selectedItems.length === 0 ? (
                  <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
                    Aucun pack ou plat pré-sélectionné pour l&apos;instant. Vous
                    pouvez réserver une table librement ou cliquer sur « Ajouter à
                    ma table » dans la carte ci-dessus.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2.5">
                    {selectedItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="text-[#E2E8F0]">{item.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#D4AF37]">
                            {formatXaf(item.priceXaf)}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleItemSelection(item.id)}
                            aria-label={`Retirer ${item.name}`}
                            className="text-[#64748B] hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-[#94A3B8]">
                    {selectedItems.length > 0
                      ? "Estimation pré-sélection"
                      : "Minimum conso indicatif"}
                  </span>
                  <span className="font-display text-lg font-bold text-white">
                    {estimatedTotal > 0 ? formatXaf(estimatedTotal) : "Sur carte"}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Form or Confirmation Card */}
            <div className="lg:col-span-7">
              {bookingResult ? (
                <div className="rounded-2xl border border-[#D4AF37]/50 bg-[#080B14]/90 p-6 sm:p-8">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <CheckCircle2 className="h-7 w-7" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em]">
                      Réservation Enregistrée
                    </span>
                  </div>

                  <h4 className="font-display mt-3 text-2xl font-bold text-white">
                    Votre table est en attente de confirmation !
                  </h4>
                  <p className="mt-2 text-sm text-[#94A3B8]">
                    Conservez votre code de suivi pour consulter le statut en direct
                    dans la section Suivi ci-dessous.
                  </p>

                  <div className="mt-6 rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 p-5">
                    <span className="block text-[11px] uppercase tracking-[0.25em] text-[#D4AF37]">
                      Code de Réservation
                    </span>
                    <p className="font-display mt-1 text-3xl font-extrabold tracking-wider text-white">
                      {bookingResult.reference_code}
                    </p>
                    <p className="mt-2 text-xs text-[#CBD5E1]">
                      {bookingResult.summary}
                    </p>
                    <p className="mt-1 text-xs text-[#94A3B8]">
                      Date : {bookingResult.scheduled_date} à{" "}
                      {bookingResult.scheduled_time}
                      {bookingResult.total_xaf > 0
                        ? ` · Estimation : ${formatXaf(bookingResult.total_xaf)}`
                        : ""}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={bookingResult.whatsapp_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#080B14] transition hover:bg-emerald-400"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Envoyer sur WhatsApp VIP
                    </a>
                    <button
                      type="button"
                      onClick={() => setBookingResult(null)}
                      className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleBookingSubmit}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Jean-Paul Mvondo"
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+237 6XX XX XX XX"
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Espace souhaité *
                    </label>
                    <select
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value as LoungeZoneId)}
                      className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white outline-none transition focus:border-[#D4AF37]"
                    >
                      {LOUNGE_ZONES.map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Nombre de convives *
                    </label>
                    <div className="relative">
                      <Users className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-[#64748B]" />
                      <input
                        type="number"
                        min={1}
                        max={80}
                        required
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 py-3 pr-4 pl-10 text-sm text-white outline-none transition focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Date de la soirée *
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-[#64748B]" />
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 py-3 pr-4 pl-10 text-sm text-white outline-none transition focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Heure d&apos;arrivée *
                    </label>
                    <div className="relative">
                      <Clock className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-[#64748B]" />
                      <select
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#080B14] py-3 pr-4 pl-10 text-sm text-white outline-none transition focus:border-[#D4AF37]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Occasion
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#080B14] px-4 py-3 text-sm text-white outline-none transition focus:border-[#D4AF37]"
                    >
                      {OCCASIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      E-mail (optionnel)
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="nom@exemple.cm"
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold text-[#CBD5E1]">
                      Préférences particulières (bouteille, chicha, gâteau, DJ...)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex. Anniversaire de Clarisse, table proche de la cabine DJ, chicha Love 66 prête à 22h..."
                      className="w-full rounded-xl border border-white/15 bg-[#080B14]/80 px-4 py-3 text-sm text-white placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]"
                    />
                  </div>

                  {errorMessage && (
                    <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200 sm:col-span-2">
                      {errorMessage}
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8CA64] to-[#C89F2B] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#080B14] shadow-[0_0_30px_rgba(212,175,55,0.3)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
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
