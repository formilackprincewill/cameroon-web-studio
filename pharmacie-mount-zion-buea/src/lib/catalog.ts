export const BUSINESS_NAME = "Pharmacie Mount Zion";
export const BUSINESS_SLUG = "pharmacie-mount-zion";
export const LEAD_PHARMACIST = "Dr. Ottu Ayuk Samuel";
export const BUSINESS_ADDRESS =
  "Opposite Eta Palace Hotel, Molyko, Buea, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 77 16 88 28";
export const BUSINESS_WHATSAPP_NUMBER = "237677168828";
export const SAMPLE_TRACKING_CODE = "PMZ-2026-3401";

export type CatalogCategoryId =
  | "prescriptions"
  | "maternal_baby"
  | "screening"
  | "vitamins_dermo";

export interface CatalogCategory {
  id: CatalogCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface CatalogItem {
  id: string;
  category: CatalogCategoryId;
  name: string;
  subtitle: string;
  priceXaf: number;
  unitLabel: string;
  badge?: string;
  prescriptionNote?: string;
  recordKind: "refill" | "consultation";
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "prescriptions",
    label: "Prescription Refills",
    shortLabel: "Prescriptions",
    description:
      "Verified ethical medicines, chronic care refills, and pharmacist-dispensed treatments ready for fast counter pickup.",
  },
  {
    id: "maternal_baby",
    label: "Maternal & Baby Care",
    shortLabel: "Maternal & Baby",
    description:
      "Prenatal nutrition, infant formula, gentle pediatric care, and postpartum essentials trusted by Buea families.",
  },
  {
    id: "screening",
    label: "Blood Pressure & Glucose Screening",
    shortLabel: "BP & Glucose",
    description:
      "Walk-in clinical screenings and one-on-one medication therapy reviews with Dr. Ottu Ayuk Samuel's team.",
  },
  {
    id: "vitamins_dermo",
    label: "Vitamins & Dermocosmetics",
    shortLabel: "Vitamins & Dermo",
    description:
      "Authentic European & international micronutrients, immunity boosters, and dermatologist-approved skincare.",
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // Prescription Refills
  {
    id: "rx-hypertension-pack",
    category: "prescriptions",
    name: "Hypertension 30-Day Refill Pack",
    subtitle:
      "Dispensed against valid prescription (Amlodipine / Losartan / combination therapy) with complimentary BP check.",
    priceXaf: 6500,
    unitLabel: "guide / 30 days",
    badge: "Chronic Care",
    prescriptionNote: "Valid Rx required at counter",
    recordKind: "refill",
  },
  {
    id: "rx-malaria-act",
    category: "prescriptions",
    name: "WHO-Certified ACT Antimalarial Course",
    subtitle:
      "Authentic Artemether-Lumefantrine adult or pediatric regimen with full dosage counseling.",
    priceXaf: 3500,
    unitLabel: "full course",
    badge: "Most Requested",
    recordKind: "refill",
  },
  {
    id: "rx-diabetes-refill",
    category: "prescriptions",
    name: "Glycemic Management 30-Day Refill",
    subtitle:
      "Metformin & oral hypoglycemic refill pack with pharmacist adherence review and glucose log check.",
    priceXaf: 7500,
    unitLabel: "guide / 30 days",
    prescriptionNote: "Valid Rx required at counter",
    recordKind: "refill",
  },
  {
    id: "rx-asthma-inhaler",
    category: "prescriptions",
    name: "Respiratory Relief Inhaler Refill",
    subtitle:
      "Salbutamol / controller metered-dose inhaler with spacer technique demonstration.",
    priceXaf: 5500,
    unitLabel: "per inhaler",
    prescriptionNote: "Valid Rx required at counter",
    recordKind: "refill",
  },

  // Maternal & Baby Care
  {
    id: "mb-prenatal-complete",
    category: "maternal_baby",
    name: "Complete Prenatal Iron, Folate & DHA",
    subtitle:
      "Gentle-on-stomach maternal micronutrient complex formulated for all three trimesters.",
    priceXaf: 8500,
    unitLabel: "30 capsules",
    badge: "Pharmacist Pick",
    recordKind: "refill",
  },
  {
    id: "mb-infant-formula",
    category: "maternal_baby",
    name: "Premium Stage 1 / Stage 2 Infant Formula",
    subtitle:
      "Temperature-controlled authentic pharmacy stock with feeding guidance from our clinical team.",
    priceXaf: 11500,
    unitLabel: "400g tin",
    recordKind: "refill",
  },
  {
    id: "mb-pediatric-kit",
    category: "maternal_baby",
    name: "Newborn & Pediatric Fever Care Kit",
    subtitle:
      "Digital thermometer, pediatric paracetamol suspension, oral rehydration salts, and nasal saline drops.",
    priceXaf: 9000,
    unitLabel: "complete kit",
    badge: "Family Essential",
    recordKind: "refill",
  },
  {
    id: "mb-gentle-wash",
    category: "maternal_baby",
    name: "Hypoallergenic Baby Barrier & Bath Set",
    subtitle:
      "Fragrance-free cleansing gel and zinc oxide diaper barrier cream for sensitive infant skin.",
    priceXaf: 12000,
    unitLabel: "2-piece set",
    recordKind: "refill",
  },

  // Blood Pressure & Glucose Screening
  {
    id: "scr-bp-glucose",
    category: "screening",
    name: "Blood Pressure & Fasting Glucose Check",
    subtitle:
      "Accurate calibrated cuff measurement + capillary blood glucose test with printed clinical reading.",
    priceXaf: 2500,
    unitLabel: "per session",
    badge: "10-Min Walk-In",
    recordKind: "consultation",
  },
  {
    id: "scr-malaria-rdt",
    category: "screening",
    name: "Rapid Malaria Antigen Test & Triage",
    subtitle:
      "High-sensitivity RDT screening with immediate pharmacist interpretation and care guidance.",
    priceXaf: 3000,
    unitLabel: "per test",
    recordKind: "consultation",
  },
  {
    id: "scr-pharmacist-review",
    category: "screening",
    name: "Private Pharmacist Medication Review",
    subtitle:
      "20-minute private consultation with Dr. Ottu Ayuk Samuel to review drug interactions and chronic dosages.",
    priceXaf: 5000,
    unitLabel: "20-min consult",
    badge: "Lead Pharmacist",
    recordKind: "consultation",
  },
  {
    id: "scr-wellness-panel",
    category: "screening",
    name: "Executive Cardio-Metabolic Screening",
    subtitle:
      "BP profile, random/fasting glucose, BMI assessment, and personalized lifestyle & supplement plan.",
    priceXaf: 6000,
    unitLabel: "full screening",
    recordKind: "consultation",
  },

  // Vitamins & Dermocosmetics
  {
    id: "vd-immunity-complex",
    category: "vitamins_dermo",
    name: "Vitamin C 1000mg + Zinc + D3 Immunity",
    subtitle:
      "Effervescent or tablet daily immune defense formula sourced from certified European laboratories.",
    priceXaf: 6500,
    unitLabel: "30-day supply",
    badge: "Bestseller",
    recordKind: "refill",
  },
  {
    id: "vd-neuro-bcomplex",
    category: "vitamins_dermo",
    name: "High-Potency B-Complex & Magnesium",
    subtitle:
      "Formulated for University of Buea students and busy professionals managing fatigue and stress.",
    priceXaf: 7000,
    unitLabel: "30 tablets",
    recordKind: "refill",
  },
  {
    id: "vd-spf50-fluid",
    category: "vitamins_dermo",
    name: "Invisible Matte SPF 50+ Dermatological Fluid",
    subtitle:
      "Zero white-cast broad-spectrum UVA/UVB protection tailored for melanin-rich skin in Buea's climate.",
    priceXaf: 14500,
    unitLabel: "50ml bottle",
    badge: "No White Cast",
    recordKind: "refill",
  },
  {
    id: "vd-ceramide-repair",
    category: "vitamins_dermo",
    name: "Ceramide & Niacinamide Barrier Balm",
    subtitle:
      "Non-comedogenic restorative moisturizer for dry, reactive, or post-acne skin barriers.",
    priceXaf: 13500,
    unitLabel: "200ml tube",
    recordKind: "refill",
  },
];

export const CONSULTATION_SERVICES = CATALOG_ITEMS.filter(
  (item) => item.recordKind === "consultation"
);

export const REFILL_CATALOG_ITEMS = CATALOG_ITEMS.filter(
  (item) => item.recordKind === "refill"
);

export function getCatalogItemById(id: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `PMZ-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}
