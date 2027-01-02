"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  BedDouble,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  Loader2,
  Maximize2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BREAKFAST_PRICE_PER_NIGHT_XAF,
  ROOM_TIERS,
  TRANSFER_FLAT_PRICE_XAF,
  calculateNights,
  calculateStayPricing,
  formatXaf,
} from "@/lib/hotel-data";

interface BookingReceipt {
  reference_code: string;
  status: string;
  customer_name: string;
  customer_phone: string;
  room_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  guest_count: number;
  include_breakfast: boolean;
  include_transfer: boolean;
  room_subtotal_xaf: number;
  breakfast_total_xaf: number;
  transfer_total_xaf: number;
  total_xaf: number;
  whatsapp_url: string;
}

function getDefaultDateOffset(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return date.toISOString().slice(0, 10);
}

export default function BookingSection() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    ROOM_TIERS[1].id
  );
  const [checkIn, setCheckIn] = useState<string>(() => getDefaultDateOffset(1));
  const [checkOut, setCheckOut] = useState<string>(() =>
    getDefaultDateOffset(3)
  );
  const [guestCount, setGuestCount] = useState<number>(1);
  const [includeBreakfast, setIncludeBreakfast] = useState<boolean>(true);
  const [includeTransfer, setIncludeTransfer] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const selectedRoom = useMemo(
    () => ROOM_TIERS.find((r) => r.id === selectedRoomId) ?? ROOM_TIERS[0],
    [selectedRoomId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const pricing = useMemo(
    () =>
      calculateStayPricing({
        pricePerNightXaf: selectedRoom.pricePerNightXaf,
        nights,
        includeBreakfast,
        includeTransfer,
      }),
    [selectedRoom.pricePerNightXaf, nights, includeBreakfast, includeTransfer]
  );

  function handleSelectRoom(roomId: string) {
    setSelectedRoomId(roomId);
    setReceipt(null);
    setError(null);
    const formEl = document.getElementById("moteur-reservation");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Ignore clipboard errors in restricted environments
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_id: selectedRoomId,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          check_in: checkIn,
          check_out: checkOut,
          guest_count: guestCount,
          include_breakfast: includeBreakfast,
          include_transfer: includeTransfer,
          arrival_time: arrivalTime,
          notes,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || !payload?.ok) {
        setError(
          payload?.error ??
            "Impossible de finaliser votre réservation pour le moment."
        );
        return;
      }

      setReceipt(payload as BookingReceipt);
    } catch {
      setError(
        "Erreur de connexion au serveur. Veuillez réessayer ou nous écrire sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="chambres" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7F1D1D]">
            Nos Chambres & Suites · Tarifs Directs
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#10213A] sm:text-4xl">
            Confort feutré au cœur des hauts plateaux de l&apos;Ouest
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4C5A6E]">
            Quatre catégories pensées pour le calme, la productivité et le
            repos, à quelques pas du Carrefour Total. Réservez en direct sans
            commission et recevez votre code de confirmation instantané.
          </p>
        </div>

        {/* 4 Room Tier Cards */}
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {ROOM_TIERS.map((room) => {
            const isSelected = room.id === selectedRoomId;
            return (
              <article
                key={room.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                  isSelected
                    ? "border-[#C59B5F] ring-2 ring-[#C59B5F]/35 shadow-xl shadow-[#10213A]/10"
                    : "border-[#10213A]/10 shadow-sm hover:-translate-y-0.5 hover:border-[#C59B5F]/60 hover:shadow-lg"
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#10213A]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10213A]/80 via-[#10213A]/15 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full bg-[#10213A]/90 px-3 py-1 text-xs font-medium text-[#F9F8F5] backdrop-blur-sm">
                      {room.badge}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C59B5F] px-3 py-1 text-xs font-semibold text-[#10213A]">
                        <Check className="h-3.5 w-3.5" />
                        Sélectionnée
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#DFBE8C]">
                        Tarif direct hôtel
                      </p>
                      <p className="font-serif text-2xl font-semibold">
                        {formatXaf(room.pricePerNightXaf)}
                        <span className="font-sans text-xs font-normal text-white/80">
                          {" "}
                          / nuit
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#10213A]">
                    {room.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#5B6778]">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-[#C59B5F]" />
                      {room.surface}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-[#C59B5F]" />
                      {room.bedding}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#C59B5F]" />
                      Jusqu&apos;à {room.maxGuests} pers.
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#4C5A6E]">
                    {room.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-2 gap-2 text-xs text-[#10213A]/85">
                    {room.amenities.map((amenity) => (
                      <li key={amenity} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C59B5F]" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#10213A]/10">
                    <button
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      className={`w-full cursor-pointer rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                        isSelected
                          ? "bg-[#7F1D1D] text-white hover:bg-[#631515]"
                          : "bg-[#10213A] text-white hover:bg-[#193052]"
                      }`}
                    >
                      {isSelected
                        ? "Chambre sélectionnée — Compléter la réservation"
                        : "Sélectionner cette chambre"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Direct Booking Engine */}
        <div
          id="moteur-reservation"
          className="mt-16 scroll-mt-24 overflow-hidden rounded-3xl border border-[#10213A]/12 bg-white shadow-xl shadow-[#10213A]/8"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left: Form */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7F1D1D]">
                <Sparkles className="h-4 w-4 text-[#C59B5F]" />
                Réservation Directe · Confirmation Immédiate
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#10213A] sm:text-3xl">
                Réserver votre séjour à Bafoussam
              </h3>
              <p className="mt-2 text-sm text-[#5B6778]">
                Aucun prépaiement en ligne requis. Réglez à la réception (Espèces
                FCFA, Orange Money ou MTN MoMo).
              </p>

              {receipt ? (
                <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
                        Demande de réservation enregistrée
                      </p>
                      <h4 className="mt-1 font-serif text-2xl font-semibold text-[#10213A]">
                        Merci {receipt.customer_name} !
                      </h4>
                      <p className="mt-1 text-sm text-[#3E4C5E]">
                        Votre dossier a bien été transmis à la réception 24h/24
                        de l&apos;Hôtel du Centre. Conservez votre code ci-dessous
                        pour suivre l&apos;état de votre réservation.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#10213A]/15 bg-white px-4 py-3.5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5B6778]">
                        Code de référence
                      </p>
                      <p className="font-mono text-xl font-bold tracking-wider text-[#10213A]">
                        {receipt.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.reference_code)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#10213A]/15 bg-[#F9F8F5] px-3 py-2 text-xs font-semibold text-[#10213A] transition hover:border-[#C59B5F]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copiedCode ? "Copié !" : "Copier le code"}
                    </button>
                  </div>

                  <div className="mt-5 space-y-2 rounded-xl bg-white p-4 text-sm text-[#10213A]">
                    <div className="flex justify-between">
                      <span className="text-[#5B6778]">Chambre</span>
                      <span className="font-semibold">{receipt.room_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5B6778]">Séjour</span>
                      <span className="font-medium">
                        {receipt.check_in} → {receipt.check_out} ({receipt.nights}{" "}
                        nuit{receipt.nights > 1 ? "s" : ""})
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5B6778]">Hébergement</span>
                      <span>{formatXaf(receipt.room_subtotal_xaf)}</span>
                    </div>
                    {receipt.include_breakfast && (
                      <div className="flex justify-between">
                        <span className="text-[#5B6778]">
                          Petit-Déjeuner Highland
                        </span>
                        <span>{formatXaf(receipt.breakfast_total_xaf)}</span>
                      </div>
                    )}
                    {receipt.include_transfer && (
                      <div className="flex justify-between">
                        <span className="text-[#5B6778]">
                          Transfert Gare / Aéroport Bamougoum
                        </span>
                        <span>{formatXaf(receipt.transfer_total_xaf)}</span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-[#10213A]/10 pt-2.5 text-base font-bold text-[#7F1D1D]">
                      <span>Total estimé</span>
                      <span>{formatXaf(receipt.total_xaf)}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1F7A4D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#19633E]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirmer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="cursor-pointer rounded-xl border border-[#10213A]/20 bg-white px-5 py-3 text-sm font-semibold text-[#10213A] transition hover:bg-[#F9F8F5]"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  {error && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Room Selector */}
                  <div>
                    <label
                      htmlFor="room_id"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                    >
                      Catégorie de chambre
                    </label>
                    <select
                      id="room_id"
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-3 text-sm font-medium text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                    >
                      {ROOM_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {tier.name} — {formatXaf(tier.pricePerNightXaf)} / nuit
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dates & Guests */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="check_in"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                      >
                        Arrivée (13h00)
                      </label>
                      <input
                        id="check_in"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="check_out"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                      >
                        Départ (12h00)
                      </label>
                      <input
                        id="check_out"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guest_count"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                      >
                        Occupants
                      </label>
                      <select
                        id="guest_count"
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-3.5 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      >
                        {[1, 2, 3, 4].map((num) => (
                          <option key={num} value={num}>
                            {num} personne{num > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Optional Add-ons */}
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#10213A]">
                      Options de séjour
                    </p>
                    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#10213A]/14 bg-[#F9F8F5] px-4 py-3 transition hover:border-[#C59B5F]">
                      <span className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={includeBreakfast}
                          onChange={(e) =>
                            setIncludeBreakfast(e.target.checked)
                          }
                          className="h-4 w-4 accent-[#7F1D1D]"
                        />
                        <span>
                          <span className="flex items-center gap-1.5 text-sm font-semibold text-[#10213A]">
                            <Coffee className="h-4 w-4 text-[#C59B5F]" />
                            Petit-Déjeuner Highland
                          </span>
                          <span className="block text-xs text-[#5B6778]">
                            Café arabica de l&apos;Ouest, viennoiseries, œufs &
                            fruits frais
                          </span>
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-[#7F1D1D]">
                        +{formatXaf(BREAKFAST_PRICE_PER_NIGHT_XAF)} / nuit
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#10213A]/14 bg-[#F9F8F5] px-4 py-3 transition hover:border-[#C59B5F]">
                      <span className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={includeTransfer}
                          onChange={(e) => setIncludeTransfer(e.target.checked)}
                          className="h-4 w-4 accent-[#7F1D1D]"
                        />
                        <span>
                          <span className="flex items-center gap-1.5 text-sm font-semibold text-[#10213A]">
                            <Car className="h-4 w-4 text-[#C59B5F]" />
                            Transfert Gare Routière / Aéroport Bafoussam-Bamougoum
                          </span>
                          <span className="block text-xs text-[#5B6778]">
                            Chauffeur dédié avec accueil personnalisé à votre
                            arrivée
                          </span>
                        </span>
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-[#7F1D1D]">
                        +{formatXaf(TRANSFER_FLAT_PRICE_XAF)}
                      </span>
                    </label>
                  </div>

                  {/* Guest Contact */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="customer_name"
                        type="text"
                        required
                        placeholder="Ex. Jean-Paul Fotso"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] placeholder:text-[#8A95A5] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="customer_phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="customer_phone"
                        type="tel"
                        required
                        placeholder="Ex. +237 6 77 00 00 00"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] placeholder:text-[#8A95A5] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                      >
                        E-mail (optionnel)
                      </label>
                      <input
                        id="customer_email"
                        type="email"
                        placeholder="nom@entreprise.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] placeholder:text-[#8A95A5] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="arrival_time"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                      >
                        Heure d&apos;arrivée estimée
                      </label>
                      <input
                        id="arrival_time"
                        type="time"
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#10213A]"
                    >
                      Demandes particulières (optionnel)
                    </label>
                    <textarea
                      id="notes"
                      rows={2}
                      placeholder="Ex. Chambre calme côté cour, facture proforma entreprise, arrivée tardive..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#10213A]/18 bg-[#F9F8F5] px-4 py-2.5 text-sm text-[#10213A] placeholder:text-[#8A95A5] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#7F1D1D] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7F1D1D]/20 transition hover:bg-[#631515] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enregistrement en cours...
                      </>
                    ) : (
                      <>
                        Confirmer la réservation · {formatXaf(pricing.totalXaf)}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Live XAF Summary Panel */}
            <aside className="flex flex-col justify-between bg-[#10213A] p-6 text-[#F9F8F5] sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
                  Récapitulatif en temps réel
                </p>
                <h4 className="mt-2 font-serif text-2xl font-semibold text-white">
                  {selectedRoom.name}
                </h4>
                <p className="mt-1 text-xs text-white/70">
                  {selectedRoom.surface} · {selectedRoom.bedding}
                </p>

                <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={selectedRoom.image}
                    alt={selectedRoom.name}
                    className="h-40 w-full object-cover"
                  />
                </div>

                <div className="mt-6 space-y-3 border-t border-white/12 pt-5 text-sm">
                  <div className="flex items-center justify-between text-white/80">
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#C59B5F]" />
                      Durée du séjour
                    </span>
                    <span className="font-semibold text-white">
                      {nights} nuit{nights > 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-white/80">
                    <span>
                      Chambre ({formatXaf(selectedRoom.pricePerNightXaf)} ×{" "}
                      {nights})
                    </span>
                    <span className="font-medium text-white">
                      {formatXaf(pricing.roomSubtotalXaf)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-white/80">
                    <span>Petit-Déjeuner Highland</span>
                    <span className="font-medium text-white">
                      {includeBreakfast
                        ? formatXaf(pricing.breakfastTotalXaf)
                        : "Non inclus"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-white/80">
                    <span>Transfert Gare / Aéroport</span>
                    <span className="font-medium text-white">
                      {includeTransfer
                        ? formatXaf(pricing.transferTotalXaf)
                        : "Non inclus"}
                    </span>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-[#C59B5F]/35 bg-white/5 p-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFBE8C]">
                      Total estimé (XAF)
                    </span>
                    <span className="font-serif text-3xl font-semibold text-white">
                      {formatXaf(pricing.totalXaf)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-white/70">
                    Tarif garanti direct hôtel · Taxes locales comprises.
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-white/12 pt-5 text-xs text-white/75">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#C59B5F]" />
                  Annulation flexible jusqu&apos;à 18h00 la veille de l&apos;arrivée
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C59B5F]" />
                  Réception ouverte 24h/24 au Carrefour Total, Bafoussam
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
