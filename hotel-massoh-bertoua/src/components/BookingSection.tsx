"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  Loader2,
  Maximize2,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import {
  ADDON_PRICES,
  calculateNights,
  formatFrenchDate,
  formatXaf,
  getTodayIsoDate,
  HOTEL_INFO,
  ROOM_TIERS,
} from "@/lib/hotel-data";
import type { BookingBreakdown, StudioRecord } from "@/lib/types";

interface BookingReceipt {
  booking_code: string;
  record: StudioRecord;
  breakdown: BookingBreakdown;
  whatsapp_url: string;
}

export function BookingSection() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOM_TIERS[1].id);
  const [checkIn, setCheckIn] = useState<string>(() => getTodayIsoDate(1));
  const [checkOut, setCheckOut] = useState<string>(() => getTodayIsoDate(3));
  const [guests, setGuests] = useState<number>(1);
  const [includeBreakfast, setIncludeBreakfast] = useState<boolean>(true);
  const [includeMeetingRoom, setIncludeMeetingRoom] = useState<boolean>(false);

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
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

  const livePricing = useMemo(() => {
    const roomSubtotal = selectedRoom.priceXaf * nights;
    const breakfastSubtotal = includeBreakfast
      ? ADDON_PRICES.breakfastPerNightXaf * nights
      : 0;
    const meetingRoomSubtotal = includeMeetingRoom
      ? ADDON_PRICES.meetingRoomFlatXaf
      : 0;
    return {
      roomSubtotal,
      breakfastSubtotal,
      meetingRoomSubtotal,
      total: roomSubtotal + breakfastSubtotal + meetingRoomSubtotal,
    };
  }, [selectedRoom, nights, includeBreakfast, includeMeetingRoom]);

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setReceipt(null);
    setErrorMsg(null);
    const bookingEl = document.getElementById("reservation");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckIn(nextCheckIn);
    if (nextCheckIn && checkOut && nextCheckIn >= checkOut) {
      const next = new Date(`${nextCheckIn}T00:00:00Z`);
      if (!Number.isNaN(next.getTime())) {
        next.setUTCDate(next.getUTCDate() + 1);
        setCheckOut(next.toISOString().slice(0, 10));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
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
          include_breakfast: includeBreakfast,
          include_meeting_room: includeMeetingRoom,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Une erreur est survenue lors de l'enregistrement de votre réservation."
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
        `Connexion impossible. Appelez directement la réception au ${HOTEL_INFO.phonePrimary}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Clipboard API may be restricted in some browsers
    }
  };

  return (
    <>
      {/* SECTION: CHAMBRES & SUITES */}
      <section
        id="chambres"
        className="border-t border-[#132238]/10 bg-[#FAF8F4] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C59B5F]">
                Hébergement à Nkolbikon · Bertoua
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[#132238] sm:text-5xl">
                Chambres &amp; Suites Climatisées
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#132238]/75">
                Quatre catégories pensées pour les déplacements professionnels,
                les délégations ONG et les séjours familiaux dans la Région de
                l&apos;Est. Tarifs directs réception, sans commission.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#1E4631]/20 bg-[#1E4631]/8 px-4 py-2 text-xs font-semibold text-[#1E4631] md:self-auto">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B5F]" />
              <span>Check-in {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}</span>
            </div>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {ROOM_TIERS.map((room) => {
              const isSelected = room.id === selectedRoomId;
              return (
                <article
                  key={room.id}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                    isSelected
                      ? "border-[#C59B5F] shadow-xl ring-1 ring-[#C59B5F]/40"
                      : "border-[#132238]/10 shadow-sm hover:-translate-y-1 hover:shadow-lg"
                  }`}
                >
                  <div className="relative h-64 overflow-hidden bg-[#132238]">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#132238]/75 via-[#132238]/15 to-transparent" />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      {room.badge && (
                        <span className="rounded-full bg-[#FAF8F4]/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#132238] shadow-sm">
                          {room.badge}
                        </span>
                      )}
                      {isSelected && (
                        <span className="rounded-full bg-[#1E4631] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F4]">
                          Sélectionnée
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FAF8F4]">
                      <div>
                        <p className="text-xs font-medium text-[#C59B5F]">
                          {room.subtitle}
                        </p>
                        <h3 className="font-editorial text-2xl font-semibold sm:text-3xl">
                          {room.name}
                        </h3>
                      </div>
                      <div className="rounded-2xl bg-[#132238]/85 px-3.5 py-2 text-right backdrop-blur-sm">
                        <p className="text-lg font-bold leading-none text-[#FAF8F4]">
                          {formatXaf(room.priceXaf)}
                        </p>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#C59B5F]">
                          par nuit
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-4 border-b border-[#132238]/10 pb-4 text-xs font-medium text-[#132238]/70">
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

                    <p className="mt-4 text-sm leading-relaxed text-[#132238]/75">
                      {room.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-start gap-2 text-xs text-[#132238]/80"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E4631]" />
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
                            ? "bg-[#1E4631] text-[#FAF8F4] shadow-sm"
                            : "bg-[#132238] text-[#FAF8F4] hover:bg-[#1E4631]"
                        }`}
                      >
                        {isSelected
                          ? "Chambre sélectionnée — Compléter ci-dessous"
                          : "Réserver cette catégorie"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: MOTEUR DE RÉSERVATION DIRECTE */}
      <section
        id="reservation"
        className="border-t border-[#132238]/10 bg-[#132238] py-20 text-[#FAF8F4] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C59B5F]">
              Moteur de Réservation Directe
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold sm:text-5xl">
              Calculez votre séjour &amp; réservez en 1 minute
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/75 sm:text-base">
              Confirmation immédiate avec numéro de dossier{" "}
              <span className="font-semibold text-[#C59B5F]">HMA-2027-XXXX</span>{" "}
              enregistré directement auprès de la réception d&apos;Hotel Massoh.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Formulaire ou Reçu */}
            <div className="lg:col-span-7">
              {receipt ? (
                <div className="rounded-3xl border border-[#C59B5F]/40 bg-[#FAF8F4] p-6 text-[#132238] shadow-2xl sm:p-8">
                  <div className="flex items-start justify-between gap-4 border-b border-[#132238]/10 pb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E4631]/12 text-[#1E4631]">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1E4631]">
                          Réservation enregistrée
                        </p>
                        <h3 className="font-editorial text-2xl font-semibold text-[#132238] sm:text-3xl">
                          Reçu de Réservation Directe
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl border border-[#C59B5F]/40 bg-[#C59B5F]/10 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A6530]">
                      Votre code de suivi officiel
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                      <p className="font-mono text-2xl font-bold tracking-wider text-[#132238]">
                        {receipt.booking_code}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(receipt.booking_code)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#132238]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#132238] transition-colors hover:bg-[#132238] hover:text-[#FAF8F4]"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#1E4631]" />
                            Copié !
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

                  <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div className="rounded-xl bg-white p-3.5 shadow-xs">
                      <dt className="text-xs text-[#132238]/60">Client</dt>
                      <dd className="mt-0.5 font-semibold text-[#132238]">
                        {receipt.record.customer_name}
                      </dd>
                      <dd className="text-xs text-[#132238]/70">
                        {receipt.record.customer_phone}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5 shadow-xs">
                      <dt className="text-xs text-[#132238]/60">Hébergement</dt>
                      <dd className="mt-0.5 font-semibold text-[#132238]">
                        {receipt.record.selection_title}
                      </dd>
                      <dd className="text-xs text-[#132238]/70">
                        {receipt.record.quantity_or_guests} personne
                        {receipt.record.quantity_or_guests > 1 ? "s" : ""}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5 shadow-xs">
                      <dt className="text-xs text-[#132238]/60">Dates du séjour</dt>
                      <dd className="mt-0.5 font-semibold text-[#132238]">
                        {formatFrenchDate(receipt.record.scheduled_date)} →{" "}
                        {formatFrenchDate(receipt.record.end_date)}
                      </dd>
                      <dd className="text-xs text-[#132238]/70">
                        Arrivée dès {HOTEL_INFO.checkInTime} · Départ{" "}
                        {HOTEL_INFO.checkOutTime}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-white p-3.5 shadow-xs">
                      <dt className="text-xs text-[#132238]/60">Montant estimé</dt>
                      <dd className="mt-0.5 text-lg font-bold text-[#1E4631]">
                        {formatXaf(receipt.breakdown.total_xaf)}
                      </dd>
                      <dd className="text-xs text-[#132238]/70">
                        Règlement à l&apos;arrivée ou sur facture proforma
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1E4631] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] shadow-md transition-all hover:bg-[#132238]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C59B5F]" />
                      Partager sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setNotes("");
                      }}
                      className="inline-flex items-center justify-center rounded-full border border-[#132238]/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#132238] transition-colors hover:bg-[#132238]/5"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-white/10 bg-[#FAF8F4] p-6 text-[#132238] shadow-2xl sm:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-room"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        Catégorie d&apos;hébergement
                      </label>
                      <select
                        id="booking-room"
                        value={selectedRoomId}
                        onChange={(e) => setSelectedRoomId(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm font-medium text-[#132238] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      >
                        {ROOM_TIERS.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} — {formatXaf(room.priceXaf)} / nuit
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-checkin"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        Date d&apos;arrivée
                      </label>
                      <div className="relative mt-2">
                        <Calendar className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#C59B5F]" />
                        <input
                          id="booking-checkin"
                          type="date"
                          required
                          min={getTodayIsoDate(0)}
                          value={checkIn}
                          onChange={(e) => handleCheckInChange(e.target.value)}
                          className="w-full rounded-xl border border-[#132238]/15 bg-white py-3 pl-10 pr-3.5 text-sm text-[#132238] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-checkout"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        Date de départ
                      </label>
                      <div className="relative mt-2">
                        <Calendar className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#C59B5F]" />
                        <input
                          id="booking-checkout"
                          type="date"
                          required
                          min={checkIn || getTodayIsoDate(1)}
                          value={checkOut}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full rounded-xl border border-[#132238]/15 bg-white py-3 pl-10 pr-3.5 text-sm text-[#132238] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        Nombre d&apos;occupants
                      </label>
                      <select
                        id="booking-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} personne{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="Ex. Jean-Paul Nkoa"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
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
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        E-mail (optionnel)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        placeholder="nom@organisation.org"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-3 text-sm text-[#132238] placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>

                    {/* Options additionnelles */}
                    <div className="sm:col-span-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70">
                        Options de séjour
                      </p>
                      <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                        <label
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                            includeBreakfast
                              ? "border-[#1E4631] bg-[#1E4631]/6"
                              : "border-[#132238]/15 bg-white hover:border-[#C59B5F]/60"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={includeBreakfast}
                            onChange={(e) =>
                              setIncludeBreakfast(e.target.checked)
                            }
                            className="mt-1 h-4 w-4 accent-[#1E4631]"
                          />
                          <div>
                            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132238]">
                              <Coffee className="h-3.5 w-3.5 text-[#C59B5F]" />
                              Petit-Déjeuner
                            </p>
                            <p className="mt-0.5 text-xs text-[#132238]/65">
                              +{formatXaf(ADDON_PRICES.breakfastPerNightXaf)} / nuit
                            </p>
                          </div>
                        </label>

                        <label
                          className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                            includeMeetingRoom
                              ? "border-[#1E4631] bg-[#1E4631]/6"
                              : "border-[#132238]/15 bg-white hover:border-[#C59B5F]/60"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={includeMeetingRoom}
                            onChange={(e) =>
                              setIncludeMeetingRoom(e.target.checked)
                            }
                            className="mt-1 h-4 w-4 accent-[#1E4631]"
                          />
                          <div>
                            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#132238]">
                              <Briefcase className="h-3.5 w-3.5 text-[#C59B5F]" />
                              Salle de Réunion
                            </p>
                            <p className="mt-0.5 text-xs text-[#132238]/65">
                              +{formatXaf(ADDON_PRICES.meetingRoomFlatXaf)} (forfait)
                            </p>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#132238]/70"
                      >
                        Heure d&apos;arrivée ou demandes spéciales (optionnel)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={2}
                        placeholder="Ex. Arrivée tardive vers 20h, besoin de facture proforma ONG..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#132238]/15 bg-white px-4 py-2.5 text-sm text-[#132238] placeholder:text-[#132238]/40 focus:border-[#C59B5F] focus:outline-none focus:ring-2 focus:ring-[#C59B5F]/25"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E4631] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F4] shadow-lg transition-all hover:bg-[#132238] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enregistrement en cours...
                      </>
                    ) : (
                      <>Confirmer la réservation · {formatXaf(livePricing.total)}</>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Récapitulatif interactif XAF */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 rounded-3xl border border-[#C59B5F]/30 bg-white/5 p-6 backdrop-blur-md sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B5F]">
                  Récapitulatif en temps réel
                </p>
                <h3 className="font-editorial mt-2 text-3xl font-semibold text-[#FAF8F4]">
                  {selectedRoom.name}
                </h3>
                <p className="mt-1 text-xs text-[#FAF8F4]/70">
                  {selectedRoom.surface} · {selectedRoom.bedding} · {guests}{" "}
                  personne{guests > 1 ? "s" : ""}
                </p>

                <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={selectedRoom.image}
                    alt={selectedRoom.name}
                    className="h-40 w-full object-cover"
                  />
                </div>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-center justify-between text-[#FAF8F4]/80">
                    <span>
                      Hébergement ({nights} nuit{nights > 1 ? "s" : ""} ×{" "}
                      {formatXaf(selectedRoom.priceXaf)})
                    </span>
                    <span className="font-semibold text-[#FAF8F4]">
                      {formatXaf(livePricing.roomSubtotal)}
                    </span>
                  </div>

                  {includeBreakfast && (
                    <div className="flex items-center justify-between text-[#FAF8F4]/80">
                      <span>
                        Petit-Déjeuner ({nights} nuit{nights > 1 ? "s" : ""})
                      </span>
                      <span className="font-semibold text-[#FAF8F4]">
                        {formatXaf(livePricing.breakfastSubtotal)}
                      </span>
                    </div>
                  )}

                  {includeMeetingRoom && (
                    <div className="flex items-center justify-between text-[#FAF8F4]/80">
                      <span>Salle de Réunion (forfait)</span>
                      <span className="font-semibold text-[#FAF8F4]">
                        {formatXaf(livePricing.meetingRoomSubtotal)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between border-t border-white/15 pt-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
                      Total estimé (XAF)
                    </span>
                    <span className="font-editorial text-3xl font-bold text-[#FAF8F4]">
                      {formatXaf(livePricing.total)}
                    </span>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-[#FAF8F4]/75">
                  <p className="font-semibold text-[#C59B5F]">
                    Garantie Réservation Directe Hotel Massoh
                  </p>
                  <p className="mt-1">
                    Aucun prépaiement carte bancaire requis en ligne. Règlement
                    à la réception en espèces, Mobile Money ou par bon de
                    commande / facture proforma pour les ONG &amp; entreprises.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
