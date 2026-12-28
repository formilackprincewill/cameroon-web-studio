"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  CHAUFFEUR_DAILY_SUPPLEMENT_XAF,
  FLEET_CATEGORIES,
  FLEET_VEHICLES,
  PICKUP_LOCATIONS,
  calculateBookingQuote,
  formatXaf,
  getVehicleById,
  type FleetCategoryId,
  type FleetVehicle,
} from "@/lib/fleet";

interface BookingReceipt {
  reference_code: string;
  vehicle_name: string;
  days: number;
  total_xaf: number;
  summary: string;
  pickup_date: string;
  return_date: string;
  pickup_time: string;
  pickup_location: string;
}

function getDefaultDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function FleetAndBookingSection() {
  const [activeCategory, setActiveCategory] = useState<FleetCategoryId>("berlines");
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    FLEET_VEHICLES[0].id
  );

  // Reservation form state
  const [pickupDate, setPickupDate] = useState<string>(() => getDefaultDate(1));
  const [returnDate, setReturnDate] = useState<string>(() => getDefaultDate(3));
  const [pickupTime, setPickupTime] = useState<string>("09:00");
  const [pickupLocation, setPickupLocation] = useState<string>(PICKUP_LOCATIONS[0]);
  const [withChauffeur, setWithChauffeur] = useState<boolean>(true);
  const [flightNumber, setFlightNumber] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const visibleVehicles = useMemo(
    () => FLEET_VEHICLES.filter((v) => v.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => FLEET_CATEGORIES.find((c) => c.id === activeCategory) ?? FLEET_CATEGORIES[0],
    [activeCategory]
  );

  const selectedVehicle: FleetVehicle = useMemo(
    () => getVehicleById(selectedVehicleId) ?? FLEET_VEHICLES[0],
    [selectedVehicleId]
  );

  const quote = useMemo(
    () =>
      calculateBookingQuote({
        vehicle: selectedVehicle,
        pickupDate,
        returnDate,
        withChauffeur,
      }),
    [selectedVehicle, pickupDate, returnDate, withChauffeur]
  );

  function handleSelectVehicle(vehicle: FleetVehicle) {
    setSelectedVehicleId(vehicle.id);
    if (vehicle.chauffeurIncluded) {
      setWithChauffeur(true);
    }
    setReceipt(null);
    setErrorMsg(null);
    const bookingEl = document.getElementById("reserver");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicle_id: selectedVehicle.id,
          pickup_date: pickupDate,
          return_date: returnDate,
          pickup_time: pickupTime,
          pickup_location: pickupLocation,
          with_chauffeur: selectedVehicle.chauffeurIncluded ? true : withChauffeur,
          flight_number: flightNumber,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error || "Impossible d'enregistrer votre réservation."
        );
        return;
      }

      setReceipt(payload as BookingReceipt);
    } catch {
      setErrorMsg(
        "Erreur de connexion. Veuillez réessayer dans quelques instants."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      // Clipboard API may be unavailable
    }
  }

  const isSingleTransfer =
    selectedVehicle.recordKind === "transfer" &&
    selectedVehicle.rateUnitLabel === "/ transfert";

  return (
    <>
      {/* SECTION 1: LUXURY FLEET SHOWCASE */}
      <section
        id="flotte"
        className="border-b border-[#E5E7EB]/10 bg-[#0A0D14] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                Collection &amp; Tarifs Transparents
              </p>
              <h2 className="font-editorial mt-3 text-3xl font-medium tracking-tight text-[#E5E7EB] sm:text-5xl">
                Une Flotte Taillée pour les{" "}
                <span className="italic text-[#E8C96D]">Exigences Exécutives</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E5E7EB]/70 sm:text-base">
                Chaque véhicule de notre parc de Bonamoussadi bénéficie d&apos;une préparation
                esthétique minutieuse, d&apos;un contrôle mécanique rigoureux et d&apos;une
                assurance tous risques pour vos déplacements à Douala et au-delà.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-sm border border-[#D4AF37]/25 bg-[#151B28]">
                <img
                  src="/images/fleet.jpg"
                  alt="Showroom et flotte prestige Level Rental Cars Douala"
                  className="h-44 w-full object-cover object-center opacity-85 sm:h-48"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D14] via-[#0A0D14]/25 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                      Showroom Carrefour Maçon
                    </p>
                    <p className="font-editorial text-lg text-[#E5E7EB]">
                      Parc Privé · Inspection Avant Chaque Départ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Category Tabs */}
          <div className="mt-12 flex flex-wrap gap-2.5 border-b border-[#E5E7EB]/10 pb-5">
            {FLEET_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-sm border px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-[0.13em] transition ${
                    isActive
                      ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0D14]"
                      : "border-[#E5E7EB]/15 bg-[#151B28]/70 text-[#E5E7EB]/80 hover:border-[#D4AF37]/50 hover:text-[#E8C96D]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-sm text-[#E5E7EB]/65">
            {activeCategoryMeta.tagline}
          </p>

          {/* Vehicle Cards */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleVehicles.map((vehicle) => {
              const isSelected = vehicle.id === selectedVehicleId;
              return (
                <article
                  key={vehicle.id}
                  className={`obsidian-panel group flex flex-col justify-between rounded-sm p-6 transition ${
                    isSelected
                      ? "border-[#D4AF37]/75 shadow-[0_0_0_1px_rgba(212,175,55,0.35)]"
                      : "hover:border-[#D4AF37]/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E8C96D]">
                        <Sparkles className="h-3 w-3" />
                        {vehicle.badge}
                      </span>
                      {vehicle.chauffeurIncluded && (
                        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-300/90">
                          Chauffeur Inclus
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial mt-5 text-2xl font-semibold text-[#E5E7EB]">
                      {vehicle.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#E5E7EB]/60">
                      {vehicle.subtitle}
                    </p>

                    <div className="mt-5 flex items-baseline gap-1.5 border-y border-[#E5E7EB]/10 py-4">
                      <span className="font-editorial text-3xl font-semibold text-[#D4AF37]">
                        {formatXaf(vehicle.dailyRateXaf)}
                      </span>
                      <span className="text-xs text-[#E5E7EB]/55">
                        {vehicle.rateUnitLabel}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#E5E7EB]/70">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
                        {vehicle.seats} places
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Car className="h-3.5 w-3.5 text-[#D4AF37]" />
                        {vehicle.transmission}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-[#E5E7EB]/75">
                      {vehicle.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectVehicle(vehicle)}
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-sm px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition ${
                      isSelected
                        ? "bg-[#D4AF37] text-[#0A0D14] hover:bg-[#E8C96D]"
                        : "border border-[#D4AF37]/45 bg-[#151B28] text-[#E8C96D] hover:bg-[#D4AF37] hover:text-[#0A0D14]"
                    }`}
                  >
                    {isSelected ? "Véhicule Sélectionné" : "Réserver ce véhicule"}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: ONLINE RESERVATION & MULTI-DAY XAF CALCULATOR */}
      <section
        id="reserver"
        className="border-b border-[#E5E7EB]/10 bg-[#0D111A] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
              Réservation Immédiate
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-medium text-[#E5E7EB] sm:text-5xl">
              Configurez Votre <span className="italic text-[#E8C96D]">Prise en Charge</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#E5E7EB]/70">
              Estimation instantanée en Francs CFA (XAF), code de suivi unique{" "}
              <span className="font-mono text-[#E8C96D]">LRC-2026-XXXX</span> et
              confirmation rapide par notre conciergerie de Bonamoussadi.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Booking Form */}
            <div className="obsidian-panel rounded-sm p-6 sm:p-8 lg:col-span-7">
              {receipt ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-sm border border-emerald-500/35 bg-emerald-500/10 p-5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                        Réservation Enregistrée
                      </p>
                      <h3 className="font-editorial mt-1 text-2xl text-[#E5E7EB]">
                        Votre dossier est confirmé en attente de dispatch
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#E5E7EB]/75">
                        Conservez votre code ci-dessous pour suivre l&apos;assignation de
                        votre chauffeur en temps réel.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-sm border border-[#D4AF37]/40 bg-[#0A0D14] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.22em] text-[#E5E7EB]/55">
                          Code de Réservation
                        </p>
                        <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#D4AF37]">
                          {receipt.reference_code}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(receipt.reference_code)}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-[#D4AF37]/40 px-3 py-2 text-xs font-medium text-[#E8C96D] hover:bg-[#D4AF37]/10"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Copié
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copier
                          </>
                        )}
                      </button>
                    </div>

                    <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#E5E7EB]/10 pt-4 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="text-[#E5E7EB]/50">Véhicule / Forfait</dt>
                        <dd className="mt-0.5 font-medium text-[#E5E7EB]">
                          {receipt.vehicle_name}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#E5E7EB]/50">Montant Estimé</dt>
                        <dd className="mt-0.5 font-semibold text-[#D4AF37]">
                          {formatXaf(receipt.total_xaf)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#E5E7EB]/50">Dates &amp; Heure</dt>
                        <dd className="mt-0.5 text-[#E5E7EB]">
                          {receipt.pickup_date} → {receipt.return_date} ({receipt.pickup_time})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#E5E7EB]/50">Lieu de prise en charge</dt>
                        <dd className="mt-0.5 text-[#E5E7EB]">
                          {receipt.pickup_location}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href="#suivi"
                      className="rounded-sm bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0D14] hover:bg-[#E8C96D]"
                    >
                      Suivre mon dossier
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setCustomerName("");
                        setCustomerPhone("");
                        setCustomerEmail("");
                        setFlightNumber("");
                        setNotes("");
                      }}
                      className="rounded-sm border border-[#E5E7EB]/20 px-5 py-2.5 text-xs font-medium text-[#E5E7EB]/80 hover:border-[#D4AF37]/50"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="vehicle-select"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                    >
                      Véhicule ou Forfait VIP
                    </label>
                    <select
                      id="vehicle-select"
                      value={selectedVehicleId}
                      onChange={(e) => {
                        const next = getVehicleById(e.target.value);
                        setSelectedVehicleId(e.target.value);
                        if (next?.chauffeurIncluded) {
                          setWithChauffeur(true);
                        }
                      }}
                      className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-3 text-sm text-[#E5E7EB] focus:border-[#D4AF37] focus:outline-none"
                    >
                      {FLEET_CATEGORIES.map((cat) => (
                        <optgroup key={cat.id} label={cat.label}>
                          {FLEET_VEHICLES.filter((v) => v.category === cat.id).map(
                            (v) => (
                              <option key={v.id} value={v.id}>
                                {v.name} — {formatXaf(v.dailyRateXaf)} {v.rateUnitLabel}
                              </option>
                            )
                          )}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="pickup-date"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                        Date Départ
                      </label>
                      <input
                        id="pickup-date"
                        type="date"
                        required
                        value={pickupDate}
                        onChange={(e) => {
                          setPickupDate(e.target.value);
                          if (e.target.value > returnDate) {
                            setReturnDate(e.target.value);
                          }
                        }}
                        className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="return-date"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                        Date Retour
                      </label>
                      <input
                        id="return-date"
                        type="date"
                        required
                        min={pickupDate}
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pickup-time"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                        Heure
                      </label>
                      <input
                        id="pickup-time"
                        type="time"
                        required
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="pickup-location"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                      >
                        <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                        Lieu de Prise en Charge
                      </label>
                      <select
                        id="pickup-location"
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#E5E7EB] focus:border-[#D4AF37] focus:outline-none"
                      >
                        {PICKUP_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="flight-number"
                        className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                      >
                        <Plane className="h-3.5 w-3.5 text-[#D4AF37]" />
                        N° de Vol (Optionnel · DLA)
                      </label>
                      <input
                        id="flight-number"
                        type="text"
                        placeholder="Ex. AF 900, SN 371, ET 923"
                        value={flightNumber}
                        onChange={(e) => setFlightNumber(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Chauffeur Option */}
                  <div className="rounded-sm border border-[#D4AF37]/25 bg-[#0A0D14]/80 p-4">
                    <label className="flex cursor-pointer items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E8C96D]">
                          Service Chauffeur Protocole VIP
                        </p>
                        <p className="mt-1 text-xs text-[#E5E7EB]/65">
                          {selectedVehicle.chauffeurIncluded
                            ? "Inclus d'office dans ce forfait prestige (chauffeur bilingue en costume)."
                            : `Chauffeur discret & expérimenté Douala (+${formatXaf(
                                CHAUFFEUR_DAILY_SUPPLEMENT_XAF
                              )} / jour).`}
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={selectedVehicle.chauffeurIncluded ? true : withChauffeur}
                        disabled={selectedVehicle.chauffeurIncluded}
                        onChange={(e) => setWithChauffeur(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-[#D4AF37]"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                      >
                        Nom Complet *
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        required
                        placeholder="M. / Mme Jean-Claude Nkotto"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                      >
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        required
                        placeholder="+237 6XX XXX XXX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                      >
                        E-mail (Optionnel)
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        placeholder="direction@entreprise.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#E5E7EB]/80"
                      >
                        Instructions / Itinéraire
                      </label>
                      <input
                        id="booking-notes"
                        type="text"
                        placeholder="Siège bébé, pancarte société, trajet Kribi..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-2 w-full rounded-sm border border-[#E5E7EB]/15 bg-[#0A0D14] px-3.5 py-2.5 text-sm text-[#E5E7EB] placeholder:text-[#E5E7EB]/35 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="rounded-sm border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0D14] transition hover:bg-[#E8C96D] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Validation en cours...
                      </>
                    ) : (
                      <>
                        Confirmer la Réservation · {formatXaf(quote.totalXaf)}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Live Multi-Day XAF Quote Summary */}
            <aside className="lg:col-span-5">
              <div className="obsidian-panel sticky top-24 rounded-sm p-6 sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                  Récapitulatif Tarifaire
                </p>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#E5E7EB]">
                  {selectedVehicle.name}
                </h3>
                <p className="mt-1 text-xs text-[#E5E7EB]/60">
                  {selectedVehicle.subtitle}
                </p>

                <dl className="mt-6 space-y-3.5 border-y border-[#E5E7EB]/10 py-5 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#E5E7EB]/65">Tarif unitaire</dt>
                    <dd className="font-medium text-[#E5E7EB]">
                      {formatXaf(selectedVehicle.dailyRateXaf)}{" "}
                      <span className="text-xs text-[#E5E7EB]/50">
                        {selectedVehicle.rateUnitLabel}
                      </span>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between">
                    <dt className="text-[#E5E7EB]/65">Durée calculée</dt>
                    <dd className="font-medium text-[#E5E7EB]">
                      {isSingleTransfer
                        ? "1 transfert privé"
                        : `${quote.days} jour${quote.days > 1 ? "s" : ""}`}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between">
                    <dt className="text-[#E5E7EB]/65">Sous-total véhicule</dt>
                    <dd className="font-medium text-[#E5E7EB]">
                      {formatXaf(quote.baseTotalXaf)}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between">
                    <dt className="text-[#E5E7EB]/65">Chauffeur VIP</dt>
                    <dd className="font-medium text-[#E5E7EB]">
                      {selectedVehicle.chauffeurIncluded
                        ? "Inclus"
                        : withChauffeur
                          ? formatXaf(quote.chauffeurTotalXaf)
                          : "Non sélectionné"}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5E7EB]/70">
                    Total Estimé (XAF)
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-[#D4AF37]">
                    {formatXaf(quote.totalXaf)}
                  </span>
                </div>

                <div className="mt-6 space-y-2.5 rounded-sm border border-[#E5E7EB]/10 bg-[#0A0D14]/70 p-4 text-xs text-[#E5E7EB]/70">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <p>
                      Aucun paiement en ligne requis à la réservation : règlement en agence
                      à Bonamoussadi, par virement entreprise ou Mobile Money à la confirmation.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
