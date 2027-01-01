"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Crown,
  Flame,
  Gamepad2,
  GlassWater,
  Loader2,
  MapPin,
  Menu,
  MessageCircle,
  Music2,
  Phone,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONES,
  LOUNGE_ZONES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  SAMPLE_LOOKUP_CODE,
  WHATSAPP_BASE_URL,
  buildWhatsAppLink,
  formatXaf,
  type MenuCategory,
  type MenuItem,
} from "@/lib/catalog";

interface BookingReceipt {
  reference_code: string;
  record_kind: string;
  status: string;
  total_xaf: number;
  summary: string;
  scheduled_date: string;
  scheduled_time: string;
  whatsapp_url: string;
}

interface LookupRecord {
  reference_code: string;
  record_kind?: string;
  status: string;
  customer_name?: string;
  scheduled_date?: string;
  scheduled_time?: string;
  total_xaf?: number;
  summary?: string;
  created_at?: string;
}

const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; note: string }
> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "border-amber-400/35 bg-amber-500/15 text-amber-200",
    note: "Notre maître d'hôtel vérifie votre table et confirme sous peu.",
  },
  confirmed: {
    label: "Confirmée",
    badgeClass: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
    note: "Votre espace est réservé. Présentez ce code à l'accueil M Square.",
  },
  in_progress: {
    label: "En préparation",
    badgeClass: "border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F5E2A8]",
    note: "Nos équipes préparent votre table, vos grillades et votre service VIP.",
  },
  ready: {
    label: "Table Prête",
    badgeClass: "border-sky-400/40 bg-sky-500/15 text-sky-200",
    note: "Votre table VIP vous attend dès maintenant au M Square Lounge.",
  },
  completed: {
    label: "Terminée",
    badgeClass: "border-white/20 bg-white/10 text-[#F8F5EE]/80",
    note: "Merci pour votre visite à Bastos. Au plaisir de vous revoir très vite.",
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "border-red-400/35 bg-red-500/15 text-red-200",
    note: "Cette réservation a été annulée. Contactez-nous sur WhatsApp pour reprogrammer.",
  },
};

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function LoungeExperience() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Menu & Reservation state
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("all");
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([
    "table-piano-bar-vip",
  ]);
  const [zoneId, setZoneId] = useState<string>("piano_bar_vip");
  const [guestCount, setGuestCount] = useState<number>(4);
  const [scheduledDate, setScheduledDate] = useState<string>(getTodayDateString);
  const [scheduledTime, setScheduledTime] = useState<string>("20:30");
  const [occasion, setOccasion] = useState<string>("Soirée Piano-Bar VIP");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingReceipt, setBookingReceipt] = useState<BookingReceipt | null>(
    null
  );

  // Lookup tracker state
  const [lookupCode, setLookupCode] = useState<string>("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupRecord, setLookupRecord] = useState<LookupRecord | null>(null);

  // Inquiry state
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqEmail, setInqEmail] = useState("");
  const [inqEventType, setInqEventType] = useState("Privatisation Salon VIP");
  const [inqGuests, setInqGuests] = useState("25");
  const [inqDate, setInqDate] = useState("");
  const [inqMessage, setInqMessage] = useState("");
  const [inqLoading, setInqLoading] = useState(false);
  const [inqError, setInqError] = useState<string | null>(null);
  const [inqSuccess, setInqSuccess] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedItems = useMemo(
    () => MENU_ITEMS.filter((item) => selectedItemIds.includes(item.id)),
    [selectedItemIds]
  );

  const selectedZone = useMemo(
    () => LOUNGE_ZONES.find((z) => z.id === zoneId) ?? LOUNGE_ZONES[0],
    [zoneId]
  );

  const estimatedTotalXaf = useMemo(() => {
    const itemsSum = selectedItems.reduce((sum, item) => sum + item.priceXaf, 0);
    return itemsSum > 0 ? itemsSum : selectedZone.minSpendXaf;
  }, [selectedItems, selectedZone]);

  function handleSelectMenuItem(item: MenuItem) {
    setBookingReceipt(null);
    setBookingError(null);
    setSelectedItemIds((prev) => {
      const exists = prev.includes(item.id);
      if (exists) {
        return prev.filter((id) => id !== item.id);
      }
      return [...prev, item.id];
    });
    setZoneId(item.defaultZoneId);
    setGuestCount(item.defaultGuests);
    const formEl = document.getElementById("reservation-form");
    if (formEl && window.innerWidth < 1024) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingError(null);
    setBookingLoading(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          zone_id: zoneId,
          scheduled_date: scheduledDate,
          scheduled_time: scheduledTime,
          guest_count: guestCount,
          selected_item_ids: selectedItemIds,
          occasion,
          notes,
        }),
      });

      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setBookingError(
          payload.error ||
            "Impossible de confirmer la réservation. Vérifiez vos informations."
        );
        return;
      }

      setBookingReceipt(payload as BookingReceipt);
      setLookupCode(payload.reference_code);
    } catch {
      setBookingError(
        "Erreur de connexion au serveur. Veuillez réessayer ou nous écrire sur WhatsApp."
      );
    } finally {
      setBookingLoading(false);
    }
  }

  async function runLookup(codeToSearch: string) {
    const clean = codeToSearch.trim().toUpperCase();
    if (!clean) {
      setLookupError("Veuillez entrer un code de réservation.");
      return;
    }
    setLookupCode(clean);
    setLookupError(null);
    setLookupRecord(null);
    setLookupLoading(true);

    try {
      const res = await fetch(
        `/api/lookup?code=${encodeURIComponent(clean)}`
      );
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setLookupError(
          payload.error || "Aucune réservation trouvée pour cette référence."
        );
        return;
      }
      setLookupRecord(payload.record as LookupRecord);
    } catch {
      setLookupError("Impossible de contacter le service de suivi.");
    } finally {
      setLookupLoading(false);
    }
  }

  async function handleLookupSubmit(e: React.FormEvent) {
    e.preventDefault();
    await runLookup(lookupCode);
  }

  async function handleInquirySubmit(e: React.FormEvent) {
    e.preventDefault();
    setInqError(null);
    setInqSuccess(null);
    setInqLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: inqName,
          customer_phone: inqPhone,
          customer_email: inqEmail,
          event_type: inqEventType,
          guest_count: inqGuests ? Number(inqGuests) : undefined,
          preferred_date: inqDate,
          message: inqMessage,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        setInqError(
          payload.error || "Veuillez vérifier tous les champs de votre demande."
        );
        return;
      }

      setInqSuccess(
        payload.message ||
          "Votre demande de privatisation a bien été envoyée à notre équipe."
      );
      setInqName("");
      setInqPhone("");
      setInqEmail("");
      setInqMessage("");
      setInqDate("");
    } catch {
      setInqError("Erreur réseau. Contactez notre conciergerie sur WhatsApp.");
    } finally {
      setInqLoading(false);
    }
  }

  const quickWhatsAppUrl = buildWhatsAppLink(
    `Bonsoir ${BUSINESS_NAME} (Bastos) ! Je souhaite réserver une table VIP ou obtenir des informations.`
  );

  return (
    <div className="min-h-screen bg-[#0B0D12] text-[#F8F5EE]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#D4AF37]/15 bg-[#0B0D12]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-gradient-to-br from-[#D4AF37]/25 to-[#B45309]/20 font-display text-xl font-bold text-[#D4AF37] shadow-[0_0_25px_rgba(212,175,55,0.2)] transition group-hover:border-[#D4AF37]">
              M²
            </div>
            <div>
              <p className="font-display text-xl font-semibold tracking-wide text-[#F8F5EE]">
                M Square Lounge
              </p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]/80">
                Bastos · Yaoundé
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-[#F8F5EE]/80 lg:flex">
            <a href="#ambiance" className="transition hover:text-[#D4AF37]">
              L&apos;Ambiance
            </a>
            <a href="#carte" className="transition hover:text-[#D4AF37]">
              Carte &amp; Tables VIP
            </a>
            <a href="#suivi" className="transition hover:text-[#D4AF37]">
              Suivi Réservation
            </a>
            <a href="#privatisation" className="transition hover:text-[#D4AF37]">
              Privatisation
            </a>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <a
              href="#carte"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B45309] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0D12] shadow-lg shadow-[#D4AF37]/20 transition hover:brightness-110"
            >
              Réserver VIP
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileNavOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/25 text-[#F8F5EE] lg:hidden"
          >
            {mobileNavOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileNavOpen && (
          <div className="border-t border-[#D4AF37]/15 bg-[#141821] px-4 py-5 lg:hidden">
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="#ambiance"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg px-3 py-2 text-[#F8F5EE]/85 hover:bg-white/5"
              >
                L&apos;Ambiance
              </a>
              <a
                href="#carte"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg px-3 py-2 text-[#F8F5EE]/85 hover:bg-white/5"
              >
                Carte &amp; Tables VIP
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg px-3 py-2 text-[#F8F5EE]/85 hover:bg-white/5"
              >
                Suivi Réservation
              </a>
              <a
                href="#privatisation"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg px-3 py-2 text-[#F8F5EE]/85 hover:bg-white/5"
              >
                Privatisation &amp; Contact
              </a>
              <a
                href="#carte"
                onClick={() => setMobileNavOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B45309] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B0D12]"
              >
                Réserver une Table VIP
              </a>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1: Editorial Nightlife Hero */}
      <section
        id="top"
        className="relative isolate overflow-hidden border-b border-[#D4AF37]/15"
      >
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/hero.jpg"
            alt="Ambiance nocturne luxueuse au M Square Lounge à Bastos, Yaoundé"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D12] via-[#0B0D12]/82 to-[#0B0D12]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-transparent to-[#0B0D12]/60" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#141821]/80 px-4 py-1.5 text-xs font-medium tracking-wide text-[#F5E2A8] backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              Avenue Rosa Park, Bastos · À 100m du Carrefour Golf, Yaoundé
            </div>

            <h1 className="mt-7 font-display text-5xl font-semibold leading-[1.04] tracking-tight text-[#F8F5EE] sm:text-6xl lg:text-7xl">
              L&apos;Art de la Nuit à Bastos, entre{" "}
              <span className="gold-shimmer italic">Piano-Bar Live</span> &amp;
              Tables VIP.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F8F5EE]/78 sm:text-lg">
              Au cœur du quartier diplomatique de Yaoundé, M Square Lounge
              conjugue gastronomie internationale, grillades au feu de bois,
              espace billard élégant et cocktails signature dans une atmosphère
              velours et laiton doré.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#carte"
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#B45309] px-7 py-4 text-sm font-semibold uppercase tracking-wider text-[#0B0D12] shadow-[0_14px_40px_rgba(212,175,55,0.28)] transition hover:scale-[1.01] hover:brightness-110"
              >
                <Crown className="h-4 w-4" />
                Réserver une Table VIP
              </a>
              <a
                href="#suivi"
                className="inline-flex items-center gap-2 rounded-full border border-[#F8F5EE]/25 bg-[#141821]/70 px-6 py-4 text-sm font-medium text-[#F8F5EE] backdrop-blur-md transition hover:border-[#D4AF37]/60 hover:text-[#F5E2A8]"
              >
                <Search className="h-4 w-4 text-[#D4AF37]" />
                Suivre ma réservation
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F8F5EE]/70">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#D4AF37]" />
                {BUSINESS_HOURS}
              </span>
              <span className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#D4AF37]" />
                {BUSINESS_PHONES[0]}
              </span>
            </div>
          </div>

          {/* 4 Signature Highlights */}
          <div
            id="ambiance"
            className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                icon: Music2,
                title: "Piano-Bar Live",
                desc: "Sessions acoustiques, jazz, afro-soul et variété internationale dès 18h00.",
              },
              {
                icon: Gamepad2,
                title: "Billard & Espace Jeux",
                desc: "Tables de billard de compétition dans un cadre lounge tamisé et convivial.",
              },
              {
                icon: Flame,
                title: "Grillades & Cuisine Internationale",
                desc: "Bar braisé au feu de bois, viandes maturées et assiettes gastronomiques.",
              },
              {
                icon: GlassWater,
                title: "Tables VIP & Cocktails Signature",
                desc: "Carré Or, champagnes millésimés et créations exclusives Bastos Gold.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="luxury-card group rounded-2xl p-5 backdrop-blur-md transition hover:border-[#D4AF37]/45"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] transition group-hover:bg-[#D4AF37]/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold text-[#F8F5EE]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F8F5EE]/70">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Menu, Grillades & Table VIP Reservation */}
      <section id="carte" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
              La Carte &amp; Expériences VIP
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F8F5EE] sm:text-5xl">
              Grillades au Feu de Bois, Billard &amp;{" "}
              <span className="italic text-[#D4AF37]">Tables Prestige</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F8F5EE]/72 sm:text-base">
              Cliquez sur une formule VIP, un plat braisé ou un cocktail pour
              pré-remplir votre réservation instantanément. Confirmation directe
              avec code de suivi <span className="text-[#F5E2A8]">MSQ-2027</span>.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#141821]">
              <img
                src="/images/grill.jpg"
                alt="Grillades au feu de bois et plateau gastronomique M Square Lounge"
                className="h-44 w-full object-cover sm:h-48"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/35 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
                    Cuisine &amp; Braise
                  </p>
                  <p className="font-display text-lg font-semibold text-[#F8F5EE]">
                    Service Continu 12h00 – 02h00
                  </p>
                </div>
                <span className="rounded-full border border-[#D4AF37]/40 bg-[#0B0D12]/75 px-3 py-1 text-xs font-medium text-[#F5E2A8]">
                  Bastos Live
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {MENU_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition ${
                  active
                    ? "bg-[#D4AF37] text-[#0B0D12] shadow-md shadow-[#D4AF37]/20"
                    : "border border-[#F8F5EE]/15 bg-[#141821] text-[#F8F5EE]/75 hover:border-[#D4AF37]/45 hover:text-[#F8F5EE]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Split Grid: Interactive Menu Cards + Live VIP Booking Form */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Menu Items */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:self-start">
            {filteredItems.map((item) => {
              const isSelected = selectedItemIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectMenuItem(item)}
                  className={`group flex flex-col justify-between rounded-2xl p-5 text-left transition ${
                    isSelected
                      ? "border-2 border-[#D4AF37] bg-gradient-to-b from-[#1B202D] to-[#141821] shadow-[0_18px_45px_rgba(212,175,55,0.14)]"
                      : "luxury-card hover:border-[#D4AF37]/45"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#F5E2A8]">
                        {item.badge || item.categoryLabel}
                      </span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs transition ${
                          isSelected
                            ? "border-[#D4AF37] bg-[#D4AF37] text-[#0B0D12]"
                            : "border-white/20 text-transparent group-hover:border-[#D4AF37]/60"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-2xl font-semibold leading-snug text-[#F8F5EE]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#F8F5EE]/70">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="text-[11px] text-[#F8F5EE]/50">
                        {item.servingInfo}
                      </p>
                      <p className="text-lg font-bold tracking-tight text-[#D4AF37]">
                        {formatXaf(item.priceXaf)}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#F5E2A8] underline-offset-4 group-hover:underline">
                      {isSelected ? "Sélectionné" : "Choisir →"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Reservation Form / Receipt */}
          <div id="reservation-form" className="lg:col-span-5">
            <div className="luxury-card sticky top-24 rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#D4AF37]/15 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Conciergerie Instantanée
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#F8F5EE]">
                    Réserver votre Table VIP
                  </h3>
                </div>
                <Sparkles className="h-5 w-5 text-[#D4AF37]" />
              </div>

              {bookingReceipt ? (
                <div className="mt-6 space-y-5">
                  <div className="rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-5">
                    <div className="flex items-center gap-2.5 text-emerald-300">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="text-sm font-semibold">
                        Réservation enregistrée avec succès
                      </span>
                    </div>
                    <p className="mt-3 text-xs uppercase tracking-widest text-[#F8F5EE]/60">
                      Code de suivi officiel
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-[#D4AF37]">
                      {bookingReceipt.reference_code}
                    </p>
                    <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-[#F8F5EE]/80">
                      <p>
                        <span className="text-[#F8F5EE]/50">Détail :</span>{" "}
                        {bookingReceipt.summary}
                      </p>
                      <p>
                        <span className="text-[#F8F5EE]/50">Date &amp; Heure :</span>{" "}
                        {bookingReceipt.scheduled_date} à{" "}
                        {bookingReceipt.scheduled_time}
                      </p>
                      <p>
                        <span className="text-[#F8F5EE]/50">Estimation :</span>{" "}
                        <strong className="text-[#F5E2A8]">
                          {formatXaf(bookingReceipt.total_xaf)}
                        </strong>
                      </p>
                    </div>
                  </div>

                  <a
                    href={bookingReceipt.whatsapp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-[#0B0D12] transition hover:bg-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Confirmer sur WhatsApp (+237 6 59 31 48 81)
                  </a>

                  <button
                    type="button"
                    onClick={() => setBookingReceipt(null)}
                    className="w-full rounded-full border border-white/15 py-3 text-xs font-medium text-[#F8F5EE]/80 transition hover:border-[#D4AF37]/50 hover:text-[#F8F5EE]"
                  >
                    Effectuer une autre réservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="mt-5 space-y-4">
                  {/* Selected Items Summary */}
                  <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#0B0D12]/70 p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#F8F5EE]/65">
                        Sélection carte ({selectedItems.length})
                      </span>
                      <span className="font-semibold text-[#D4AF37]">
                        {formatXaf(estimatedTotalXaf)}
                      </span>
                    </div>
                    {selectedItems.length > 0 ? (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {selectedItems.map((item) => (
                          <span
                            key={item.id}
                            className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 text-[11px] text-[#F5E2A8]"
                          >
                            {item.name}
                            <button
                              type="button"
                              aria-label={`Retirer ${item.name}`}
                              onClick={() =>
                                setSelectedItemIds((prev) =>
                                  prev.filter((id) => id !== item.id)
                                )
                              }
                              className="ml-0.5 text-[#D4AF37] hover:text-white"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-1.5 text-[11px] text-[#F8F5EE]/50">
                        Table seule (minimum espace :{" "}
                        {formatXaf(selectedZone.minSpendXaf)}). Cliquez sur la
                        carte pour pré-commander.
                      </p>
                    )}
                  </div>

                  {/* Zone Selector */}
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                      Espace souhaité
                    </label>
                    <select
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                      className="luxury-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    >
                      {LOUNGE_ZONES.map((z) => (
                        <option
                          key={z.id}
                          value={z.id}
                          className="bg-[#141821] text-[#F8F5EE]"
                        >
                          {z.label} ({z.capacity})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date, Time, Guests */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                        Date
                      </label>
                      <input
                        type="date"
                        required
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="luxury-input w-full rounded-xl px-3 py-2.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                        Heure
                      </label>
                      <input
                        type="time"
                        required
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                        className="luxury-input w-full rounded-xl px-3 py-2.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                        Personnes
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={40}
                        required
                        value={guestCount}
                        onChange={(e) =>
                          setGuestCount(Math.max(1, Number(e.target.value) || 1))
                        }
                        className="luxury-input w-full rounded-xl px-3 py-2.5 text-xs"
                      />
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex. Jean-Paul Nkodo"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="luxury-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+237 6 XX XX XX XX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="luxury-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                        Occasion
                      </label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="luxury-input w-full rounded-xl px-3 py-2.5 text-xs"
                      >
                        <option value="Soirée Piano-Bar VIP" className="bg-[#141821]">
                          Soirée Piano-Bar VIP
                        </option>
                        <option value="Dîner & Grillades" className="bg-[#141821]">
                          Dîner &amp; Grillades
                        </option>
                        <option value="After-Work & Billard" className="bg-[#141821]">
                          After-Work &amp; Billard
                        </option>
                        <option value="Anniversaire" className="bg-[#141821]">
                          Anniversaire
                        </option>
                        <option value="Rendez-vous Affaires" className="bg-[#141821]">
                          Rendez-vous Affaires
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                        E-mail (optionnel)
                      </label>
                      <input
                        type="email"
                        placeholder="nom@exemple.cm"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="luxury-input w-full rounded-xl px-3 py-2.5 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                      Préférences particulières (optionnel)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Placement près du piano, bouteille souhaitée, allergies..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="luxury-input w-full rounded-xl px-3.5 py-2 text-xs"
                    />
                  </div>

                  {bookingError && (
                    <div className="rounded-xl border border-red-400/35 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
                      {bookingError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={bookingLoading}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#B45309] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B0D12] shadow-lg shadow-[#D4AF37]/20 transition hover:brightness-110 disabled:opacity-60"
                  >
                    {bookingLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Confirmation en cours...
                      </>
                    ) : (
                      <>
                        Confirmer ma Table VIP ({formatXaf(estimatedTotalXaf)})
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Live Reservation Tracker */}
      <section
        id="suivi"
        className="border-y border-[#D4AF37]/15 bg-[#141821]/65 py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
              Suivi en Temps Réel
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#F8F5EE] sm:text-4xl">
              Vérifier le Statut de votre Réservation
            </h2>
            <p className="mt-3 text-sm text-[#F8F5EE]/70">
              Saisissez votre référence{" "}
              <span className="font-mono text-[#F5E2A8]">MSQ-2027-XXXX</span>{" "}
              pour consulter l&apos;état de votre table en direct.
            </p>
          </div>

          <div className="luxury-card mt-8 rounded-3xl p-6 sm:p-8">
            <form
              onSubmit={handleLookupSubmit}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D4AF37]" />
                <input
                  type="text"
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value.toUpperCase())}
                  placeholder={`Ex. ${SAMPLE_LOOKUP_CODE}`}
                  className="luxury-input w-full rounded-full py-3.5 pl-11 pr-4 font-mono text-sm uppercase tracking-wider"
                />
              </div>
              <button
                type="submit"
                disabled={lookupLoading}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B0D12] transition hover:brightness-110 disabled:opacity-60"
              >
                {lookupLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Rechercher"
                )}
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F8F5EE]/60">
              <span>Envie de tester le suivi instantané ?</span>
              <button
                type="button"
                onClick={() => runLookup(SAMPLE_LOOKUP_CODE)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1.5 font-mono text-xs text-[#F5E2A8] transition hover:bg-[#D4AF37]/20"
              >
                <Sparkles className="h-3 w-3 text-[#D4AF37]" />
                Tester le code démo : {SAMPLE_LOOKUP_CODE}
              </button>
            </div>

            {lookupError && (
              <div className="mt-5 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
                {lookupError}
              </div>
            )}

            {lookupRecord && (
              <div className="mt-6 rounded-2xl border border-[#D4AF37]/30 bg-[#0B0D12]/80 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-[#F8F5EE]/50">
                      Référence vérifiée
                    </p>
                    <p className="mt-0.5 font-mono text-xl font-bold text-[#D4AF37]">
                      {lookupRecord.reference_code}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${
                      (STATUS_META[lookupRecord.status] ?? STATUS_META.pending)
                        .badgeClass
                    }`}
                  >
                    {
                      (STATUS_META[lookupRecord.status] ?? STATUS_META.pending)
                        .label
                    }
                  </span>
                </div>

                <div className="mt-4 grid gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-[#F8F5EE]/50">Client</p>
                    <p className="mt-0.5 font-medium text-[#F8F5EE]">
                      {lookupRecord.customer_name || "Invité VIP"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#F8F5EE]/50">Date &amp; Heure</p>
                    <p className="mt-0.5 font-medium text-[#F8F5EE]">
                      {lookupRecord.scheduled_date || "—"}{" "}
                      {lookupRecord.scheduled_time
                        ? `à ${lookupRecord.scheduled_time}`
                        : ""}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#F8F5EE]/50">Montant estimé</p>
                    <p className="mt-0.5 font-semibold text-[#D4AF37]">
                      {formatXaf(lookupRecord.total_xaf ?? 0)}
                    </p>
                  </div>
                </div>

                {lookupRecord.summary && (
                  <p className="mt-4 rounded-xl bg-white/[0.03] px-3.5 py-2.5 text-xs text-[#F8F5EE]/80">
                    {lookupRecord.summary}
                  </p>
                )}

                <p className="mt-3 text-xs text-[#F8F5EE]/60">
                  {
                    (STATUS_META[lookupRecord.status] ?? STATUS_META.pending)
                      .note
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 4: Privatisation, Anniversaires & After-Work Corporate + Bastos Location */}
      <section
        id="privatisation"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Location & Concierge Details */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D4AF37]">
                Événements &amp; Adresse Bastos
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-[#F8F5EE]">
                Privatisation, Anniversaires &amp; After-Work Corporate
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F8F5EE]/72">
                Organisez vos réceptions privées, dîners diplomatiques, lancements
                de marque ou soirées d&apos;entreprise au M Square Lounge. Menu sur
                mesure, sonorisation piano-bar, espace billard privatisable et
                service dédié.
              </p>
            </div>

            <div className="luxury-card space-y-5 rounded-3xl p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Adresse
                  </p>
                  <p className="mt-1 text-sm text-[#F8F5EE]">{BUSINESS_ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Conciergerie &amp; Réservations
                  </p>
                  <div className="mt-1 flex flex-col gap-1 text-sm text-[#F8F5EE]">
                    {BUSINESS_PHONES.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="transition hover:text-[#D4AF37]"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                    Horaires d&apos;ouverture
                  </p>
                  <p className="mt-1 text-sm text-[#F8F5EE]">{BUSINESS_HOURS}</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-emerald-200 transition hover:bg-emerald-500/25"
                >
                  <MessageCircle className="h-4 w-4" />
                  Écrire sur WhatsApp Direct
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="luxury-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#F8F5EE] sm:text-3xl">
                Demander un Devis Événementiel
              </h3>
              <p className="mt-2 text-xs text-[#F8F5EE]/65 sm:text-sm">
                Notre responsable événementiel vous répond sous 2 heures avec une
                proposition sur mesure.
              </p>

              <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                      Nom ou Entreprise *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex. Direction Commerciale / Marie E."
                      value={inqName}
                      onChange={(e) => setInqName(e.target.value)}
                      className="luxury-input w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+237 6 XX XX XX XX"
                      value={inqPhone}
                      onChange={(e) => setInqPhone(e.target.value)}
                      className="luxury-input w-full rounded-xl px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                      Type d&apos;événement *
                    </label>
                    <select
                      value={inqEventType}
                      onChange={(e) => setInqEventType(e.target.value)}
                      className="luxury-input w-full rounded-xl px-3.5 py-3 text-xs"
                    >
                      <option value="Privatisation Salon VIP" className="bg-[#141821]">
                        Privatisation Salon VIP
                      </option>
                      <option value="Anniversaire & Célébration" className="bg-[#141821]">
                        Anniversaire &amp; Célébration
                      </option>
                      <option value="After-Work Corporate" className="bg-[#141821]">
                        After-Work Corporate
                      </option>
                      <option value="Tournoi Billard Privé" className="bg-[#141821]">
                        Tournoi Billard Privé
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                      Nombre d&apos;invités
                    </label>
                    <div className="relative">
                      <Users className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D4AF37]" />
                      <input
                        type="number"
                        min={5}
                        max={300}
                        value={inqGuests}
                        onChange={(e) => setInqGuests(e.target.value)}
                        className="luxury-input w-full rounded-xl py-3 pl-9 pr-3 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                      Date souhaitée
                    </label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D4AF37]" />
                      <input
                        type="date"
                        value={inqDate}
                        onChange={(e) => setInqDate(e.target.value)}
                        className="luxury-input w-full rounded-xl py-3 pl-9 pr-3 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                    E-mail professionnel (optionnel)
                  </label>
                  <input
                    type="email"
                    placeholder="contact@entreprise.cm"
                    value={inqEmail}
                    onChange={(e) => setInqEmail(e.target.value)}
                    className="luxury-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#F8F5EE]/80">
                    Détails de votre projet *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Précisez vos souhaits : buffet grillades, open-bar cocktails, groupe live, gâteau d'anniversaire, espace billard..."
                    value={inqMessage}
                    onChange={(e) => setInqMessage(e.target.value)}
                    className="luxury-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                </div>

                {inqError && (
                  <div className="rounded-xl border border-red-400/35 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                    {inqError}
                  </div>
                )}

                {inqSuccess && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{inqSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={inqLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B45309] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B0D12] shadow-lg shadow-[#D4AF37]/20 transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
                >
                  {inqLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Envoyer ma demande
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Clean Footer with /admin link */}
      <footer className="border-t border-[#D4AF37]/15 bg-[#080A0E]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-display text-2xl font-semibold text-[#F8F5EE]">
              {BUSINESS_NAME}
            </p>
            <p className="mt-1 text-xs text-[#F8F5EE]/55">{BUSINESS_ADDRESS}</p>
            <p className="mt-1 text-xs text-[#D4AF37]/80">{BUSINESS_HOURS}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#F8F5EE]/65">
            <a href="#carte" className="transition hover:text-[#D4AF37]">
              Carte &amp; VIP
            </a>
            <a href="#suivi" className="transition hover:text-[#D4AF37]">
              Suivi Réservation
            </a>
            <a href="#privatisation" className="transition hover:text-[#D4AF37]">
              Privatisation
            </a>
            <Link
              href="/admin"
              className="rounded-full border border-[#D4AF37]/30 px-3.5 py-1.5 font-medium text-[#F5E2A8] transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
            >
              Portail Staff
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter M Square Lounge sur WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-emerald-300/40 bg-emerald-500 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B0D12] shadow-[0_14px_35px_rgba(16,185,129,0.35)] transition hover:scale-105 hover:bg-emerald-400"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp VIP</span>
      </a>
    </div>
  );
}
