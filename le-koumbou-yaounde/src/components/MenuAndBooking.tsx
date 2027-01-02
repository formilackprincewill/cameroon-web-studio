"use client";

import { useMemo, useState } from "react";
import {
  CalendarDays,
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
} from "lucide-react";
import {
  DINING_ZONES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  TIME_SLOTS,
  formatXaf,
} from "@/lib/catalog";

interface BookingReceipt {
  reference_code: string;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getTodayIso(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

export default function MenuAndBooking() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Tous");
  const [selectedItemId, setSelectedItemId] = useState<string>(
    "table-bambou-plateau-4"
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [seatingZone, setSeatingZone] = useState<string>("allee-bambou");
  const [guestCount, setGuestCount] = useState<number>(4);
  const [scheduledDate, setScheduledDate] = useState<string>(getTodayIso);
  const [scheduledTime, setScheduledTime] = useState<string>("19:00");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Tous") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedItem = useMemo(
    () => MENU_ITEMS.find((item) => item.id === selectedItemId) ?? null,
    [selectedItemId]
  );

  const estimatedTotal = selectedItem ? selectedItem.priceXaf * quantity : 0;

  function handleSelectDish(item: MenuItem) {
    setSelectedItemId(item.id);
    setQuantity(1);
    setGuestCount(item.defaultGuests);
    setReceipt(null);
    setErrorMsg(null);
    const formEl = document.getElementById("reserver");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          guest_count: guestCount,
          seating_zone: seatingZone,
          selected_item_id: selectedItemId,
          quantity,
          notes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible de valider votre réservation. Vérifiez vos champs."
        );
        return;
      }

      setReceipt({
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
        "Erreur réseau lors de l'envoi. Veuillez réessayer ou nous contacter sur WhatsApp."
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
      // Clipboard may be unavailable in some contexts
    }
  }

  return (
    <section
      id="carte"
      className="relative border-t border-[#FAF7F2]/10 bg-[#131712] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Editorial Grill Showcase */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/35 bg-[#D97706]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#EAB308]">
              <Flame className="h-3.5 w-3.5" />
              Carte & Grillades au Feu de Bois
            </div>
            <h2 className="font-display mt-4 text-4xl font-semibold leading-tight text-[#FAF7F2] sm:text-5xl">
              Saveurs du Cameroun &amp; Braise Vive d&apos;Odza
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#FAF7F2]/75">
              Chaque jour dès 12h00, nos braises s&apos;allument sous
              l&apos;Allée en Bambou : bars entiers marinés aux épices locales,
              Poulet DG mijoté, Ndolé Royal et plateaux conviviaux à partager.
              Cliquez sur un plat ou un plateau pour pré-remplir votre
              réservation.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-3xl border border-[#FAF7F2]/12 bg-[#1F241D] shadow-2xl shadow-black/40">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/images/grill.jpg"
                  alt="Grillades au feu de bois et spécialités camerounaises chez Le Koumbou à Odza"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#131712] via-[#131712]/25 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EAB308]">
                    Service Continu · 11h00 – 00h30
                  </span>
                  <p className="font-display mt-1 text-2xl font-semibold text-[#FAF7F2]">
                    Grillades au Feu de Bois dès 12h00
                  </p>
                </div>
                <span className="rounded-full border border-[#EAB308]/40 bg-[#131712]/80 px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] backdrop-blur-md">
                  Sur place ou à emporter
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center gap-2.5">
          {MENU_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                  active
                    ? "bg-gradient-to-r from-[#D97706] to-[#EAB308] text-[#131712] shadow-lg shadow-[#D97706]/25"
                    : "border border-[#FAF7F2]/15 bg-[#1F241D] text-[#FAF7F2]/80 hover:border-[#D97706]/50 hover:text-[#FAF7F2]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const isSelected = selectedItemId === item.id;
            return (
              <article
                key={item.id}
                onClick={() => handleSelectDish(item)}
                className={`group flex cursor-pointer flex-col justify-between rounded-3xl border p-6 transition-all duration-300 ${
                  isSelected
                    ? "border-[#EAB308] bg-[#1F241D] shadow-xl shadow-[#D97706]/15"
                    : "border-[#FAF7F2]/10 bg-[#1F241D]/70 hover:-translate-y-1 hover:border-[#D97706]/50 hover:bg-[#1F241D]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D97706]/35 bg-[#D97706]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#EAB308]">
                      <Sparkles className="h-3 w-3" />
                      {item.badge}
                    </span>
                    <span className="text-xs font-medium text-[#FAF7F2]/60">
                      {item.servings}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-semibold leading-snug text-[#FAF7F2] group-hover:text-[#EAB308] transition-colors">
                    {item.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#FAF7F2]/70">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-full bg-[#131712]/80 px-2.5 py-1 text-[11px] text-[#FAF7F2]/75"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#FAF7F2]/10 pt-4">
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[#FAF7F2]/50">
                      Tarif
                    </span>
                    <span className="text-lg font-bold text-[#EAB308]">
                      {formatXaf(item.priceXaf)}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-[#EAB308] text-[#131712]"
                        : "border border-[#FAF7F2]/20 bg-[#131712] text-[#FAF7F2] group-hover:border-[#EAB308] group-hover:text-[#EAB308]"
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
              </article>
            );
          })}
        </div>

        {/* Reservation & Order Form */}
        <div
          id="reserver"
          className="mt-16 scroll-mt-24 rounded-3xl border border-[#D97706]/25 bg-gradient-to-br from-[#1F241D] via-[#1B2019] to-[#131712] p-6 shadow-2xl shadow-black/40 sm:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/35 bg-[#EAB308]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#EAB308]">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                Réservation &amp; Pré-Commande
              </div>
              <h3 className="font-display mt-4 text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
                Réservez votre Table sous l&apos;Allée en Bambou
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF7F2]/75">
                Bloquez votre table ou pré-commandez vos grillades au feu de
                bois pour un service rapide dès votre arrivée au Petit Marché
                Odza. Confirmation instantanée avec code de suivi{" "}
                <span className="font-semibold text-[#EAB308]">
                  LKY-2027-XXXX
                </span>
                .
              </p>

              {/* Selected Summary Box */}
              <div className="mt-6 rounded-2xl border border-[#FAF7F2]/12 bg-[#131712]/75 p-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EAB308]">
                  Votre Sélection Actuelle
                </span>
                {selectedItem ? (
                  <div className="mt-2.5">
                    <p className="font-display text-xl font-semibold text-[#FAF7F2]">
                      {selectedItem.name}
                    </p>
                    <div className="mt-3 flex items-center justify-between text-sm text-[#FAF7F2]/75">
                      <span>
                        {quantity} × {formatXaf(selectedItem.priceXaf)}
                      </span>
                      <span className="text-base font-bold text-[#EAB308]">
                        {formatXaf(estimatedTotal)}
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-[#FAF7F2]/70">
                    Réservation de table simple (choix des plats sur place).
                  </p>
                )}
              </div>

              <div className="mt-6 space-y-3 text-xs text-[#FAF7F2]/70">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#D97706]" />
                  <span>Ouvert 7j/7 de 11h00 à 00h30 · Braise dès 12h00</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-[#D97706]" />
                  <span>
                    Tables de 1 à 60 personnes · Anniversaires &amp; Groupes
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CalendarDays className="h-4 w-4 text-[#D97706]" />
                  <span>Paiement sur place (Espèces, Orange Money / MTN MoMo)</span>
                </div>
              </div>
            </div>

            {/* Right Form / Receipt Column */}
            <div className="lg:col-span-7">
              {receipt ? (
                <div className="rounded-2xl border border-[#EAB308]/40 bg-[#131712] p-6 sm:p-8">
                  <div className="flex items-center gap-3 text-[#EAB308]">
                    <CheckCircle2 className="h-7 w-7 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                        Réservation Enregistrée
                      </p>
                      <h4 className="font-display text-2xl font-semibold text-[#FAF7F2]">
                        Merci ! Votre table est en cours de préparation.
                      </h4>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl border border-[#FAF7F2]/12 bg-[#1F241D] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#FAF7F2]/55">
                          Code de Suivi
                        </span>
                        <p className="mt-0.5 font-mono text-2xl font-bold tracking-wider text-[#EAB308]">
                          {receipt.reference_code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(receipt.reference_code)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/15 bg-[#131712] px-3.5 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:border-[#EAB308]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#EAB308]" />
                            Copié
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copier le code
                          </>
                        )}
                      </button>
                    </div>

                    <dl className="mt-5 grid gap-3 border-t border-[#FAF7F2]/10 pt-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-[#FAF7F2]/55">
                          Date &amp; Heure
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#FAF7F2]">
                          {receipt.scheduled_date} à {receipt.scheduled_time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#FAF7F2]/55">
                          Estimation
                        </dt>
                        <dd className="mt-0.5 font-semibold text-[#EAB308]">
                          {receipt.total_xaf > 0
                            ? formatXaf(receipt.total_xaf)
                            : "À la carte sur place"}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#FAF7F2]/55">Détails</dt>
                        <dd className="mt-0.5 text-[#FAF7F2]/90">
                          {receipt.summary}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1B8A4B] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#177841]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirmer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setCustomerName("");
                        setCustomerPhone("");
                        setNotes("");
                      }}
                      className="inline-flex items-center justify-center rounded-xl border border-[#FAF7F2]/15 bg-[#1F241D] px-5 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:border-[#D97706]"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex. Jean-Paul Mballa"
                        className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-3.5 py-3 text-sm text-[#FAF7F2] focus:border-[#EAB308] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                        Heure d&apos;arrivée *
                      </label>
                      <select
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-3.5 py-3 text-sm text-[#FAF7F2] focus:border-[#EAB308] focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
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
                        className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#EAB308] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                        Espace souhaité
                      </label>
                      <select
                        value={seatingZone}
                        onChange={(e) => setSeatingZone(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-3.5 py-3 text-sm text-[#FAF7F2] focus:border-[#EAB308] focus:outline-none"
                      >
                        {DINING_ZONES.map((zone) => (
                          <option key={zone.id} value={zone.id}>
                            {zone.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                        E-mail (optionnel)
                      </label>
                      <input
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="vous@exemple.cm"
                        className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-9">
                      <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                        Plat / Plateau pré-commandé
                      </label>
                      <select
                        value={selectedItemId}
                        onChange={(e) => setSelectedItemId(e.target.value)}
                        className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-3.5 py-3 text-sm text-[#FAF7F2] focus:border-[#EAB308] focus:outline-none"
                      >
                        <option value="">
                          Table uniquement (commander sur place)
                        </option>
                        {MENU_ITEMS.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} — {formatXaf(item.priceXaf)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-3">
                      <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                        Quantité
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        disabled={!selectedItemId}
                        value={quantity}
                        onChange={(e) =>
                          setQuantity(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] disabled:opacity-45 focus:border-[#EAB308] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#FAF7F2]/80">
                      Remarques / Préférences (optionnel)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex. Bar bien grillé, piment à part, table sous les bambous..."
                      className="w-full rounded-xl border border-[#FAF7F2]/15 bg-[#131712] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/35 focus:border-[#EAB308] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-sm text-red-200">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D97706] to-[#EAB308] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#131712] shadow-lg shadow-[#D97706]/25 transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enregistrement en cours...
                      </>
                    ) : (
                      <>
                        Confirmer ma Réservation
                        {estimatedTotal > 0
                          ? ` · ${formatXaf(estimatedTotal)}`
                          : ""}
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
