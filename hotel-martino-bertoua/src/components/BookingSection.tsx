"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  BedDouble,
  Briefcase,
  CalendarDays,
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
  HOTEL_INFO,
  ROOM_TIERS,
  RoomTier,
  calculateNights,
  formatXAF,
} from "@/lib/hotel-data";

interface BookingReceipt {
  reference_code: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  service_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  guests: number;
  include_breakfast: boolean;
  breakfast_xaf: number;
  include_vip_meeting: boolean;
  vip_meeting_xaf: number;
  room_subtotal_xaf: number;
  amount_xaf: number;
  status: string;
}

function getDefaultDates(): { checkIn: string; checkOut: string } {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 86400000);
  const inThreeDays = new Date(now.getTime() + 3 * 86400000);
  return {
    checkIn: tomorrow.toISOString().slice(0, 10),
    checkOut: inThreeDays.toISOString().slice(0, 10),
  };
}

export default function BookingSection() {
  const defaults = useMemo(() => getDefaultDates(), []);

  const [selectedRoomId, setSelectedRoomId] =
    useState<RoomTier["id"]>("superieure");
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState(1);
  const [includeBreakfast, setIncludeBreakfast] = useState(true);
  const [includeVipMeeting, setIncludeVipMeeting] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedRoom =
    ROOM_TIERS.find((r) => r.id === selectedRoomId) ?? ROOM_TIERS[0];

  const nights = useMemo(() => {
    const n = calculateNights(checkIn, checkOut);
    return n > 0 ? n : 0;
  }, [checkIn, checkOut]);

  const pricing = useMemo(() => {
    const validNights = Math.max(nights, 1);
    const roomSubtotal = selectedRoom.pricePerNight * validNights;
    const breakfastTotal = includeBreakfast
      ? ADDON_PRICES.breakfastPerNight * validNights
      : 0;
    const vipMeetingTotal = includeVipMeeting ? ADDON_PRICES.vipMeetingFlat : 0;
    const total = roomSubtotal + breakfastTotal + vipMeetingTotal;
    return {
      validNights,
      roomSubtotal,
      breakfastTotal,
      vipMeetingTotal,
      total,
    };
  }, [selectedRoom, nights, includeBreakfast, includeVipMeeting]);

  function handleSelectRoom(roomId: RoomTier["id"]) {
    setSelectedRoomId(roomId);
    setReceipt(null);
    const target = document.getElementById("reservation");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (nights < 1) {
      setError(
        "La date de départ doit être postérieure à la date d'arrivée (minimum 1 nuit)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          room_id: selectedRoomId,
          check_in: checkIn,
          check_out: checkOut,
          guests,
          include_breakfast: includeBreakfast,
          include_vip_meeting: includeVipMeeting,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setError(
          payload.error ?? "Impossible de finaliser la réservation pour le moment."
        );
      } else {
        setReceipt(payload.booking);
      }
    } catch {
      setError("Erreur réseau. Veuillez vérifier votre connexion et réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode() {
    if (!receipt) return;
    void navigator.clipboard.writeText(receipt.reference_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const whatsappReceiptUrl = useMemo(() => {
    if (!receipt) return HOTEL_INFO.whatsappUrl;
    const lines = [
      `Bonjour Hôtel Martino Bertoua,`,
      `Je viens d'effectuer une réservation directe :`,
      `• Référence : ${receipt.reference_code}`,
      `• Client : ${receipt.customer_name}`,
      `• Hébergement : ${receipt.service_name}`,
      `• Dates : du ${receipt.check_in} au ${receipt.check_out} (${receipt.nights} ${
        receipt.nights > 1 ? "nuits" : "nuit"
      })`,
      `• Voyageurs : ${receipt.guests}`,
      receipt.include_breakfast ? `• Option : Petit-Déjeuner Buffet` : null,
      receipt.include_vip_meeting ? `• Option : Accès Salle Réunion VIP` : null,
      `• Total estimé : ${formatXAF(receipt.amount_xaf)}`,
      `Merci de confirmer ma réception.`,
    ].filter(Boolean);

    return `${HOTEL_INFO.whatsappUrl}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }, [receipt]);

  return (
    <>
      {/* Rooms & Suites Collection */}
      <section id="chambres" className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
                Hébergement &amp; Confort
              </p>
              <h2 className="font-serif-display mt-3 text-3xl font-semibold tracking-tight text-emerald-deep sm:text-4xl">
                Nos Chambres &amp; Suites Climatisées
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Quatre catégories pensées pour les voyages d&apos;affaires, les
                missions institutionnelles et les séjours de prestige dans la
                Région de l&apos;Est. Tarifs transparents en Francs CFA, sans
                frais cachés.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-sm border border-gold/40 bg-sand/70 px-4 py-2.5 text-xs font-medium text-mahogany">
              <Sparkles className="h-4 w-4 text-gold-dark" />
              <span>Meilleur tarif garanti en réservation directe</span>
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {ROOM_TIERS.map((room) => {
              const isSelected = room.id === selectedRoomId;
              return (
                <article
                  key={room.id}
                  className={`group flex flex-col overflow-hidden rounded-sm border bg-white transition-all ${
                    isSelected
                      ? "border-gold shadow-lg shadow-emerald-deep/10 ring-1 ring-gold/60"
                      : "border-emerald-deep/10 hover:border-gold/60 hover:shadow-md"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-deep">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/75 via-emerald-deep/15 to-transparent" />

                    {room.badge && (
                      <span className="absolute top-4 left-4 rounded-sm border border-gold/60 bg-emerald-deep/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                        {room.badge}
                      </span>
                    )}

                    <div className="absolute right-4 bottom-4 rounded-sm bg-cream/95 px-3.5 py-2 text-right shadow-sm backdrop-blur-sm">
                      <p className="font-serif-display text-lg font-semibold text-emerald-deep">
                        {formatXAF(room.pricePerNight)}
                      </p>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                        par nuit
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif-display text-2xl font-semibold text-emerald-deep">
                      {room.name}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-y border-emerald-deep/10 py-2.5 text-xs font-medium text-mahogany/85">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-gold-dark" />
                        {room.area}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-gold-dark" />
                        {room.capacity}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-gold-dark" />
                        {room.bedding}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {room.description}
                    </p>

                    <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {room.amenities.map((amenity) => (
                        <li
                          key={amenity}
                          className="flex items-start gap-2 text-xs text-ink/85"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectRoom(room.id)}
                        className={`w-full rounded-sm px-4 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                          isSelected
                            ? "bg-gold text-emerald-deep hover:bg-gold-dark hover:text-cream"
                            : "bg-emerald-deep text-cream hover:bg-emerald-forest"
                        }`}
                      >
                        {isSelected
                          ? "Catégorie sélectionnée — Réserver"
                          : "Sélectionner & Réserver"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Booking Engine */}
      <section
        id="reservation"
        className="border-t border-emerald-deep/10 bg-sand/60 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
              Réservation Directe Officielle
            </p>
            <h2 className="font-serif-display mt-3 text-3xl font-semibold tracking-tight text-emerald-deep sm:text-4xl">
              Calculez Votre Séjour &amp; Réservez en 1 Minute
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Recevez immédiatement votre code de confirmation{" "}
              <span className="font-semibold text-emerald-deep">
                HMB-2027-XXXX
              </span>{" "}
              et transmettez votre dossier à la réception sur WhatsApp en un
              clic. Aucun prépaiement bancaire obligatoire.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Booking Form OR Receipt */}
            <div className="lg:col-span-7">
              {receipt ? (
                <div className="rounded-sm border border-gold/50 bg-white p-6 shadow-md sm:p-8">
                  <div className="flex items-start gap-4 border-b border-emerald-deep/10 pb-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-deep text-gold">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                        Réservation Enregistrée
                      </p>
                      <h3 className="font-serif-display mt-1 text-2xl font-semibold text-emerald-deep">
                        Merci, {receipt.customer_name} !
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        Votre dossier a bien été enregistré auprès de la
                        réception de l&apos;Hôtel Martino. Conservez votre code
                        de suivi ci-dessous.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-gold/40 bg-emerald-deep px-5 py-4 text-cream">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                        Code de Réservation
                      </p>
                      <p className="font-serif-display mt-0.5 text-2xl font-semibold tracking-wider text-cream">
                        {receipt.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-emerald-forest px-3.5 py-2 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-emerald-deep"
                    >
                      {copied ? (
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

                  <dl className="mt-6 divide-y divide-emerald-deep/10 text-sm">
                    <div className="flex justify-between py-2.5">
                      <dt className="text-muted">Catégorie</dt>
                      <dd className="font-semibold text-emerald-deep">
                        {receipt.service_name}
                      </dd>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <dt className="text-muted">Dates du séjour</dt>
                      <dd className="font-medium text-ink">
                        {receipt.check_in} → {receipt.check_out} (
                        {receipt.nights}{" "}
                        {receipt.nights > 1 ? "nuits" : "nuit"})
                      </dd>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <dt className="text-muted">Voyageurs</dt>
                      <dd className="font-medium text-ink">
                        {receipt.guests}{" "}
                        {receipt.guests > 1 ? "personnes" : "personne"}
                      </dd>
                    </div>
                    {receipt.include_breakfast && (
                      <div className="flex justify-between py-2.5">
                        <dt className="text-muted">Petit-Déjeuner Buffet</dt>
                        <dd className="font-medium text-ink">
                          {formatXAF(receipt.breakfast_xaf)}
                        </dd>
                      </div>
                    )}
                    {receipt.include_vip_meeting && (
                      <div className="flex justify-between py-2.5">
                        <dt className="text-muted">Accès Salle Réunion VIP</dt>
                        <dd className="font-medium text-ink">
                          {formatXAF(receipt.vip_meeting_xaf)}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between py-3 text-base">
                      <dt className="font-semibold text-emerald-deep">
                        Total Estimé
                      </dt>
                      <dd className="font-serif-display text-xl font-bold text-emerald-deep">
                        {formatXAF(receipt.amount_xaf)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappReceiptUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-emerald-deep px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-emerald-forest"
                    >
                      <MessageCircle className="h-4 w-4 text-gold" />
                      <span>Partager sur WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setCustomerName("");
                        setCustomerPhone("");
                        setCustomerEmail("");
                        setNotes("");
                      }}
                      className="inline-flex items-center justify-center rounded-sm border border-emerald-deep/20 bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-emerald-deep transition-colors hover:bg-sand"
                    >
                      Nouvelle Réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-sm border border-emerald-deep/10 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Room Select */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-room"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                      >
                        Catégorie de Chambre ou Suite
                      </label>
                      <select
                        id="booking-room"
                        value={selectedRoomId}
                        onChange={(e) =>
                          setSelectedRoomId(e.target.value as RoomTier["id"])
                        }
                        className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm font-medium text-ink focus:border-gold focus:outline-none"
                      >
                        {ROOM_TIERS.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name} — {formatXAF(r.pricePerNight)} / nuit
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Check-in */}
                    <div>
                      <label
                        htmlFor="booking-checkin"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                      >
                        Date d&apos;Arrivée
                      </label>
                      <input
                        id="booking-checkin"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                      />
                    </div>

                    {/* Check-out */}
                    <div>
                      <label
                        htmlFor="booking-checkout"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                      >
                        Date de Départ
                      </label>
                      <input
                        id="booking-checkout"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                      />
                    </div>

                    {/* Guests */}
                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                      >
                        Nombre de Personnes
                      </label>
                      <select
                        id="booking-guests"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink focus:border-gold focus:outline-none"
                      >
                        {[1, 2, 3, 4].map((num) => (
                          <option key={num} value={num}>
                            {num} {num > 1 ? "personnes" : "personne"}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="+237 6 XX XX XX XX"
                        className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </div>

                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                      >
                        Nom &amp; Prénom *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Ex : Jean-Paul Ndongo"
                        className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                      >
                        E-mail (Optionnel)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="nom@entreprise.cm"
                        className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </div>

                    {/* Add-ons */}
                    <div className="sm:col-span-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep">
                        Prestations Complémentaires
                      </p>
                      <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                        <label
                          className={`flex cursor-pointer items-start gap-3 rounded-sm border p-3.5 transition-colors ${
                            includeBreakfast
                              ? "border-gold bg-sand/70"
                              : "border-emerald-deep/15 bg-cream/60 hover:border-gold/50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={includeBreakfast}
                            onChange={(e) =>
                              setIncludeBreakfast(e.target.checked)
                            }
                            className="mt-1 h-4 w-4 accent-emerald-deep"
                          />
                          <div className="text-xs">
                            <span className="flex items-center gap-1.5 font-semibold text-emerald-deep">
                              <Coffee className="h-3.5 w-3.5 text-gold-dark" />
                              Petit-Déjeuner Buffet
                            </span>
                            <span className="mt-0.5 block text-muted">
                              + {formatXAF(ADDON_PRICES.breakfastPerNight)} / nuit
                            </span>
                          </div>
                        </label>

                        <label
                          className={`flex cursor-pointer items-start gap-3 rounded-sm border p-3.5 transition-colors ${
                            includeVipMeeting
                              ? "border-gold bg-sand/70"
                              : "border-emerald-deep/15 bg-cream/60 hover:border-gold/50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={includeVipMeeting}
                            onChange={(e) =>
                              setIncludeVipMeeting(e.target.checked)
                            }
                            className="mt-1 h-4 w-4 accent-emerald-deep"
                          />
                          <div className="text-xs">
                            <span className="flex items-center gap-1.5 font-semibold text-emerald-deep">
                              <Briefcase className="h-3.5 w-3.5 text-gold-dark" />
                              Accès Salle Réunion VIP
                            </span>
                            <span className="mt-0.5 block text-muted">
                              + {formatXAF(ADDON_PRICES.vipMeetingFlat)} forfait
                            </span>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-emerald-deep"
                      >
                        Heure d&apos;Arrivée Estimée ou Demandes Particulières
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Ex : Arrivée tardive vers 21h par la N10, facture proforma souhaitée pour l'entreprise…"
                        className="mt-2 w-full rounded-sm border border-emerald-deep/20 bg-cream px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="mt-5 rounded-sm border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || nights < 1}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-emerald-deep px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-emerald-forest disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-gold" />
                        <span>Enregistrement en cours…</span>
                      </>
                    ) : (
                      <span>
                        Confirmer la Réservation ({formatXAF(pricing.total)})
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Live XAF Calculator Sidebar */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 overflow-hidden rounded-sm border border-gold/40 bg-emerald-deep text-cream shadow-lg">
                <div className="relative h-44 w-full">
                  <img
                    src={selectedRoom.image}
                    alt={selectedRoom.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-emerald-deep/40 to-transparent" />
                  <div className="absolute right-5 bottom-4 left-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                      Récapitulatif en Direct
                    </p>
                    <h3 className="font-serif-display mt-0.5 text-xl font-semibold text-cream">
                      {selectedRoom.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between rounded-sm bg-emerald-forest/70 px-4 py-3 text-xs">
                    <span className="inline-flex items-center gap-2 text-cream/80">
                      <CalendarDays className="h-4 w-4 text-gold" />
                      {nights > 0
                        ? `${nights} ${nights > 1 ? "nuits" : "nuit"} (${checkIn} → ${checkOut})`
                        : "Dates à ajuster"}
                    </span>
                    <span className="font-semibold text-gold">
                      {guests} {guests > 1 ? "pers." : "pers."}
                    </span>
                  </div>

                  <dl className="mt-5 space-y-3 border-b border-cream/15 pb-5 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-cream/75">
                        Hébergement ({formatXAF(selectedRoom.pricePerNight)} ×{" "}
                        {pricing.validNights})
                      </dt>
                      <dd className="font-semibold text-cream">
                        {formatXAF(pricing.roomSubtotal)}
                      </dd>
                    </div>

                    {includeBreakfast && (
                      <div className="flex justify-between">
                        <dt className="text-cream/75">
                          Petit-Déjeuner Buffet ({pricing.validNights}{" "}
                          {pricing.validNights > 1 ? "matins" : "matin"})
                        </dt>
                        <dd className="font-semibold text-cream">
                          {formatXAF(pricing.breakfastTotal)}
                        </dd>
                      </div>
                    )}

                    {includeVipMeeting && (
                      <div className="flex justify-between">
                        <dt className="text-cream/75">
                          Accès Salle Réunion VIP
                        </dt>
                        <dd className="font-semibold text-cream">
                          {formatXAF(pricing.vipMeetingTotal)}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-5 flex items-baseline justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                        Total Estimé (XAF)
                      </p>
                      <p className="mt-0.5 text-[11px] text-cream/65">
                        Taxes incluses · Paiement à l&apos;arrivée
                      </p>
                    </div>
                    <p className="font-serif-display text-2xl font-bold text-cream">
                      {formatXAF(pricing.total)}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-cream/15 pt-5 text-xs text-cream/80">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-gold" />
                      <span>Réception, Restaurant &amp; Bar ouverts 24h/24</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-gold" />
                      <span>Parking privé sécurisé &amp; gardienné 24h/24</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-gold" />
                      <span>Facturation entreprise disponible sur demande</span>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
