export const BUSINESS_SLUG = "pharmacie-fiango";
export const BUSINESS_NAME = "Pharmacie Fiango";
export const BUSINESS_TAGLINE = "Trusted Community Pharmacy · Bai Bikom, Fiango";
export const BUSINESS_ADDRESS =
  "Bai Bikom, Fiango, Kumba, Meme Division, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 77 77 78 84";
export const BUSINESS_PHONE_WHATSAPP = "237677777884";
export const SAMPLE_REFERENCE_CODE = "PFG-2026-3801";

export type CatalogCategoryId =
  | "essential"
  | "mother-child"
  | "malaria-first-aid"
  | "chronic-care";

export interface CatalogCategory {
  id: CatalogCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface PharmacyItem {
  id: string;
  category: CatalogCategoryId;
  name: string;
  subtitle: string;
  description: string;
  priceXaf: number;
  unit: string;
  requiresRx?: boolean;
  badge?: string;
}

export interface ConsultationService {
  id: string;
  name: string;
  duration: string;
  priceXaf: number;
  description: string;
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "essential",
    label: "Essential Medicines & Refills",
    shortLabel: "Essential Medicines",
    description:
      "Verified everyday pain relief, antibiotics (with valid prescription), digestive care, and allergy treatments.",
  },
  {
    id: "mother-child",
    label: "Mother & Child Care",
    shortLabel: "Mother & Child",
    description:
      "Prenatal vitamins, gentle pediatric syrups, infant hydration kits, and family wellness essentials.",
  },
  {
    id: "malaria-first-aid",
    label: "Malaria & First Aid Kits",
    shortLabel: "Malaria & First Aid",
    description:
      "WHO-recommended ACT antimalarials, rapid diagnostic tests, sterile wound dressings, and home emergency boxes.",
  },
  {
    id: "chronic-care",
    label: "Chronic Care & Blood Pressure Checks",
    shortLabel: "Chronic Care & BP",
    description:
      "Walk-in blood pressure and glucose screening, monthly hypertension and diabetes refills, and home monitors.",
  },
];

export const PHARMACY_ITEMS: PharmacyItem[] = [
  // Essential Medicines & Refills
  {
    id: "ess-paracetamol-500",
    category: "essential",
    name: "Paracetamol 500mg Tablets",
    subtitle: "Box of 20 · Fever & Pain Relief",
    description:
      "Fast-acting, gentle analgesic and antipyretic suitable for headaches, body aches, and mild fever.",
    priceXaf: 1000,
    unit: "box",
    badge: "Everyday Essential",
  },
  {
    id: "ess-amoxicillin-500",
    category: "essential",
    name: "Amoxicillin 500mg Capsules",
    subtitle: "Full 7-Day Course · Prescription Required",
    description:
      "Licensed broad-spectrum antibiotic dispensed strictly upon verification of a clinician's prescription.",
    priceXaf: 3500,
    unit: "course",
    requiresRx: true,
    badge: "Rx Verified",
  },
  {
    id: "ess-omeprazole-20",
    category: "essential",
    name: "Omeprazole 20mg Gastro-Capsules",
    subtitle: "Pack of 14 · Acid & Ulcer Relief",
    description:
      "Once-daily proton pump inhibitor for heartburn, acid reflux, and gastric protection.",
    priceXaf: 2500,
    unit: "pack",
  },
  {
    id: "ess-ors-pack",
    category: "essential",
    name: "Oral Rehydration Salts (ORS)",
    subtitle: "Bundle of 5 Sachets · WHO Formula",
    description:
      "Balanced electrolyte sachets for rapid rehydration during heat exhaustion or stomach upset.",
    priceXaf: 1500,
    unit: "bundle",
  },
  {
    id: "ess-cetirizine-10",
    category: "essential",
    name: "Cetirizine 10mg Antihistamine",
    subtitle: "Pack of 10 · Non-Drowsy Relief",
    description:
      "24-hour relief from seasonal sneezing, itchy eyes, and skin allergy flare-ups.",
    priceXaf: 2000,
    unit: "pack",
  },
  {
    id: "ess-ibuprofen-400",
    category: "essential",
    name: "Ibuprofen 400mg Coated Tablets",
    subtitle: "Box of 20 · Anti-Inflammatory",
    description:
      "Targeted relief for joint stiffness, muscle strains, dental pain, and menstrual cramps.",
    priceXaf: 1800,
    unit: "box",
  },

  // Mother & Child Care
  {
    id: "mc-prenatal-iron",
    category: "mother-child",
    name: "Prenatal Iron + Folic Acid Pack",
    subtitle: "30-Day Supply · Maternal Support",
    description:
      "Gentle iron and folate supplement formulated to support healthy pregnancy and maternal energy.",
    priceXaf: 3500,
    unit: "pack",
    badge: "Maternal Care",
  },
  {
    id: "mc-pediatric-paracetamol",
    category: "mother-child",
    name: "Pediatric Paracetamol Syrup",
    subtitle: "100ml Bottle · Dosing Syringe Included",
    description:
      "Pleasant-tasting fever and teething relief syrup with pharmacist-guided weight-based dosing.",
    priceXaf: 2200,
    unit: "bottle",
  },
  {
    id: "mc-zinc-ors-kit",
    category: "mother-child",
    name: "Child Zinc & ORS Recovery Kit",
    subtitle: "10-Day Zinc + 4 ORS Sachets",
    description:
      "Recommended pediatric hydration and zinc therapy pack for faster recovery from childhood diarrhea.",
    priceXaf: 2500,
    unit: "kit",
    badge: "Pharmacist Pick",
  },
  {
    id: "mc-baby-barrier-cream",
    category: "mother-child",
    name: "Soothing Zinc Baby Barrier Cream",
    subtitle: "100g Tube · Fragrance-Free",
    description:
      "Protective zinc-oxide ointment to calm diaper rash and shield delicate infant skin.",
    priceXaf: 4000,
    unit: "tube",
  },
  {
    id: "mc-infant-multivitamin",
    category: "mother-child",
    name: "Infant Multivitamin Drops",
    subtitle: "30ml Dropper · Vitamins A, C & D",
    description:
      "Daily nutritional drops supporting immunity, bone development, and healthy appetite in toddlers.",
    priceXaf: 3800,
    unit: "bottle",
  },
  {
    id: "mc-digital-thermometer",
    category: "mother-child",
    name: "Precision Digital Thermometer",
    subtitle: "Fast 10-Second Readout · Flexible Tip",
    description:
      "Accurate fever monitoring for newborns, children, and adults with memory recall.",
    priceXaf: 6500,
    unit: "unit",
  },

  // Malaria & First Aid Kits
  {
    id: "mal-act-adult",
    category: "malaria-first-aid",
    name: "Artemether-Lumefantrine (ACT) Adult",
    subtitle: "24-Tablet Complete 3-Day Course",
    description:
      "WHO-prequalified first-line antimalarial therapy with clear morning/evening dosing counseling.",
    priceXaf: 3000,
    unit: "course",
    requiresRx: true,
    badge: "WHO Standard",
  },
  {
    id: "mal-rdt-test",
    category: "malaria-first-aid",
    name: "Malaria Rapid Diagnostic Test (RDT)",
    subtitle: "In-Pharmacy Test · 15-Minute Result",
    description:
      "Quick finger-prick screening performed cleanly at our Bai Bikom counter before starting treatment.",
    priceXaf: 1500,
    unit: "test",
    badge: "15-Min Result",
  },
  {
    id: "mal-repellent-lotion",
    category: "malaria-first-aid",
    name: "Long-Lasting Mosquito Repellent",
    subtitle: "120ml Family Lotion · Up to 8 Hours",
    description:
      "Non-greasy skin protection against night-biting mosquitoes for home and travel.",
    priceXaf: 3500,
    unit: "bottle",
  },
  {
    id: "mal-family-first-aid",
    category: "malaria-first-aid",
    name: "Family Home First Aid Box",
    subtitle: "18-Piece Complete Emergency Kit",
    description:
      "Includes antiseptic solution, sterile gauze, crepe bandage, plasters, medical tape, scissors, and gloves.",
    priceXaf: 12500,
    unit: "kit",
    badge: "Home Ready",
  },
  {
    id: "mal-antiseptic-pack",
    category: "malaria-first-aid",
    name: "Antiseptic Wound Care Pack",
    subtitle: "Povidone-Iodine + Sterile Swabs + Tape",
    description:
      "Essential wound cleansing and dressing kit for minor cuts, scrapes, and schoolyard injuries.",
    priceXaf: 4500,
    unit: "pack",
  },
  {
    id: "mal-burn-gel-kit",
    category: "malaria-first-aid",
    name: "Cooling Burn Gel & Dressings",
    subtitle: "50ml Hydrogel + Non-Stick Pads",
    description:
      "Immediate soothing relief for kitchen scalds and minor thermal burns to protect healing skin.",
    priceXaf: 3800,
    unit: "kit",
  },

  // Chronic Care & Blood Pressure Checks
  {
    id: "chr-bp-check",
    category: "chronic-care",
    name: "Walk-In Blood Pressure Check & Log",
    subtitle: "Digital Cuff · Recorded Health Card",
    description:
      "Accurate seated blood pressure reading with pharmacist interpretation and personal tracking card.",
    priceXaf: 500,
    unit: "check",
    badge: "Walk-In Ready",
  },
  {
    id: "chr-glucose-test",
    category: "chronic-care",
    name: "Blood Glucose Screening",
    subtitle: "Fasting or Random · Instant Reading",
    description:
      "Quick capillary blood sugar check to monitor diabetes control or screen for elevated glucose.",
    priceXaf: 1500,
    unit: "test",
  },
  {
    id: "chr-hypertension-refill",
    category: "chronic-care",
    name: "Hypertension 30-Day Refill Pack",
    subtitle: "Prescription Verified · Monthly Pack",
    description:
      "Pre-packed monthly blood pressure maintenance refill prepared ahead of your arrival in Fiango.",
    priceXaf: 7500,
    unit: "refill",
    requiresRx: true,
    badge: "Monthly Refill",
  },
  {
    id: "chr-diabetes-refill",
    category: "chronic-care",
    name: "Diabetes 30-Day Oral Refill Pack",
    subtitle: "Prescription Verified · Monthly Pack",
    description:
      "Authentic monthly oral glycemic control medication with adherence check and refill reminder.",
    priceXaf: 8500,
    unit: "refill",
    requiresRx: true,
  },
  {
    id: "chr-bp-monitor",
    category: "chronic-care",
    name: "Home Upper-Arm BP Monitor",
    subtitle: "Automatic Cuff · 2-User Memory",
    description:
      "Clinically validated digital blood pressure monitor with setup demonstration at pickup.",
    priceXaf: 28000,
    unit: "device",
    badge: "Warranty Included",
  },
  {
    id: "chr-med-review",
    category: "chronic-care",
    name: "Pharmacist Medication Review",
    subtitle: "15-Min Private Desk Consultation",
    description:
      "Review multiple prescriptions, check for drug interactions, and organize a simple daily dosing schedule.",
    priceXaf: 2000,
    unit: "session",
  },
];

export const CONSULTATION_SERVICES: ConsultationService[] = [
  {
    id: "consult-bp-hypertension",
    name: "Blood Pressure Check & Hypertension Counseling",
    duration: "15 mins",
    priceXaf: 500,
    description:
      "Seated blood pressure measurement, health log update, and lifestyle or refill guidance.",
  },
  {
    id: "consult-glucose-screening",
    name: "Blood Glucose Screening & Diabetes Care",
    duration: "15 mins",
    priceXaf: 1500,
    description:
      "Capillary blood sugar reading with dietary, testing, and medication timing advice.",
  },
  {
    id: "consult-malaria-rdt",
    name: "Malaria Rapid Test (RDT) & Treatment Advice",
    duration: "20 mins",
    priceXaf: 1500,
    description:
      "Clean rapid diagnostic test with pharmacist guidance on appropriate next steps.",
  },
  {
    id: "consult-mother-child",
    name: "Mother & Child Dosing & Wellness Advice",
    duration: "15 mins",
    priceXaf: 1000,
    description:
      "Weight-based pediatric dosing verification, prenatal vitamin guidance, and fever care.",
  },
  {
    id: "consult-chronic-review",
    name: "Full Chronic Medication & Interaction Review",
    duration: "20 mins",
    priceXaf: 2000,
    description:
      "Comprehensive check of all current prescriptions to prevent side effects and missed doses.",
  },
];

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-US").format(Math.round(amount))} XAF`;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `PFG-2026-${digits}`;
}

export function getCatalogItemById(id: string): PharmacyItem | undefined {
  return PHARMACY_ITEMS.find((item) => item.id === id);
}

export function getConsultationById(id: string): ConsultationService | undefined {
  return CONSULTATION_SERVICES.find((svc) => svc.id === id);
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_WHATSAPP}?text=${encodeURIComponent(message)}`;
}
