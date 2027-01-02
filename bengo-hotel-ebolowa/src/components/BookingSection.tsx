"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  CalendarDays,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  Maximize2,
  MessageCircle,
  Presentation,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ADDON_PRICES,
  calculateNights,
  formatFrenchDate,
  formatXaf,
  HOTEL_INFO,
  ROOM_TIERS,
} from "@/lib/hotel-data";
import type { BookingBreakdown, StudioRecord } from "@/lib/types";

function getIsoOffsetDate(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

interface BookingReceipt {
  booking_code: string;
  record: StudioRecord;
  breakdown: BookingBreakdown;
  whatsapp_url: string;
}

export function BookingSection() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOM_TIERS[1].id);
  const [checkIn, setCheckIn] = useState<string>(() => getIsoOffsetDate(1));
  const [checkOut, setCheckOut] = useState<string>(() => getIsoOffsetDate(3));
  const [guests, setGuests] = useState<number>(1);
  const [includeBreakfast, setIncludeBreakfast] = useState<boolean>(true);
  const [includeConference, setIncludeConference] = useState<boolean>(false);

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const selectedRoom = useMemo(
    () => ROOM_TIERS.find((r) => r.id === selectedRoomId) ?? ROOM_TIERS[0],
    [selectedRoomId]
  );

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const datesInvalid = useMemo(() => {
    const start = new Date(`${checkIn}T00:00:00Z`);
    const end = new Date(`${checkOut}T00:00:00Z`);
    return Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start;
  }, [checkIn, checkOut]);

  const pricing = useMemo(() => {
    const roomSubtotal = selectedRoom.priceXaf * nights;
    const breakfastSubtotal = includeBreakfast
      ? ADDON_PRICES.fullBreakfastPerNightXaf * nights
      : 0;
    const conferenceSubtotal = includeConference
      ? ADDON_PRICES.conferenceRoomFlatXaf
      : 0;
    return {
      roomSubtotal,
      breakfastSubtotal,
      conferenceSubtotal,
      total: roomSubtotal + breakfastSubtotal + conferenceSubtotal,
    };
  }, [selectedRoom, nights, includeBreakfast, includeConference]);

  function handleSelectRoom(roomId: string) {
    setSelectedRoomId(roomId);
    setReceipt(null);
    setErrorMsg(null);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (datesInvalid) {
      setErrorMsg(
        "La date de départ doit être postérieure à la date d'arrivée."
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
          guests,
          include_breakfast: includeBreakfast,
          include_conference: includeConference,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Impossible de finaliser la réservation. Veuillez vérifier vos champs."
        );
        return;
      }

      setReceipt({
        booking_code: data.booking_code,
        record: data.record,
        breakdown: data.breakdown,
        whatsapp_url: data.whatsapp_url,
      });
    } catch {
      setErrorMsg(
        "Erreur de connexion au serveur. Veuillez réessayer ou contacter la réception sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="chambres" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-cocoa/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-cocoa uppercase">
              <span className="h-px w-8 bg-gold" />
              Hébergement & Prestige
            </span>
            <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-pine sm:text-5xl">
              Chambres &amp; Suites d&apos;Exception
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
              Quatre catégories pensées pour le repos, les missions officielles
              et les séjours d&apos;affaires à Ebolowa. Tarifs transparents en
              FCFA, sans intermédiaire.
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-xs font-medium tracking-[0.16em] text-cocoa/70 uppercase">
              Check-in {HOTEL_INFO.checkInTime} • Check-out{" "}
              {HOTEL_INFO.checkOutTime}
            </p>
            <p className="mt-1 text-sm font-medium text-pine">
              Meilleur tarif garanti en réservation directe
            </p>
          </div>
        </div>

        {/* 4 Room Cards */}
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {ROOM_TIERS.map((room) => {
            const isSelected = room.id === selectedRoomId;
            return (
              <article
                key={room.id}
                className={`group overflow-hidden rounded-sm border bg-white transition duration-300 ${
                  isSelected
                    ? "border-gold shadow-xl shadow-pine/10 ring-1 ring-gold/40"
                    : "border-cocoa/12 shadow-sm hover:border-gold/60 hover:shadow-lg"
                }`}
              >
                <div className="relative h-64 overflow-hidden bg-pine">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pine/85 via-pine/20 to-transparent" />

                  {room.badge && (
                    <span className="absolute top-4 left-4 rounded-sm bg-gold px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-pine uppercase shadow-sm">
                      {room.badge}
                    </span>
                  )}

                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4 text-cream">
                    <div>
                      <p className="text-xs tracking-wider text-gold-light uppercase">
                        {room.subtitle}
                      </p>
                      <h3 className="mt-0.5 font-editorial text-2xl font-semibold sm:text-3xl">
                        {room.name}
                      </h3>
                    </div>
                    <div className="shrink-0 rounded-sm border border-gold/40 bg-pine/90 px-3 py-1.5 text-right backdrop-blur-sm">
                      <p className="font-editorial text-xl font-bold text-gold-light">
                        {formatXaf(room.priceXaf)}
                      </p>
                      <p className="text-[10px] tracking-wider text-cream/75 uppercase">
                        par nuit
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-4 border-b border-cocoa/10 pb-4 text-xs font-medium text-cocoa/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-gold" />
                      {room.surface}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-gold" />
                      {room.bedding}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-gold" />
                      Jusqu&apos;à {room.maxGuests} pers.
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink/75">
                    {room.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {room.amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="rounded-sm border border-cocoa/10 bg-cream px-2.5 py-1 text-xs text-ink/80"
                      >
                        {amenity}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-cocoa/70">
                      Annulation flexible à la réception
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition ${
                        isSelected
                          ? "bg-pine text-gold-light"
                          : "border border-pine bg-transparent text-pine hover:bg-pine hover:text-cream"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Sélectionnée
                        </>
                      ) : (
                        "Choisir cette catégorie"
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Direct Booking Engine */}
        <div
          id="reserver"
          className="mt-20 scroll-mt-24 overflow-hidden rounded-sm border border-gold/35 bg-white shadow-xl shadow-pine/8"
        >
          <div className="border-b border-gold/25 bg-pine px-6 py-7 text-cream sm:px-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Moteur de Réservation en Direct
                </span>
                <h3 className="mt-1.5 font-editorial text-3xl font-semibold sm:text-4xl">
                  Réservez votre séjour au Bengo Hotel
                </h3>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-cream/75">
                Obtenez immédiatement votre code de confirmation{" "}
                <strong className="text-gold-light">BHE-2027-XXXX</strong> et
                transmettez votre dossier en un clic à la réception WhatsApp.
              </p>
            </div>
          </div>

          {receipt ? (
            <div className="p-6 sm:p-10">
              <div className="rounded-sm border border-emerald-800/25 bg-emerald-950/[0.04] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-6 border-b border-emerald-900/15 pb-6 md:flex-row md:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pine text-gold">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.2em] text-emerald-900 uppercase">
                        Réservation enregistrée
                      </p>
                      <h4 className="mt-1 font-editorial text-3xl font-semibold text-pine">
                        Merci, {receipt.record.customer_name}
                      </h4>
                      <p className="mt-1 text-sm text-ink/75">
                        Votre demande est transmise à notre réception au
                        Carrefour Elat. Conservez votre code pour suivre la
                        confirmation en direct.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-sm border border-gold/50 bg-pine px-5 py-4 text-center text-cream">
                    <p className="text-[10px] tracking-[0.22em] text-gold-light uppercase">
                      Code de Réservation
                    </p>
                    <p className="mt-1 font-mono text-xl font-bold tracking-wider text-gold">
                      {receipt.booking_code}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.booking_code)}
                      className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-cream/80 transition hover:text-gold"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-gold" />
                          Code copié
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copier le code
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div className="space-y-2.5 text-sm">
                    <p className="text-xs font-semibold tracking-[0.16em] text-cocoa uppercase">
                      Détails du Séjour
                    </p>
                    <p>
                      <span className="text-ink/65">Hébergement :</span>{" "}
                      <strong className="text-pine">
                        {receipt.record.selection_title}
                      </strong>
                    </p>
                    <p>
                      <span className="text-ink/65">Arrivée :</span>{" "}
                      <strong className="text-pine">
                        {formatFrenchDate(receipt.record.scheduled_date)} (à
                        partir de {HOTEL_INFO.checkInTime})
                      </strong>
                    </p>
                    <p>
                      <span className="text-ink/65">Départ :</span>{" "}
                      <strong className="text-pine">
                        {formatFrenchDate(receipt.record.end_date)} (avant{" "}
                        {HOTEL_INFO.checkOutTime})
                      </strong>
                    </p>
                    <p>
                      <span className="text-ink/65">Occupants :</span>{" "}
                      <strong className="text-pine">
                        {receipt.record.quantity_or_guests} personne
                        {receipt.record.quantity_or_guests > 1 ? "s" : ""}
                      </strong>
                    </p>
                  </div>

                  <div className="rounded-sm border border-cocoa/12 bg-white p-4 text-sm">
                    <p className="text-xs font-semibold tracking-[0.16em] text-cocoa uppercase">
                      Récapitulatif Tarifaire
                    </p>
                    <div className="mt-3 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-ink/70">
                          Chambre ({receipt.breakdown.nights} nuit
                          {receipt.breakdown.nights > 1 ? "s" : ""})
                        </span>
                        <span className="font-medium text-pine">
                          {formatXaf(receipt.breakdown.room_subtotal_xaf)}
                        </span>
                      </div>
                      {receipt.breakdown.breakfast_subtotal_xaf > 0 && (
                        <div className="flex justify-between">
                          <span className="text-ink/70">
                            Petit-Déjeuner Complet
                          </span>
                          <span className="font-medium text-pine">
                            {formatXaf(
                              receipt.breakdown.breakfast_subtotal_xaf
                            )}
                          </span>
                        </div>
                      )}
                      {receipt.breakdown.conference_subtotal_xaf > 0 && (
                        <div className="flex justify-between">
                          <span className="text-ink/70">
                            Accès Salle de Conférence
                          </span>
                          <span className="font-medium text-pine">
                            {formatXaf(
                              receipt.breakdown.conference_subtotal_xaf
                            )}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between border-t border-cocoa/15 pt-2.5 text-base font-bold text-pine">
                        <span>Total Estimé</span>
                        <span className="text-cocoa">
                          {formatXaf(receipt.breakdown.total_xaf)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={receipt.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-emerald-700 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Envoyer sur WhatsApp Réception
                  </a>
                  <a
                    href="#suivi"
                    className="inline-flex items-center gap-2 rounded-sm border border-pine px-5 py-3 text-xs font-semibold tracking-[0.14em] text-pine uppercase transition hover:bg-pine hover:text-cream"
                  >
                    Suivre ce dossier
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setErrorMsg(null);
                    }}
                    className="ml-auto text-xs font-medium text-cocoa underline underline-offset-4 hover:text-pine"
                  >
                    Nouvelle réservation
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12"
            >
              {/* Left: Form Inputs */}
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <label
                    htmlFor="room_id"
                    className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                  >
                    Catégorie d&apos;hébergement
                  </label>
                  <select
                    id="room_id"
                    value={selectedRoomId}
                    onChange={(e) => setSelectedRoomId(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-4 py-3 text-sm font-medium text-pine focus:border-gold focus:bg-white focus:outline-none"
                  >
                    {ROOM_TIERS.map((room) => (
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
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      Date d&apos;arrivée
                    </label>
                    <input
                      id="check_in"
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="check_out"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      Date de départ
                    </label>
                    <input
                      id="check_out"
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      Occupants
                    </label>
                    <select
                      id="guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine focus:border-gold focus:bg-white focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <option key={num} value={num}>
                          {num} personne{num > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Options */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold tracking-[0.14em] text-cocoa uppercase">
                    Prestations Optionnelles
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-sm border p-3.5 transition ${
                        includeBreakfast
                          ? "border-gold bg-cream"
                          : "border-cocoa/15 bg-white hover:border-gold/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={includeBreakfast}
                        onChange={(e) => setIncludeBreakfast(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-pine"
                      />
                      <div className="text-xs">
                        <span className="flex items-center gap-1.5 font-semibold text-pine">
                          <Coffee className="h-3.5 w-3.5 text-gold" />
                          Petit-Déjeuner Complet
                        </span>
                        <span className="mt-0.5 block text-ink/70">
                          +{formatXaf(ADDON_PRICES.fullBreakfastPerNightXaf)} /
                          nuit
                        </span>
                      </div>
                    </label>

                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-sm border p-3.5 transition ${
                        includeConference
                          ? "border-gold bg-cream"
                          : "border-cocoa/15 bg-white hover:border-gold/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={includeConference}
                        onChange={(e) => setIncludeConference(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-pine"
                      />
                      <div className="text-xs">
                        <span className="flex items-center gap-1.5 font-semibold text-pine">
                          <Presentation className="h-3.5 w-3.5 text-gold" />
                          Salle de Conférence
                        </span>
                        <span className="mt-0.5 block text-ink/70">
                          +{formatXaf(ADDON_PRICES.conferenceRoomFlatXaf)}{" "}
                          (forfait)
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="customer_name"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="customer_name"
                      type="text"
                      required
                      placeholder="Ex. Jean-Marc Evina"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine placeholder:text-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="customer_phone"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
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
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine placeholder:text-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="customer_email"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      E-mail (optionnel)
                    </label>
                    <input
                      id="customer_email"
                      type="email"
                      placeholder="nom@domaine.cm"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine placeholder:text-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold tracking-[0.14em] text-cocoa uppercase"
                    >
                      Demandes particulières
                    </label>
                    <input
                      id="notes"
                      type="text"
                      placeholder="Heure d'arrivée, facture société..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-cocoa/20 bg-cream/60 px-3.5 py-2.5 text-sm text-pine placeholder:text-ink/40 focus:border-gold focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="rounded-sm border border-rose-800/30 bg-rose-950/5 px-4 py-3 text-sm text-rose-900">
                    {errorMsg}
                  </div>
                )}
              </div>

              {/* Right: Live Summary Calculator */}
              <div className="flex flex-col justify-between rounded-sm border border-gold/30 bg-cream p-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-cocoa uppercase">
                    Estimation en Temps Réel
                  </p>
                  <h4 className="mt-2 font-editorial text-2xl font-semibold text-pine">
                    {selectedRoom.name}
                  </h4>
                  <p className="mt-1 flex items-center gap-2 text-xs text-ink/70">
                    <CalendarDays className="h-3.5 w-3.5 text-gold" />
                    {datesInvalid ? (
                      <span className="text-rose-800">
                        Vérifiez vos dates de séjour
                      </span>
                    ) : (
                      <span>
                        {nights} nuit{nights > 1 ? "s" : ""} • {guests} personne
                        {guests > 1 ? "s" : ""}
                      </span>
                    )}
                  </p>

                  <div className="mt-6 space-y-3 border-y border-cocoa/15 py-5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-ink/75">
                        {formatXaf(selectedRoom.priceXaf)} × {nights} nuit
                        {nights > 1 ? "s" : ""}
                      </span>
                      <span className="font-semibold text-pine">
                        {formatXaf(pricing.roomSubtotal)}
                      </span>
                    </div>

                    {includeBreakfast && (
                      <div className="flex justify-between">
                        <span className="text-ink/75">
                          Petit-Déjeuner ({nights} nuit
                          {nights > 1 ? "s" : ""})
                        </span>
                        <span className="font-semibold text-pine">
                          {formatXaf(pricing.breakfastSubtotal)}
                        </span>
                      </div>
                    )}

                    {includeConference && (
                      <div className="flex justify-between">
                        <span className="text-ink/75">
                          Salle de Conférence (forfait)
                        </span>
                        <span className="font-semibold text-pine">
                          {formatXaf(pricing.conferenceSubtotal)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline justify-between">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-cocoa uppercase">
                        Total Estimé
                      </p>
                      <p className="text-[11px] text-ink/60">
                        Règlement à l&apos;arrivée ou par Mobile Money
                      </p>
                    </div>
                    <p className="font-editorial text-3xl font-bold text-pine">
                      {formatXaf(pricing.total)}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={submitting || datesInvalid}
                    className="w-full rounded-sm bg-pine px-6 py-4 text-xs font-semibold tracking-[0.18em] text-gold-light uppercase shadow-md transition hover:bg-pine-light disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting
                      ? "Enregistrement en cours..."
                      : "Confirmer ma Réservation en Direct"}
                  </button>
                  <p className="mt-3 text-center text-[11px] leading-relaxed text-ink/65">
                    Aucun paiement par carte requis en ligne. Confirmation
                    rapide par la réception ({HOTEL_INFO.phonePrimary}).
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
