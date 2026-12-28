"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Fuel,
  Loader2,
  MapPin,
  MessageCircle,
  Plane,
  Settings2,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import {
  CHAUFFEUR_DAILY_SURCHARGE_XAF,
  FLEET_CATEGORIES,
  FLEET_VEHICLES,
  PICKUP_LOCATIONS,
  calculateBookingTotal,
  computeRentalDays,
  formatXaf,
  getVehicleById,
  type FleetCategoryId,
} from "@/lib/fleet";

function getIsoDateOffset(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toISOString().slice(0, 10);
}

interface BookingSuccessResponse {
  reference_code: string;
  vehicle_name: string;
  driver_label: string;
  days: number;
  base_total_xaf: number;
  chauffeur_total_xaf: number;
  total_xaf: number;
  pickup_date: string;
  return_date: string;
  pickup_time: string;
  summary: string;
  whatsapp_url: string;
}

export function MobilityExperience() {
  const [activeCategory, setActiveCategory] = useState<FleetCategoryId>("suv");
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    FLEET_VEHICLES[0].id
  );
  const [driverOption, setDriverOption] = useState<
    "avec_chauffeur" | "sans_chauffeur"
  >("avec_chauffeur");
  const [pickupDate, setPickupDate] = useState<string>(() =>
    getIsoDateOffset(1)
  );
  const [returnDate, setReturnDate] = useState<string>(() =>
    getIsoDateOffset(4)
  );
  const [pickupTime, setPickupTime] = useState<string>("09:00");
  const [pickupLocation, setPickupLocation] = useState<string>(
    PICKUP_LOCATIONS[0]
  );
  const [flightNumber, setFlightNumber] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bookingResult, setBookingResult] =
    useState<BookingSuccessResponse | null>(null);

  const visibleVehicles = useMemo(
    () => FLEET_VEHICLES.filter((v) => v.category === activeCategory),
    [activeCategory]
  );

  const activeCategoryMeta = useMemo(
    () => FLEET_CATEGORIES.find((c) => c.id === activeCategory)!,
    [activeCategory]
  );

  const selectedVehicle = useMemo(
    () => getVehicleById(selectedVehicleId) ?? FLEET_VEHICLES[0],
    [selectedVehicleId]
  );

  const days = useMemo(
    () => computeRentalDays(pickupDate, returnDate),
    [pickupDate, returnDate]
  );

  const pricing = useMemo(
    () => calculateBookingTotal(selectedVehicle, days, driverOption),
    [selectedVehicle, days, driverOption]
  );

  function handleSelectVehicle(vehicleId: string) {
    const vehicle = getVehicleById(vehicleId);
    if (!vehicle) return;
    setSelectedVehicleId(vehicle.id);
    if (vehicle.chauffeurIncluded || !vehicle.allowSelfDrive) {
      setDriverOption("avec_chauffeur");
    }
    setBookingResult(null);
    setErrorMsg(null);
    const el = document.getElementById("reservation");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handlePickupDateChange(nextPickup: string) {
    setPickupDate(nextPickup);
    if (returnDate < nextPickup) {
      setReturnDate(nextPickup);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicle_id: selectedVehicle.id,
          driver_option: pricing.effectiveDriverOption,
          pickup_date: pickupDate,
          return_date: returnDate,
          pickup_time: pickupTime,
          pickup_location: pickupLocation,
          flight_number: flightNumber.trim(),
          customer_name: customerName.trim(),
          customer_phone: customerPhone.trim(),
          customer_email: customerEmail.trim(),
          notes: notes.trim(),
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible de valider votre réservation. Vérifiez les champs."
        );
        return;
      }

      setBookingResult(payload as BookingSuccessResponse);
    } catch {
      setErrorMsg(
        "Erreur réseau lors de l'envoi. Veuillez réessayer ou nous contacter sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* FLEET CATALOG SECTION */}
      <section
        id="flotte"
        className="relative border-b border-white/10 bg-[#0B0F17] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C69C6D]">
                Catalogue de la Flotte · Tarifs Transparents XAF
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                Des Véhicules d&apos;Exception pour Chaque Exigence à Douala
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Tous nos véhicules sont entretenus dans nos ateliers partenaires
                à Douala, assurés tous risques et préparés avec soin sur
                l&apos;Avenue de l&apos;Indépendance, Bonapriso.
              </p>
            </div>

            {/* Editorial Fleet Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#C69C6D]/30 bg-[#161D2B]">
                <img
                  src="/images/fleet.jpg"
                  alt="Collection de SUV et Berlines Prestige Gracia's Auto Bonapriso"
                  className="h-44 w-full object-cover object-center sm:h-52"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/90 via-[#0B0F17]/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
                  <span className="font-medium text-white">
                    Parc Automobile Bonapriso
                  </span>
                  <span className="rounded-full border border-[#C69C6D]/50 bg-[#0B0F17]/80 px-2.5 py-0.5 text-[#DBB78D]">
                    Disponibilité 24/7
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Category Tabs */}
          <div className="mt-12 flex flex-wrap gap-2.5">
            {FLEET_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    isActive
                      ? "bg-[#C69C6D] text-[#0B0F17] shadow-lg shadow-[#C69C6D]/20"
                      : "border border-white/15 bg-[#161D2B]/70 text-[#E2E8F0]/80 hover:border-[#C69C6D]/50 hover:text-white"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-sm text-[#94A3B8]">
            {activeCategoryMeta.subtitle}
          </p>

          {/* Vehicles Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleVehicles.map((vehicle) => {
              const isSelected = vehicle.id === selectedVehicle.id;
              return (
                <article
                  key={vehicle.id}
                  className={`obsidian-card obsidian-card-hover flex flex-col justify-between rounded-2xl p-6 ${
                    isSelected
                      ? "ring-2 ring-[#C69C6D]/80"
                      : "ring-1 ring-white/5"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-white">
                          {vehicle.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#94A3B8]">
                          {vehicle.subtitle}
                        </p>
                      </div>
                      {vehicle.badge && (
                        <span className="shrink-0 rounded-full border border-[#C69C6D]/40 bg-[#C69C6D]/15 px-2.5 py-1 text-[11px] font-semibold text-[#DBB78D]">
                          {vehicle.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-baseline gap-1.5 border-y border-white/10 py-4">
                      <span className="font-display text-2xl font-semibold text-[#C69C6D]">
                        {formatXaf(vehicle.dailyRateXaf)}
                      </span>
                      <span className="text-xs text-[#94A3B8]">
                        {vehicle.rateUnitLabel}
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2 text-xs text-[#E2E8F0]/85">
                      <div className="flex items-center gap-1.5 rounded-lg bg-[#0B0F17]/70 px-2.5 py-2">
                        <Settings2 className="h-3.5 w-3.5 text-[#C69C6D]" />
                        <span className="truncate">{vehicle.transmission}</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg bg-[#0B0F17]/70 px-2.5 py-2">
                        <Users className="h-3.5 w-3.5 text-[#C69C6D]" />
                        <span>{vehicle.seats} pl.</span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg bg-[#0B0F17]/70 px-2.5 py-2">
                        <Fuel className="h-3.5 w-3.5 text-[#C69C6D]" />
                        <span className="truncate">{vehicle.fuel}</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2 text-xs text-[#94A3B8]">
                      {vehicle.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C69C6D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectVehicle(vehicle.id)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold tracking-wide transition ${
                        isSelected
                          ? "bg-[#C69C6D] text-[#0B0F17]"
                          : "border border-[#C69C6D]/45 bg-[#161D2B] text-[#DBB78D] hover:bg-[#C69C6D] hover:text-[#0B0F17]"
                      }`}
                    >
                      <Car className="h-4 w-4" />
                      {isSelected
                        ? "Véhicule sélectionné — Compléter ci-dessous"
                        : "Réserver ce véhicule"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ONLINE BOOKING SECTION */}
      <section
        id="reservation"
        className="border-b border-white/10 bg-[#070A10] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C69C6D]">
              Réservation en Ligne · Confirmation Immédiate
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Planifiez Votre Véhicule ou Transfert VIP
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              Sélectionnez vos dates, votre option chauffeur et votre lieu de
              prise en charge. Le devis multi-jours en FCFA se calcule
              automatiquement et génère votre dossier de suivi{" "}
              <span className="font-mono text-[#DBB78D]">GRA-2026-XXXX</span>.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-7">
              {bookingResult ? (
                <div className="obsidian-card rounded-2xl border-[#C69C6D]/50 p-6 sm:p-8">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <CheckCircle2 className="h-7 w-7" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-emerald-300/80">
                        Dossier enregistré
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        Réservation Reçue avec Succès
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-[#C69C6D]/40 bg-[#0B0F17] p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
                      Code de suivi Gracia&apos;s Auto
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#C69C6D]">
                      {bookingResult.reference_code}
                    </p>
                    <p className="mt-2 text-xs text-[#94A3B8]">
                      Conservez ce code pour suivre l&apos;affectation de votre
                      véhicule et chauffeur dans la section Suivi ci-dessous.
                    </p>
                  </div>

                  <dl className="mt-6 space-y-3 text-sm">
                    <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                      <dt className="text-[#94A3B8]">Véhicule</dt>
                      <dd className="text-right font-medium text-white">
                        {bookingResult.vehicle_name}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                      <dt className="text-[#94A3B8]">Formule</dt>
                      <dd className="text-right font-medium text-white">
                        {bookingResult.driver_label}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-white/10 pb-2.5">
                      <dt className="text-[#94A3B8]">Période</dt>
                      <dd className="text-right font-medium text-white">
                        {bookingResult.pickup_date} → {bookingResult.return_date}{" "}
                        ({bookingResult.days} j) à {bookingResult.pickup_time}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 pt-1">
                      <dt className="font-semibold text-white">
                        Total estimé
                      </dt>
                      <dd className="font-display text-xl font-semibold text-[#C69C6D]">
                        {formatXaf(bookingResult.total_xaf)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={bookingResult.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#C69C6D] px-5 py-3.5 text-sm font-semibold text-[#0B0F17] transition hover:bg-[#DBB78D]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirmer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setBookingResult(null)}
                      className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-3.5 text-sm font-medium text-[#E2E8F0] transition hover:border-[#C69C6D]/50"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="obsidian-card space-y-6 rounded-2xl p-6 sm:p-8"
                >
                  {/* Vehicle select */}
                  <div>
                    <label
                      htmlFor="vehicle_id"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C69C6D]"
                    >
                      Véhicule ou Prestation
                    </label>
                    <select
                      id="vehicle_id"
                      value={selectedVehicle.id}
                      onChange={(e) => {
                        const v = getVehicleById(e.target.value);
                        if (v) {
                          setSelectedVehicleId(v.id);
                          if (v.chauffeurIncluded || !v.allowSelfDrive) {
                            setDriverOption("avec_chauffeur");
                          }
                        }
                      }}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-4 py-3 text-sm text-white outline-none transition focus:border-[#C69C6D]"
                    >
                      {FLEET_VEHICLES.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name} — {formatXaf(v.dailyRateXaf)}{" "}
                          {v.rateUnitLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Driver Option */}
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#C69C6D]">
                      Option Chauffeur
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setDriverOption("avec_chauffeur")}
                        className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                          pricing.effectiveDriverOption === "avec_chauffeur"
                            ? "border-[#C69C6D] bg-[#C69C6D]/12 text-white"
                            : "border-white/10 bg-[#0B0F17]/70 text-[#94A3B8] hover:border-white/25"
                        }`}
                      >
                        <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C69C6D]" />
                        <div>
                          <p className="text-sm font-semibold text-white">
                            Avec Chauffeur VIP
                          </p>
                          <p className="mt-0.5 text-xs text-[#94A3B8]">
                            {selectedVehicle.chauffeurIncluded
                              ? "Inclus dans le tarif"
                              : `+${formatXaf(CHAUFFEUR_DAILY_SURCHARGE_XAF)} / jour`}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        disabled={!selectedVehicle.allowSelfDrive}
                        onClick={() => setDriverOption("sans_chauffeur")}
                        className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                          !selectedVehicle.allowSelfDrive
                            ? "cursor-not-allowed border-white/5 bg-[#0B0F17]/40 opacity-50"
                            : pricing.effectiveDriverOption === "sans_chauffeur"
                              ? "border-[#C69C6D] bg-[#C69C6D]/12 text-white"
                              : "border-white/10 bg-[#0B0F17]/70 text-[#94A3B8] hover:border-white/25"
                        }`}
                      >
                        <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#C69C6D]" />
                        <div>
                          <p className="text-sm font-semibold text-white">
                            Sans Chauffeur
                          </p>
                          <p className="mt-0.5 text-xs text-[#94A3B8]">
                            {selectedVehicle.allowSelfDrive
                              ? "Permis valide & caution agence"
                              : "Chauffeur obligatoire sur ce modèle"}
                          </p>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Dates & Time */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="pickup_date"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#E2E8F0]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#C69C6D]" />
                        Date de départ
                      </label>
                      <input
                        id="pickup_date"
                        type="date"
                        required
                        value={pickupDate}
                        onChange={(e) => handlePickupDateChange(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C69C6D]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="return_date"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#E2E8F0]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#C69C6D]" />
                        Date de retour
                      </label>
                      <input
                        id="return_date"
                        type="date"
                        required
                        min={pickupDate}
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C69C6D]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="pickup_time"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#E2E8F0]"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#C69C6D]" />
                        Heure
                      </label>
                      <input
                        id="pickup_time"
                        type="time"
                        required
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C69C6D]"
                      />
                    </div>
                  </div>

                  {/* Location & Flight */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="pickup_location"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#E2E8F0]"
                      >
                        <MapPin className="h-3.5 w-3.5 text-[#C69C6D]" />
                        Lieu de prise en charge
                      </label>
                      <select
                        id="pickup_location"
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#C69C6D]"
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
                        htmlFor="flight_number"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#E2E8F0]"
                      >
                        <Plane className="h-3.5 w-3.5 text-[#C69C6D]" />
                        N° de vol DLA (optionnel)
                      </label>
                      <input
                        id="flight_number"
                        type="text"
                        placeholder="Ex. AF 958 / SN 371"
                        value={flightNumber}
                        onChange={(e) => setFlightNumber(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                      />
                    </div>
                  </div>

                  {/* Customer details */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_name"
                        className="text-xs font-medium text-[#E2E8F0]"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="customer_name"
                        type="text"
                        required
                        placeholder="Ex. Jean-Marc Njoya"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="customer_phone"
                        className="text-xs font-medium text-[#E2E8F0]"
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
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customer_email"
                        className="text-xs font-medium text-[#E2E8F0]"
                      >
                        E-mail professionnel (optionnel)
                      </label>
                      <input
                        id="customer_email"
                        type="email"
                        placeholder="nom@entreprise.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="notes"
                        className="text-xs font-medium text-[#E2E8F0]"
                      >
                        Itinéraire ou instructions (optionnel)
                      </label>
                      <input
                        id="notes"
                        type="text"
                        placeholder="Ex. Déplacement Kribi, siège bébé..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748B] outline-none focus:border-[#C69C6D]"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C69C6D] px-6 py-4 text-sm font-semibold tracking-wide text-[#0B0F17] shadow-lg shadow-[#C69C6D]/15 transition hover:bg-[#DBB78D] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enregistrement en cours...
                      </>
                    ) : (
                      <>
                        Valider la réservation · {formatXaf(pricing.totalXaf)}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Live Multi-day XAF Summary Panel */}
            <aside className="lg:col-span-5">
              <div className="obsidian-card sticky top-24 rounded-2xl p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C69C6D]">
                    Récapitulatif Tarifaire
                  </p>
                  <Sparkles className="h-4 w-4 text-[#C69C6D]" />
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                  {selectedVehicle.name}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  {selectedVehicle.subtitle}
                </p>

                <div className="mt-6 space-y-3 border-y border-white/10 py-5 text-sm">
                  <div className="flex items-center justify-between text-[#E2E8F0]">
                    <span className="text-[#94A3B8]">Durée calculée</span>
                    <span className="font-semibold">
                      {pricing.days} {pricing.days > 1 ? "jours" : "jour"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#E2E8F0]">
                    <span className="text-[#94A3B8]">
                      Location ({formatXaf(selectedVehicle.dailyRateXaf)} ×{" "}
                      {pricing.days})
                    </span>
                    <span className="font-medium">
                      {formatXaf(pricing.baseTotalXaf)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#E2E8F0]">
                    <span className="text-[#94A3B8]">Option Chauffeur VIP</span>
                    <span className="font-medium">
                      {selectedVehicle.chauffeurIncluded
                        ? "Inclus"
                        : pricing.chauffeurTotalXaf > 0
                          ? formatXaf(pricing.chauffeurTotalXaf)
                          : "Sans chauffeur"}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#E2E8F0]">
                    Total estimé
                  </span>
                  <span className="font-display text-3xl font-semibold text-[#C69C6D]">
                    {formatXaf(pricing.totalXaf)}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                  Paiement flexible à la prise en charge à Bonapriso ou par
                  virement / Mobile Money (OM &amp; MoMo) après validation par
                  notre agence.
                </p>

                <div className="mt-6 rounded-xl border border-white/10 bg-[#0B0F17]/80 p-4 text-xs text-[#94A3B8]">
                  <p className="font-semibold text-[#E2E8F0]">
                    Inclus avec Gracia&apos;s Auto :
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    <li>• Assurance tous risques &amp; assistance 24h/24 Douala</li>
                    <li>• Véhicule propre, climatisé et contrôlé avant remise</li>
                    <li>• Facturation officielle pour entreprises et ONG</li>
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
