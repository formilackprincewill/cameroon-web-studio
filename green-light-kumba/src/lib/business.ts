export type RecordKind = "viewing" | "quote";

export type DivisionId = "real-estate" | "rentals" | "events" | "cleaning";

export interface DivisionInfo {
  id: DivisionId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  recordKind: RecordKind;
  accentLabel: string;
  highlights: string[];
}

export interface ServiceOffering {
  id: string;
  divisionId: DivisionId;
  division: string;
  title: string;
  recordKind: RecordKind;
  unitPriceXaf: number;
  pricingUnit: "flat" | "per_day";
  unitLabel: string;
  durationHint: string;
  summary: string;
  deliverables: string[];
}

export const BUSINESS_SLUG = "green-light-enterprise" as const;

export const BUSINESS_PROFILE = {
  slug: BUSINESS_SLUG,
  name: "Green Light Enterprise",
  tagline: "Real Estate, Rentals, Events & Sanitation Concierge",
  locationShort: "St. Anthony Business Center · Buea Road, Kumba",
  landmarkLine:
    "St. Anthony Business Center · Opposite Blessing Filling Station, Buea Road, Kumba",
  addressFull:
    "St. Anthony Business Center, Buea Road (Opposite Blessing Filling Station), Kumba, South West Region, Cameroon",
  city: "Kumba",
  region: "South West Region, Cameroon",
  phoneDisplay: "+237 6 74 00 23 02",
  phoneRaw: "237674002302",
  whatsappBaseUrl: "https://wa.me/237674002302",
  email: "greenlightenterprise943@gmail.com",
  hours: "Monday – Saturday · 8:00 AM – 6:00 PM WAT",
  sundayNote: "Sunday event & chauffeur dispatches by prior reservation",
  demoCodes: ["GLE-2026-1701", "GLE-2026-1702"] as const,
} as const;

export const DIVISIONS: DivisionInfo[] = [
  {
    id: "real-estate",
    name: "Real Estate Brokerage",
    shortName: "Real Estate",
    tagline: "Verified land, houses & vehicle acquisition in Kumba",
    description:
      "On-ground verification, guided property viewings, and trusted transaction facilitation across Kumba, Fiango, Buea Road, and Meme Division.",
    recordKind: "viewing",
    accentLabel: "Division 01 · Brokerage & Inspection",
    highlights: [
      "Title & boundary preliminary checks",
      "Direct owner introductions",
      "Diaspora proxy viewing reports",
    ],
  },
  {
    id: "rentals",
    name: "Car, House & Hotel Rentals",
    shortName: "Rentals & Stay",
    tagline: "Executive mobility & comfortable short-stay hospitality",
    description:
      "Well-maintained 4x4 SUVs and sedans with seasoned local chauffeurs, furnished short-stay apartments, and curated Kumba hotel bookings.",
    recordKind: "quote",
    accentLabel: "Division 02 · Mobility & Stays",
    highlights: [
      "Vetted Kumba & Buea Road chauffeurs",
      "Move-in ready furnished residences",
      "Priority partner hotel rates",
    ],
  },
  {
    id: "events",
    name: "Full-Service Event Management",
    shortName: "Events & Weddings",
    tagline: "End-to-end production for weddings, galas & ceremonies",
    description:
      "From crisp sound, charismatic MCs, and DJs to bespoke floral decor, photography, graphic invites, and full wedding coordination.",
    recordKind: "quote",
    accentLabel: "Division 03 · Event Production",
    highlights: [
      "Dedicated on-site event director",
      "Concert-grade sound & lighting",
      "Complete catering, photo & decor",
    ],
  },
  {
    id: "cleaning",
    name: "Cleaning, Sanitation & Laundry",
    shortName: "Cleaning & Laundry",
    tagline: "Spotless residences, executive offices & crisp garments",
    description:
      "Trained sanitation crews using commercial-grade disinfectants for deep home or office cleaning, plus express doorstep laundry pickup and ironing.",
    recordKind: "quote",
    accentLabel: "Division 04 · Facility Care",
    highlights: [
      "Hospital-grade surface sanitation",
      "Post-event & move-in deep cleans",
      "Same/next-day laundry delivery",
    ],
  },
];

export const SERVICES: ServiceOffering[] = [
  // 1. Real Estate Brokerage (record_kind: 'viewing')
  {
    id: "re-land-viewing",
    divisionId: "real-estate",
    division: "Real Estate Brokerage",
    title: "Verified Land Plot Viewing & Brokerage",
    recordKind: "viewing",
    unitPriceXaf: 25_000,
    pricingUnit: "flat",
    unitLabel: "Inspection & facilitation",
    durationHint: "Half-day guided site tour",
    summary:
      "Escorted inspection of verified residential or commercial land plots across Kumba with ownership screening and negotiation support.",
    deliverables: [
      "Up to 3 curated plot visits",
      "Neighborhood & access road assessment",
      "Direct seller verification briefing",
    ],
  },
  {
    id: "re-house-viewing",
    divisionId: "real-estate",
    division: "Real Estate Brokerage",
    title: "House Purchase / Rental Viewing",
    recordKind: "viewing",
    unitPriceXaf: 15_000,
    pricingUnit: "flat",
    unitLabel: "Viewing package",
    durationHint: "2–3 hours escorted tour",
    summary:
      "Curated viewing itinerary for family homes, duplexes, or long-term rental apartments matched to your budget and Kumba district.",
    deliverables: [
      "Shortlist of verified properties",
      "Water, power & security checklist",
      "Lease or purchase negotiation support",
    ],
  },
  {
    id: "re-vehicle-inspection",
    divisionId: "real-estate",
    division: "Real Estate Brokerage",
    title: "Car / Motorbike Purchase Inspection",
    recordKind: "viewing",
    unitPriceXaf: 15_000,
    pricingUnit: "flat",
    unitLabel: "Pre-purchase inspection",
    durationHint: "90-min technical & paper check",
    summary:
      "Independent brokerage and pre-purchase inspection for cars and motorbikes, checking paperwork authenticity and mechanical readiness.",
    deliverables: [
      "Registration & customs paper check",
      "Road test & mechanic sign-off",
      "Price benchmark advisory",
    ],
  },

  // 2. Car, House & Hotel Rentals (record_kind: 'quote')
  {
    id: "rent-suv-chauffeur",
    divisionId: "rentals",
    division: "Car, House & Hotel Rentals",
    title: "4x4 SUV / Sedan Chauffeur Rental (Per Day)",
    recordKind: "quote",
    unitPriceXaf: 40_000,
    pricingUnit: "per_day",
    unitLabel: "Per day (chauffeur included)",
    durationHint: "Daily dispatch · Kumba & SW Region",
    summary:
      "Air-conditioned 4x4 SUV or executive sedan with a punctual, courteous local driver for business trips, airport transfers, or family visits.",
    deliverables: [
      "Professional uniformed chauffeur",
      "Clean, A/C executive vehicle",
      "Flexible Kumba / Buea / Douala routing",
    ],
  },
  {
    id: "rent-furnished-house",
    divisionId: "rentals",
    division: "Car, House & Hotel Rentals",
    title: "Short-Stay Furnished House Rental",
    recordKind: "quote",
    unitPriceXaf: 30_000,
    pricingUnit: "per_day",
    unitLabel: "Per night / day",
    durationHint: "Flexible multi-day stays",
    summary:
      "Private, tastefully furnished short-stay apartments and houses in serene Kumba neighborhoods with backup power and clean water.",
    deliverables: [
      "Fully equipped kitchen & living room",
      "Fresh hotel-grade linens & towels",
      "24/7 host concierge support",
    ],
  },
  {
    id: "rent-hotel-concierge",
    divisionId: "rentals",
    division: "Car, House & Hotel Rentals",
    title: "Kumba Hotel Reservation Concierge",
    recordKind: "quote",
    unitPriceXaf: 10_000,
    pricingUnit: "flat",
    unitLabel: "Concierge booking fee",
    durationHint: "Instant room confirmation",
    summary:
      "Hassle-free room sourcing, inspection, and guaranteed check-in at vetted partner hotels in Kumba for solo travelers or visiting delegations.",
    deliverables: [
      "Verified room quality & A/C check",
      "Group & corporate block negotiation",
      "Arrival coordination & pickup option",
    ],
  },

  // 3. Full-Service Event Management (record_kind: 'quote')
  {
    id: "evt-mc-dj-sound",
    divisionId: "events",
    division: "Full-Service Event Management",
    title: "MC, DJ & Sound Package",
    recordKind: "quote",
    unitPriceXaf: 120_000,
    pricingUnit: "flat",
    unitLabel: "Per event package",
    durationHint: "Full event coverage (up to 8 hrs)",
    summary:
      "Dynamic bilingual Master of Ceremonies, crowd-reading DJ, and high-clarity PA sound system with wireless microphones.",
    deliverables: [
      "Bilingual MC (English / French)",
      "Pro DJ & custom playlist curation",
      "Full speakers, mixer & wireless mics",
    ],
  },
  {
    id: "evt-photo-decor",
    divisionId: "events",
    division: "Full-Service Event Management",
    title: "Photography, Graphic Design & Decor Package",
    recordKind: "quote",
    unitPriceXaf: 180_000,
    pricingUnit: "flat",
    unitLabel: "Creative & decor bundle",
    durationHint: "Pre-event design + full venue setup",
    summary:
      "Bespoke venue styling, invitation flyers & banners, plus editorial photography coverage delivering edited high-resolution albums.",
    deliverables: [
      "Custom event branding & e-invites",
      "Stage backdrop, draping & centerpieces",
      "High-res edited digital gallery",
    ],
  },
  {
    id: "evt-full-wedding",
    divisionId: "events",
    division: "Full-Service Event Management",
    title: "Full Wedding Event Management (MC, DJ, Decor, Catering & Photo)",
    recordKind: "quote",
    unitPriceXaf: 350_000,
    pricingUnit: "flat",
    unitLabel: "Complete wedding production",
    durationHint: "End-to-end planning & execution",
    summary:
      "Our signature turnkey wedding package coordinating MC, DJ, sound, full hall decor, catering management, photography, and guest protocol.",
    deliverables: [
      "MC, DJ, sound & lighting crew",
      "Signature bridal decor & seating plan",
      "Catering coordination & photo team",
    ],
  },

  // 4. Cleaning, Sanitation & Laundry (record_kind: 'quote')
  {
    id: "cln-deep-sanitation",
    divisionId: "cleaning",
    division: "Cleaning, Sanitation & Laundry",
    title: "Deep Home / Office Cleaning & Sanitation",
    recordKind: "quote",
    unitPriceXaf: 25_000,
    pricingUnit: "flat",
    unitLabel: "Per session",
    durationHint: "3–5 hrs multi-cleaner dispatch",
    summary:
      "Thorough top-to-bottom cleaning, tile scrubbing, kitchen & bath descaling, window wiping, and surface disinfection for homes or offices.",
    deliverables: [
      "Trained crew with all supplies",
      "Disinfection of high-touch areas",
      "Move-in / post-event ready finish",
    ],
  },
  {
    id: "cln-express-laundry",
    divisionId: "cleaning",
    division: "Cleaning, Sanitation & Laundry",
    title: "Express Home Laundry Pickup & Ironing",
    recordKind: "quote",
    unitPriceXaf: 10_000,
    pricingUnit: "flat",
    unitLabel: "Per standard basket",
    durationHint: "24–48 hr doorstep turnaround",
    summary:
      "Convenient Kumba pickup, gentle fabric washing, stain care, crisp steam pressing, and neatly folded delivery back to your home or hotel.",
    deliverables: [
      "Doorstep pickup & return in Kumba",
      "Color-sorted wash & fabric softener",
      "Crisp steam pressing & hanger wrap",
    ],
  },
];

export const PORTFOLIO_SHOWCASE = [
  {
    id: "pf-residences",
    divisionId: "rentals" as DivisionId,
    serviceId: "rent-furnished-house",
    category: "Furnished Short-Stay & Brokerage",
    location: "Buea Road & Fiango, Kumba",
    title: "Executive Furnished Apartments & Family Villas",
    image: "/images/hero-enterprise.jpg",
    priceLabel: "From 30,000 XAF / night",
    description:
      "Bright, contemporary living rooms with architectural wood finishes, reliable water supply, and secure gated access for diaspora visits and business delegations.",
  },
  {
    id: "pf-suites",
    divisionId: "real-estate" as DivisionId,
    serviceId: "re-house-viewing",
    category: "Verified Kumba Real Estate",
    location: "Kumba Green Hills & Buea Road",
    title: "Verified Residential Suites & Scenic Land Plots",
    image: "/images/property-view.jpg",
    priceLabel: "15,000 – 25,000 XAF viewing",
    description:
      "Hand-vetted residential estates, scenic hilltop plots, and tranquil hospitality suites inspected firsthand by our St. Anthony Business Center brokerage team.",
  },
];

export function getServiceById(serviceId: string): ServiceOffering | undefined {
  return SERVICES.find((s) => s.id === serviceId);
}

export function getDivisionById(divisionId: DivisionId): DivisionInfo | undefined {
  return DIVISIONS.find((d) => d.id === divisionId);
}

export function getServicesByDivision(divisionId: DivisionId): ServiceOffering[] {
  return SERVICES.filter((s) => s.divisionId === divisionId);
}

export function calculateRentalDays(
  scheduledDate?: string | null,
  endDate?: string | null
): number | null {
  if (!scheduledDate || !endDate) return null;
  const start = new Date(`${scheduledDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
  const diffMs = end.getTime() - start.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return diffDays >= 1 ? diffDays : null;
}

/**
 * Server-authoritative XAF estimate calculation.
 * Never trusts client-supplied totals.
 */
export function calculateEstimateXaf(
  service: ServiceOffering,
  scheduledDate?: string | null,
  endDate?: string | null,
  quantityOrGuests = 1
): { totalXaf: number; multiplier: number; multiplierLabel: string } {
  const safeQty = Math.max(1, Math.min(365, Math.floor(quantityOrGuests || 1)));

  if (service.pricingUnit === "per_day") {
    const dateDays = calculateRentalDays(scheduledDate, endDate);
    const days = dateDays ?? safeQty;
    return {
      totalXaf: service.unitPriceXaf * days,
      multiplier: days,
      multiplierLabel: `${days} ${days === 1 ? "day" : "days"}`,
    };
  }

  // Flat-rate services: packages, inspections, and laundry baskets scale cleanly when >1 unit for laundry/cleaning,
  // while viewings & event packages default to 1 flat package rate regardless of guest count.
  if (service.id === "cln-express-laundry" || service.id === "cln-deep-sanitation") {
    const units = Math.min(safeQty, 20);
    return {
      totalXaf: service.unitPriceXaf * units,
      multiplier: units,
      multiplierLabel:
        service.id === "cln-express-laundry"
          ? `${units} ${units === 1 ? "basket" : "baskets"}`
          : `${units} ${units === 1 ? "session" : "sessions"}`,
    };
  }

  return {
    totalXaf: service.unitPriceXaf,
    multiplier: 1,
    multiplierLabel: service.unitLabel,
  };
}

export function formatXaf(amount: number | null | undefined): string {
  const safe = typeof amount === "number" && Number.isFinite(amount) ? amount : 0;
  return `${new Intl.NumberFormat("en-US").format(Math.round(safe))} XAF`;
}

export function generateBookingCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `GLE-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${BUSINESS_PROFILE.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
