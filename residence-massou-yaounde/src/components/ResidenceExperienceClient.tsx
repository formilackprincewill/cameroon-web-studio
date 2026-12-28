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
  Sparkles,
  Users,
  Utensils,
  Waves,
} from "lucide-react";
import {
  SPA_ADDONS,
  SUITES,
  computeNightsBetween,
  computeStayPricing,
  formatXaf,
  type SuiteOption,
} from "@/lib/catalog";

function getIsoDateOffset(daysFromNow: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().slice(0, 10);
}

interface BookingSuccessResponse {
  reference_code: string;
  suite_name: string;
  check_in: string;
  check_out: string;
  nights: number;
  weekly_rate_applied: boolean;
  savings_xaf: number;
  total_xaf: number;
  summary: string;
  whatsapp_url: string;
}

export default function ResidenceExperienceClient() {
  const [categoryFilter, setCategoryFilter] = useState<
    "Tous" | "Studio" | "Appartement" | "Penthouse"
  >("Tous");
  const [selectedSuiteId, setSelectedSuiteId] = useState<string>(SUITES[1].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const [checkIn, setCheckIn] = useState<string>(() => getIsoDateOffset(2));
  const [checkOut, setCheckOut] = useState<string>(() => getIsoDateOffset(5));
  const [arrivalTime, setArrivalTime] = useState<string>("14:00");
  const [guests, setGuests] = useState<number>(2);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] =
    useState<BookingSuccessResponse | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const filteredSuites = useMemo(() => {
    if (categoryFilter === "Tous") return SUITES;
    return SUITES.filter((suite) => suite.category === categoryFilter);
  }, [categoryFilter]);

  const selectedSuite: SuiteOption = useMemo(
    () => SUITES.find((s) => s.id === selectedSuiteId) ?? SUITES[0],
    [selectedSuiteId]
  );

  const nights = useMemo(
    () => computeNightsBetween(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const pricing = useMemo(
    () => computeStayPricing(selectedSuite, Math.max(1, nights), selectedAddons),
    [selectedSuite, nights, selectedAddons]
  );

  function handleSelectSuite(suiteId: string) {
    setSelectedSuiteId(suiteId);
    const target = SUITES.find((s) => s.id === suiteId);
    if (target && guests > target.maxGuests) {
      setGuests(target.maxGuests);
    }
    setConfirmation(null);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function toggleAddon(addonId: string) {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (nights < 1) {
      setErrorMsg(
        "La date de départ doit être postérieure à la date d'arrivée (au moins 1 nuit)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          suite_id: selectedSuiteId,
          check_in: checkIn,
          check_out: checkOut,
          arrival_time: arrivalTime,
          guests,
          addons: selectedAddons,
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
            "Une erreur est survenue lors de l'enregistrement de votre séjour."
        );
        return;
      }

      setConfirmation(payload as BookingSuccessResponse);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setNotes("");
    } catch {
      setErrorMsg(
        "Erreur réseau. Veuillez vérifier votre connexion et réessayer."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopyCode(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => null);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    }
  }

  return (
    <>
      {/* SECTION 1 : APPARTEMENTS & SUITES */}
      <section
        id="appartements"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7835]">
              Collection Résidentielle 4★
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#0D2E26] sm:text-4xl">
              Appartements &amp; Suites Meublés de Prestige
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525860] sm:text-base">
              Chaque résidence allie volumes contemporains, matériaux nobles et
              services hôteliers 4 étoiles. Tarif hebdomadaire préférentiel
              appliqué automatiquement dès 7 nuits.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["Tous", "Studio", "Appartement", "Penthouse"] as const).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategoryFilter(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                    categoryFilter === tab
                      ? "bg-[#0D2E26] text-[#FAF8F3] shadow-sm"
                      : "border border-[#0D2E26]/15 bg-white text-[#0D2E26] hover:border-[#C5A059]"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredSuites.map((suite) => {
            const isSelected = suite.id === selectedSuiteId;
            return (
              <article
                key={suite.id}
                className={`group overflow-hidden rounded-3xl border bg-white transition-all duration-300 luxury-shadow ${
                  isSelected
                    ? "border-[#C5A059] ring-2 ring-[#C5A059]/30"
                    : "border-[#0D2E26]/10 hover:border-[#C5A059]/60"
                }`}
              >
                <div className="relative h-64 overflow-hidden bg-[#0D2E26]">
                  <img
                    src={suite.image}
                    alt={suite.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2E26]/80 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-[#C5A059]/50 bg-[#0D2E26]/85 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9BB7C] backdrop-blur-sm">
                    {suite.badge}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#FAF8F3]">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#D9BB7C]">
                        {suite.category}
                      </p>
                      <h3 className="font-editorial text-2xl font-medium">
                        {suite.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-4 border-b border-[#0D2E26]/10 pb-4 text-xs font-medium text-[#525860]">
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-[#C5A059]" />
                      {suite.areaSqm} m²
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#C5A059]" />
                      Jusqu&apos;à {suite.maxGuests} pers.
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BedDouble className="h-3.5 w-3.5 text-[#C5A059]" />
                      {suite.bedrooms}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#525860]">
                    {suite.shortDescription}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {suite.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#111315]/85"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#0D2E26]/10 pt-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xl font-semibold text-[#0D2E26]">
                        {formatXaf(suite.nightlyXaf)}
                        <span className="text-xs font-normal text-[#525860]">
                          {" "}
                          / nuit
                        </span>
                      </p>
                      <p className="text-xs font-medium text-[#9A7835]">
                        Tarif semaine : {formatXaf(suite.weeklyXaf)} / 7 nuits
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectSuite(suite.id)}
                      className={`rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                        isSelected
                          ? "bg-[#C5A059] text-[#0D2E26] hover:bg-[#D9BB7C]"
                          : "bg-[#0D2E26] text-[#FAF8F3] hover:bg-[#164438]"
                      }`}
                    >
                      {isSelected ? "Sélectionnée · Réserver" : "Réserver ce séjour"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 2 : PISCINE, RESTAURANT LOUNGE & SPA BIEN-ÊTRE */}
      <section
        id="piscine-spa"
        className="border-y border-[#C5A059]/25 bg-[#0D2E26] py-20 text-[#FAF8F3]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A059]">
                Détente, Gastronomie &amp; Bien-Être
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#FAF8F3] sm:text-4xl">
                Piscine Extérieure, Restaurant Lounge &amp; Spa Privatif
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF8F3]/80 sm:text-base">
                Après vos rendez-vous officiels ou vos réunions au centre-ville
                de Yaoundé, retrouvez la fraîcheur de notre piscine entourée de
                verdure, notre table bistronomique aux saveurs camerounaises et
                internationales, ainsi que nos cabines de soins bien-être.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#C5A059]/30 bg-[#FAF8F3]/5 p-5">
                  <Waves className="h-5 w-5 text-[#C5A059]" />
                  <h3 className="mt-3 font-editorial text-lg text-[#FAF8F3]">
                    Piscine &amp; Lounge Bar
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FAF8F3]/75">
                    Bassin traité quotidiennement, serviettes chaudes, cocktails
                    signature et service en terrasse de 7h à 22h.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#C5A059]/30 bg-[#FAF8F3]/5 p-5">
                  <Utensils className="h-5 w-5 text-[#C5A059]" />
                  <h3 className="mt-3 font-editorial text-lg text-[#FAF8F3]">
                    Table &amp; Room Service
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FAF8F3]/75">
                    Petits-déjeuners servis en suite, grillades fines, poissons
                    braisés nobles et carte des vins sélectionnés.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9BB7C]">
                  Personnalisez votre séjour (cliquez pour ajouter au devis)
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SPA_ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? "border-[#C5A059] bg-[#C5A059]/15"
                            : "border-[#FAF8F3]/15 bg-[#FAF8F3]/5 hover:border-[#C5A059]/50"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-semibold text-[#FAF8F3]">
                              {addon.name}
                            </span>
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                active
                                  ? "border-[#C5A059] bg-[#C5A059] text-[#0D2E26]"
                                  : "border-[#FAF8F3]/30"
                              }`}
                            >
                              {active && <Check className="h-3 w-3" />}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-[#FAF8F3]/65">
                            {addon.durationOrNote}
                          </p>
                        </div>
                        <p className="mt-3 text-xs font-semibold text-[#D9BB7C]">
                          +{formatXaf(addon.priceXaf)}
                          {addon.perNight ? " / nuit" : ""}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#C5A059]/30 sm:col-span-2">
                <img
                  src="/images/spa.jpg"
                  alt="Spa bien-être et soins relaxants à la Résidence Massou Bastos Golf"
                  className="h-72 w-full object-cover sm:h-80"
                />
              </div>
              <div className="overflow-hidden rounded-3xl border border-[#C5A059]/25">
                <img
                  src="/images/living.jpg"
                  alt="Salon contemporain d'un appartement meublé à Bastos-Golf"
                  className="h-48 w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between rounded-3xl border border-[#C5A059]/35 bg-[#164438] p-6">
                <Sparkles className="h-6 w-6 text-[#C5A059]" />
                <div>
                  <p className="font-editorial text-xl text-[#FAF8F3]">
                    Tarifs Longs Séjours
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#FAF8F3]/75">
                    Remise automatique dès 7 nuits et conventions dédiées pour
                    les ambassades, ONG et institutions internationales.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 : FORMULAIRE DE RÉSERVATION EN LIGNE */}
      <section
        id="reserver"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9A7835]">
            Réservation Directe · Confirmation Rapide
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-medium tracking-tight text-[#0D2E26] sm:text-4xl">
            Réserver Votre Séjour &amp; Expérience Spa
          </h2>
          <p className="mt-3 text-sm text-[#525860] sm:text-base">
            Calculez immédiatement votre tarif multi-nuits en XAF et recevez
            votre code de référence personnel <span className="font-mono font-semibold text-[#0D2E26]">RMB-2026-XXXX</span>.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#0D2E26]/10 bg-white p-6 luxury-shadow sm:p-8 lg:col-span-7">
            {confirmation ? (
              <div className="space-y-6">
                <div className="flex items-start gap-4 rounded-2xl border border-[#0D2E26]/15 bg-[#FAF8F3] p-5">
                  <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#0D2E26]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7835]">
                      Réservation Enregistrée
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl text-[#0D2E26]">
                      Merci pour votre confiance
                    </h3>
                    <p className="mt-2 text-sm text-[#525860]">
                      Votre demande de séjour a été transmise à notre réception
                      de Bastos-Golf. Conservez votre code de suivi ci-dessous.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0D2E26] p-6 text-[#FAF8F3] sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#D9BB7C]">
                      Code de Référence
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#FAF8F3]">
                      {confirmation.reference_code}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(confirmation.reference_code)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/60 bg-[#C5A059]/15 px-4 py-2 text-xs font-semibold text-[#D9BB7C] transition-colors hover:bg-[#C5A059]/25"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copiedCode ? "Copié !" : "Copier le code"}
                  </button>
                </div>

                <div className="space-y-2 rounded-2xl border border-[#0D2E26]/10 bg-[#FAF8F3]/70 p-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#525860]">Résidence</span>
                    <span className="font-semibold text-[#0D2E26]">
                      {confirmation.suite_name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#525860]">Dates</span>
                    <span className="font-medium text-[#111315]">
                      {confirmation.check_in} → {confirmation.check_out} (
                      {confirmation.nights} nuit
                      {confirmation.nights > 1 ? "s" : ""})
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#0D2E26]/10 pt-2">
                    <span className="font-semibold text-[#0D2E26]">
                      Total estimé
                    </span>
                    <span className="font-bold text-[#0D2E26]">
                      {formatXaf(confirmation.total_xaf)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={confirmation.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0D2E26] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F3] hover:bg-[#164438]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C5A059]" />
                    Confirmer sur WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="rounded-full border border-[#0D2E26]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26] hover:border-[#C5A059]"
                  >
                    Nouvelle réservation
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Appartement ou Suite
                  </label>
                  <select
                    value={selectedSuiteId}
                    onChange={(e) => setSelectedSuiteId(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm font-medium text-[#111315] outline-none focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/25"
                  >
                    {SUITES.map((suite) => (
                      <option key={suite.id} value={suite.id}>
                        {suite.name} — {formatXaf(suite.nightlyXaf)}/nuit (
                        {suite.areaSqm} m²)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                      Date d&apos;arrivée
                    </label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                      Date de départ
                    </label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                      Nombre de voyageurs
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                    >
                      {Array.from(
                        { length: Math.max(selectedSuite.maxGuests, 2) },
                        (_, idx) => idx + 1
                      ).map((num) => (
                        <option key={num} value={num}>
                          {num} voyageur{num > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                      Heure d&apos;arrivée estimée
                    </label>
                    <select
                      value={arrivalTime}
                      onChange={(e) => setArrivalTime(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                    >
                      <option value="12:00">12:00 (Arrivée anticipée)</option>
                      <option value="14:00">14:00 (Check-in standard)</option>
                      <option value="16:00">16:00</option>
                      <option value="18:00">18:00</option>
                      <option value="20:00">20:00 (Vol du soir Nsimalen)</option>
                      <option value="22:00">22:00 (Arrivée tardive)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Options Spa, Petit-Déjeuner &amp; Transfert VIP
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SPA_ADDONS.map((addon) => {
                      const active = selectedAddons.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                            active
                              ? "border-[#C5A059] bg-[#C5A059]/12 text-[#0D2E26] font-semibold"
                              : "border-[#0D2E26]/12 bg-[#FAF8F3] text-[#525860] hover:border-[#C5A059]/60"
                          }`}
                        >
                          <span className="pr-2">{addon.name}</span>
                          <span className="shrink-0 font-semibold text-[#9A7835]">
                            +{formatXaf(addon.priceXaf)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex. Dr. Jean-Paul Ndi"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+237 6XX XX XX XX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    E-mail (optionnel)
                  </label>
                  <input
                    type="email"
                    placeholder="prenom.nom@organisation.org"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0D2E26]">
                    Demandes particulières (vol, protocole, préférences)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Numéro de vol Nsimalen, étage souhaité, préférences alimentaires..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#0D2E26]/15 bg-[#FAF8F3] px-4 py-3 text-sm text-[#111315] outline-none focus:border-[#C5A059]"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || nights < 1}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D2E26] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F3] transition-all hover:bg-[#164438] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enregistrement en cours...
                    </>
                  ) : (
                    <>Confirmer ma demande de réservation</>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* LIVE XAF CALCULATOR SUMMARY */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#C5A059]/40 bg-[#0D2E26] p-6 text-[#FAF8F3] shadow-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-[#FAF8F3]/15 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                    Devis Instantané XAF
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl font-medium">
                    {selectedSuite.name}
                  </h3>
                </div>
                <CalendarDays className="h-6 w-6 text-[#C5A059]" />
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between text-[#FAF8F3]/80">
                  <span>Durée du séjour</span>
                  <span className="font-semibold text-[#FAF8F3]">
                    {nights >= 1
                      ? `${nights} nuit${nights > 1 ? "s" : ""}`
                      : "Dates invalides"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#FAF8F3]/80">
                  <span>Tarif moyen / nuit</span>
                  <span className="font-medium text-[#FAF8F3]">
                    {formatXaf(pricing.effectiveNightlyXaf)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#FAF8F3]/80">
                  <span>Hébergement</span>
                  <span className="font-semibold text-[#FAF8F3]">
                    {formatXaf(pricing.accommodationXaf)}
                  </span>
                </div>

                {pricing.weeklyRateApplied && pricing.savingsXaf > 0 && (
                  <div className="flex items-center justify-between rounded-xl bg-[#C5A059]/15 px-3.5 py-2 text-xs text-[#D9BB7C]">
                    <span>Avantage Tarif Semaine (≥ 7 nuits)</span>
                    <span className="font-semibold">
                      −{formatXaf(pricing.savingsXaf)}
                    </span>
                  </div>
                )}

                {pricing.addons.length > 0 && (
                  <div className="space-y-2 border-t border-[#FAF8F3]/15 pt-3">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#C5A059]">
                      Options sélectionnées
                    </p>
                    {pricing.addons.map((addon) => (
                      <div
                        key={addon.id}
                        className="flex items-center justify-between text-xs text-[#FAF8F3]/85"
                      >
                        <span className="pr-3">
                          {addon.name}
                          {addon.per_night ? ` (×${pricing.nights} nuits)` : ""}
                        </span>
                        <span className="shrink-0 font-medium text-[#D9BB7C]">
                          {formatXaf(addon.subtotal_xaf)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-[#C5A059]/35 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D9BB7C]">
                    Total estimé
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-[#FAF8F3]">
                    {formatXaf(pricing.totalXaf)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#FAF8F3]/65">
                  Règlement sur place (Espèces XAF, Carte Bancaire, Mobile Money
                  ou facturation institutionnelle pour ambassades).
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
