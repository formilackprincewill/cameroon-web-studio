"use client";

import { useMemo, useState } from "react";
import {
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  Maximize2,
  MessageCircle,
  Plane,
  Sparkles,
  Users,
} from "lucide-react";
import {
  AIRPORT_PICKUP_XAF,
  APARTMENTS,
  DISTRICTS,
  calculateNights,
  calculateStayPricing,
  formatXaf,
  getApartmentById,
  type ApartmentListing,
  type DistrictId,
} from "@/lib/catalog";

function getIsoDateOffset(daysFromNow: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().slice(0, 10);
}

interface BookingReceipt {
  reference_code: string;
  summary: string;
  nights: number;
  check_in: string;
  check_out: string;
  arrival_time: string;
  pricing: {
    accommodationXaf: number;
    weeklySavingsXaf: number;
    airportPickupXaf: number;
    totalXaf: number;
  };
  whatsapp_url: string;
}

export function BookingExperienceClient() {
  const [districtFilter, setDistrictFilter] = useState<"all" | DistrictId>("all");

  // Booking form state
  const [selectedApartmentId, setSelectedApartmentId] = useState<string>(
    APARTMENTS[0].id
  );
  const [district, setDistrict] = useState<DistrictId>(APARTMENTS[0].district);
  const [checkIn, setCheckIn] = useState<string>(() => getIsoDateOffset(2));
  const [checkOut, setCheckOut] = useState<string>(() => getIsoDateOffset(5));
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [guests, setGuests] = useState<number>(2);
  const [airportPickup, setAirportPickup] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const filteredApartments = useMemo(() => {
    if (districtFilter === "all") return APARTMENTS;
    return APARTMENTS.filter((apt) => apt.district === districtFilter);
  }, [districtFilter]);

  const selectedApartment: ApartmentListing = useMemo(() => {
    return getApartmentById(selectedApartmentId) ?? APARTMENTS[0];
  }, [selectedApartmentId]);

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const pricing = useMemo(() => {
    if (nights < 1) return null;
    return calculateStayPricing(selectedApartment, nights, airportPickup);
  }, [selectedApartment, nights, airportPickup]);

  function handleSelectApartment(apt: ApartmentListing) {
    setSelectedApartmentId(apt.id);
    setDistrict(apt.district);
    setGuests((current) => Math.min(current, apt.maxGuests));
    setReceipt(null);
    setErrorMsg(null);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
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
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          district,
          apartment_id: selectedApartment.id,
          check_in: checkIn,
          check_out: checkOut,
          arrival_time: arrivalTime,
          guests,
          airport_pickup: airportPickup,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          notes,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible de valider votre réservation. Veuillez vérifier vos informations."
        );
        return;
      }

      setReceipt(payload as BookingReceipt);
    } catch {
      setErrorMsg(
        "Erreur de connexion au serveur. Veuillez réessayer ou nous écrire sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* 1. Multi-District Apartment Showcase */}
      <section
        id="logements"
        className="border-b border-[#0F172A]/10 bg-[#F2EFE9]/60 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0F6E56]">
                Collection Résidentielle Douala
              </p>
              <h2 className="font-editorial mt-2.5 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Nos studios & appartements meublés.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#0F172A]/70 sm:text-base">
                Tarifs transparents en FCFA, réductions automatiques dès 7 nuits
                et sélection directe pour votre réservation en ligne.
              </p>
            </div>

            {/* District Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all" as const, label: "Tous les quartiers (4)" },
                { id: "bali" as const, label: "Bali" },
                { id: "bonapriso" as const, label: "Bonapriso" },
                { id: "akwa" as const, label: "Akwa" },
              ].map((tab) => {
                const active = districtFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDistrictFilter(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "bg-[#0F172A] text-[#FAF9F6] shadow-sm"
                        : "border border-[#0F172A]/15 bg-white text-[#0F172A]/75 hover:border-[#C59B5F] hover:text-[#0F172A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredApartments.map((apt) => {
              const isSelected = selectedApartment.id === apt.id;
              return (
                <article
                  key={apt.id}
                  className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-200 ${
                    isSelected
                      ? "border-[#C59B5F] shadow-xl shadow-[#0F172A]/10 ring-1 ring-[#C59B5F]"
                      : "border-[#0F172A]/10 shadow-sm hover:-translate-y-0.5 hover:shadow-lg"
                  }`}
                >
                  <div className="relative h-64 overflow-hidden bg-[#0F172A]">
                    <img
                      src={apt.image}
                      alt={apt.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />

                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0F172A]/85 px-3 py-1 text-[11px] font-semibold text-[#C59B5F] backdrop-blur-sm">
                        <Sparkles className="h-3 w-3" />
                        {apt.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0F172A]">
                        <MapPin className="h-3 w-3 text-[#0F6E56]" />
                        {apt.districtLabel}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                      <div>
                        <p className="font-editorial text-2xl font-semibold leading-none">
                          {formatXaf(apt.nightlyXaf)}
                        </p>
                        <p className="mt-1 text-xs text-white/80">
                          par nuit · {formatXaf(apt.weeklyXaf)} / semaine
                        </p>
                      </div>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#0F6E56] px-3 py-1 text-[11px] font-semibold text-white">
                          <Check className="h-3 w-3" />
                          Sélectionné
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-editorial text-xl font-semibold text-[#0F172A]">
                        {apt.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#0F6E56]">
                        {apt.subtitle}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/75">
                        {apt.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-4 border-y border-[#0F172A]/10 py-3 text-xs font-medium text-[#0F172A]/80">
                        <span className="inline-flex items-center gap-1.5">
                          <BedDouble className="h-4 w-4 text-[#C59B5F]" />
                          {apt.bedrooms} ch.
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Bath className="h-4 w-4 text-[#C59B5F]" />
                          {apt.bathrooms} sdb
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-4 w-4 text-[#C59B5F]" />
                          Jusqu&apos;à {apt.maxGuests} pers.
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Maximize2 className="h-4 w-4 text-[#C59B5F]" />
                          {apt.areaSqm} m²
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {apt.amenities.map((amenity) => (
                          <span
                            key={amenity}
                            className="rounded-full bg-[#F2EFE9] px-2.5 py-1 text-[11px] font-medium text-[#0F172A]/80"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectApartment(apt)}
                      className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                        isSelected
                          ? "bg-[#0F6E56] text-white hover:bg-[#0C5A46]"
                          : "bg-[#0F172A] text-[#FAF9F6] hover:bg-[#1E293B]"
                      }`}
                    >
                      <CalendarDays className="h-4 w-4" />
                      Réserver ce logement
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Online Stay Reservation Form & Multi-Night XAF Calculator */}
      <section
        id="reserver"
        className="border-b border-[#0F172A]/10 bg-[#FAF9F6] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0F6E56]">
              Réservation en Ligne Immédiate
            </p>
            <h2 className="font-editorial mt-2.5 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Calculez & réservez votre séjour à Douala.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/70 sm:text-base">
              Recevez instantanément votre référence de dossier{" "}
              <span className="font-mono font-semibold text-[#0F172A]">
                ELC-2026-XXXX
              </span>{" "}
              et confirmez votre heure de remise des clés avec notre
              conciergerie.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Form Card */}
            <div className="rounded-3xl border border-[#0F172A]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              {receipt ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4 rounded-2xl border border-[#0F6E56]/25 bg-[#0F6E56]/10 p-5">
                    <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#0F6E56]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0F6E56]">
                        Demande enregistrée avec succès
                      </p>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-[#0F172A]">
                        Référence : {receipt.reference_code}
                      </h3>
                      <p className="mt-1 text-sm text-[#0F172A]/75">
                        Conservez ce code pour suivre la validation de votre
                        logement en temps réel dans la section Suivi ci-dessous.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#0F172A]/10 bg-[#FAF9F6] p-5 text-sm">
                    <p className="font-semibold text-[#0F172A]">
                      {receipt.summary}
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-[#0F172A]/75">
                      <div>
                        <span className="block text-[#0F172A]/50">Arrivée</span>
                        <strong className="text-[#0F172A]">
                          {receipt.check_in} à {receipt.arrival_time}
                        </strong>
                      </div>
                      <div>
                        <span className="block text-[#0F172A]/50">Départ</span>
                        <strong className="text-[#0F172A]">
                          {receipt.check_out} ({receipt.nights} nuit
                          {receipt.nights > 1 ? "s" : ""})
                        </strong>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#0F172A]/10 pt-3">
                      <span className="font-medium text-[#0F172A]/75">
                        Total estimé
                      </span>
                      <span className="font-editorial text-xl font-semibold text-[#0F172A]">
                        {formatXaf(receipt.pricing.totalXaf)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F6E56] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C5A46]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirmer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="rounded-xl border border-[#0F172A]/15 px-5 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F2EFE9]"
                    >
                      Nouvelle réservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-district"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                      >
                        Quartier souhaité
                      </label>
                      <select
                        id="booking-district"
                        value={district}
                        onChange={(e) =>
                          setDistrict(e.target.value as DistrictId)
                        }
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm font-medium text-[#0F172A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      >
                        {DISTRICTS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name} — {d.landmark}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-apartment"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                      >
                        Type de logement
                      </label>
                      <select
                        id="booking-apartment"
                        value={selectedApartmentId}
                        onChange={(e) => {
                          const apt = getApartmentById(e.target.value);
                          setSelectedApartmentId(e.target.value);
                          if (apt) {
                            setDistrict(apt.district);
                            setGuests((g) => Math.min(g, apt.maxGuests));
                          }
                        }}
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm font-medium text-[#0F172A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      >
                        {APARTMENTS.map((apt) => (
                          <option key={apt.id} value={apt.id}>
                            {apt.name} ({formatXaf(apt.nightlyXaf)}/nuit)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-checkin"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                      >
                        Date d&apos;arrivée
                      </label>
                      <input
                        id="booking-checkin"
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm font-medium text-[#0F172A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-checkout"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                      >
                        Date de départ
                      </label>
                      <input
                        id="booking-checkout"
                        type="date"
                        required
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm font-medium text-[#0F172A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                      >
                        Heure d&apos;arrivée
                      </label>
                      <input
                        id="booking-time"
                        type="time"
                        required
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm font-medium text-[#0F172A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-guests"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                      >
                        Nombre d&apos;occupants (max {selectedApartment.maxGuests})
                      </label>
                      <input
                        id="booking-guests"
                        type="number"
                        min={1}
                        max={selectedApartment.maxGuests}
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value) || 1)}
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm font-medium text-[#0F172A] focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-4 py-3 transition-colors hover:border-[#C59B5F]">
                      <input
                        type="checkbox"
                        checked={airportPickup}
                        onChange={(e) => setAirportPickup(e.target.checked)}
                        className="h-4 w-4 accent-[#0F6E56]"
                      />
                      <div className="text-xs">
                        <span className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                          <Plane className="h-3.5 w-3.5 text-[#0F6E56]" />
                          Navette Aéroport Douala
                        </span>
                        <span className="text-[#0F172A]/65">
                          +{formatXaf(AIRPORT_PICKUP_XAF)} (chauffeur privé)
                        </span>
                      </div>
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="Ex. Jean-Marc Ndongo"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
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
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                      >
                        E-mail (optionnel)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        placeholder="nom@entreprise.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0F172A]/70"
                      >
                        Précisions (vol, facture...)
                      </label>
                      <input
                        id="booking-notes"
                        type="text"
                        placeholder="Vol Air France 21h, facture société..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full rounded-xl border border-[#0F172A]/15 bg-[#FAF9F6] px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#0F172A]/35 focus:border-[#C59B5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || nights < 1}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-6 py-4 text-sm font-semibold text-[#FAF9F6] shadow-md transition-all hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enregistrement en cours...
                      </>
                    ) : (
                      <>
                        Confirmer ma demande de réservation
                        {pricing ? ` · ${formatXaf(pricing.totalXaf)}` : ""}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Live Multi-Night XAF Summary Card */}
            <aside className="lg:col-span-5">
              <div className="sticky top-24 overflow-hidden rounded-3xl border border-[#0F172A]/10 bg-[#0F172A] text-[#FAF9F6] shadow-xl">
                <div className="relative h-44">
                  <img
                    src={selectedApartment.image}
                    alt={selectedApartment.name}
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/30 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C59B5F]">
                      Récapitulatif Instantané
                    </span>
                    <h3 className="font-editorial mt-0.5 text-xl font-semibold text-white">
                      {selectedApartment.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between text-white/75">
                      <span>Quartier sélectionné</span>
                      <span className="font-semibold capitalize text-white">
                        {district === "bali"
                          ? "Bali (Rue Prince Bell)"
                          : district === "bonapriso"
                            ? "Bonapriso"
                            : "Akwa"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-white/75">
                      <span>Durée du séjour</span>
                      <span className="font-semibold text-white">
                        {nights >= 1
                          ? `${nights} nuit${nights > 1 ? "s" : ""}`
                          : "Dates à ajuster"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-white/75">
                      <span>Tarif nuitée standard</span>
                      <span className="font-semibold text-white">
                        {formatXaf(selectedApartment.nightlyXaf)}
                      </span>
                    </div>

                    {pricing && (
                      <>
                        <div className="border-t border-white/15 pt-3">
                          <div className="flex items-center justify-between text-white/80">
                            <span>
                              Hébergement ({pricing.nights} nuit
                              {pricing.nights > 1 ? "s" : ""})
                            </span>
                            <span className="font-semibold text-white">
                              {formatXaf(pricing.accommodationXaf)}
                            </span>
                          </div>

                          {pricing.weeklySavingsXaf > 0 && (
                            <div className="mt-2 flex items-center justify-between text-xs text-[#6EE7B7]">
                              <span>Remise tarif hebdomadaire appliquée</span>
                              <span className="font-semibold">
                                -{formatXaf(pricing.weeklySavingsXaf)}
                              </span>
                            </div>
                          )}

                          {pricing.airportPickupXaf > 0 && (
                            <div className="mt-2 flex items-center justify-between text-white/80">
                              <span>Navette Aéroport Douala</span>
                              <span className="font-semibold text-white">
                                {formatXaf(pricing.airportPickupXaf)}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="mt-4 flex items-end justify-between rounded-2xl border border-[#C59B5F]/35 bg-white/5 p-4">
                          <div>
                            <span className="block text-[11px] uppercase tracking-wider text-[#C59B5F]">
                              Estimation Totale
                            </span>
                            <span className="text-xs text-white/60">
                              Eau, Wi-Fi fibre & ménage inclus
                            </span>
                          </div>
                          <span className="font-editorial text-2xl font-semibold text-white">
                            {formatXaf(pricing.totalXaf)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <p className="mt-5 text-xs leading-relaxed text-white/55">
                    Aucun paiement débité en ligne. Paiement sécurisé à la
                    remise des clés ou par Orange Money / MTN MoMo / virement
                    bancaire dès confirmation.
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
