"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  Loader2,
  MessageCircle,
  Sparkles,
  Users,
  UtensilsCrossed,
  Wine,
  AlertCircle,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_EXPERIENCES,
  OCCASION_OPTIONS,
  ROOFTOP_ZONES,
  formatXaf,
  type MenuCategory,
  type MenuExperience,
} from "@/lib/catalog";

interface BookingReceipt {
  reference_code: string;
  status: string;
  total_xaf: number;
  summary: string;
  zone_label: string;
  guest_count: number;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultDate(): string {
  const now = new Date();
  return now.toISOString().slice(0, 10);
}

export function MenuAndBooking() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "table-rooftop-vip",
  ]);
  const [zoneId, setZoneId] = useState<string>("terrasse_vip");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("19:30");
  const [guestCount, setGuestCount] = useState(4);
  const [occasion, setOccasion] = useState<string>(OCCASION_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return MENU_EXPERIENCES;
    return MENU_EXPERIENCES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedExperiences = useMemo(
    () => MENU_EXPERIENCES.filter((item) => selectedIds.includes(item.id)),
    [selectedIds]
  );

  const selectedZone = useMemo(
    () => ROOFTOP_ZONES.find((z) => z.id === zoneId) ?? ROOFTOP_ZONES[0],
    [zoneId]
  );

  const estimatedTotal = useMemo(() => {
    const sum = selectedExperiences.reduce((acc, item) => acc + item.priceXaf, 0);
    return sum > 0 ? sum : selectedZone.minSpendXaf;
  }, [selectedExperiences, selectedZone]);

  function toggleExperience(item: MenuExperience) {
    setReceipt(null);
    setSelectedIds((prev) => {
      const exists = prev.includes(item.id);
      if (exists) {
        return prev.filter((id) => id !== item.id);
      }
      if (prev.length === 0 || item.category === "vip") {
        setZoneId(item.defaultZoneId);
      }
      return [...prev, item.id];
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          zone_id: zoneId,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          guest_count: guestCount,
          occasion,
          selected_item_ids: selectedIds,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error ||
            "Impossible de finaliser la réservation. Vérifiez vos informations."
        );
        return;
      }

      setReceipt(payload);
      setCopied(false);
    } catch {
      setError(
        "Erreur réseau lors de l'enregistrement. Veuillez réessayer ou nous contacter sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function copyReference(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="carte-vip" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro + Grillades Showcase */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#E5A93B]">
              <Flame className="h-3.5 w-3.5 text-[#C2410C]" />
              Carte Rooftop &amp; Tables VIP
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.08] tracking-tight text-[#F9F6F0] sm:text-5xl">
              Grillades au feu de bois, cocktails dorés &amp; carrés panoramiques
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F9F6F0]/75 sm:text-base">
              Sélectionnez vos formules VIP, dîners rooftop ou grillades
              signature ci-dessous : votre choix est automatiquement ajouté à
              votre demande de réservation avec estimation transparente en FCFA.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs text-[#F9F6F0]/80">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A93B]/25 bg-[#151A24] px-3.5 py-1.5">
                <UtensilsCrossed className="h-3.5 w-3.5 text-[#E5A93B]" />
                Cuisine Afro-Fusion &amp; Braisés
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A93B]/25 bg-[#151A24] px-3.5 py-1.5">
                <Wine className="h-3.5 w-3.5 text-[#E5A93B]" />
                Cave à Vins &amp; Champagnes
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5A93B]/25 bg-[#151A24] shadow-2xl">
              <img
                src="/images/grill.jpg"
                alt="Grillades afro-fusion et brochettes du chef au Circle Club Bastos"
                className="h-72 w-full object-cover sm:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/35 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5A93B]">
                    Signature du Chef · Bastos
                  </p>
                  <p className="font-display mt-1 text-2xl font-semibold text-[#F9F6F0]">
                    Brochettes, Poisson Braisé &amp; Tapas
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[#E5A93B]/45 bg-[#0A0D14]/85 px-3.5 py-1.5 text-xs font-bold text-[#E5A93B] backdrop-blur">
                  Dès 7 000 FCFA
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-b border-[#F9F6F0]/10 pb-5">
          <div className="flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    isActive
                      ? "bg-[#E5A93B] text-[#0A0D14] shadow-lg shadow-[#E5A93B]/20"
                      : "border border-[#F9F6F0]/15 bg-[#151A24]/80 text-[#F9F6F0]/80 hover:border-[#E5A93B]/45 hover:text-[#F9F6F0]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#F9F6F0]/55">
            Cliquez sur une formule pour l&apos;ajouter à votre table
          </p>
        </div>

        {/* Main 12-Col Grid: Filterable Cards + Sticky Reservation Form */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Experience Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {filteredItems.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleExperience(item)}
                  className={`velvet-card velvet-card-hover group relative flex h-full flex-col justify-between rounded-2xl p-5 text-left transition ${
                    isSelected
                      ? "!border-[#E5A93B] ring-1 ring-[#E5A93B]/60"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center rounded-full border border-[#E5A93B]/25 bg-[#E5A93B]/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#E5A93B]">
                        {item.categoryLabel}
                      </span>
                      {item.badge && (
                        <span className="rounded-full bg-[#C2410C]/25 px-2.5 py-0.5 text-[11px] font-semibold text-orange-200">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-3.5 text-2xl font-semibold leading-snug text-[#F9F6F0] group-hover:text-[#E5A93B] transition-colors">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#F9F6F0]/70 sm:text-sm">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#F9F6F0]/10 pt-3.5">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs text-[#F9F6F0]/75"
                        >
                          <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-[#E5A93B]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F9F6F0]/10 pt-4">
                    <div>
                      <p className="text-[11px] text-[#F9F6F0]/50">
                        {item.guestsLabel}
                      </p>
                      <p className="text-lg font-bold text-[#E5A93B]">
                        {formatXaf(item.priceXaf)}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        isSelected
                          ? "bg-[#E5A93B] text-[#0A0D14]"
                          : "border border-[#E5A93B]/35 bg-[#0A0D14]/60 text-[#F9F6F0]"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Sélectionné
                        </>
                      ) : (
                        "Choisir"
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: VIP Table Reservation Form */}
          <div id="reserver" className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="velvet-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-[#F9F6F0]/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E5A93B]">
                    Conciergerie Rooftop
                  </p>
                  <h3 className="font-display mt-1 text-3xl font-semibold text-[#F9F6F0]">
                    Réserver votre Table
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-wider text-[#F9F6F0]/50">
                    Estimation
                  </p>
                  <p className="text-lg font-bold text-[#E5A93B]">
                    {formatXaf(estimatedTotal)}
                  </p>
                </div>
              </div>

              {/* Selected Pills */}
              <div className="mt-4 rounded-xl border border-[#F9F6F0]/10 bg-[#0A0D14]/75 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F9F6F0]/55">
                  Pré-sélection ({selectedExperiences.length})
                </p>
                {selectedExperiences.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedExperiences.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleExperience(item)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E5A93B]/35 bg-[#E5A93B]/15 px-2.5 py-1 text-xs font-medium text-[#F9F6F0] hover:bg-[#E5A93B]/25"
                        title="Cliquer pour retirer"
                      >
                        <span className="max-w-[200px] truncate">
                          {item.name}
                        </span>
                        <span className="text-[#E5A93B]">×</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="mt-1.5 text-xs text-[#F9F6F0]/55">
                    Aucune formule pré-sélectionnée (minimum espace appliqué :{" "}
                    {formatXaf(selectedZone.minSpendXaf)}).
                  </p>
                )}
              </div>

              {receipt ? (
                <div className="mt-5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <p className="text-sm font-semibold text-emerald-200">
                        Demande de table enregistrée !
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#F9F6F0]/80">
                        Conservez votre référence Circle Club Bastos pour suivre
                        la confirmation en direct.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-lg border border-[#E5A93B]/35 bg-[#0A0D14] px-4 py-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#F9F6F0]/50">
                        Code de réservation
                      </p>
                      <p className="font-mono text-lg font-bold tracking-wider text-[#E5A93B]">
                        {receipt.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void copyReference(receipt.reference_code)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#F9F6F0]/15 bg-[#151A24] px-3 py-1.5 text-xs font-semibold text-[#F9F6F0] hover:border-[#E5A93B]/50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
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

                  <div className="mt-4 space-y-1.5 text-xs text-[#F9F6F0]/80">
                    <p>
                      <span className="text-[#F9F6F0]/50">Espace :</span>{" "}
                      {receipt.zone_label} ({receipt.guest_count} pers.)
                    </p>
                    <p>
                      <span className="text-[#F9F6F0]/50">Date &amp; Heure :</span>{" "}
                      {receipt.scheduled_date} à {receipt.scheduled_time}
                    </p>
                    <p>
                      <span className="text-[#F9F6F0]/50">Estimation :</span>{" "}
                      <span className="font-semibold text-[#E5A93B]">
                        {formatXaf(receipt.total_xaf)}
                      </span>
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-[#0A0D14] transition hover:bg-emerald-400"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirmer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="w-full rounded-xl border border-[#F9F6F0]/15 py-2.5 text-xs font-semibold text-[#F9F6F0]/75 transition hover:border-[#E5A93B]/40 hover:text-[#F9F6F0]"
                    >
                      Faire une autre réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                      Espace Rooftop *
                    </label>
                    <select
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                      className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] focus:border-[#E5A93B] focus:outline-none"
                    >
                      {ROOFTOP_ZONES.map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.label} ({zone.capacityLabel})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F9F6F0]/75">
                        <Calendar className="h-3.5 w-3.5 text-[#E5A93B]" />
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#F9F6F0] focus:border-[#E5A93B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F9F6F0]/75">
                        <Clock className="h-3.5 w-3.5 text-[#E5A93B]" />
                        Heure *
                      </label>
                      <select
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#F9F6F0] focus:border-[#E5A93B] focus:outline-none"
                      >
                        {[
                          "14:30",
                          "16:00",
                          "17:00",
                          "18:00",
                          "19:00",
                          "19:30",
                          "20:00",
                          "21:00",
                          "22:00",
                          "23:00",
                        ].map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#F9F6F0]/75">
                        <Users className="h-3.5 w-3.5 text-[#E5A93B]" />
                        Convives *
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        required
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] focus:border-[#E5A93B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                        Occasion
                      </label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#F9F6F0] focus:border-[#E5A93B] focus:outline-none"
                      >
                        {OCCASION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex. Jean-Paul Mvondo"
                      className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] placeholder:text-[#F9F6F0]/35 focus:border-[#E5A93B] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] placeholder:text-[#F9F6F0]/35 focus:border-[#E5A93B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                        Email (optionnel)
                      </label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="vous@exemple.com"
                        className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] placeholder:text-[#F9F6F0]/35 focus:border-[#E5A93B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F9F6F0]/75">
                      Préférences particulières (optionnel)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex. Table vue panoramique, anniversaire avec bougies, bouteille spécifique..."
                      className="w-full rounded-xl border border-[#F9F6F0]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#F9F6F0] placeholder:text-[#F9F6F0]/35 focus:border-[#E5A93B] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <p>{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E5A93B] px-5 py-3.5 text-sm font-bold text-[#0A0D14] shadow-lg shadow-[#E5A93B]/20 transition hover:bg-[#eeb955] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Validation en cours...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Confirmer la Réservation Rooftop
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
