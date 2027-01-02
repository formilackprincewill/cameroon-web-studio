"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  CalendarDays,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  Loader2,
  Maximize2,
  MessageCircle,
  Presentation,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ADDON_PRICES,
  addDaysIso,
  calculateNights,
  formatFrenchDate,
  formatXaf,
  getTodayIso,
  HOTEL_INFO,
  ROOM_CATEGORIES,
} from "@/lib/hotel-data";

interface BookingReceipt {
  booking_code: string;
  whatsapp_url: string;
  record: {
    customer_name: string;
    customer_phone: string;
    selection_title: string;
    scheduled_date: string;
    end_date?: string | null;
    quantity_or_guests: number;
    total_xaf: number;
  };
  breakdown: {
    nights: number;
    room_subtotal_xaf: number;
    breakfast_subtotal_xaf: number;
    meeting_room_subtotal_xaf: number;
    total_xaf: number;
  };
}

export default function BookingSection() {
  const defaultCheckIn = useMemo(() => getTodayIso(), []);
  const defaultCheckOut = useMemo(() => addDaysIso(defaultCheckIn, 2), [defaultCheckIn]);

  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOM_CATEGORIES[2].id);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(2);
  const [includeBreakfast, setIncludeBreakfast] = useState(true);
  const [includeMeetingRoom, setIncludeMeetingRoom] = useState(false);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedRoom =
    ROOM_CATEGORIES.find((r) => r.id === selectedRoomId) ?? ROOM_CATEGORIES[0];

  const nights = useMemo(() => calculateNights(checkIn, checkOut), [checkIn, checkOut]);
  const roomSubtotal = selectedRoom.priceXaf * nights;
  const breakfastSubtotal = includeBreakfast
    ? ADDON_PRICES.breakfastPerNightXaf * nights
    : 0;
  const meetingRoomSubtotal = includeMeetingRoom
    ? ADDON_PRICES.meetingRoomFlatXaf
    : 0;
  const totalXaf = roomSubtotal + breakfastSubtotal + meetingRoomSubtotal;

  function handleSelectRoom(roomId: string) {
    setSelectedRoomId(roomId);
    const found = ROOM_CATEGORIES.find((r) => r.id === roomId);
    if (found && guests > found.maxGuests) {
      setGuests(found.maxGuests);
    }
    const formEl = document.getElementById("reservation");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleCheckInChange(value: string) {
    setCheckIn(value);
    if (value >= checkOut) {
      setCheckOut(addDaysIso(value, 1));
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
          room_id: selectedRoom.id,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          include_breakfast: includeBreakfast,
          include_meeting_room: includeMeetingRoom,
          notes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible de finaliser votre réservation pour le moment."
        );
        return;
      }

      setReceipt(payload as BookingReceipt);
    } catch {
      setErrorMsg(
        `Erreur réseau temporaire. Vous pouvez réserver directement au ${HOTEL_INFO.phoneDisplay}.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section id="chambres" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C59B5F]">
            Hébergements & Tarifs Directs
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0D2620] sm:text-5xl">
            Chambres climatisées &amp; suites pensées pour la sérénité
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#1E293B]/75">
            Tarifs transparents en Francs CFA sans commission intermédiaire.
            Sélectionnez votre catégorie pour calculer automatiquement le montant de
            votre séjour à Ebolowa.
          </p>
        </div>

        {/* 4 Room Tiers Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {ROOM_CATEGORIES.map((room) => {
            const isSelected = room.id === selectedRoomId;
            return (
              <article
                key={room.id}
                className={`group overflow-hidden rounded-3xl bg-white transition-all duration-300 ${
                  isSelected
                    ? "ring-2 ring-[#C59B5F] shadow-xl shadow-[#0D2620]/10"
                    : "border border-[#0D2620]/10 shadow-sm hover:shadow-lg hover:shadow-[#0D2620]/8"
                }`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={`${room.name} — Ndancy Hotel Ebolowa`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2620]/75 via-[#0D2620]/15 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full bg-[#FAF9F6]/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0D2620]">
                      {room.badge}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C59B5F] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0D2620]">
                        <Check className="h-3 w-3" /> Sélectionnée
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FAF9F6]">
                    <div>
                      <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                        {room.name}
                      </h3>
                      <p className="text-xs text-[#FAF9F6]/85">{room.subtitle}</p>
                    </div>
                    <div className="rounded-2xl bg-[#0D2620]/85 px-3.5 py-2 text-right backdrop-blur-sm border border-[#C59B5F]/35">
                      <p className="text-base font-bold text-[#DFC394]">
                        {formatXaf(room.priceXaf)}
                      </p>
                      <p className="text-[10px] uppercase tracking-wider text-[#FAF9F6]/75">
                        par nuit
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-4 border-b border-[#0D2620]/10 pb-4 text-xs font-medium text-[#1E293B]/75">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-[#C59B5F]" />
                      {room.sizeSqm}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-[#C59B5F]" />
                      {room.bedType}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#C59B5F]" />
                      Jusqu&apos;à {room.maxGuests} pers.
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#1E293B]/80">
                    {room.description}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {room.amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="flex items-center gap-2 text-xs text-[#1E293B]/80"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C59B5F]" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      className={`w-full rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-all ${
                        isSelected
                          ? "bg-[#0D2620] text-[#FAF9F6]"
                          : "border border-[#0D2620]/20 bg-[#FAF9F6] text-[#0D2620] hover:border-[#0D2620] hover:bg-[#0D2620] hover:text-[#FAF9F6]"
                      }`}
                    >
                      {isSelected
                        ? "Chambre sélectionnée — Compléter ci-dessous"
                        : "Choisir cette catégorie"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Direct Booking Engine */}
        <div
          id="reservation"
          className="mt-16 scroll-mt-24 overflow-hidden rounded-3xl border border-[#0D2620]/12 bg-white shadow-xl shadow-[#0D2620]/8"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left column: Form or Receipt */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
                <Sparkles className="h-4 w-4" />
                <span>Réservation Directe · Confirmation Immédiate</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#0D2620] sm:text-4xl">
                Réservez votre séjour au Ndancy Hotel
              </h3>
              <p className="mt-2 text-sm text-[#1E293B]/70">
                Aucun prépaiement en ligne exigé pour l&apos;enregistrement du dossier.
                Recevez votre code <span className="font-semibold text-[#0D2620]">NHE-2027-XXXX</span>{" "}
                instantanément.
              </p>

              {receipt ? (
                <div className="mt-8 rounded-2xl border border-emerald-800/20 bg-emerald-950/[0.03] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-800" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-900">
                        Dossier enregistré avec succès
                      </p>
                      <h4 className="mt-1 font-display text-2xl font-semibold text-[#0D2620]">
                        Merci {receipt.record.customer_name} !
                      </h4>
                      <p className="mt-1 text-sm text-[#1E293B]/75">
                        Conservez votre référence pour suivre la validation de la
                        réception à tout moment.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0D2620] px-4 py-3.5 text-[#FAF9F6]">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#DFC394]">
                        Code de Réservation
                      </p>
                      <p className="mt-0.5 font-mono text-xl font-bold tracking-wider">
                        {receipt.booking_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.booking_code)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#FAF9F6] transition hover:bg-white/20"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#DFC394]" /> Copié
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#DFC394]" /> Copier le code
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-xl bg-white p-3 border border-[#0D2620]/10">
                      <dt className="text-xs text-[#1E293B]/60">Hébergement</dt>
                      <dd className="mt-0.5 font-semibold text-[#0D2620]">
                        {receipt.record.selection_title}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3 border border-[#0D2620]/10">
                      <dt className="text-xs text-[#1E293B]/60">Dates du séjour</dt>
                      <dd className="mt-0.5 font-semibold text-[#0D2620]">
                        {formatFrenchDate(receipt.record.scheduled_date)} →{" "}
                        {formatFrenchDate(receipt.record.end_date)}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3 border border-[#0D2620]/10">
                      <dt className="text-xs text-[#1E293B]/60">Total estimé</dt>
                      <dd className="mt-0.5 font-bold text-[#0D2620]">
                        {formatXaf(receipt.breakdown.total_xaf)}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3 border border-[#0D2620]/10">
                      <dt className="text-xs text-[#1E293B]/60">Check-in / Check-out</dt>
                      <dd className="mt-0.5 font-semibold text-[#0D2620]">
                        {HOTEL_INFO.checkInTime} / {HOTEL_INFO.checkOutTime}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0D2620] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#FAF9F6] transition hover:bg-[#163A31]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#DFC394]" />
                      Partager sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setNotes("");
                      }}
                      className="rounded-full border border-[#0D2620]/20 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0D2620] transition hover:bg-[#FAF9F6]"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div>
                    <label
                      htmlFor="room_id"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                    >
                      Catégorie de chambre
                    </label>
                    <select
                      id="room_id"
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#0D2620] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                    >
                      {ROOM_CATEGORIES.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} — {formatXaf(room.priceXaf)} / nuit
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="check_in"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                      >
                        Arrivée
                      </label>
                      <input
                        id="check_in"
                        type="date"
                        required
                        min={defaultCheckIn}
                        value={checkIn}
                        onChange={(e) => handleCheckInChange(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="check_out"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                      >
                        Départ
                      </label>
                      <input
                        id="check_out"
                        type="date"
                        required
                        min={addDaysIso(checkIn, 1)}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                      >
                        Personnes
                      </label>
                      <select
                        id="guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      >
                        {Array.from(
                          { length: selectedRoom.maxGuests },
                          (_, i) => i + 1
                        ).map((n) => (
                          <option key={n} value={n}>
                            {n} personne{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Optional Add-ons */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition ${
                        includeBreakfast
                          ? "border-[#C59B5F] bg-[#C59B5F]/8"
                          : "border-[#0D2620]/12 bg-[#FAF9F6]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={includeBreakfast}
                        onChange={(e) => setIncludeBreakfast(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#0D2620]"
                      />
                      <div className="text-xs">
                        <p className="inline-flex items-center gap-1.5 font-semibold text-[#0D2620]">
                          <Coffee className="h-3.5 w-3.5 text-[#C59B5F]" />
                          Petit-Déjeuner
                        </p>
                        <p className="mt-0.5 text-[#1E293B]/70">
                          +{formatXaf(ADDON_PRICES.breakfastPerNightXaf)} / nuit
                        </p>
                      </div>
                    </label>

                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition ${
                        includeMeetingRoom
                          ? "border-[#C59B5F] bg-[#C59B5F]/8"
                          : "border-[#0D2620]/12 bg-[#FAF9F6]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={includeMeetingRoom}
                        onChange={(e) => setIncludeMeetingRoom(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#0D2620]"
                      />
                      <div className="text-xs">
                        <p className="inline-flex items-center gap-1.5 font-semibold text-[#0D2620]">
                          <Presentation className="h-3.5 w-3.5 text-[#C59B5F]" />
                          Accès Salle Réunion
                        </p>
                        <p className="mt-0.5 text-[#1E293B]/70">
                          +{formatXaf(ADDON_PRICES.meetingRoomFlatXaf)} (forfait)
                        </p>
                      </div>
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="customer_name"
                        type="text"
                        required
                        placeholder="Ex. Jean-Paul Mvondo"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="customer_phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="customer_phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                      >
                        E-mail (optionnel)
                      </label>
                      <input
                        id="customer_email"
                        type="email"
                        placeholder="vous@exemple.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking_notes"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0D2620]"
                      >
                        Heure d&apos;arrivée ou souhait
                      </label>
                      <input
                        id="booking_notes"
                        type="text"
                        placeholder="Ex. Arrivée tardive 20h, étage calme..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0D2620]/15 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-800/20 bg-rose-50 px-4 py-3 text-sm text-rose-900"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D2620] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF9F6] transition-all hover:bg-[#163A31] disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#DFC394]" />
                        Enregistrement en cours...
                      </>
                    ) : (
                      <>
                        <CalendarDays className="h-4 w-4 text-[#DFC394]" />
                        Confirmer ma demande · {formatXaf(totalXaf)}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right column: Live XAF Calculator Summary */}
            <aside className="flex flex-col justify-between bg-[#0D2620] p-6 text-[#FAF9F6] sm:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#DFC394]">
                  Récapitulatif en Direct
                </p>
                <h4 className="mt-2 font-display text-3xl font-semibold text-white">
                  {selectedRoom.name}
                </h4>
                <p className="mt-1 text-xs text-[#FAF9F6]/70">
                  {selectedRoom.sizeSqm} · {selectedRoom.bedType}
                </p>

                <div className="mt-6 overflow-hidden rounded-2xl border border-[#C59B5F]/25">
                  <img
                    src={selectedRoom.image}
                    alt={selectedRoom.name}
                    className="h-44 w-full object-cover"
                  />
                </div>

                <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                  <div className="flex items-center justify-between text-[#FAF9F6]/85">
                    <span>
                      {formatXaf(selectedRoom.priceXaf)} × {nights} nuit
                      {nights > 1 ? "s" : ""}
                    </span>
                    <span className="font-semibold text-white">
                      {formatXaf(roomSubtotal)}
                    </span>
                  </div>

                  {includeBreakfast && (
                    <div className="flex items-center justify-between text-[#FAF9F6]/85">
                      <span>
                        Petit-Déjeuner ({nights} nuit{nights > 1 ? "s" : ""})
                      </span>
                      <span className="font-semibold text-white">
                        {formatXaf(breakfastSubtotal)}
                      </span>
                    </div>
                  )}

                  {includeMeetingRoom && (
                    <div className="flex items-center justify-between text-[#FAF9F6]/85">
                      <span>Accès Salle Réunion (forfait)</span>
                      <span className="font-semibold text-white">
                        {formatXaf(meetingRoomSubtotal)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between border-t border-white/15 pt-4">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#DFC394]">
                        Total Estimé
                      </p>
                      <p className="text-[11px] text-[#FAF9F6]/65">
                        Règlement sur place à l&apos;arrivée
                      </p>
                    </div>
                    <p className="font-display text-3xl font-bold text-[#DFC394]">
                      {formatXaf(totalXaf)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-[#C59B5F]/25 bg-white/[0.04] p-4 text-xs leading-relaxed text-[#FAF9F6]/80">
                <p className="font-semibold text-[#DFC394]">
                  Politique d&apos;accueil Ndancy Hotel
                </p>
                <p className="mt-1">
                  Check-in dès {HOTEL_INFO.checkInTime} · Check-out jusqu&apos;à{" "}
                  {HOTEL_INFO.checkOutTime}. Réception &amp; sécurité assurées 24h/24 au{" "}
                  {HOTEL_INFO.phoneDisplay}.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
