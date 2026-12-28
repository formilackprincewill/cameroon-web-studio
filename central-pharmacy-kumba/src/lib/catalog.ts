export const BUSINESS_SLUG = "central-pharmacy";
export const BUSINESS_NAME = "Central Pharmacy Kumba";
export const BUSINESS_TAGLINE =
  "Licensed Community Pharmacy & Preventive Care · BP 215, Kumba";
export const BUSINESS_ADDRESS =
  "BP 215, Central Kumba, Meme Division, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 74 38 80 94";
export const BUSINESS_WHATSAPP_NUMBER = "237674388094";
export const DEMO_TRACKING_CODE = "CPK-2026-4701";
export const DEMO_ADMIN_PIN = "2370";

export type CatalogCategoryKey =
  | "refills"
  | "family"
  | "malaria"
  | "wellness";

export interface CatalogItem {
  id: string;
  category: CatalogCategoryKey;
  name: string;
  subtitle: string;
  description: string;
  guidePriceXaf: number;
  unitLabel: string;
  badge: string;
  rxRequired: boolean;
  isConsultation?: boolean;
}

export const CATALOG_TABS: Array<{
  key: CatalogCategoryKey;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    key: "refills",
    label: "Prescription Refills & Chronic Care",
    shortLabel: "Rx & Chronic",
    description:
      "Verified dispensing for hypertension, diabetes, asthma, and doctor-prescribed therapy with express counter pickup.",
  },
  {
    key: "family",
    label: "Family & Pediatric Care",
    shortLabel: "Family & Kids",
    description:
      "Gentle, pharmacist-guided essentials for infants, children, expectant mothers, and everyday household care.",
  },
  {
    key: "malaria",
    label: "Malaria & First-Aid Essentials",
    shortLabel: "Malaria & First Aid",
    description:
      "WHO-aligned ACT antimalarial packs, rapid diagnostic tests, sterile dressings, and emergency rehydration kits.",
  },
  {
    key: "wellness",
    label: "Vitamins & Wellness Screening",
    shortLabel: "Wellness & Checks",
    description:
      "In-pharmacy blood pressure checks, blood glucose monitoring, and clinical-grade multivitamin & immunity support.",
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // 1. Prescription Refills & Chronic Care
  {
    id: "rx-hypertension-pack",
    category: "refills",
    name: "Hypertension Monthly Refill Pack",
    subtitle: "30-day blood pressure prescription fulfillment",
    description:
      "Dispensed strictly against your valid physician prescription (e.g. Amlodipine, Losartan, or combination therapy) with complimentary BP check at pickup.",
    guidePriceXaf: 6500,
    unitLabel: "30-day guide",
    badge: "Rx Required",
    rxRequired: true,
  },
  {
    id: "rx-diabetes-care",
    category: "refills",
    name: "Diabetes Maintenance Refill",
    subtitle: "Oral hypoglycemic or insulin cold-chain reserve",
    description:
      "Temperature-controlled dispensing for Metformin, glibenclamide, or insulin pens plus pharmacist dosing review.",
    guidePriceXaf: 8500,
    unitLabel: "30-day guide",
    badge: "Cold-Chain Verified",
    rxRequired: true,
  },
  {
    id: "rx-asthma-inhaler",
    category: "refills",
    name: "Respiratory & Asthma Inhaler Refill",
    subtitle: "Salbutamol reliever or controller inhaler",
    description:
      "Genuine sealed metered-dose inhalers with spacer technique check by our dispensing pharmacist.",
    guidePriceXaf: 5500,
    unitLabel: "per inhaler",
    badge: "Rx Verified",
    rxRequired: true,
  },
  {
    id: "rx-antibiotic-course",
    category: "refills",
    name: "Prescribed Antibiotic Dispensing",
    subtitle: "Full doctor-prescribed course fulfillment",
    description:
      "Exact strength and complete course dispensing with interaction screening and clear meal-timing guidance.",
    guidePriceXaf: 7000,
    unitLabel: "course guide",
    badge: "Rx Required",
    rxRequired: true,
  },

  // 2. Family & Pediatric Care
  {
    id: "fam-pediatric-fever",
    category: "family",
    name: "Pediatric Fever & Comfort Pack",
    subtitle: "Child-safe suspension + digital thermometer",
    description:
      "Weight-dosed paracetamol oral suspension paired with an easy-read digital thermometer and dosing syringe.",
    guidePriceXaf: 4500,
    unitLabel: "complete pack",
    badge: "Parent Essential",
    rxRequired: false,
  },
  {
    id: "fam-prenatal-pack",
    category: "family",
    name: "Maternal Iron, Folate & Prenatal Pack",
    subtitle: "30-day antenatal micronutrient support",
    description:
      "Balanced folic acid, gentle iron, and calcium-vitamin D supplementation recommended for expectant and nursing mothers.",
    guidePriceXaf: 6000,
    unitLabel: "30-day supply",
    badge: "Pharmacist Pick",
    rxRequired: false,
  },
  {
    id: "fam-infant-nasal",
    category: "family",
    name: "Infant Saline & Teething Care Kit",
    subtitle: "Isotonic nasal drops + gentle soothing gel",
    description:
      "Preservative-free isotonic saline mist for blocked little noses alongside pediatrician-trusted soothing comfort.",
    guidePriceXaf: 4000,
    unitLabel: "care kit",
    badge: "Gentle Formula",
    rxRequired: false,
  },
  {
    id: "fam-derma-allergy",
    category: "family",
    name: "Family Skin & Allergy Relief Set",
    subtitle: "Non-drowsy antihistamine + calamine lotion",
    description:
      "Fast relief for seasonal allergies, heat rash, and insect bites suitable for home medicine cabinets.",
    guidePriceXaf: 5000,
    unitLabel: "2-item set",
    badge: "Fast Pickup",
    rxRequired: false,
  },

  // 3. Malaria & First-Aid Essentials
  {
    id: "mal-act-adult",
    category: "malaria",
    name: "ACT Antimalarial Treatment Course",
    subtitle: "Artemether-Lumefantrine (Adult / Child dosing)",
    description:
      "Authentic, batch-verified artemisinin-based combination therapy dispensed with pharmacist weight and timing counseling.",
    guidePriceXaf: 3500,
    unitLabel: "full course",
    badge: "Batch Verified",
    rxRequired: false,
  },
  {
    id: "mal-rdt-kit",
    category: "malaria",
    name: "Malaria Rapid Diagnostic Test (RDT)",
    subtitle: "15-minute antigen screening cassette",
    description:
      "Confirm malaria quickly before starting treatment. Available as a take-home kit or guided check at our private desk.",
    guidePriceXaf: 2000,
    unitLabel: "per test",
    badge: "15-Min Result",
    rxRequired: false,
  },
  {
    id: "mal-wound-firstaid",
    category: "malaria",
    name: "Sterile Wound & Antiseptic First-Aid Kit",
    subtitle: "Povidone-iodine, sterile gauze, plasters & tape",
    description:
      "Compact household and vehicle trauma pouch for clean wound irrigation, dressing, and minor burn care.",
    guidePriceXaf: 7500,
    unitLabel: "home kit",
    badge: "Clinic Grade",
    rxRequired: false,
  },
  {
    id: "mal-ors-zinc",
    category: "malaria",
    name: "Oral Rehydration (ORS) & Zinc Recovery Pack",
    subtitle: "6 WHO-formula ORS sachets + Zinc tablets",
    description:
      "Rapid electrolyte restoration for dehydration, stomach upsets, and fever recovery for adults and children.",
    guidePriceXaf: 2500,
    unitLabel: "recovery pack",
    badge: "Essential Care",
    rxRequired: false,
  },

  // 4. Vitamins & Wellness Screening
  {
    id: "well-bp-monitoring",
    category: "wellness",
    name: "Blood Pressure & Hypertension Check",
    subtitle: "Digital cuff reading + personal BP log card",
    description:
      "Accurate seated blood pressure and pulse screening with a licensed pharmacist, plus lifestyle and refill guidance.",
    guidePriceXaf: 1000,
    unitLabel: "in-pharmacy check",
    badge: "Walk-In Screening",
    rxRequired: false,
    isConsultation: true,
  },
  {
    id: "well-glucose-check",
    category: "wellness",
    name: "Blood Glucose Screening & Review",
    subtitle: "Fasting or random capillary sugar check",
    description:
      "Hygienic 60-second blood sugar check with immediate interpretation and dietary counseling.",
    guidePriceXaf: 1500,
    unitLabel: "in-pharmacy check",
    badge: "Walk-In Screening",
    rxRequired: false,
    isConsultation: true,
  },
  {
    id: "well-immunity-complex",
    category: "wellness",
    name: "Vitamin C 1000mg, D3 & Zinc Immunity Pack",
    subtitle: "30-day daily resilience complex",
    description:
      "High-absorption effervescent or tablet micronutrients supporting immune defense and post-illness recovery.",
    guidePriceXaf: 5500,
    unitLabel: "30-day pack",
    badge: "Wellness Favorite",
    rxRequired: false,
  },
  {
    id: "well-senior-multivitamin",
    category: "wellness",
    name: "Adult & Senior Daily Multivitamin + B-Complex",
    subtitle: "Energy, nerve & cardiovascular support",
    description:
      "Comprehensive daily formula tailored for busy professionals and older adults managing fatigue or chronic therapy.",
    guidePriceXaf: 8000,
    unitLabel: "60-tablet bottle",
    badge: "Pharmacist Pick",
    rxRequired: false,
  },
];

export interface ConsultationService {
  id: string;
  name: string;
  duration: string;
  guidePriceXaf: number;
  description: string;
}

export const CONSULTATION_SERVICES: ConsultationService[] = [
  {
    id: "consult-bp-hypertension",
    name: "Blood Pressure & Hypertension Monitoring",
    duration: "15 mins",
    guidePriceXaf: 1000,
    description:
      "Calibrated upper-arm BP measurement, pulse check, and hypertension medication adherence review.",
  },
  {
    id: "consult-glucose-diabetes",
    name: "Blood Glucose Check & Diabetes Counseling",
    duration: "15 mins",
    guidePriceXaf: 1500,
    description:
      "Capillary blood sugar test with glucometer guidance, insulin storage tips, and refill planning.",
  },
  {
    id: "consult-medication-review",
    name: "Private Pharmacist Medication Review",
    duration: "20 mins",
    guidePriceXaf: 2000,
    description:
      "One-on-one review of multiple prescriptions to prevent drug interactions and simplify dosing.",
  },
  {
    id: "consult-malaria-rdt",
    name: "Malaria RDT Screening & Dosing Guidance",
    duration: "20 mins",
    guidePriceXaf: 2500,
    description:
      "Rapid malaria antigen test performed hygienically with immediate ACT dosing advice if positive.",
  },
];

export function getCatalogItemById(id: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.id === id);
}

export function getConsultationById(
  id: string
): ConsultationService | undefined {
  return CONSULTATION_SERVICES.find((service) => service.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `CPK-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}
