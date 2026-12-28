export const BUSINESS_NAME = "Kumba City Pharmacy";
export const BUSINESS_SLUG = "kumba-city-pharmacy";
export const BUSINESS_PHONE = "+237 2 33 35 45 82";
export const BUSINESS_PHONE_DIGITS = "237233354582";
export const BUSINESS_LOCATION =
  "Near HTTTC Baduma, Kumba, Meme Division, South West Region, Cameroon";
export const SAMPLE_TRACKING_CODE = "KCP-2026-4801";

export type CatalogCategoryId =
  | "prescription-refills"
  | "campus-kits"
  | "maternal-pediatric"
  | "chronic-screening";

export interface CatalogItem {
  id: string;
  category: CatalogCategoryId;
  name: string;
  subtitle: string;
  description: string;
  priceXaf: number;
  badge: "Rx Required" | "OTC Ready" | "Campus Pack" | "In-Pharmacy";
  availability: string;
  bookingKind: "prescription" | "consultation";
}

export interface CatalogCategory {
  id: CatalogCategoryId;
  label: string;
  shortLabel: string;
  eyebrow: string;
  description: string;
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "prescription-refills",
    label: "Prescription Refills",
    shortLabel: "Prescriptions",
    eyebrow: "Licensed Dispensing",
    description:
      "Genuine Ministry-approved prescription medicines dispensed with dosage review, interaction checks, and clear written instructions.",
  },
  {
    id: "campus-kits",
    label: "Student & Campus Health Kits",
    shortLabel: "Campus Kits",
    eyebrow: "HTTTC Baduma Ready",
    description:
      "Practical, budget-friendly health packs curated for HTTTC Baduma students, lecturers, and hostel residents in Kumba.",
  },
  {
    id: "maternal-pediatric",
    label: "Maternal & Pediatric Care",
    shortLabel: "Maternal & Child",
    eyebrow: "Family & Infant Care",
    description:
      "Gentle, pharmacist-verified essentials for expectant mothers, newborns, and growing children across Meme Division.",
  },
  {
    id: "chronic-screening",
    label: "Chronic Care & Screening",
    shortLabel: "Chronic & Screening",
    eyebrow: "Preventive Health",
    description:
      "Walk-in vitals checks, rapid diagnostic screening, and reliable home monitoring devices with private pharmacist counseling.",
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // Prescription Refills
  {
    id: "rx-hypertension-30d",
    category: "prescription-refills",
    name: "Hypertension 30-Day Refill Pack",
    subtitle: "Amlodipine / Losartan / Lisinopril (per Rx)",
    description:
      "Monthly blood pressure prescription refill with complimentary BP check at pickup and adherence reminder card.",
    priceXaf: 6500,
    badge: "Rx Required",
    availability: "Same-day pickup",
    bookingKind: "prescription",
  },
  {
    id: "rx-malaria-act-course",
    category: "prescription-refills",
    name: "Adult Malaria ACT Treatment Course",
    subtitle: "Artemether-Lumefantrine 80/480mg (6-dose)",
    description:
      "Verified batch antimalarial course dispensed after clinical review or rapid test confirmation, with fever-care guidance.",
    priceXaf: 3500,
    badge: "Rx Required",
    availability: "In stock",
    bookingKind: "prescription",
  },
  {
    id: "rx-diabetes-monthly",
    category: "prescription-refills",
    name: "Type-2 Diabetes Monthly Refill",
    subtitle: "Metformin / Gliclazide (per clinician Rx)",
    description:
      "30-day oral glycemic therapy pack with pharmacist review of meal timing and hypoglycemia warning signs.",
    priceXaf: 7500,
    badge: "Rx Required",
    availability: "Same-day pickup",
    bookingKind: "prescription",
  },
  {
    id: "rx-asthma-inhaler",
    category: "prescription-refills",
    name: "Salbutamol Relief Inhaler (100 mcg)",
    subtitle: "200 metered doses · Cold-chain & batch verified",
    description:
      "Genuine bronchodilator inhaler with spacer technique demonstration by our dispensing pharmacist.",
    priceXaf: 4800,
    badge: "Rx Required",
    availability: "In stock",
    bookingKind: "prescription",
  },

  // Student & Campus Health Kits
  {
    id: "kit-campus-first-aid",
    category: "campus-kits",
    name: "HTTTC Campus First-Aid Box",
    subtitle: "18-piece sterile dressing, antiseptic & pain relief",
    description:
      "Compact hostel-ready kit with povidone-iodine, sterile gauze, adhesive bandages, paracetamol, and burn soothing gel.",
    priceXaf: 8500,
    badge: "Campus Pack",
    availability: "Ready for pickup",
    bookingKind: "prescription",
  },
  {
    id: "kit-hostel-malaria-defense",
    category: "campus-kits",
    name: "Hostel Malaria Prevention Pack",
    subtitle: "DEET repellent spray + digital thermometer + ORS",
    description:
      "Essential rainy-season protection for students living around Baduma and Kumba Town, paired with fever monitoring tools.",
    priceXaf: 6000,
    badge: "Campus Pack",
    availability: "Ready for pickup",
    bookingKind: "prescription",
  },
  {
    id: "kit-exam-wellness",
    category: "campus-kits",
    name: "Exam-Season Hydration & Immunity Pack",
    subtitle: "Vitamin C + B-Complex + Electrolyte sachets",
    description:
      "Supports focus, hydration, and recovery during late-night study sessions and practicals without harsh stimulants.",
    priceXaf: 4500,
    badge: "OTC Ready",
    availability: "In stock",
    bookingKind: "prescription",
  },
  {
    id: "kit-eye-screen-relief",
    category: "campus-kits",
    name: "Dry-Eye & Study Fatigue Care",
    subtitle: "Lubricating eye drops + tension relief balm",
    description:
      "Preservative-gentle artificial tears and soothing menthol balm for long hours reading or working on laptops.",
    priceXaf: 3800,
    badge: "OTC Ready",
    availability: "In stock",
    bookingKind: "prescription",
  },

  // Maternal & Pediatric Care
  {
    id: "mat-prenatal-bundle",
    category: "maternal-pediatric",
    name: "Prenatal Iron & Folic Acid Bundle",
    subtitle: "30-day gentle iron + folic acid + calcium",
    description:
      "Formulated to support healthy maternal hemoglobin and fetal development with pharmacist dosing guidance.",
    priceXaf: 5500,
    badge: "OTC Ready",
    availability: "In stock",
    bookingKind: "prescription",
  },
  {
    id: "ped-ors-zinc-pack",
    category: "maternal-pediatric",
    name: "Pediatric ORS & Zinc Recovery Kit",
    subtitle: "6 low-osmolarity ORS sachets + Zinc 20mg tablets",
    description:
      "WHO-recommended childhood rehydration essentials with clear age-based mixing and dosing instructions.",
    priceXaf: 2500,
    badge: "OTC Ready",
    availability: "In stock",
    bookingKind: "prescription",
  },
  {
    id: "ped-fever-thermometer",
    category: "maternal-pediatric",
    name: "Infant Fever & Teething Care Pack",
    subtitle: "Digital flexible thermometer + pediatric syrup",
    description:
      "Accurate 10-second thermometer paired with weight-dosed pediatric paracetamol suspension and dosing syringe.",
    priceXaf: 5200,
    badge: "OTC Ready",
    availability: "In stock",
    bookingKind: "prescription",
  },
  {
    id: "mat-postnatal-essentials",
    category: "maternal-pediatric",
    name: "Postnatal Recovery & Baby Care Pack",
    subtitle: "Maternity pads, gentle wash, zinc barrier cream",
    description:
      "Thoughtfully assembled hospital-bag and home-recovery kit for new mothers and delicate newborn skin.",
    priceXaf: 11500,
    badge: "OTC Ready",
    availability: "Ready for pickup",
    bookingKind: "prescription",
  },

  // Chronic Care & Screening
  {
    id: "scr-bp-glucose-check",
    category: "chronic-screening",
    name: "Blood Pressure & Fasting Glucose Check",
    subtitle: "15-minute private pharmacist screening",
    description:
      "Validated upper-arm BP measurement plus capillary blood glucose reading with a printed tracking slip.",
    priceXaf: 2000,
    badge: "In-Pharmacy",
    availability: "Walk-in or booked",
    bookingKind: "consultation",
  },
  {
    id: "scr-malaria-rdt",
    category: "chronic-screening",
    name: "Malaria Rapid Diagnostic Test (RDT)",
    subtitle: "Finger-prick screening · Results in 15 mins",
    description:
      "Quick, hygienic P. falciparum rapid screening performed by trained staff to avoid unnecessary medication.",
    priceXaf: 2500,
    badge: "In-Pharmacy",
    availability: "Daily 08:00 – 20:00",
    bookingKind: "consultation",
  },
  {
    id: "dev-digital-bp-monitor",
    category: "chronic-screening",
    name: "Home Upper-Arm Digital BP Monitor",
    subtitle: "Clinically calibrated + wide adult cuff",
    description:
      "Reliable home blood pressure monitor with memory recall; includes a free calibration walk-through before you leave.",
    priceXaf: 24500,
    badge: "OTC Ready",
    availability: "In stock",
    bookingKind: "prescription",
  },
  {
    id: "dev-glucometer-starter",
    category: "chronic-screening",
    name: "Blood Glucometer Starter Kit",
    subtitle: "Meter + lancing device + 25 test strips",
    description:
      "Complete home blood sugar monitoring kit with hands-on pharmacist demonstration for patients or family caregivers.",
    priceXaf: 18500,
    badge: "OTC Ready",
    availability: "In stock",
    bookingKind: "prescription",
  },
];

export const CONSULTATION_TOPICS = [
  {
    id: "bp-glucose-screening",
    label: "Blood Pressure & Blood Sugar Screening",
    priceXaf: 2000,
  },
  {
    id: "malaria-rdt-review",
    label: "Malaria RDT & Fever Assessment",
    priceXaf: 2500,
  },
  {
    id: "medication-review",
    label: "Private Prescription & Drug Interaction Review",
    priceXaf: 1500,
  },
  {
    id: "maternal-pediatric-counsel",
    label: "Maternal & Pediatric Dosing Guidance",
    priceXaf: 1500,
  },
  {
    id: "campus-first-aid-advice",
    label: "Student / Hostel Health Advice",
    priceXaf: 1000,
  },
] as const;

export function getCatalogItemById(id: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `KCP-2026-${digits}`;
}

export function buildPhoneHref(): string {
  return `tel:+${BUSINESS_PHONE_DIGITS}`;
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_DIGITS}?text=${encodeURIComponent(message)}`;
}
