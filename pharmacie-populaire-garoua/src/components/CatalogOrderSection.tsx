"use client";

import { useMemo, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileText,
  Loader2,
  MessageCircle,
  PackageCheck,
  Pill,
  Sparkles,
} from "lucide-react";
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  type CatalogCategory,
  type CatalogItem,
  formatXaf,
} from "@/lib/catalog";

interface BookingReceipt {
  reference_code: string;
  item_name: string;
  quantity: number;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  customer_name: string;
  whatsapp_url: string;
}

const TIME_SLOTS = [
  "08:00",
  "09:30",
  "11:00",
  "13:00",
  "15:00",
  "16:30",
  "18:00",
  "19:30",
];

function getDefaultDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function CatalogOrderSection() {
  const [activeCategory, setActiveCategory] = useState<
    "Tous" | CatalogCategory
  >("Tous");
  const [selectedItem, setSelectedItem] = useState<CatalogItem>(
    CATALOG_ITEMS[0]
  );

  // Form state
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState(getDefaultDate);
  const [scheduledTime, setScheduledTime] = useState("11:00");
  const [quantity, setQuantity] = useState(1);
  const [pickupMode, setPickupMode] = useState<
    "retrait_express" | "preparation_ordonnance" | "conseil_comptoir"
  >("preparation_ordonnance");
  const [prescriptionNote, setPrescriptionNote] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Tous") return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const estimatedTotal = selectedItem.priceXaf * quantity;

  function handleSelectItem(item: CatalogItem) {
    setSelectedItem(item);
    setReceipt(null);
    setErrorMsg(null);
    setPickupMode(
      item.requiresRx ? "preparation_ordonnance" : "retrait_express"
    );
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  async function handleCopyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          item_id: selectedItem.id,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          quantity,
          pickup_mode: pickupMode,
          prescription_note: prescriptionNote,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setErrorMsg(
          payload.error ||
            "Impossible d'enregistrer votre commande pour le moment."
        );
        return;
      }

      setReceipt(payload as BookingReceipt);
      setCustomerName("");
      setCustomerPhone("");
      setCustomerEmail("");
      setPrescriptionNote("");
      setNotes("");
      setQuantity(1);
    } catch {
      setErrorMsg(
        "Erreur réseau. Veuillez vérifier votre connexion ou nous joindre via WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="catalogue" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-[#F3EAD8]/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#064E3B]">
              <Pill className="h-3.5 w-3.5 text-[#0D9488]" />
              <span>Catalogue Officinal & Pré-Commande</span>
            </div>
            <h2 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-[#064E3B] sm:text-4xl">
              Parapharmacie, Kits Santé &amp; Ordonnances Express
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#0F241D]/75">
              Sélectionnez un pack ou un renouvellement d&apos;ordonnance pour
              pré-remplir votre réservation. Votre préparation est mise de côté
              au comptoir du Quartier Présidentiel avec un code de suivi
              instantané.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATALOG_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#064E3B] text-white shadow-sm"
                      : "border border-[#064E3B]/15 bg-white text-[#064E3B] hover:border-[#0D9488] hover:text-[#0D9488]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Filterable Catalog Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {filteredItems.map((item) => {
              const isSelected = selectedItem.id === item.id;
              return (
                <article
                  key={item.id}
                  onClick={() => handleSelectItem(item)}
                  className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-all ${
                    isSelected
                      ? "border-[#064E3B] bg-white shadow-lg ring-2 ring-[#0D9488]/20"
                      : "border-[#064E3B]/12 bg-white/90 hover:border-[#0D9488]/50 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-[#F8FAF9] px-2.5 py-1 text-[11px] font-semibold text-[#0D9488] ring-1 ring-[#0D9488]/20">
                        {item.category}
                      </span>
                      {item.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F3EAD8] px-2.5 py-1 text-[11px] font-semibold text-[#064E3B]">
                          <Sparkles className="h-3 w-3 text-[#C59B5F]" />
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-editorial mt-4 text-xl font-semibold text-[#064E3B] group-hover:text-[#0D9488] transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#0D9488]">
                      {item.durationOrFormat}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#0F241D]/75">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#064E3B]/8 pt-4">
                      {item.includes.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-[#0F241D]/80"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#064E3B]/10 pt-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#0F241D]/55">
                        Tarif Officine
                      </p>
                      <p className="text-lg font-bold text-[#064E3B]">
                        {formatXaf(item.priceXaf)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectItem(item);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                        isSelected
                          ? "bg-[#0D9488] text-white"
                          : "bg-[#064E3B] text-white hover:bg-[#043629]"
                      }`}
                    >
                      {isSelected ? "Sélectionné" : "Choisir"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Pre-filled Order / Prescription Form or Receipt */}
          <div ref={formRef} className="lg:col-span-5">
            <div className="sticky top-24 overflow-hidden rounded-3xl border border-[#064E3B]/15 bg-white shadow-xl">
              <div className="bg-[#064E3B] px-6 py-5 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C59B5F]">
                    <FileText className="h-3.5 w-3.5" />
                    Pré-Commande &amp; Ordonnance
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/90">
                    Retrait Garoua
                  </span>
                </div>
                <h3 className="font-editorial mt-2 text-2xl font-semibold">
                  Réserver au Comptoir
                </h3>
                <p className="mt-1 text-xs text-white/80">
                  Article sélectionné :{" "}
                  <strong className="text-[#F3EAD8]">
                    {selectedItem.name}
                  </strong>
                </p>
              </div>

              <div className="p-6">
                {receipt ? (
                  <div className="space-y-5">
                    <div className="rounded-2xl border border-[#0D9488]/25 bg-[#0D9488]/8 p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-white">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                            Commande Enregistrée
                          </p>
                          <h4 className="font-editorial text-xl font-semibold text-[#064E3B]">
                            Merci {receipt.customer_name} !
                          </h4>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between rounded-xl bg-white px-4 py-3 ring-1 ring-[#064E3B]/10">
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-[#0F241D]/55">
                            Code de suivi officine
                          </p>
                          <p className="font-mono text-lg font-bold tracking-wider text-[#064E3B]">
                            {receipt.reference_code}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(receipt.reference_code)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#064E3B]/15 px-3 py-1.5 text-xs font-semibold text-[#064E3B] hover:bg-[#F8FAF9]"
                        >
                          {copied ? (
                            <>
                              <ClipboardCheck className="h-3.5 w-3.5 text-[#0D9488]" />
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

                      <dl className="mt-4 space-y-2 text-sm">
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#0F241D]/65">Préparation</dt>
                          <dd className="text-right font-semibold text-[#064E3B]">
                            {receipt.quantity}× {receipt.item_name}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#0F241D]/65">Retrait prévu</dt>
                          <dd className="font-medium text-[#0F241D]">
                            {receipt.scheduled_date} à {receipt.scheduled_time}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2 border-t border-[#064E3B]/10 pt-2">
                          <dt className="text-[#0F241D]/65">
                            Montant indicatif
                          </dt>
                          <dd className="font-bold text-[#064E3B]">
                            {formatXaf(receipt.total_xaf)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <a
                      href={receipt.whatsapp_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0B7C72]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Envoyer mon ordonnance / reçu sur WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="w-full rounded-xl border border-[#064E3B]/15 px-4 py-2.5 text-xs font-semibold text-[#064E3B] hover:bg-[#F8FAF9]"
                    >
                      Passer une autre commande
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Selected item summary bar */}
                    <div className="flex items-center justify-between rounded-xl bg-[#F8FAF9] px-4 py-3 ring-1 ring-[#064E3B]/10">
                      <div className="min-w-0 pr-3">
                        <p className="truncate text-sm font-semibold text-[#064E3B]">
                          {selectedItem.name}
                        </p>
                        <p className="text-xs text-[#0F241D]/65">
                          {formatXaf(selectedItem.priceXaf)} / unité
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <label htmlFor="qty" className="sr-only">
                          Quantité
                        </label>
                        <select
                          id="qty"
                          value={quantity}
                          onChange={(e) => setQuantity(Number(e.target.value))}
                          className="rounded-lg border border-[#064E3B]/20 bg-white px-2.5 py-1.5 text-sm font-semibold text-[#064E3B] focus:border-[#0D9488] focus:outline-none"
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n}>
                              Qté {n}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Ex. Aminatou Bello"
                          className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+237 6 99 ..."
                          className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                        Mode de retrait officinal
                      </label>
                      <select
                        value={pickupMode}
                        onChange={(e) =>
                          setPickupMode(
                            e.target.value as
                              | "retrait_express"
                              | "preparation_ordonnance"
                              | "conseil_comptoir"
                          )
                        }
                        className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                      >
                        <option value="preparation_ordonnance">
                          Préparation &amp; Renouvellement d&apos;Ordonnance
                        </option>
                        <option value="retrait_express">
                          Retrait Express au Comptoir
                        </option>
                        <option value="conseil_comptoir">
                          Retrait avec Conseil Pharmacien
                        </option>
                      </select>
                    </div>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                          Date de passage *
                        </label>
                        <input
                          type="date"
                          required
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                          Créneau souhaité *
                        </label>
                        <select
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                        Détails d&apos;ordonnance ou produits souhaités
                      </label>
                      <textarea
                        rows={2}
                        value={prescriptionNote}
                        onChange={(e) => setPrescriptionNote(e.target.value)}
                        placeholder="Ex. Nom du médecin, médicaments prescrits, dosage, mutuelle santé..."
                        className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                          E-mail (optionnel)
                        </label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="nom@exemple.cm"
                          className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-[#064E3B]">
                          Note complémentaire
                        </label>
                        <input
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Allergies, urgence..."
                          className="w-full rounded-xl border border-[#064E3B]/15 bg-[#F8FAF9] px-3.5 py-2.5 text-sm text-[#0F241D] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                        {errorMsg}
                      </div>
                    )}

                    <div className="flex items-center justify-between rounded-xl bg-[#F3EAD8]/60 px-4 py-3">
                      <span className="text-xs font-semibold text-[#064E3B]">
                        Total indicatif à régler au comptoir
                      </span>
                      <span className="text-base font-bold text-[#064E3B]">
                        {formatXaf(estimatedTotal)}
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#043629] disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Enregistrement en cours...
                        </>
                      ) : (
                        <>
                          <PackageCheck className="h-4 w-4 text-[#C59B5F]" />
                          Confirmer la Pré-Commande
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
