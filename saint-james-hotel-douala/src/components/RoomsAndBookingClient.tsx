"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Loader2,
  Maximize2,
  MessageCircle,
  Plane,
  Sparkles,
  Users,
} from "lucide-react";
import {
  AIRPORT_TRANSFER_XAF,
  HOTEL_ROOMS,
  type RoomCategory,
  calculateNights,
  formatXaf,
} from "@/lib/hotel";

function getDefaultDateOffset(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface BookingConfirmation {
  reference_code: string;
  room_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  guests: number;
  total_xaf: number;
  whatsapp_url: string;
}

export default function RoomsAndBookingClient() {
  const [filter, setFilter] = useState<"all" | RoomCategory>("all");
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    HOTEL_ROOMS[1].id
  );
  const [checkIn, setCheckIn] = useState<string>(() => getDefaultDateOffset(1));
  const [checkOut, setCheckOut] = useState<string>(() =>
    getDefaultDateOffset(3)
  );
  const [guests, setGuests] = useState<number>(2);
  const [airportTransfer, setAirportTransfer] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );

  const visibleRooms = useMemo(() => {
    if (filter === "all") return HOTEL_ROOMS;
    return HOTEL_ROOMS.filter((room) => room.category === filter);
  }, [filter]);

  const selectedRoom = useMemo(
    () => HOTEL_ROOMS.find((r) => r.id === selectedRoomId) ?? HOTEL_ROOMS[0],
    [selectedRoomId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const validNights = nights > 0 ? nights : 0;
  const complimentaryTransfer =
    selectedRoom.id === "suite-prestige-affaires" && validNights >= 3;
  const transferFee =
    airportTransfer && !complimentaryTransfer ? AIRPORT_TRANSFER_XAF : 0;
  const roomSubtotal = selectedRoom.priceXaf * validNights;
  const estimatedTotal = roomSubtotal + transferFee;

  function handleSelectRoom(roomId: string) {
    const room = HOTEL_ROOMS.find((r) => r.id === roomId);
    setSelectedRoomId(roomId);
    if (room && guests > room.maxGuests) {
      setGuests(room.maxGuests);
    }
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

    if (validNights < 1) {
      setErrorMsg(
        "La date de départ doit être postérieure d'au moins une nuit à la date d'arrivée."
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
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          airport_transfer: airportTransfer,
          special_requests: specialRequests,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible de finaliser la réservation. Vérifiez vos champs."
        );
        return;
      }

      setConfirmation({
        reference_code: payload.reference_code,
        room_name: payload.room_name,
        check_in: payload.check_in,
        check_out: payload.check_out,
        nights: payload.nights,
        guests: payload.guests,
        total_xaf: payload.total_xaf,
        whatsapp_url: payload.whatsapp_url,
      });
    } catch {
      setErrorMsg(
        "Erreur de connexion. Merci de réessayer ou de nous contacter sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Rooms & Suites Showcase */}
      <section id="chambres" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-bronze">
                Chambres &amp; Suites
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-royal sm:text-5xl">
                Des espaces feutrés où le temps ralentit
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-royal/75 sm:text-base">
                Tarifs directs garantis en Francs CFA (XAF), sans commission
                d&apos;intermédiaire. Sélectionnez votre chambre pour pré-remplir
                instantanément votre réservation.
              </p>
            </div>

            <div className="inline-flex rounded-full border border-gold/30 bg-ivory-soft p-1">
              {(
                [
                  { id: "all", label: "Toutes (4)" },
                  { id: "chambre", label: "Chambres" },
                  { id: "suite", label: "Suites" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    filter === tab.id
                      ? "bg-royal text-ivory shadow-sm"
                      : "text-royal/70 hover:text-royal"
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
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                    isSelected
                      ? "border-gold shadow-xl shadow-royal/10 ring-1 ring-gold/60"
                      : "border-gold/25 hover:border-gold/70 hover:shadow-lg hover:shadow-royal/5"
                  }`}
                >
                  <div className="relative h-64 overflow-hidden bg-royal sm:h-72">
                    <img
                      src={room.image}
                      alt={`${room.name} — Saint James Hôtel Bonamoussadi`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal/75 via-transparent to-transparent" />
                    {room.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-gold px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-royal shadow">
                        {room.badge}
                      </span>
                    )}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-ivory">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light">
                          {room.category === "suite" ? "Suite" : "Chambre"}
                        </p>
                        <h3 className="font-serif text-2xl font-semibold sm:text-3xl">
                          {room.name}
                        </h3>
                      </div>
                      <div className="rounded-xl bg-royal/85 px-3.5 py-2 text-right backdrop-blur-sm">
                        <span className="block font-serif text-xl font-bold text-gold-light">
                          {formatXaf(room.priceXaf)}
                        </span>
                        <span className="block text-[10px] uppercase tracking-wider text-ivory/75">
                          par nuit
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="text-xs font-medium uppercase tracking-wider text-bronze">
                      {room.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-royal/75">
                      {room.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-4 border-y border-gold/20 py-3.5 text-xs text-royal/80">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-bronze" />
                        {room.sizeSqm} m²
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-bronze" />
                        {room.bedType}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-bronze" />
                        Jusqu&apos;à {room.maxGuests} pers.
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {room.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="inline-flex items-center gap-1 rounded-full bg-ivory-soft px-3 py-1 text-[11px] font-medium text-royal/80"
                        >
                          <Check className="h-3 w-3 text-bronze" />
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room.id)}
                        className={`w-full rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-all ${
                          isSelected
                            ? "bg-gold text-royal shadow-sm hover:bg-gold-light"
                            : "bg-royal text-ivory hover:bg-royal-soft"
                        }`}
                      >
                        {isSelected
                          ? "Chambre sélectionnée — Finaliser ci-dessous"
                          : "Réserver cette chambre"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online Direct Reservation Section */}
      <section
        id="reserver"
        className="border-y border-gold/25 bg-royal py-20 text-ivory sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Summary */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
                Réservation Directe · 0% Commission
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-5xl">
                Réservez votre séjour en quelques instants
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/75 sm:text-base">
                Votre demande est transmise directement à la réception du Saint
                James Hôtel sur la Rue de la Joie. Recevez immédiatement votre
                code de suivi <strong className="text-gold-light">SJH-2026</strong>.
              </p>

              {/* Dynamic Stay Summary Card */}
              <div className="mt-8 rounded-2xl border border-gold/30 bg-royal-soft/90 p-6">
                <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light">
                      Récapitulatif estimatif
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-ivory">
                      {selectedRoom.name}
                    </h3>
                  </div>
                  <Sparkles className="h-5 w-5 text-gold" />
                </div>

                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between text-ivory/80">
                    <dt>Tarif par nuit</dt>
                    <dd className="font-medium text-ivory">
                      {formatXaf(selectedRoom.priceXaf)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-ivory/80">
                    <dt>Durée du séjour</dt>
                    <dd className="font-medium text-ivory">
                      {validNights > 0
                        ? `${validNights} nuit${validNights > 1 ? "s" : ""}`
                        : "Dates à ajuster"}
                    </dd>
                  </div>
                  <div className="flex justify-between text-ivory/80">
                    <dt>Sous-total hébergement</dt>
                    <dd className="font-medium text-ivory">
                      {formatXaf(roomSubtotal)}
                    </dd>
                  </div>
                  {airportTransfer && (
                    <div className="flex justify-between text-ivory/80">
                      <dt className="inline-flex items-center gap-1.5">
                        <Plane className="h-3.5 w-3.5 text-gold" />
                        Navette Aéroport de Douala
                      </dt>
                      <dd className="font-medium text-gold-light">
                        {complimentaryTransfer
                          ? "Offerte"
                          : formatXaf(transferFee)}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between border-t border-gold/25 pt-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      Total estimé
                    </dt>
                    <dd className="font-serif text-3xl font-bold text-gold-light">
                      {formatXaf(estimatedTotal)}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-xs text-ivory/65">
                  Règlement sécurisé à l&apos;arrivée (Espèces FCFA, Carte
                  bancaire, Orange Money ou MTN MoMo). Annulation flexible.
                </p>
              </div>
            </div>

            {/* Right Form / Confirmation */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-gold/30 bg-ivory p-6 text-royal shadow-2xl sm:p-9">
                {confirmation ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 rounded-2xl border border-emerald-300 bg-emerald-50/80 p-5">
                      <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-700" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                          Demande enregistrée avec succès
                        </p>
                        <h3 className="mt-1 font-serif text-3xl font-semibold text-royal">
                          Référence : {confirmation.reference_code}
                        </h3>
                        <p className="mt-1.5 text-sm text-royal/75">
                          Conservez ce code pour suivre l&apos;état de votre
                          réservation en direct dans la section ci-dessous.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 rounded-2xl border border-gold/25 bg-ivory-soft/70 p-5 text-sm sm:grid-cols-2">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-bronze">
                          Chambre / Suite
                        </span>
                        <p className="mt-1 font-semibold text-royal">
                          {confirmation.room_name}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-bronze">
                          Séjour
                        </span>
                        <p className="mt-1 font-semibold text-royal">
                          {confirmation.check_in} → {confirmation.check_out} (
                          {confirmation.nights} nuit
                          {confirmation.nights > 1 ? "s" : ""})
                        </p>
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-bronze">
                          Voyageurs
                        </span>
                        <p className="mt-1 font-semibold text-royal">
                          {confirmation.guests} personne
                          {confirmation.guests > 1 ? "s" : ""}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-wider text-bronze">
                          Total estimé
                        </span>
                        <p className="mt-1 font-serif text-2xl font-bold text-royal">
                          {formatXaf(confirmation.total_xaf)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-royal px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-royal-soft"
                      >
                        <MessageCircle className="h-4 w-4 text-gold" />
                        Accélérer via WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="rounded-full border border-royal/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-royal transition-colors hover:bg-ivory-soft"
                      >
                        Nouvelle réservation
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="booking-room"
                        className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                      >
                        Chambre ou Suite souhaitée
                      </label>
                      <select
                        id="booking-room"
                        value={selectedRoomId}
                        onChange={(e) => {
                          const nextId = e.target.value;
                          setSelectedRoomId(nextId);
                          const nextRoom = HOTEL_ROOMS.find(
                            (r) => r.id === nextId
                          );
                          if (nextRoom && guests > nextRoom.maxGuests) {
                            setGuests(nextRoom.maxGuests);
                          }
                        }}
                        className="mt-1.5 w-full rounded-xl border border-royal/20 bg-white px-4 py-3 text-sm font-medium text-royal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                      >
                        {HOTEL_ROOMS.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} — {formatXaf(room.priceXaf)} / nuit
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="check-in"
                          className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                        >
                          Arrivée (Check-in)
                        </label>
                        <div className="relative mt-1.5">
                          <input
                            id="check-in"
                            type="date"
                            required
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full rounded-xl border border-royal/20 bg-white px-3.5 py-2.5 text-sm text-royal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="check-out"
                          className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                        >
                          Départ (Check-out)
                        </label>
                        <div className="relative mt-1.5">
                          <input
                            id="check-out"
                            type="date"
                            required
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="w-full rounded-xl border border-royal/20 bg-white px-3.5 py-2.5 text-sm text-royal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="guests"
                          className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                        >
                          Voyageurs
                        </label>
                        <select
                          id="guests"
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="mt-1.5 w-full rounded-xl border border-royal/20 bg-white px-3.5 py-2.5 text-sm text-royal focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                        >
                          {Array.from(
                            { length: selectedRoom.maxGuests },
                            (_, idx) => idx + 1
                          ).map((count) => (
                            <option key={count} value={count}>
                              {count} personne{count > 1 ? "s" : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                        >
                          Nom &amp; Prénom *
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          required
                          placeholder="Ex. Jean-Paul Nkomo"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-royal/20 bg-white px-4 py-2.5 text-sm text-royal placeholder:text-royal/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                        >
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          required
                          placeholder="+237 6 XX XX XX XX"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-royal/20 bg-white px-4 py-2.5 text-sm text-royal placeholder:text-royal/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="customer-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                      >
                        Adresse e-mail (facultatif)
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        placeholder="votre.nom@entreprise.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-royal/20 bg-white px-4 py-2.5 text-sm text-royal placeholder:text-royal/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-gold/30 bg-ivory-soft/80 p-4">
                      <input
                        type="checkbox"
                        checked={airportTransfer}
                        onChange={(e) => setAirportTransfer(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-royal"
                      />
                      <span className="text-sm">
                        <strong className="block font-semibold text-royal">
                          Ajouter la navette Aéroport International de Douala
                        </strong>
                        <span className="text-xs text-royal/70">
                          Chauffeur privé à votre arrivée (+
                          {formatXaf(AIRPORT_TRANSFER_XAF)}, ou offerte en Suite
                          Prestige dès 3 nuits).
                        </span>
                      </span>
                    </label>

                    <div>
                      <label
                        htmlFor="special-requests"
                        className="block text-xs font-semibold uppercase tracking-wider text-bronze"
                      >
                        Demande particulière (heure d&apos;arrivée, étage, etc.)
                      </label>
                      <textarea
                        id="special-requests"
                        rows={2}
                        placeholder="Ex. Arrivée tardive vers 21h30, chambre calme côté cour..."
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-royal/20 bg-white px-4 py-2.5 text-sm text-royal placeholder:text-royal/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                      />
                    </div>

                    {errorMsg && (
                      <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-lg shadow-royal/15 transition-all hover:bg-royal-soft disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-gold" />
                          Enregistrement en cours...
                        </>
                      ) : (
                        <>
                          <Calendar className="h-4 w-4 text-gold" />
                          Confirmer ma demande de réservation ·{" "}
                          {formatXaf(estimatedTotal)}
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
    </>
  );
}
