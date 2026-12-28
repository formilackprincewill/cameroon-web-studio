"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Maximize2,
  MessageCircle,
  Plane,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ROOMS_CATALOG,
  calculateNights,
  formatXaf,
  getRoomById,
  type RoomCategory,
} from "@/lib/catalog";

interface BookingConfirmation {
  reference_code: string;
  status: string;
  room_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  guests: number;
  total_xaf: number;
  summary: string;
  whatsapp_url: string;
}

function getDefaultDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function BookingExperienceClient() {
  const [categoryFilter, setCategoryFilter] = useState<"all" | RoomCategory>(
    "all"
  );
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    ROOMS_CATALOG[1].id
  );
  const [checkIn, setCheckIn] = useState<string>(() => getDefaultDate(1));
  const [checkOut, setCheckOut] = useState<string>(() => getDefaultDate(3));
  const [arrivalTime, setArrivalTime] = useState<string>("15:00");
  const [guests, setGuests] = useState<number>(1);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [airportPickup, setAirportPickup] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const visibleRooms = useMemo(() => {
    if (categoryFilter === "all") return ROOMS_CATALOG;
    return ROOMS_CATALOG.filter((room) => room.category === categoryFilter);
  }, [categoryFilter]);

  const selectedRoom = useMemo(
    () => getRoomById(selectedRoomId) ?? ROOMS_CATALOG[0],
    [selectedRoomId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const estimatedTotal = useMemo(() => {
    if (nights < 1) return 0;
    return selectedRoom.priceXaf * nights;
  }, [nights, selectedRoom.priceXaf]);

  function handleSelectRoom(roomId: string) {
    setSelectedRoomId(roomId);
    const room = getRoomById(roomId);
    if (room && guests > room.maxGuests) {
      setGuests(room.maxGuests);
    }
    setConfirmation(null);
    setErrorMsg(null);
    const target = document.getElementById("reserver");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleCheckInChange(nextCheckIn: string) {
    setCheckIn(nextCheckIn);
    if (calculateNights(nextCheckIn, checkOut) < 1) {
      const d = new Date(`${nextCheckIn}T00:00:00Z`);
      if (!Number.isNaN(d.getTime())) {
        d.setUTCDate(d.getUTCDate() + 1);
        setCheckOut(d.toISOString().slice(0, 10));
      }
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (nights < 1) {
      setErrorMsg(
        "La date de départ doit être postérieure d'au moins 1 nuit à la date d'arrivée."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_id: selectedRoom.id,
          check_in: checkIn,
          check_out: checkOut,
          arrival_time: arrivalTime,
          guests,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          airport_pickup: airportPickup,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible de valider votre réservation pour le moment."
        );
        return;
      }

      setConfirmation(payload as BookingConfirmation);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setNotes("");
      setAirportPickup(false);
    } catch {
      setErrorMsg(
        "Erreur de connexion au serveur. Veuillez réessayer dans un instant."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Fallback ignored gracefully
    }
  }

  return (
    <>
      {/* Rooms & Suites Showcase */}
      <section id="chambres" className="bg-[#FAF8F4] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7C5A34]">
                Chambres &amp; Suites
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-medium leading-tight text-[#111827] sm:text-5xl">
                Des espaces contemporains conçus pour votre repos à Makepe.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                Literie haut de gamme, isolation acoustique, climatisation
                silencieuse et fibre optique dédiée dans chaque catégorie.
              </p>
            </div>

            <div className="inline-flex rounded-full border border-[#7C5A34]/20 bg-[#F3EFE6] p-1">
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
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    categoryFilter === tab.id
                      ? "bg-[#111827] text-[#FAF8F4] shadow-sm"
                      : "text-[#4B5563] hover:text-[#111827]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {visibleRooms.map((room) => {
              const isSelected = room.id === selectedRoom.id;
              return (
                <article
                  key={room.id}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                    isSelected
                      ? "border-[#C59B5F] ring-2 ring-[#C59B5F]/25 shadow-xl shadow-[#111827]/10"
                      : "border-[#7C5A34]/15 hover:border-[#C59B5F]/60 hover:shadow-lg hover:shadow-[#111827]/5"
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#111827]">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/75 via-transparent to-transparent" />

                    <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#111827]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] backdrop-blur-sm">
                        {room.category === "suite" ? "Suite" : "Chambre"}
                      </span>
                      {room.badge && (
                        <span className="rounded-full bg-[#C59B5F] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111827]">
                          {room.badge}
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FAF8F4]">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#C59B5F]">
                          Tarif Direct
                        </p>
                        <p className="font-editorial text-2xl font-semibold sm:text-3xl">
                          {formatXaf(room.priceXaf)}
                          <span className="font-body text-xs font-normal text-[#FAF8F4]/80">
                            {" "}
                            / nuit
                          </span>
                        </p>
                      </div>
                      {room.breakfastIncluded && (
                        <span className="rounded-full border border-[#FAF8F4]/25 bg-[#111827]/70 px-3 py-1 text-[11px] font-medium text-[#FAF8F4] backdrop-blur-sm">
                          Petit-déjeuner inclus
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-[#111827] sm:text-3xl">
                        {room.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#7C5A34]">
                        {room.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                        {room.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3 border-y border-[#7C5A34]/12 py-3.5 text-xs font-medium text-[#374151]">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-[#7C5A34]" />
                        {room.sizeSqm} m²
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#7C5A34]" />
                        Jusqu&apos;à {room.maxGuests} pers.
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-[#7C5A34]" />
                        {room.bedType}
                      </span>
                    </div>

                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-center gap-2 text-xs text-[#374151]"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#C59B5F]" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room.id)}
                        className={`w-full rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                          isSelected
                            ? "bg-[#C59B5F] text-[#111827] hover:bg-[#d6af74]"
                            : "bg-[#111827] text-[#FAF8F4] hover:bg-[#1f2937]"
                        }`}
                      >
                        {isSelected
                          ? "Sélectionnée · Finaliser ci-dessous"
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

      {/* Online Room Reservation Form */}
      <section
        id="reserver"
        className="border-t border-[#7C5A34]/15 bg-[#111827] py-20 text-[#FAF8F4] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C59B5F]">
                Réservation Directe
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-medium leading-tight text-[#FAF8F4] sm:text-5xl">
                Réservez votre séjour à l&apos;Hotel Zetta Douala.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F4]/75">
                Meilleur tarif garanti en direct, confirmation rapide par notre
                réception de Makepe et suivi de dossier en temps réel avec votre
                code <span className="font-semibold text-[#C59B5F]">HZD</span>.
              </p>

              {/* Live Price Summary Card */}
              <div className="mt-8 rounded-3xl border border-[#C59B5F]/30 bg-[#FAF8F4]/5 p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between border-b border-[#FAF8F4]/10 pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#C59B5F]">
                      Catégorie sélectionnée
                    </p>
                    <p className="font-editorial mt-1 text-2xl font-semibold text-[#FAF8F4]">
                      {selectedRoom.name}
                    </p>
                  </div>
                  <Sparkles className="h-5 w-5 text-[#C59B5F]" />
                </div>

                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between text-[#FAF8F4]/80">
                    <dt>Tarif par nuit</dt>
                    <dd className="font-medium text-[#FAF8F4]">
                      {formatXaf(selectedRoom.priceXaf)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-[#FAF8F4]/80">
                    <dt>Durée du séjour</dt>
                    <dd className="font-medium text-[#FAF8F4]">
                      {nights > 0
                        ? `${nights} nuit${nights > 1 ? "s" : ""}`
                        : "Dates à vérifier"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-[#FAF8F4]/80">
                    <dt>Voyageurs</dt>
                    <dd className="font-medium text-[#FAF8F4]">
                      {guests} personne{guests > 1 ? "s" : ""}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between text-[#FAF8F4]/80">
                    <dt>Petit-déjeuner</dt>
                    <dd className="font-medium text-[#C59B5F]">
                      {selectedRoom.breakfastIncluded
                        ? "Inclus"
                        : "En option sur place"}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-baseline justify-between border-t border-[#FAF8F4]/15 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F4]/70">
                    Total estimé
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-[#C59B5F]">
                    {nights > 0 ? formatXaf(estimatedTotal) : "—"}
                  </span>
                </div>
                <p className="mt-2 text-[11px] text-[#FAF8F4]/55">
                  Règlement flexible à la réception (Espèces FCFA, Orange Money,
                  MTN MoMo ou Carte bancaire).
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#C59B5F]/20 bg-[#FAF8F4] p-6 text-[#111827] shadow-2xl sm:p-8">
                {confirmation ? (
                  <div className="space-y-6">
                    <div className="flex items-start gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
                          Demande enregistrée
                        </p>
                        <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#111827]">
                          Merci ! Votre réservation est bien enregistrée.
                        </h3>
                        <p className="mt-1 text-sm text-[#374151]">
                          Conservez votre référence ci-dessous pour suivre la
                          confirmation de la réception en temps réel.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#111827] p-5 text-[#FAF8F4]">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#C59B5F]">
                          Code de réservation
                        </p>
                        <p className="mt-1 font-mono text-2xl font-bold tracking-wider">
                          {confirmation.reference_code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyCode(confirmation.reference_code)
                        }
                        className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/50 px-4 py-2 text-xs font-semibold text-[#C59B5F] transition-colors hover:bg-[#C59B5F] hover:text-[#111827]"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copié</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copier le code</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid gap-3 rounded-2xl border border-[#7C5A34]/15 bg-[#F3EFE6] p-5 text-sm sm:grid-cols-2">
                      <div>
                        <p className="text-xs text-[#6B7280]">Chambre</p>
                        <p className="font-semibold text-[#111827]">
                          {confirmation.room_name}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#6B7280]">Dates</p>
                        <p className="font-semibold text-[#111827]">
                          {confirmation.check_in} → {confirmation.check_out} (
                          {confirmation.nights} nuit
                          {confirmation.nights > 1 ? "s" : ""})
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#6B7280]">Voyageurs</p>
                        <p className="font-semibold text-[#111827]">
                          {confirmation.guests} personne
                          {confirmation.guests > 1 ? "s" : ""}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#6B7280]">Total estimé</p>
                        <p className="font-semibold text-[#7C5A34]">
                          {formatXaf(confirmation.total_xaf)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={confirmation.whatsapp_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition-colors hover:bg-[#1f2937]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
                        <span>Confirmer sur WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="rounded-full border border-[#111827]/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#111827] transition-colors hover:border-[#111827]"
                      >
                        Nouvelle réservation
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex items-center justify-between border-b border-[#7C5A34]/15 pb-4">
                      <div>
                        <h3 className="font-editorial text-2xl font-semibold text-[#111827]">
                          Détails de votre séjour
                        </h3>
                        <p className="text-xs text-[#6B7280]">
                          Calcul automatique multi-nuits en FCFA (XAF)
                        </p>
                      </div>
                      <CalendarDays className="h-5 w-5 text-[#7C5A34]" />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-room"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                      >
                        Chambre ou Suite
                      </label>
                      <select
                        id="booking-room"
                        value={selectedRoom.id}
                        onChange={(e) => {
                          const nextId = e.target.value;
                          setSelectedRoomId(nextId);
                          const room = getRoomById(nextId);
                          if (room && guests > room.maxGuests) {
                            setGuests(room.maxGuests);
                          }
                        }}
                        className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-white px-4 py-3 text-sm font-medium text-[#111827] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      >
                        {ROOMS_CATALOG.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} — {formatXaf(room.priceXaf)} / nuit
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-checkin"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                        >
                          Date d&apos;arrivée
                        </label>
                        <input
                          id="booking-checkin"
                          type="date"
                          required
                          value={checkIn}
                          onChange={(e) => handleCheckInChange(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-checkout"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                        >
                          Date de départ
                        </label>
                        <input
                          id="booking-checkout"
                          type="date"
                          required
                          value={checkOut}
                          min={checkIn}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-guests"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                        >
                          Nombre de voyageurs (max {selectedRoom.maxGuests})
                        </label>
                        <select
                          id="booking-guests"
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                        >
                          {Array.from(
                            { length: selectedRoom.maxGuests },
                            (_, idx) => idx + 1
                          ).map((count) => (
                            <option key={count} value={count}>
                              {count} voyageur{count > 1 ? "s" : ""}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-arrival-time"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                        >
                          Heure d&apos;arrivée estimée
                        </label>
                        <input
                          id="booking-arrival-time"
                          type="time"
                          value={arrivalTime}
                          onChange={(e) => setArrivalTime(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                        >
                          Nom complet *
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          placeholder="Ex. Jean-Paul Mballa"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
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
                          className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                      >
                        Adresse e-mail (optionnel)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        placeholder="nom@entreprise.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>

                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#7C5A34]/20 bg-[#F3EFE6] px-4 py-3">
                      <input
                        type="checkbox"
                        checked={airportPickup}
                        onChange={(e) => setAirportPickup(e.target.checked)}
                        className="h-4 w-4 rounded border-[#7C5A34] accent-[#111827]"
                      />
                      <Plane className="h-4 w-4 shrink-0 text-[#7C5A34]" />
                      <span className="text-xs font-medium text-[#111827]">
                        Je souhaite organiser un transfert depuis
                        l&apos;Aéroport International de Douala (DLA)
                      </span>
                    </label>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#374151]"
                      >
                        Demandes particulières (étage calme, lit bébé, facture
                        société…)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        placeholder="Précisez toute préférence pour votre séjour à Makepe..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#7C5A34]/25 bg-white px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>

                    {errorMsg && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting || nights < 1}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition-all hover:bg-[#1f2937] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-[#C59B5F]" />
                          <span>Enregistrement en cours...</span>
                        </>
                      ) : (
                        <span>
                          Confirmer la demande ·{" "}
                          {nights > 0 ? formatXaf(estimatedTotal) : "—"}
                        </span>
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
