"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Maximize2,
  MessageCircle,
  Sparkles,
  Users,
  Waves,
} from "lucide-react";
import {
  ACCOMMODATIONS,
  type AccommodationCategory,
  calculateNights,
  formatXaf,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  room_name: string;
  nights: number;
  check_in: string;
  check_out: string;
  total_xaf: number;
  summary: string;
  whatsapp_url: string;
}

function getDefaultDates(): { checkIn: string; checkOut: string } {
  const now = new Date();
  const inDate = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);
  const outDate = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { checkIn: fmt(inDate), checkOut: fmt(outDate) };
}

export function StayExperienceClient() {
  const defaults = useMemo(() => getDefaultDates(), []);
  const [filter, setFilter] = useState<"all" | AccommodationCategory>("all");
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    ACCOMMODATIONS[1].id
  );
  const [checkIn, setCheckIn] = useState<string>(defaults.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaults.checkOut);
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const visibleRooms = useMemo(() => {
    if (filter === "all") return ACCOMMODATIONS;
    return ACCOMMODATIONS.filter((r) => r.category === filter);
  }, [filter]);

  const selectedRoom = useMemo(
    () =>
      ACCOMMODATIONS.find((r) => r.id === selectedRoomId) || ACCOMMODATIONS[0],
    [selectedRoomId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const validNights = nights >= 1 && nights <= 30;
  const estimatedTotal = validNights ? selectedRoom.nightlyXaf * nights : 0;

  function handleSelectRoom(roomId: string) {
    setSelectedRoomId(roomId);
    setConfirmation(null);
    setErrorMsg(null);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (!validNights) {
      setErrorMsg(
        "La date de départ doit être postérieure à la date d'arrivée (1 à 30 nuits)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_id: selectedRoomId,
          check_in: checkIn,
          check_out: checkOut,
          adults,
          children,
          arrival_time: arrivalTime,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          special_requests: specialRequests,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible de finaliser la réservation pour le moment."
        );
        return;
      }

      setConfirmation(payload as BookingConfirmation);
    } catch {
      setErrorMsg(
        "Erreur de connexion. Veuillez réessayer ou nous contacter sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* SECTION 1: ROOMS & APARTMENTS SHOWCASE */}
      <section id="hebergements" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D49A3A]">
                Chambres & Appartements Vue Mer
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
                Des espaces baignés de lumière face à la baie de Mpalla.
              </h2>
            </div>

            {/* Category Filter */}
            <div className="inline-flex self-start rounded-full border border-[#0B4F6C]/15 bg-[#F2EDE3] p-1">
              {(
                [
                  { id: "all", label: "Tous (4)" },
                  { id: "chambre", label: "Chambres" },
                  { id: "appartement", label: "Appartements & Suites" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    filter === tab.id
                      ? "bg-[#0B4F6C] text-[#FAF8F4] shadow-sm"
                      : "text-[#111827]/70 hover:text-[#0B4F6C]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleRooms.map((room) => {
              const isSelected = room.id === selectedRoomId;
              return (
                <article
                  key={room.id}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all hover:shadow-xl ${
                    isSelected
                      ? "border-[#0B4F6C] ring-2 ring-[#0B4F6C]/15"
                      : "border-[#0B4F6C]/12"
                  }`}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#07384D]">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/65 via-transparent to-transparent" />

                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#FAF8F4]/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0B4F6C] shadow-sm">
                        {room.categoryLabel}
                      </span>
                      {room.badge && (
                        <span className="rounded-full bg-[#D49A3A] px-3 py-1 text-[11px] font-semibold text-[#111827] shadow-sm">
                          {room.badge}
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FAF8F4]">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#111827]/60 px-3 py-1 text-xs backdrop-blur-sm">
                        <Waves className="h-3.5 w-3.5 text-[#F4D28E]" />
                        <span>{room.viewLabel}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-[#FAF8F4]/80">À partir de</p>
                        <p className="font-editorial text-2xl font-semibold text-[#FAF8F4]">
                          {formatXaf(room.nightlyXaf)}
                          <span className="font-sans text-xs font-normal text-[#FAF8F4]/80">
                            {" "}
                            / nuit
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-editorial text-2xl font-semibold text-[#111827]">
                      {room.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#0B4F6C]">
                      {room.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#111827]/70">
                      {room.description}
                    </p>

                    {/* Specs */}
                    <div className="mt-5 flex flex-wrap gap-4 border-y border-[#0B4F6C]/10 py-3.5 text-xs text-[#111827]/75">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-[#D49A3A]" />
                        {room.sizeSqm} m²
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#D49A3A]" />
                        Jusqu&apos;à {room.maxGuests} pers.
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-[#D49A3A]" />
                        {room.bedConfig}
                      </span>
                    </div>

                    {/* Amenities */}
                    <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2 text-xs text-[#111827]/75"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#0B4F6C]" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room.id)}
                        className={`w-full rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                          isSelected
                            ? "bg-[#D49A3A] text-[#111827] hover:bg-[#E2AA4B]"
                            : "bg-[#0B4F6C] text-[#FAF8F4] hover:bg-[#07384D]"
                        }`}
                      >
                        {isSelected
                          ? "Sélectionné · Réserver ce séjour"
                          : "Réserver ce séjour"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: ONLINE STAY RESERVATION FORM */}
      <section
        id="reserver"
        className="relative bg-[#0B4F6C] py-20 text-[#FAF8F4] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F4D28E]">
              Réservation Directe en Ligne
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Préparez votre séjour à la Résidence Hôtelière TAZ.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/80">
              Meilleur tarif garanti en direct, estimation instantanée en FCFA et
              confirmation rapide par notre réception de Mpalla.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form Card */}
            <div className="rounded-3xl bg-[#FAF8F4] p-6 text-[#111827] shadow-2xl sm:p-8 lg:col-span-7">
              {confirmation ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
                    <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-700" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                        Demande de séjour enregistrée
                      </p>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#111827]">
                        Référence : {confirmation.reference_code}
                      </h3>
                      <p className="mt-1 text-sm text-[#111827]/75">
                        Conservez précieusement ce code pour suivre
                        l&apos;avancement de votre réservation en temps réel.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#0B4F6C]/15 bg-white p-5 text-sm">
                    <div className="flex justify-between border-b border-[#0B4F6C]/10 pb-3">
                      <span className="text-[#111827]/65">Hébergement</span>
                      <span className="font-semibold text-[#111827]">
                        {confirmation.room_name}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-[#0B4F6C]/10 py-3">
                      <span className="text-[#111827]/65">Dates</span>
                      <span className="font-semibold text-[#111827]">
                        {confirmation.check_in} → {confirmation.check_out} (
                        {confirmation.nights} nuit
                        {confirmation.nights > 1 ? "s" : ""})
                      </span>
                    </div>
                    <div className="flex justify-between pt-3 text-base">
                      <span className="font-semibold text-[#0B4F6C]">
                        Total estimé
                      </span>
                      <span className="font-editorial text-xl font-semibold text-[#0B4F6C]">
                        {formatXaf(confirmation.total_xaf)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0B4F6C] px-6 py-3.5 text-sm font-semibold text-[#FAF8F4] transition-colors hover:bg-[#07384D]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#F4D28E]" />
                      <span>Confirmer sur WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="rounded-full border border-[#0B4F6C]/25 px-6 py-3.5 text-sm font-semibold text-[#0B4F6C] hover:bg-[#0B4F6C]/5"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Room Selector */}
                  <div>
                    <label
                      htmlFor="room-select"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                    >
                      Hébergement souhaité
                    </label>
                    <select
                      id="room-select"
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm font-medium text-[#111827] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                    >
                      {ACCOMMODATIONS.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} — {formatXaf(room.nightlyXaf)} / nuit
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="check-in"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                      >
                        Date d&apos;arrivée
                      </label>
                      <input
                        id="check-in"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="check-out"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                      >
                        Date de départ
                      </label>
                      <input
                        id="check-out"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/15"
                      />
                    </div>
                  </div>

                  {/* Guests & Arrival Time */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="adults"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                      >
                        Adultes
                      </label>
                      <input
                        id="adults"
                        type="number"
                        min={1}
                        max={8}
                        value={adults}
                        onChange={(e) => setAdults(Number(e.target.value) || 1)}
                        className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="children"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                      >
                        Enfants
                      </label>
                      <input
                        id="children"
                        type="number"
                        min={0}
                        max={6}
                        value={children}
                        onChange={(e) =>
                          setChildren(Math.max(0, Number(e.target.value) || 0))
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="arrival-time"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                      >
                        Arrivée estimée
                      </label>
                      <select
                        id="arrival-time"
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#0B4F6C] focus:outline-none"
                      >
                        <option value="12:00">12:00</option>
                        <option value="14:00">14:00 (Check-in)</option>
                        <option value="16:00">16:00</option>
                        <option value="18:00">18:00</option>
                        <option value="20:00">20:00+</option>
                      </select>
                    </div>
                  </div>

                  {/* Guest Identity */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guest-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        required
                        placeholder="Ex. Jean-Paul Mbarga"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#111827]/35 focus:border-[#0B4F6C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="guest-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="guest-phone"
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#111827]/35 focus:border-[#0B4F6C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="guest-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                    >
                      Adresse e-mail (optionnel)
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      placeholder="vous@exemple.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#111827]/35 focus:border-[#0B4F6C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="special-requests"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0B4F6C]"
                    >
                      Demandes particulières (navette, lit bébé, anniversaire…)
                    </label>
                    <textarea
                      id="special-requests"
                      rows={3}
                      placeholder="Précisez vos préférences pour votre arrivée à Mpalla..."
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#0B4F6C]/20 bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#111827]/35 focus:border-[#0B4F6C] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || !validNights}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B4F6C] px-7 py-4 text-sm font-semibold text-[#FAF8F4] shadow-md transition-all hover:bg-[#07384D] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Enregistrement en cours…</span>
                      </>
                    ) : (
                      <span>
                        Confirmer ma demande ·{" "}
                        {validNights ? formatXaf(estimatedTotal) : "Dates requises"}
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Live Receipt / Summary Panel */}
            <div className="flex flex-col justify-between rounded-3xl border border-[#FAF8F4]/15 bg-[#07384D]/80 p-6 backdrop-blur-md sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4D28E]">
                    Récapitulatif de Séjour
                  </p>
                  <Sparkles className="h-4 w-4 text-[#F4D28E]" />
                </div>

                <div className="mt-5 overflow-hidden rounded-2xl border border-[#FAF8F4]/15">
                  <img
                    src={selectedRoom.image}
                    alt={selectedRoom.name}
                    className="h-40 w-full object-cover"
                  />
                </div>

                <h3 className="font-editorial mt-5 text-2xl font-semibold text-[#FAF8F4]">
                  {selectedRoom.name}
                </h3>
                <p className="mt-1 text-xs text-[#FAF8F4]/75">
                  {selectedRoom.viewLabel} · {selectedRoom.sizeSqm} m² ·{" "}
                  {selectedRoom.bedConfig}
                </p>

                <div className="mt-6 space-y-3 border-y border-[#FAF8F4]/15 py-5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[#FAF8F4]/75">
                      <Calendar className="h-4 w-4 text-[#F4D28E]" />
                      Séjour
                    </span>
                    <span className="font-medium text-[#FAF8F4]">
                      {checkIn} → {checkOut}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[#FAF8F4]/75">
                      <Clock className="h-4 w-4 text-[#F4D28E]" />
                      Durée
                    </span>
                    <span className="font-medium text-[#FAF8F4]">
                      {validNights
                        ? `${nights} nuit${nights > 1 ? "s" : ""}`
                        : "Dates invalides"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#FAF8F4]/75">Tarif par nuit</span>
                    <span className="font-medium text-[#FAF8F4]">
                      {formatXaf(selectedRoom.nightlyXaf)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#FAF8F4]/80">
                    Total estimé (FCFA)
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-[#F4D28E]">
                    {validNights ? formatXaf(estimatedTotal) : "—"}
                  </span>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-[#FAF8F4]/12 bg-[#0B4F6C]/50 p-4 text-xs leading-relaxed text-[#FAF8F4]/80">
                <p className="font-semibold text-[#F4D28E]">
                  Inclus dans chaque séjour :
                </p>
                <p className="mt-1">
                  Accès libre à la piscine extérieure & à la plage privée de
                  Mpalla, parking sécurisé 24h/24, Wi-Fi fibre et accueil
                  personnalisé. Règlement possible à l&apos;arrivée ou par
                  Mobile Money.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
