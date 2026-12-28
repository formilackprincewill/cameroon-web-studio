"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Maximize2,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
  Users,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import {
  HOTEL_PILLARS,
  ROOMS_CATALOG,
  calculateNights,
  formatXaf,
  type RoomCategory,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  room_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  total_xaf: number;
  summary: string;
  whatsapp_url: string;
}

function getDefaultDates(): { checkIn: string; checkOut: string } {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const plusThree = new Date(now);
  plusThree.setDate(now.getDate() + 3);

  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { checkIn: fmt(tomorrow), checkOut: fmt(plusThree) };
}

export function ResortExperience() {
  const defaults = useMemo(() => getDefaultDates(), []);

  const [filter, setFilter] = useState<"all" | RoomCategory>("all");
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    ROOMS_CATALOG[2].id
  );
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState(2);
  const [arrivalTime, setArrivalTime] = useState("14:00");
  const [airportTransfer, setAirportTransfer] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const visibleRooms = useMemo(() => {
    if (filter === "all") return ROOMS_CATALOG;
    return ROOMS_CATALOG.filter((room) => room.category === filter);
  }, [filter]);

  const selectedRoom = useMemo(
    () =>
      ROOMS_CATALOG.find((room) => room.id === selectedRoomId) ??
      ROOMS_CATALOG[0],
    [selectedRoomId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const estimatedTotal = useMemo(() => {
    if (nights < 1) return 0;
    return selectedRoom.pricePerNightXaf * nights;
  }, [nights, selectedRoom]);

  function handleSelectRoom(roomId: string) {
    setSelectedRoomId(roomId);
    setConfirmation(null);
    setErrorMessage(null);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (nights < 1) {
      setErrorMessage(
        "La date de départ doit être postérieure d'au moins 1 nuit à la date d'arrivée."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_id: selectedRoom.id,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          arrival_time: arrivalTime,
          airport_transfer: airportTransfer,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMessage(
          payload.error ||
            "Impossible de valider votre réservation. Veuillez vérifier vos champs."
        );
        return;
      }

      setConfirmation(payload as BookingConfirmation);
      setNotes("");
    } catch {
      setErrorMessage(
        "Erreur de connexion. Merci de réessayer ou de nous contacter via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Rooms & Suites Showcase */}
      <section
        id="chambres"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0D9488]">
              Chambres, Suites &amp; Piscine
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#0E294B] sm:text-4xl">
              Des espaces pensés pour le calme et le raffinement.
            </h2>
            <p className="mt-3 text-base text-[#0E294B]/75">
              Chaque chambre inclut l&apos;accès à la piscine extérieure, la
              climatisation silencieuse, le Wi-Fi fibre haut débit et notre
              service réception 24h/24.
            </p>
          </div>

          <div className="inline-flex self-start rounded-full border border-[#0E294B]/15 bg-[#F2EBE0] p-1">
            {[
              { id: "all", label: "Toutes (4)" },
              { id: "chambre", label: "Chambres" },
              { id: "prestige", label: "Prestige & Suites" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as "all" | RoomCategory)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#0E294B] text-[#FAF7F2] shadow-sm"
                      : "text-[#0E294B]/75 hover:text-[#0E294B]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {visibleRooms.map((room) => {
            const isSelected = room.id === selectedRoomId;
            return (
              <article
                key={room.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                  isSelected
                    ? "border-[#0D9488] shadow-xl shadow-[#0E294B]/10 ring-2 ring-[#0D9488]/20"
                    : "border-[#0E294B]/10 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0E294B]/10"
                }`}
              >
                <div className="relative h-64 overflow-hidden bg-[#0E294B]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081A31]/75 via-transparent to-transparent" />

                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#081A31]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] backdrop-blur-sm">
                      {room.categoryLabel}
                    </span>
                    {room.badge && (
                      <span className="rounded-full bg-[#D4A045] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#081A31]">
                        {room.badge}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <p className="text-xs text-[#FAF7F2]/80">
                        {room.viewLabel}
                      </p>
                      <h3 className="font-editorial text-2xl font-semibold">
                        {room.name}
                      </h3>
                    </div>
                    <div className="rounded-2xl bg-[#081A31]/85 px-3.5 py-2 text-right backdrop-blur-sm">
                      <p className="text-[11px] uppercase tracking-wider text-[#D4A045]">
                        Par nuit
                      </p>
                      <p className="text-base font-bold text-white">
                        {formatXaf(room.pricePerNightXaf)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-relaxed text-[#0E294B]/75">
                    {room.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-[#0E294B]/10 py-3 text-xs font-medium text-[#0E294B]/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-[#0D9488]" />
                      {room.sizeSqm} m²
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#0D9488]" />
                      Jusqu&apos;à {room.maxGuests} pers.
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-[#D4A045]" />
                      {room.bedType}
                    </span>
                  </div>

                  <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-[#0E294B]/80">
                    {room.amenities.map((amenity) => (
                      <li key={amenity} className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      className={`w-full rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                        isSelected
                          ? "bg-[#0D9488] text-white shadow-sm hover:bg-[#0b7e74]"
                          : "bg-[#0E294B] text-[#FAF7F2] hover:bg-[#081A31]"
                      }`}
                    >
                      {isSelected
                        ? "Chambre sélectionnée · Finaliser la réservation"
                        : "Réserver cette chambre"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Pool, Dining & Security Pillars */}
      <section
        id="experience"
        className="border-y border-[#0E294B]/10 bg-[#0E294B] py-16 text-[#FAF7F2] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A045]">
              L&apos;Art de Vivre Makepe Palace
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-white sm:text-4xl">
              Piscine turquoise, table gastronomique &amp; sérénité continue.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOTEL_PILLARS.map((pillar, idx) => {
              const Icon =
                idx === 0
                  ? Waves
                  : idx === 1
                    ? UtensilsCrossed
                    : idx === 2
                      ? ShieldCheck
                      : Sparkles;
              return (
                <div
                  key={pillar.id}
                  className="rounded-3xl border border-white/10 bg-[#081A31]/65 p-6 transition-colors hover:border-[#D4A045]/40"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0D9488]/20 text-[#D4A045]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
                    {pillar.subtitle}
                  </p>
                  <h3 className="font-editorial mt-1 text-xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#FAF7F2]/75">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Online Room Reservation Form */}
      <section
        id="reserver"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0D9488]">
              Réservation Directe · 0% Commission
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#0E294B] sm:text-4xl">
              Réservez votre séjour en quelques secondes.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0E294B]/75">
              Obtenez immédiatement votre code de référence personnel{" "}
              <strong className="font-semibold text-[#0E294B]">
                MPD-2026-XXXX
              </strong>{" "}
              et suivez la confirmation en temps réel. Paiement flexible sur
              place (Espèces, Mobile Money, Carte) ou validation WhatsApp.
            </p>

            {/* Live Price Calculator Card */}
            <div className="mt-8 overflow-hidden rounded-3xl border border-[#0E294B]/15 bg-white shadow-lg shadow-[#0E294B]/5">
              <div className="relative h-40">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081A31]/85 via-[#081A31]/25 to-transparent" />
                <div className="absolute bottom-3 left-5 right-5 text-white">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4A045]">
                    Hébergement sélectionné
                  </p>
                  <p className="font-editorial text-xl font-semibold">
                    {selectedRoom.name}
                  </p>
                </div>
              </div>

              <div className="space-y-3 p-6 text-sm">
                <div className="flex items-center justify-between text-[#0E294B]/80">
                  <span>Tarif par nuit</span>
                  <span className="font-semibold text-[#0E294B]">
                    {formatXaf(selectedRoom.pricePerNightXaf)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#0E294B]/80">
                  <span>Durée du séjour</span>
                  <span className="font-semibold text-[#0E294B]">
                    {nights > 0
                      ? `${nights} ${nights > 1 ? "nuits" : "nuit"}`
                      : "Dates invalides"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#0E294B]/80">
                  <span>Voyageurs</span>
                  <span className="font-semibold text-[#0E294B]">
                    {guests} {guests > 1 ? "personnes" : "personne"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#0E294B]/80">
                  <span>Accès piscine &amp; Wi-Fi</span>
                  <span className="font-medium text-[#0D9488]">Inclus</span>
                </div>

                <div className="border-t border-[#0E294B]/10 pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0E294B]/70">
                      Total estimé
                    </span>
                    <span className="font-editorial text-2xl font-bold text-[#0E294B]">
                      {nights > 0 ? formatXaf(estimatedTotal) : "—"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#0E294B]/60">
                    Tarif direct hôtel, taxes de séjour comprises.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#0E294B]/12 bg-white p-6 shadow-xl shadow-[#0E294B]/5 sm:p-8">
              {confirmation ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-2xl border border-[#0D9488]/30 bg-[#E6F6F4] p-5">
                    <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#0D9488]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
                        Réservation enregistrée
                      </p>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#0E294B]">
                        Merci ! Votre code est{" "}
                        <span className="text-[#0D9488]">
                          {confirmation.reference_code}
                        </span>
                      </h3>
                      <p className="mt-1.5 text-sm text-[#0E294B]/80">
                        Notre réception à Makepe Rhône Poulenc a reçu votre
                        demande. Conservez ce code pour suivre votre statut
                        ci-dessous.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 rounded-2xl bg-[#FAF7F2] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#0E294B]/60">
                        Chambre
                      </p>
                      <p className="mt-0.5 font-semibold text-[#0E294B]">
                        {confirmation.room_name}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#0E294B]/60">
                        Dates ({confirmation.nights}{" "}
                        {confirmation.nights > 1 ? "nuits" : "nuit"})
                      </p>
                      <p className="mt-0.5 font-semibold text-[#0E294B]">
                        {confirmation.check_in} → {confirmation.check_out}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#0E294B]/60">
                        Total estimé
                      </p>
                      <p className="mt-0.5 font-bold text-[#0E294B]">
                        {formatXaf(confirmation.total_xaf)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#0E294B]/60">
                        Statut actuel
                      </p>
                      <p className="mt-0.5 inline-flex items-center rounded-full bg-[#F7E8D4] px-2.5 py-0.5 text-xs font-semibold text-[#B3812D]">
                        En attente de confirmation
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={confirmation.whatsapp_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0b7e74]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirmer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmation(null)}
                      className="rounded-full border border-[#0E294B]/20 px-6 py-3.5 text-sm font-semibold text-[#0E294B] transition-colors hover:bg-[#FAF7F2]"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="room_id"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                    >
                      Type de chambre ou suite
                    </label>
                    <select
                      id="room_id"
                      value={selectedRoomId}
                      onChange={(e) => setSelectedRoomId(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm font-medium text-[#0E294B] outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                    >
                      {ROOMS_CATALOG.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} — {formatXaf(room.pricePerNightXaf)} / nuit
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="check_in"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                      >
                        <CalendarDays className="h-3.5 w-3.5 text-[#0D9488]" />
                        Date d&apos;arrivée
                      </label>
                      <input
                        id="check_in"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="check_out"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                      >
                        <CalendarDays className="h-3.5 w-3.5 text-[#0D9488]" />
                        Date de départ
                      </label>
                      <input
                        id="check_out"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="guests"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                      >
                        <Users className="h-3.5 w-3.5 text-[#0D9488]" />
                        Nombre de voyageurs
                      </label>
                      <select
                        id="guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                      >
                        {[1, 2, 3, 4].map((count) => (
                          <option key={count} value={count}>
                            {count} {count > 1 ? "personnes" : "personne"}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="arrival_time"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                        Heure d&apos;arrivée estimée
                      </label>
                      <input
                        id="arrival_time"
                        type="time"
                        required
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="customer_name"
                        type="text"
                        required
                        placeholder="Ex. Jean-Paul Kamga"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] placeholder:text-[#0E294B]/40 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="customer_phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="customer_phone"
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] placeholder:text-[#0E294B]/40 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="customer_email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                    >
                      E-mail (optionnel)
                    </label>
                    <input
                      id="customer_email"
                      type="email"
                      placeholder="nom@exemple.cm"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] placeholder:text-[#0E294B]/40 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#0E294B]/12 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B]">
                    <input
                      type="checkbox"
                      checked={airportTransfer}
                      onChange={(e) => setAirportTransfer(e.target.checked)}
                      className="h-4 w-4 rounded border-[#0E294B]/30 accent-[#0D9488]"
                    />
                    <Plane className="h-4 w-4 text-[#0D9488]" />
                    <span>
                      Demander une navette depuis l&apos;Aéroport International
                      de Douala
                    </span>
                  </label>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0E294B]/75"
                    >
                      Demandes particulières (optionnel)
                    </label>
                    <textarea
                      id="notes"
                      rows={2}
                      placeholder="Arrivée tardive, lit bébé, préférence d'étage..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#0E294B]/15 bg-[#FAF7F2] px-4 py-3 text-sm text-[#0E294B] placeholder:text-[#0E294B]/40 outline-none focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>

                  {errorMessage && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || nights < 1}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E294B] px-6 py-4 text-sm font-semibold text-[#FAF7F2] shadow-md transition-all hover:bg-[#081A31] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enregistrement en cours...
                      </>
                    ) : (
                      <>
                        Confirmer ma réservation —{" "}
                        {nights > 0 ? formatXaf(estimatedTotal) : "Dates requises"}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
