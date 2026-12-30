"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  Glasses,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CATALOG_CATEGORIES,
  MUTUELLES_PARTENAIRES,
  OPTICAL_CATALOG,
  TIME_SLOTS,
  formatXaf,
  type CatalogCategory,
  type OpticalCatalogItem,
} from "@/lib/catalog";

interface BookingReceipt {
  reference_code: string;
  service_name: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

function getDefaultBookingDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (tomorrow.getDay() === 0) {
    tomorrow.setDate(tomorrow.getDate() + 1);
  }
  return tomorrow.toISOString().split("T")[0] ?? "";
}

function mapCategoryToVisitType(category: CatalogCategory): string {
  if (category === "examens") return "examen_vue";
  if (category === "montures") return "essayage_montures";
  if (category === "lentilles") return "adaptation_lentilles";
  return "examen_et_essayage";
}

export function OpticalCatalogAndBooking() {
  const [activeCategory, setActiveCategory] = useState<"tous" | CatalogCategory>("tous");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    OPTICAL_CATALOG[0].id
  );
  const [visitType, setVisitType] = useState<string>("examen_vue");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultBookingDate);
  const [scheduledTime, setScheduledTime] = useState<string>("10:30");
  const [hasPrescription, setHasPrescription] = useState(false);
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const filteredCatalog = useMemo(() => {
    if (activeCategory === "tous") return OPTICAL_CATALOG;
    return OPTICAL_CATALOG.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedService: OpticalCatalogItem = useMemo(() => {
    return (
      OPTICAL_CATALOG.find((item) => item.id === selectedServiceId) ??
      OPTICAL_CATALOG[0]
    );
  }, [selectedServiceId]);

  function handleSelectItem(item: OpticalCatalogItem) {
    setSelectedServiceId(item.id);
    setVisitType(mapCategoryToVisitType(item.category));
    setReceipt(null);
    setErrorMsg(null);
    const target = document.getElementById("rendez-vous");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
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
          service_id: selectedServiceId,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          visit_type: visitType,
          has_prescription: hasPrescription,
          insurance_provider: insuranceProvider,
          notes,
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible de valider votre rendez-vous. Veuillez vérifier les champs."
        );
        return;
      }

      setReceipt({
        reference_code: payload.reference_code,
        service_name: payload.service_name,
        total_xaf: payload.total_xaf,
        summary: payload.summary,
        scheduled_date: payload.scheduled_date,
        scheduled_time: payload.scheduled_time,
        whatsapp_url: payload.whatsapp_url,
      });

      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setNotes("");
    } catch {
      setErrorMsg(
        "Erreur réseau lors de l'enregistrement. Veuillez réessayer ou nous contacter sur WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* SECTION 2: INTERACTIVE EYEWEAR & OPTICAL CARE CATALOG */}
      <section
        id="catalogue"
        className="scroll-mt-20 border-t border-obsidian/10 bg-porcelain py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-shell">
                <Sparkles className="h-3.5 w-3.5" />
                Collections &amp; Soins Optiques
              </p>
              <h2 className="font-editorial text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl">
                Précision Médicale &amp; Élégance de la Monture
              </h2>
              <p className="text-sm leading-relaxed text-obsidian/70 sm:text-base">
                Découvrez nos examens optométriques, verres techniques certifiés
                et packs montures conçus pour la lumière et le rythme de Douala.
                Cliquez sur une prestation pour pré-remplir votre rendez-vous.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATALOG_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-obsidian text-porcelain shadow-sm"
                        : "border border-obsidian/15 bg-white text-obsidian/75 hover:border-sapphire/40 hover:text-sapphire"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCatalog.map((item) => {
              const isSelected = selectedServiceId === item.id;
              return (
                <article
                  key={item.id}
                  className={`group flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-300 ${
                    isSelected
                      ? "border-sapphire ring-2 ring-sapphire/15 shadow-md"
                      : "border-obsidian/10 hover:-translate-y-0.5 hover:border-obsidian/25 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-obsidian/55">
                        {item.categoryLabel}
                      </span>
                      <span className="rounded-full border border-amber-shell/25 bg-amber-light/70 px-2.5 py-0.5 text-[11px] font-semibold text-amber-shell">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial text-xl font-semibold text-obsidian">
                      {item.name}
                    </h3>

                    <div className="mt-3 flex items-baseline justify-between border-y border-obsidian/10 py-3">
                      <span className="text-2xl font-bold tracking-tight text-sapphire">
                        {formatXaf(item.priceXaf)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-obsidian/60">
                        <Clock className="h-3.5 w-3.5 text-amber-shell" />
                        {item.durationOrDelay}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-obsidian/70">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs text-obsidian/80"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sapphire" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectItem(item)}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold tracking-wide transition-all ${
                      isSelected
                        ? "bg-sapphire text-white shadow-sm"
                        : "border border-obsidian/15 bg-porcelain text-obsidian hover:border-sapphire hover:bg-sapphire hover:text-white"
                    }`}
                  >
                    <Glasses className="h-4 w-4" />
                    {isSelected
                      ? "Sélectionné · Finaliser le RDV"
                      : "Choisir & Réserver"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2B: ONLINE APPOINTMENT & FRAME TRY-ON BOOKING */}
      <section
        id="rendez-vous"
        className="scroll-mt-20 border-t border-obsidian/10 bg-porcelain-warm/70 py-20 optical-grid-bg"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Summary */}
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-3">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sapphire">
                  <Eye className="h-3.5 w-3.5" />
                  Rendez-vous &amp; Essayage Privé
                </p>
                <h2 className="font-editorial text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl">
                  Réservez votre créneau chez Bely Optique Médicale
                </h2>
                <p className="text-sm leading-relaxed text-obsidian/70 sm:text-base">
                  Nos opticiens diplômés vous accueillent à Bonamoussadi du
                  lundi au samedi de 08h30 à 18h30. Recevez immédiatement votre
                  référence de dossier <span className="font-semibold text-obsidian">BOM-2026-XXXX</span>.
                </p>
              </div>

              <div className="rounded-2xl border border-obsidian/10 bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-shell">
                  Prestation présélectionnée
                </p>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-obsidian">
                  {selectedService.name}
                </h3>
                <p className="mt-1 text-2xl font-bold text-sapphire">
                  {formatXaf(selectedService.priceXaf)}
                </p>
                <p className="mt-2 text-xs text-obsidian/65">
                  {selectedService.durationOrDelay} · {selectedService.categoryLabel}
                </p>
                <div className="mt-4 rounded-xl bg-porcelain p-3.5 text-xs leading-relaxed text-obsidian/75">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sapphire" />
                    <span>
                      Prise en charge directe et devis normalisés pour les
                      principales mutuelles &amp; assurances santé au Cameroun.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Booking Form or Confirmation Receipt */}
            <div className="lg:col-span-7">
              {receipt ? (
                <div className="rounded-3xl border border-sapphire/25 bg-white p-7 shadow-lg sm:p-9">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sapphire/10 text-sapphire">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-sapphire">
                        Rendez-vous enregistré
                      </p>
                      <h3 className="mt-1 font-editorial text-2xl font-semibold text-obsidian">
                        Votre dossier optique est confirmé en attente
                      </h3>
                      <p className="mt-1 text-sm text-obsidian/70">
                        Conservez votre référence ci-dessous pour suivre
                        l&apos;avancement de votre examen ou montage en temps réel.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-obsidian/10 bg-porcelain p-5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-obsidian/55">
                        Code de Référence BOM
                      </p>
                      <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-obsidian">
                        {receipt.reference_code}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(receipt.reference_code)}
                      className="inline-flex items-center gap-2 rounded-xl border border-obsidian/15 bg-white px-4 py-2 text-xs font-semibold text-obsidian transition-colors hover:border-sapphire hover:text-sapphire"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-600" />
                          Copié !
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copier le code
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                    <div className="rounded-xl border border-obsidian/10 p-3.5">
                      <dt className="text-xs text-obsidian/55">Prestation</dt>
                      <dd className="mt-1 font-semibold text-obsidian">
                        {receipt.service_name}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-obsidian/10 p-3.5">
                      <dt className="text-xs text-obsidian/55">Tarif indicatif</dt>
                      <dd className="mt-1 font-semibold text-sapphire">
                        {formatXaf(receipt.total_xaf)}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-obsidian/10 p-3.5">
                      <dt className="text-xs text-obsidian/55">Date souhaitée</dt>
                      <dd className="mt-1 font-semibold text-obsidian">
                        {receipt.scheduled_date}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-obsidian/10 p-3.5">
                      <dt className="text-xs text-obsidian/55">Créneau horaire</dt>
                      <dd className="mt-1 font-semibold text-obsidian">
                        {receipt.scheduled_time}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#15803D]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirmer sur WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="inline-flex items-center justify-center rounded-xl border border-obsidian/15 bg-porcelain px-5 py-3.5 text-sm font-semibold text-obsidian hover:bg-white"
                    >
                      Nouveau rendez-vous
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-obsidian/10 bg-white p-6 shadow-sm sm:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-service"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        Prestation / Pack optique *
                      </label>
                      <select
                        id="booking-service"
                        value={selectedServiceId}
                        onChange={(e) => setSelectedServiceId(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm font-medium text-obsidian focus:border-sapphire focus:bg-white focus:outline-none"
                      >
                        {OPTICAL_CATALOG.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name} — {formatXaf(item.priceXaf)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-visit-type"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        Motif de la visite *
                      </label>
                      <select
                        id="booking-visit-type"
                        value={visitType}
                        onChange={(e) => setVisitType(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian focus:border-sapphire focus:bg-white focus:outline-none"
                      >
                        <option value="examen_vue">Examen de la Vue</option>
                        <option value="essayage_montures">
                          Essayage Montures &amp; Solaires
                        </option>
                        <option value="examen_et_essayage">
                          Examen Complet + Essayage
                        </option>
                        <option value="adaptation_lentilles">
                          Adaptation Lentilles de Contact
                        </option>
                        <option value="atelier_ajustage">
                          Entretien &amp; Ajustage Atelier
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-insurance"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        Mutuelle / Assurance (optionnel)
                      </label>
                      <select
                        id="booking-insurance"
                        value={insuranceProvider}
                        onChange={(e) => setInsuranceProvider(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian focus:border-sapphire focus:bg-white focus:outline-none"
                      >
                        <option value="">Paiement direct (sans mutuelle)</option>
                        {MUTUELLES_PARTENAIRES.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        Date souhaitée *
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          id="booking-date"
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian focus:border-sapphire focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        Créneau horaire (Lun–Sam) *
                      </label>
                      <select
                        id="booking-time"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian focus:border-sapphire focus:bg-white focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        Nom &amp; Prénom *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="Ex. Dr. Clarisse Ndongo"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-sapphire focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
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
                        className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-sapphire focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        E-mail (optionnel, pour devis PDF)
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        placeholder="nom@exemple.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-sapphire focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-obsidian/10 bg-porcelain/70 px-4 py-3">
                        <input
                          type="checkbox"
                          checked={hasPrescription}
                          onChange={(e) => setHasPrescription(e.target.checked)}
                          className="h-4 w-4 rounded border-obsidian/30 text-sapphire focus:ring-sapphire"
                        />
                        <span className="text-xs font-medium text-obsidian/85">
                          Je dispose déjà d&apos;une ordonnance ophtalmologique récente
                        </span>
                      </label>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-semibold uppercase tracking-wider text-obsidian/70"
                      >
                        Précisions (style de monture, gêne visuelle, etc.)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        placeholder="Ex. Fatigue devant l'écran le soir, préférence monture écaille fine..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-obsidian/15 bg-porcelain/60 px-4 py-3 text-sm text-obsidian placeholder:text-obsidian/35 focus:border-sapphire focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sapphire px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-sapphire-dark disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Calendar className="h-4 w-4" />
                    {submitting
                      ? "Enregistrement de votre rendez-vous..."
                      : `Confirmer le Rendez-vous · ${formatXaf(selectedService.priceXaf)}`}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
