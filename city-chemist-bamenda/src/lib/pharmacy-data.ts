import type { CatalogCategory, WellnessCatalogItem } from "./types";

export const PHARMACY_INFO = {
  name: "City Chemist Pharmacy",
  fullName: "City Chemist Pharmacy — Bamenda",
  slug: "city-chemist-bamenda",
  tagline: "Trusted Clinical Dispensing & Family Healthcare at Commercial Avenue",
  address:
    "City Chemist Roundabout / Food Market Road, Commercial Avenue, Bamenda, North West Region, Cameroon",
  shortAddress: "City Chemist Roundabout, Commercial Avenue, Bamenda",
  hours: "Mon–Sat 07:30–20:30",
  dutyNotice: "On-Call Duty Roster & Urgent Prescriptions",
  whatsappNumber: "237677764796",
  whatsappBaseUrl: "https://wa.me/237677764796",
  phones: [
    { label: "Primary / WhatsApp", display: "+237 6 77 76 47 96", tel: "+237677764796" },
    { label: "Dispensing Desk", display: "+237 6 81 12 44 66", tel: "+237681124466" },
    { label: "Urgent & Refills", display: "+237 6 95 35 64 08", tel: "+237695356408" },
    { label: "Pharmacy Landline", display: "+237 2 33 36 11 34", tel: "+237233361134" },
  ],
  demoLookupCode: "CCP-2027-8901",
  demoAdminPin: "2370",
} as const;

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  "All",
  "Prescriptions",
  "Diagnostics & Kits",
  "Family & Wellness",
  "Mother & Baby",
];

export const WELLNESS_CATALOG: WellnessCatalogItem[] = [
  {
    id: "express-prescription-refill",
    name: "Express Prescription Refill & Pickup",
    category: "Prescriptions",
    priceXaf: 5000,
    badge: "Most Requested",
    leadTime: "Ready in 20–30 mins",
    summary:
      "Priority pharmacist verification, genuine-source dispensing, dosage counseling, and fast counter pickup at City Chemist Roundabout.",
    includes: [
      "Licensed pharmacist prescription review",
      "Verified genuine-manufacturer dispensing",
      "Written dosage & interaction guidance",
      "Priority Commercial Avenue counter pickup",
    ],
    prescriptionRecommended: true,
  },
  {
    id: "family-wellness-bp-kit",
    name: "Family Wellness & BP Monitoring Kit",
    category: "Diagnostics & Kits",
    priceXaf: 19500,
    badge: "Clinical Essential",
    leadTime: "Same-day pickup",
    summary:
      "Home blood pressure management bundle paired with an in-pharmacy calibration check and hypertension tracking logbook.",
    includes: [
      "Digital upper-arm blood pressure monitor",
      "Pharmacist cuff-fit & reading demonstration",
      "90-day printed BP tracking card",
      "Complimentary baseline screening in-store",
    ],
  },
  {
    id: "complete-home-first-aid-kit",
    name: "Complete Home First-Aid Kit",
    category: "Diagnostics & Kits",
    priceXaf: 14000,
    badge: "Household Ready",
    leadTime: "Ready in 15 mins",
    summary:
      "Comprehensive antiseptic, wound-dressing, burn relief, and fever-care kit curated for Bamenda homes, offices, and vehicles.",
    includes: [
      "Sterile gauze, bandages & surgical tape",
      "Antiseptic solution, cotton & alcohol swabs",
      "Digital fever thermometer & oral rehydration salts",
      "Compact moisture-resistant medical carry case",
    ],
  },
  {
    id: "mother-baby-essential-care",
    name: "Mother & Baby Essential Care Pack",
    category: "Mother & Baby",
    priceXaf: 22000,
    badge: "Maternal Care",
    leadTime: "Same-day pickup",
    summary:
      "Dermatologically tested maternal and newborn essentials selected by our pharmacists for gentle postnatal and infant care.",
    includes: [
      "Prenatal / postnatal micronutrient support",
      "Gentle baby skincare & diaper rash balm",
      "Infant thermometer & nasal aspirator",
      "One-on-one pharmacist infant dosing guide",
    ],
  },
  {
    id: "immunity-multivitamin-pack",
    name: "Immunity & Multivitamin Pack",
    category: "Family & Wellness",
    priceXaf: 12000,
    badge: "Daily Vitality",
    leadTime: "Ready in 15 mins",
    summary:
      "Balanced daily immune defense regimen with Vitamin C, Zinc, Vitamin D3, and B-Complex for busy professionals and students.",
    includes: [
      "High-absorption Vitamin C + Zinc formula",
      "Complete daily adult multivitamin supply",
      "Vitamin D3 & B-Complex energy support",
      "Pharmacist timing & nutrition consultation",
    ],
  },
  {
    id: "diabetes-care-glucometer-pack",
    name: "Diabetes Care & Glucometer Strips Pack",
    category: "Diagnostics & Kits",
    priceXaf: 18000,
    badge: "Chronic Care",
    leadTime: "Same-day pickup",
    summary:
      "Reliable daily blood glucose monitoring pack with sterile lancets, test strips, alcohol prep pads, and in-store glucose check.",
    includes: [
      "Precision glucose test strips box",
      "Sterile lancets & alcohol prep pads",
      "Glycemic logbook & hypo-alert card",
      "Complimentary in-pharmacy glucose screening",
    ],
  },
];

export const PICKUP_WINDOWS = [
  "08:00 – 10:00 (Morning)",
  "10:00 – 12:30 (Mid-Morning)",
  "12:30 – 15:00 (Afternoon)",
  "15:00 – 17:30 (Late Afternoon)",
  "17:30 – 20:15 (Evening Counter)",
] as const;

export const FULFILLMENT_OPTIONS = [
  {
    id: "counter_pickup",
    label: "Express Counter Pickup (City Chemist Roundabout)",
  },
  {
    id: "representative_pickup",
    label: "Family / Representative Pickup",
  },
  {
    id: "bamenda_dispatch",
    label: "Bamenda Town Urgent Dispatch Inquiry",
  },
] as const;

export const INQUIRY_SUBJECTS = [
  "Medication Stock & Availability Check",
  "Prescription Pricing & Generic Alternatives",
  "Corporate / NGO / School Medical Supply",
  "Health Insurance & Mutual Coverage",
  "Blood Pressure & Glucose Screening Inquiry",
  "On-Call Duty & Urgent Prescription Help",
] as const;

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-US").format(Math.round(amount))} XAF`;
}

export function findCatalogItemById(id: string): WellnessCatalogItem | undefined {
  return WELLNESS_CATALOG.find((item) => item.id === id);
}

export function buildWhatsAppUrl(message: string): string {
  return `${PHARMACY_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
