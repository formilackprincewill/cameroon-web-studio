"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  UtensilsCrossed,
  ShoppingBag,
  Calendar,
  Clock,
  Users,
  MapPin,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  AlertCircle,
  Flame,
} from "lucide-react";
import {
  MENU_ITEMS,
  SEATING_ZONES,
  formatXaf,
  getMenuItemById,
} from "@/lib/catalog";

interface BookingSectionProps {
  mode: "reservation" | "order";
  onModeChange: (mode: "reservation" | "order") => void;
  cart: Record<string, number>;
  onAddItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

interface BookingResult {
  reference_code: string;
  record_kind: "reservation" | "order";
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

export default function BookingSection({
  mode,
  onModeChange,
  cart,
  onAddItem,
  onRemoveItem,
  onClearCart,
}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState("2026-12-28");
  const [scheduledTime, setScheduledTime] = useState("19:30");
  const [guestCount, setGuestCount] = useState(4);
  const [seatingZone, setSeatingZone] = useState<"terrasse" | "lounge" | "vip">(
    "terrasse"
  );
  const [pickupMode, setPickupMode] = useState<
    "emporter" | "livraison_bonamoussadi"
  >("emporter");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BookingResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setScheduledDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const cartLines = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, quantity]) => {
      const item = getMenuItemById(id);
      return item ? { item, quantity } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const cartTotal = cartLines.reduce(
    (sum, line) => sum + line.item.priceXaf * line.quantity,
    0
  );

  const quickTakeawaySuggestions = MENU_ITEMS.filter((i) =>
    [
      "bar-braise-royal",
      "carpe-braisee-bonamoussadi",
      "demi-poulet-braise-fume",
      "plateau-chill-duo",
    ].includes(i.id)
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (mode === "order" && cartLines.length === 0) {
      setError(
        "Ajoutez au moins un plat ou une boisson de la carte avant de valider votre commande à emporter."
      );
      return;
    }

    setSubmitting(true);

    try {
      const payload =
        mode === "reservation"
          ? {
              record_kind: "reservation" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              guest_count: Number(guestCount),
              seating_zone: seatingZone,
              items: cartLines.map((l) => ({
                id: l.item.id,
                quantity: l.quantity,
              })),
              notes,
            }
          : {
              record_kind: "order" as const,
              customer_name: customerName,
              customer_phone: customerPhone,
              customer_email: customerEmail,
              scheduled_date: scheduledDate,
              scheduled_time: scheduledTime,
              pickup_mode: pickupMode,
              delivery_address: deliveryAddress,
              items: cartLines.map((l) => ({
                id: l.item.id,
                quantity: l.quantity,
              })),
              notes,
            };

      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            "Impossible de valider votre demande. Vérifiez vos champs."
        );
      } else {
        setResult(data);
        onClearCart();
      }
    } catch {
      setError("Erreur de connexion. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <section
      id="reserver"
      className="relative bg-[#111111] py-20 text-[#FAF9F6] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EA580C]/40 bg-[#EA580C]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
            <Flame className="h-3.5 w-3.5" />
            Réservation &amp; Grill à Emporter
          </div>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#FAF9F6] sm:text-5xl">
            Réservez votre table ou lancez vos braises.
          </h2>
          <p className="mt-3 text-base text-[#FAF9F6]/70">
            Confirmation immédiate avec code de suivi{" "}
            <span className="font-mono text-[#EAB308]">CGD-2026-XXXX</span>{" "}
            enregistré en temps réel auprès de notre équipe à Bonamoussadi.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="mt-8 inline-flex rounded-2xl border border-white/10 bg-[#1A1816] p-1.5">
          <button
            type="button"
            onClick={() => {
              onModeChange("reservation");
              setResult(null);
              setError(null);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
              mode === "reservation"
                ? "bg-[#EA580C] text-white shadow-lg"
                : "text-[#FAF9F6]/70 hover:text-[#FAF9F6]"
            }`}
          >
            <UtensilsCrossed className="h-4 w-4" />
            Réserver une Table
          </button>
          <button
            type="button"
            onClick={() => {
              onModeChange("order");
              setResult(null);
              setError(null);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
              mode === "order"
                ? "bg-[#EA580C] text-white shadow-lg"
                : "text-[#FAF9F6]/70 hover:text-[#FAF9F6]"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            Grillades à Emporter
            {cartLines.length > 0 && (
              <span className="ml-1 rounded-full bg-black/30 px-2 py-0.5 text-xs">
                {cartLines.reduce((s, l) => s + l.quantity, 0)}
              </span>
            )}
          </button>
        </div>

        {/* Confirmation Result View */}
        {result ? (
          <div className="mt-10 rounded-3xl border border-emerald-500/35 bg-gradient-to-br from-[#181614] to-[#111111] p-6 shadow-2xl sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                    Demande enregistrée avec succès
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-extrabold text-[#FAF9F6] sm:text-3xl">
                    {result.record_kind === "reservation"
                      ? "Votre table est réservée !"
                      : "Votre commande est transmise au grill !"}
                  </h3>
                  <p className="mt-1 text-sm text-[#FAF9F6]/70">
                    Conservez votre code ci-dessous pour suivre l&apos;avancement
                    en direct.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[#EAB308]/40 bg-[#EAB308]/10 px-5 py-4">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#EAB308]">
                    Code de Suivi
                  </span>
                  <span className="font-mono text-2xl font-extrabold tracking-wider text-[#FAF9F6]">
                    {result.reference_code}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCode(result.reference_code)}
                  className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#FAF9F6] transition hover:bg-[#EA580C]"
                  title="Copier le code"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-4 rounded-2xl border border-white/10 bg-black/35 p-5 sm:grid-cols-3">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#FAF9F6]/50">
                  Date &amp; Heure
                </span>
                <p className="mt-1 font-semibold text-[#FAF9F6]">
                  {result.scheduled_date} à {result.scheduled_time}
                </p>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#FAF9F6]/50">
                  Détails
                </span>
                <p className="mt-1 text-sm text-[#FAF9F6]/90">
                  {result.summary}
                </p>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#FAF9F6]/50">
                  Total estimé
                </span>
                <p className="font-display mt-1 text-lg font-bold text-[#EAB308]">
                  {result.total_xaf > 0
                    ? formatXaf(result.total_xaf)
                    : "À la carte sur place"}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={result.whatsapp_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                Confirmer sur WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setResult(null)}
                className="rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-[#FAF9F6]/85 transition hover:border-white/40"
              >
                Faire une autre demande
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Form Column */}
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/10 bg-[#171513] p-6 sm:p-8 lg:col-span-7"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ex. Patrick Mbarga"
                    className="w-full rounded-xl border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+237 6XX XX XX XX"
                    className="w-full rounded-xl border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                    <Calendar className="h-3.5 w-3.5 text-[#EAB308]" />
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF9F6] focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                    <Clock className="h-3.5 w-3.5 text-[#EAB308]" />
                    Heure *
                  </label>
                  <select
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF9F6] focus:border-[#EA580C] focus:outline-none"
                  >
                    {[
                      "12:30",
                      "13:30",
                      "17:30",
                      "18:30",
                      "19:30",
                      "20:30",
                      "21:30",
                      "22:30",
                    ].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                    E-mail (optionnel)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="vous@exemple.cm"
                    className="w-full rounded-xl border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
                  />
                </div>
              </div>

              {mode === "reservation" ? (
                <div className="mt-6 space-y-5">
                  <div>
                    <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                      <Users className="h-3.5 w-3.5 text-[#EAB308]" />
                      Nombre de convives :{" "}
                      <span className="text-[#EA580C]">{guestCount} pers.</span>
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full accent-[#EA580C]"
                    />
                    <div className="mt-1 flex justify-between text-[11px] text-[#FAF9F6]/45">
                      <span>1 pers.</span>
                      <span>10 pers.</span>
                      <span>20 pers. (ou plus via Groupes)</span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                      Choix de l&apos;ambiance
                    </label>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {SEATING_ZONES.map((zone) => {
                        const active = seatingZone === zone.id;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => setSeatingZone(zone.id)}
                            className={`rounded-2xl border p-3.5 text-left transition ${
                              active
                                ? "border-[#EA580C] bg-[#EA580C]/15 text-[#FAF9F6]"
                                : "border-white/10 bg-[#111111] text-[#FAF9F6]/70 hover:border-white/25"
                            }`}
                          >
                            <span className="block text-sm font-bold">
                              {zone.label}
                            </span>
                            <span className="mt-1 block text-xs text-[#FAF9F6]/55">
                              {zone.description}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                      Mode de récupération
                    </label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setPickupMode("emporter")}
                        className={`rounded-2xl border p-4 text-left transition ${
                          pickupMode === "emporter"
                            ? "border-[#EA580C] bg-[#EA580C]/15"
                            : "border-white/10 bg-[#111111] hover:border-white/25"
                        }`}
                      >
                        <span className="block text-sm font-bold text-[#FAF9F6]">
                          Retrait sur place (Bonamoussadi)
                        </span>
                        <span className="mt-1 block text-xs text-[#FAF9F6]/60">
                          Prêt chaud sorti des braises à l&apos;heure choisie
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPickupMode("livraison_bonamoussadi")}
                        className={`rounded-2xl border p-4 text-left transition ${
                          pickupMode === "livraison_bonamoussadi"
                            ? "border-[#EA580C] bg-[#EA580C]/15"
                            : "border-white/10 bg-[#111111] hover:border-white/25"
                        }`}
                      >
                        <span className="block text-sm font-bold text-[#FAF9F6]">
                          Livraison Bonamoussadi &amp; Douala
                        </span>
                        <span className="mt-1 block text-xs text-[#FAF9F6]/60">
                          Bonamoussadi, Kotto, Maképé, Logpom, Akwa
                        </span>
                      </button>
                    </div>
                  </div>

                  {pickupMode === "livraison_bonamoussadi" && (
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                        <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
                        Quartier &amp; repère de livraison
                      </label>
                      <input
                        type="text"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Ex. Bonamoussadi, Carrefour Maçon, entrée immeuble..."
                        className="w-full rounded-xl border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              )}

              <div className="mt-5">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/70">
                  Précisions (cuisson, piment, occasion spéciale...)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex. Poisson bien grillé, piment à part, table proche de la musique..."
                  className="w-full rounded-xl border border-white/15 bg-[#111111] px-4 py-3 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/35 focus:border-[#EA580C] focus:outline-none"
                />
              </div>

              {error && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-500/35 bg-red-500/10 p-4 text-sm text-red-200">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <p>{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#EA580C] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C2410C] disabled:opacity-60 ember-glow"
              >
                <Flame className="h-4 w-4" />
                {submitting
                  ? "Enregistrement en cours..."
                  : mode === "reservation"
                    ? "Confirmer ma réservation de table"
                    : "Valider ma commande grillades"}
              </button>
            </form>

            {/* Cart / Selection Sidebar */}
            <aside className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#171513] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#FAF9F6]">
                      {mode === "reservation"
                        ? "Pré-commande (optionnel)"
                        : "Votre panier grillades"}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#FAF9F6]/60">
                      {mode === "reservation"
                        ? "Gagnez du temps : vos poissons seront sur les braises à votre arrivée."
                        : "Sélectionnez vos grillades, burgers ou cocktails."}
                    </p>
                  </div>
                  {cartLines.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FAF9F6]/50 transition hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Vider
                    </button>
                  )}
                </div>

                {cartLines.length === 0 ? (
                  <div className="mt-6">
                    <p className="text-sm text-[#FAF9F6]/60">
                      Aucun article sélectionné pour le moment. Ajoutez
                      rapidement un incontournable :
                    </p>
                    <div className="mt-4 space-y-2.5">
                      {quickTakeawaySuggestions.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#111111] p-3.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#FAF9F6]">
                              {item.name}
                            </p>
                            <p className="text-xs font-bold text-[#EAB308]">
                              {formatXaf(item.priceXaf)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onAddItem(item.id)}
                            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-[#FAF9F6] transition hover:bg-[#EA580C]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Ajouter
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 space-y-3">
                    {cartLines.map(({ item, quantity }) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#111111] p-3.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#FAF9F6]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#FAF9F6]/60">
                            {formatXaf(item.priceXaf)} × {quantity} ={" "}
                            <span className="font-bold text-[#EAB308]">
                              {formatXaf(item.priceXaf * quantity)}
                            </span>
                          </p>
                        </div>
                        <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/5 p-1">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#EA580C]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[1.25rem] text-center text-xs font-bold">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAddItem(item.id)}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EA580C] text-white hover:bg-[#C2410C]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#FAF9F6]/70">
                    Total estimé
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#EAB308]">
                    {cartTotal > 0 ? formatXaf(cartTotal) : "0 FCFA"}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#FAF9F6]/50">
                  Paiement sur place (Espèces, Orange Money, MTN MoMo ou Carte).
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
