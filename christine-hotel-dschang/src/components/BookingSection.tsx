"use client";

import { useMemo, useState } from "react";
import {
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Compass,
  Loader2,
  Maximize2,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BREAKFAST_PRICE_PER_NIGHT_XAF,
  EXCURSION_FLAT_PRICE_XAF,
  ROOM_TIERS,
  calculateNights,
  calculateStayPricing,
  formatXaf,
  getDefaultDates,
} from "@/lib/hotel-data";

interface BookingReceipt {
  reference_code: string;
  customer_name: string;
  customer_phone: string;
  room_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  guest_count: number;
  include_breakfast: boolean;
  include_excursion: boolean;
  room_subtotal_xaf: number;
  breakfast_total_xaf: number;
  excursion_total_xaf: number;
  total_xaf: number;
  whatsapp_url: string;
}

export function BookingSection() {
  const defaults = useMemo(() => getDefaultDates(), []);

  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOM_TIERS[2].id);
  const [checkIn, setCheckIn] = useState<string>(defaults.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaults.checkOut);
  const [guestCount, setGuestCount] = useState<number>(2);
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [includeBreakfast, setIncludeBreakfast] = useState<boolean>(true);
  const [includeExcursion, setIncludeExcursion] = useState<boolean>(false);

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const selectedRoom =
    ROOM_TIERS.find((r) => r.id === selectedRoomId) ?? ROOM_TIERS[0];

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
        includeExcursion,
      }),
    [selectedRoom.pricePerNightXaf, nights, includeBreakfast, includeExcursion]
  );

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setReceipt(null);
    setErrorMessage(null);
    const formEl = document.getElementById("formulaire-reservation");
    if (formEl && window.innerWidth < 1024) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          room_id: selectedRoomId,
          check_in: checkIn,
          check_out: checkOut,
          guest_count: guestCount,
          arrival_time: arrivalTime,
          include_breakfast: includeBreakfast,
          include_excursion: includeExcursion,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMessage(
          payload.error ||
            "Une erreur est survenue lors de la réservation. Veuillez réessayer."
        );
        return;
      }

      setReceipt(payload as BookingReceipt);
    } catch {
      setErrorMessage(
        "Impossible de joindre le serveur. Vérifiez votre connexion ou contactez-nous sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="chambres"
      className="relative py-20 lg:py-28 bg-[#F9F8F5] border-t border-[#14213D]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9A3412] mb-3">
            <span className="h-px w-8 bg-[#C59B5F]" />
            Chambres, Suites & Réservation Directe
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#14213D] leading-[1.08]">
            Séjournez dans la douceur climatique de Foto-Fialah
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#14213D]/75 leading-relaxed">
            Quatre catégories pensées pour les chercheurs, voyageurs d&apos;affaires,
            familles et cérémonies de l&apos;Ouest. Sélectionnez votre hébergement et
            calculez votre séjour en FCFA instantanément.
          </p>
        </div>

        {/* Rooms Grid + Sticky Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* 4 Room Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ROOM_TIERS.map((room) => {
              const isSelected = room.id === selectedRoomId;
              return (
                <article
                  key={room.id}
                  onClick={() => handleSelectRoom(room.id)}
                  className={`group cursor-pointer rounded-2xl overflow-hidden bg-white transition-all duration-300 flex flex-col border ${
                    isSelected
                      ? "border-[#9A3412] ring-2 ring-[#9A3412]/20 shadow-xl"
                      : "border-[#14213D]/10 hover:border-[#C59B5F] hover:shadow-lg"
                  }`}
                >
                  <div className="relative h-52 overflow-hidden bg-[#14213D]">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/80 via-[#14213D]/15 to-transparent" />
                    {room.badge && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#14213D]/90 backdrop-blur-sm border border-[#C59B5F]/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F9F8F5]">
                        {room.badge}
                      </span>
                    )}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                      <div>
                        <p className="text-[11px] uppercase tracking-widest text-[#DFC394]">
                          Tarif direct
                        </p>
                        <p className="font-display text-2xl font-semibold leading-none">
                          {formatXaf(room.pricePerNightXaf)}
                          <span className="font-sans text-xs font-normal text-white/80">
                            {" "}
                            / nuit
                          </span>
                        </p>
                      </div>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#9A3412] px-2.5 py-1 text-[11px] font-semibold text-white">
                          <Check className="h-3.5 w-3.5" />
                          Sélectionnée
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-display text-2xl font-semibold text-[#14213D] leading-tight">
                      {room.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#9A3412]">
                      {room.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-[#14213D]/75 leading-relaxed">
                      {room.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#14213D]/70 border-y border-[#14213D]/10 py-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#C59B5F]" />
                        Jusqu&apos;à {room.capacity} pers.
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-[#C59B5F]" />
                        {room.sizeSqm} m²
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-[#C59B5F]" />
                        {room.bedType}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-xs text-[#14213D]/80">
                      {room.amenities.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C59B5F]" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectRoom(room.id);
                      }}
                      className={`mt-5 w-full rounded-xl py-2.5 px-4 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        isSelected
                          ? "bg-[#14213D] text-[#F9F8F5]"
                          : "bg-[#F9F8F5] text-[#14213D] border border-[#14213D]/15 hover:bg-[#14213D] hover:text-white"
                      }`}
                    >
                      {isSelected ? "Chambre sélectionnée" : "Choisir cette catégorie"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Direct Booking Engine & XAF Calculator */}
          <div
            id="formulaire-reservation"
            className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl bg-[#14213D] text-[#F9F8F5] p-6 sm:p-8 shadow-2xl border border-[#C59B5F]/25"
          >
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC394]">
                  Réservation Directe
                </p>
                <h3 className="font-display text-3xl font-semibold text-white mt-0.5">
                  Votre Séjour à Dschang
                </h3>
              </div>
              <div className="h-11 w-11 rounded-2xl bg-[#C59B5F]/15 border border-[#C59B5F]/40 flex items-center justify-center text-[#DFC394]">
                <Sparkles className="h-5 w-5" />
              </div>
            </div>

            {receipt ? (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/35 p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-emerald-300 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">
                        Réservation enregistrée
                      </p>
                      <h4 className="font-display text-2xl font-semibold text-white mt-0.5">
                        Code : {receipt.reference_code}
                      </h4>
                      <p className="text-xs text-white/80 mt-1">
                        Conservez ce code pour suivre votre statut à tout moment
                        dans le module de suivi ci-dessous.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-white/65">Client</span>
                    <span className="font-medium text-right">
                      {receipt.customer_name}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/65">Hébergement</span>
                    <span className="font-medium text-right">
                      {receipt.room_name}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/65">Séjour</span>
                    <span className="font-medium text-right">
                      {receipt.check_in} → {receipt.check_out} ({receipt.nights}{" "}
                      nuit{receipt.nights > 1 ? "s" : ""})
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-white/65">Hébergement</span>
                    <span>{formatXaf(receipt.room_subtotal_xaf)}</span>
                  </div>
                  {receipt.include_breakfast && (
                    <div className="flex justify-between gap-4">
                      <span className="text-white/65">
                        Petit-Déjeuner Montagnard
                      </span>
                      <span>{formatXaf(receipt.breakfast_total_xaf)}</span>
                    </div>
                  )}
                  {receipt.include_excursion && (
                    <div className="flex justify-between gap-4">
                      <span className="text-white/65">
                        Excursion Musée & Lac Municipal
                      </span>
                      <span>{formatXaf(receipt.excursion_total_xaf)}</span>
                    </div>
                  )}
                  <div className="pt-3 mt-2 border-t border-white/15 flex justify-between items-baseline">
                    <span className="text-xs uppercase tracking-wider text-[#DFC394]">
                      Total estimé
                    </span>
                    <span className="font-display text-2xl font-semibold text-[#DFC394]">
                      {formatXaf(receipt.total_xaf)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={receipt.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-[#0E182E] font-semibold py-3.5 px-5 text-sm transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Partager sur WhatsApp avec la Réception
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setReceipt(null);
                      setNotes("");
                    }}
                    className="w-full rounded-xl border border-white/20 hover:bg-white/10 py-3 px-4 text-xs font-semibold uppercase tracking-wider text-white/90 transition-colors"
                  >
                    Effectuer une autre réservation
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Room selector */}
                <div>
                  <label
                    htmlFor="room_id"
                    className="block text-xs font-medium uppercase tracking-wider text-[#DFC394] mb-1.5"
                  >
                    Catégorie d&apos;hébergement
                  </label>
                  <select
                    id="room_id"
                    value={selectedRoomId}
                    onChange={(e) => setSelectedRoomId(e.target.value)}
                    className="w-full rounded-xl bg-[#0E182E] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C59B5F]"
                  >
                    {ROOM_TIERS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name} — {formatXaf(r.pricePerNightXaf)}/nuit
                      </option>
                    ))}
                  </select>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="check_in"
                      className="flex items-center gap-1.5 text-xs font-medium text-white/80 mb-1.5"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#C59B5F]" />
                      Arrivée
                    </label>
                    <input
                      id="check_in"
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full rounded-xl bg-[#0E182E] border border-white/15 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#C59B5F]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="check_out"
                      className="flex items-center gap-1.5 text-xs font-medium text-white/80 mb-1.5"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#C59B5F]" />
                      Départ
                    </label>
                    <input
                      id="check_out"
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-xl bg-[#0E182E] border border-white/15 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#C59B5F]"
                    />
                  </div>
                </div>

                {/* Guests & Arrival Time */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="guest_count"
                      className="flex items-center gap-1.5 text-xs font-medium text-white/80 mb-1.5"
                    >
                      <Users className="h-3.5 w-3.5 text-[#C59B5F]" />
                      Occupants
                    </label>
                    <select
                      id="guest_count"
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full rounded-xl bg-[#0E182E] border border-white/15 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#C59B5F]"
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
                      htmlFor="arrival_time"
                      className="flex items-center gap-1.5 text-xs font-medium text-white/80 mb-1.5"
                    >
                      <Clock className="h-3.5 w-3.5 text-[#C59B5F]" />
                      Heure d&apos;arrivée
                    </label>
                    <input
                      id="arrival_time"
                      type="time"
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      className="w-full rounded-xl bg-[#0E182E] border border-white/15 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#C59B5F]"
                    />
                  </div>
                </div>

                {/* Optional Add-ons */}
                <div className="space-y-2.5 pt-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#DFC394]">
                    Options des Hauts-Plateaux
                  </p>
                  <label className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-3 cursor-pointer hover:border-[#C59B5F]/50 transition-colors">
                    <input
                      type="checkbox"
                      checked={includeBreakfast}
                      onChange={(e) => setIncludeBreakfast(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#C59B5F]"
                    />
                    <div className="flex-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white inline-flex items-center gap-1.5">
                          <Coffee className="h-3.5 w-3.5 text-[#DFC394]" />
                          Petit-Déjeuner Montagnard
                        </span>
                        <span className="text-[#DFC394] font-semibold">
                          +{formatXaf(BREAKFAST_PRICE_PER_NIGHT_XAF)}/nuit
                        </span>
                      </div>
                      <p className="text-white/65 mt-0.5">
                        Café arabica de l&apos;Ouest, fruits frais, pain chaud &
                        omelette fermière.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 rounded-xl bg-white/5 border border-white/10 p-3 cursor-pointer hover:border-[#C59B5F]/50 transition-colors">
                    <input
                      type="checkbox"
                      checked={includeExcursion}
                      onChange={(e) => setIncludeExcursion(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#C59B5F]"
                    />
                    <div className="flex-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-white inline-flex items-center gap-1.5">
                          <Compass className="h-3.5 w-3.5 text-[#DFC394]" />
                          Excursion Musée des Civilisations & Lac Municipal
                        </span>
                        <span className="text-[#DFC394] font-semibold">
                          +{formatXaf(EXCURSION_FLAT_PRICE_XAF)}
                        </span>
                      </div>
                      <p className="text-white/65 mt-0.5">
                        Sortie découverte accompagnée au bord du lac et visite
                        culturelle de Dschang (forfait séjour).
                      </p>
                    </div>
                  </label>
                </div>

                {/* Live XAF Breakdown */}
                <div className="rounded-2xl bg-[#0E182E] border border-[#C59B5F]/30 p-4 space-y-2 text-xs">
                  <div className="flex justify-between text-white/80">
                    <span>
                      {selectedRoom.name} ({nights} nuit{nights > 1 ? "s" : ""})
                    </span>
                    <span className="font-medium text-white">
                      {formatXaf(pricing.roomSubtotalXaf)}
                    </span>
                  </div>
                  {includeBreakfast && (
                    <div className="flex justify-between text-white/80">
                      <span>
                        Petit-Déjeuner Montagnard ({nights} nuit
                        {nights > 1 ? "s" : ""})
                      </span>
                      <span className="font-medium text-white">
                        {formatXaf(pricing.breakfastTotalXaf)}
                      </span>
                    </div>
                  )}
                  {includeExcursion && (
                    <div className="flex justify-between text-white/80">
                      <span>Excursion Musée & Lac Municipal</span>
                      <span className="font-medium text-white">
                        {formatXaf(pricing.excursionTotalXaf)}
                      </span>
                    </div>
                  )}
                  <div className="pt-2.5 mt-2 border-t border-white/10 flex justify-between items-baseline">
                    <span className="uppercase tracking-wider text-[#DFC394] font-semibold">
                      Total estimé
                    </span>
                    <span className="font-display text-2xl font-semibold text-[#DFC394]">
                      {formatXaf(pricing.totalXaf)}
                    </span>
                  </div>
                </div>

                {/* Guest Details */}
                <div className="space-y-3 pt-1">
                  <div>
                    <label
                      htmlFor="customer_name"
                      className="block text-xs font-medium text-white/80 mb-1"
                    >
                      Nom complet *
                    </label>
                    <input
                      id="customer_name"
                      type="text"
                      required
                      placeholder="Ex. Dr. Jean-Paul Tchinda"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl bg-[#0E182E] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C59B5F]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="customer_phone"
                        className="block text-xs font-medium text-white/80 mb-1"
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
                        className="w-full rounded-xl bg-[#0E182E] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C59B5F]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="customer_email"
                        className="block text-xs font-medium text-white/80 mb-1"
                      >
                        E-mail (optionnel)
                      </label>
                      <input
                        id="customer_email"
                        type="email"
                        placeholder="vous@exemple.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full rounded-xl bg-[#0E182E] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C59B5F]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking_notes"
                      className="block text-xs font-medium text-white/80 mb-1"
                    >
                      Demande particulière (arrivée tardive, lit bébé...)
                    </label>
                    <textarea
                      id="booking_notes"
                      rows={2}
                      placeholder="Indiquez toute préférence pour préparer votre accueil..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl bg-[#0E182E] border border-white/15 px-3.5 py-2 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#C59B5F] resize-none"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <p className="rounded-xl bg-red-500/15 border border-red-400/35 px-3.5 py-2.5 text-xs text-red-200">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#9A3412] hover:bg-[#7C280C] disabled:opacity-60 text-white font-semibold py-3.5 px-5 text-sm tracking-wide transition-colors shadow-lg cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enregistrement en cours...
                    </>
                  ) : (
                    <>Confirmer ma Réservation · {formatXaf(pricing.totalXaf)}</>
                  )}
                </button>

                <p className="text-[11px] text-center text-white/55">
                  Paiement sur place à la réception (Espèces, Orange Money / MTN
                  MoMo). Check-in 14h00 · Check-out 12h00.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
