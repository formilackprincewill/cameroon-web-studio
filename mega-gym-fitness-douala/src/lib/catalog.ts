export type Lang = "fr" | "en";

export type BillingCycle =
  | "single_pass"
  | "monthly"
  | "quarterly"
  | "semi_annual"
  | "annual";

export type RecurringCycle = "monthly" | "quarterly" | "semi_annual" | "annual";

export type EnrollmentStatus =
  | "pending"
  | "confirmed"
  | "active"
  | "completed"
  | "cancelled";

export type InquiryStatus = "new" | "read" | "replied" | "archived";

export const BUSINESS_SLUG = "mega-gym-fitness" as const;

export const CLUB_PROFILE = {
  name: "Mega Gym Fitness",
  rating: "4.6",
  areaSqm: "440+",
  floorsFr: "1er – 3e Étage",
  floorsEn: "1st – 3rd Floor",
  founder: "Clauvis Kontcheu Mofang",
  founderCredentialFr: "Entrepreneur & Diplômé ESSEC Douala",
  founderCredentialEn: "Entrepreneur & ESSEC Douala Alumnus",
  addressFr:
    "1er–3e Étage, B'ssadi Galleries (Face Hôpital de District de Bonamoussadi), Bonamoussadi, Douala 5e, Cameroun",
  addressEn:
    "1st–3rd Floor, B'ssadi Galleries (Opposite Bonamoussadi District Hospital), Bonamoussadi, Douala 5th, Cameroon",
  shortLocation: "B'ssadi Galleries, Bonamoussadi · Douala 5e",
  phoneDisplay: "+237 6 91 30 00 00",
  phoneHref: "tel:+237691300000",
  whatsappNumber: "237691300000",
  whatsappUrl: "https://wa.me/237691300000",
  hours: [
    {
      daysFr: "Lundi – Vendredi",
      daysEn: "Monday – Friday",
      time: "05:30 – 22:30",
    },
    {
      daysFr: "Samedi",
      daysEn: "Saturday",
      time: "05:30 – 20:00",
    },
    {
      daysFr: "Dimanche",
      daysEn: "Sunday",
      time: "05:30 – 18:00",
    },
  ],
} as const;

export const PLAN_TIERS = {
  STANDARD: "Mega Gym Fitness Standard (Technogym & Cours Collectifs)",
  PLUS: "Mega Gym Fitness Plus (Technogym + 2 Hammams Illimités)",
  DISCOVERY_PASS: "Pass Découverte Technogym (1 Journée + Cours)",
  HAMMAM_SESSION: "Séance Hammam Marocain & Huiles Essentielles",
} as const;

export type PlanTier = (typeof PLAN_TIERS)[keyof typeof PLAN_TIERS];

export const VALID_PLAN_TIERS: readonly [PlanTier, ...PlanTier[]] = [
  PLAN_TIERS.STANDARD,
  PLAN_TIERS.PLUS,
  PLAN_TIERS.DISCOVERY_PASS,
  PLAN_TIERS.HAMMAM_SESSION,
];

export interface RecurringPlanRate {
  totalXaf: number;
  monthlyEquivalentXaf: number;
  savingsXaf: number;
  months: number;
}

export interface MembershipPlanDef {
  id: "standard" | "plus";
  planTier: PlanTier;
  badgeFr: string;
  badgeEn: string;
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
  featured: boolean;
  rates: Record<RecurringCycle, RecurringPlanRate>;
  featuresFr: string[];
  featuresEn: string[];
}

export interface SinglePassDef {
  id: "discovery" | "hammam";
  planTier: PlanTier;
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
  priceXaf: number;
  durationFr: string;
  durationEn: string;
  featuresFr: string[];
  featuresEn: string[];
}

export const MEMBERSHIP_PLANS: MembershipPlanDef[] = [
  {
    id: "standard",
    planTier: PLAN_TIERS.STANDARD,
    badgeFr: "PERFORMANCE CLUB",
    badgeEn: "CLUB PERFORMANCE",
    titleFr: "Mega Gym Fitness Standard",
    titleEn: "Mega Gym Fitness Standard",
    subtitleFr: "Technogym & Cours Collectifs",
    subtitleEn: "Technogym & Group Classes",
    featured: false,
    rates: {
      monthly: {
        totalXaf: 45000,
        monthlyEquivalentXaf: 45000,
        savingsXaf: 0,
        months: 1,
      },
      quarterly: {
        totalXaf: 120000,
        monthlyEquivalentXaf: 40000,
        savingsXaf: 15000,
        months: 3,
      },
      semi_annual: {
        totalXaf: 210000,
        monthlyEquivalentXaf: 35000,
        savingsXaf: 60000,
        months: 6,
      },
      annual: {
        totalXaf: 360000,
        monthlyEquivalentXaf: 30000,
        savingsXaf: 180000,
        months: 12,
      },
    },
    featuresFr: [
      "Accès illimité aux 440+ m² d'équipements Technogym",
      "Plateaux Cardio, Musculation guidée & Poids libres",
      "Accès inclus aux cours collectifs & Zone Boxe",
      "Encadrement par nos coachs diplômés (05h30 – 22h30)",
      "Bilan de forme & orientation diététique initiale",
    ],
    featuresEn: [
      "Unlimited access to 440+ m² of Technogym equipment",
      "Cardio, guided strength & free-weight training decks",
      "Included group fitness classes & Boxing zone access",
      "Floor guidance from certified coaches (05:30 – 22:30)",
      "Initial fitness assessment & nutrition orientation",
    ],
  },
  {
    id: "plus",
    planTier: PLAN_TIERS.PLUS,
    badgeFr: "SIGNATURE · LE PLUS CHOISI",
    badgeEn: "SIGNATURE · MOST POPULAR",
    titleFr: "Mega Gym Fitness Plus",
    titleEn: "Mega Gym Fitness Plus",
    subtitleFr: "Technogym + 2 Hammams Illimités",
    subtitleEn: "Technogym + 2 Unlimited Hammams",
    featured: true,
    rates: {
      monthly: {
        totalXaf: 100000,
        monthlyEquivalentXaf: 100000,
        savingsXaf: 0,
        months: 1,
      },
      quarterly: {
        totalXaf: 270000,
        monthlyEquivalentXaf: 90000,
        savingsXaf: 30000,
        months: 3,
      },
      semi_annual: {
        totalXaf: 480000,
        monthlyEquivalentXaf: 80000,
        savingsXaf: 120000,
        months: 6,
      },
      annual: {
        totalXaf: 840000,
        monthlyEquivalentXaf: 70000,
        savingsXaf: 360000,
        months: 12,
      },
    },
    featuresFr: [
      "Tout ce qui est inclus dans l'abonnement Standard",
      "Accès illimité aux 2 Hammams Marocains & vapeurs aromatiques",
      "Rituels aux huiles essentielles naturelles (eucalyptus, argan)",
      "Suivi nutritionnel & diététique personnalisé",
      "Accès prioritaire aux sessions Boxe & Coaching ciblé",
    ],
    featuresEn: [
      "Everything included in the Standard membership",
      "Unlimited access to both Moroccan Hammams & aromatic steam",
      "Natural essential oil recovery rituals (eucalyptus, argan)",
      "Personalized nutrition & dietetics follow-up",
      "Priority access to Boxing & targeted coaching sessions",
    ],
  },
];

export const SINGLE_PASSES: SinglePassDef[] = [
  {
    id: "discovery",
    planTier: PLAN_TIERS.DISCOVERY_PASS,
    titleFr: "Pass Découverte Technogym",
    titleEn: "Technogym Discovery Day Pass",
    subtitleFr: "1 Journée Complète + Cours Collectifs",
    subtitleEn: "1 Full Day + Group Classes",
    priceXaf: 10000,
    durationFr: "Pass 1 journée",
    durationEn: "1-day pass",
    featuresFr: [
      "Accès complet aux plateaux Technogym toute la journée",
      "1 cours collectif ou séance Zone Boxe au choix",
      "Visite guidée des 3 niveaux à B'ssadi Galleries",
    ],
    featuresEn: [
      "Full-day access to all Technogym training floors",
      "1 group class or Boxing zone session of your choice",
      "Guided tour of all 3 levels at B'ssadi Galleries",
    ],
  },
  {
    id: "hammam",
    planTier: PLAN_TIERS.HAMMAM_SESSION,
    titleFr: "Séance Hammam Marocain",
    titleEn: "Moroccan Hammam Ritual",
    subtitleFr: "Vapeur Chaude & Huiles Essentielles Naturelles",
    subtitleEn: "Thermal Steam & Natural Essential Oils",
    priceXaf: 15000,
    durationFr: "Séance unique",
    durationEn: "Single session",
    featuresFr: [
      "Accès privatisé ou accompagné dans l'un de nos 2 Hammams",
      "Diffusion d'huiles essentielles naturelles purifiantes",
      "Récupération musculaire profonde & détente absolue",
    ],
    featuresEn: [
      "Access to one of our 2 authentic Moroccan Hammams",
      "Purifying natural essential oil steam infusion",
      "Deep muscular recovery & restorative relaxation",
    ],
  },
];

/**
 * Server-authoritative XAF pricing lookup.
 * Returns null if the (planTier, billingCycle) pair is invalid.
 */
export function resolvePlanPriceXaf(
  planTier: string,
  billingCycle: BillingCycle
): number | null {
  if (
    planTier === PLAN_TIERS.DISCOVERY_PASS &&
    billingCycle === "single_pass"
  ) {
    return 10000;
  }
  if (
    planTier === PLAN_TIERS.HAMMAM_SESSION &&
    billingCycle === "single_pass"
  ) {
    return 15000;
  }

  const membership = MEMBERSHIP_PLANS.find((p) => p.planTier === planTier);
  if (!membership || billingCycle === "single_pass") {
    return null;
  }
  return membership.rates[billingCycle]?.totalXaf ?? null;
}

export function isSinglePassPlan(planTier: string): boolean {
  return (
    planTier === PLAN_TIERS.DISCOVERY_PASS ||
    planTier === PLAN_TIERS.HAMMAM_SESSION
  );
}

export function formatXaf(amount: number, lang: Lang = "fr"): string {
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${formatted} XAF`;
}

export interface FitnessGoalOption {
  value: string;
  labelFr: string;
  labelEn: string;
}

export const FITNESS_GOALS: FitnessGoalOption[] = [
  {
    value: "Perte de poids",
    labelFr: "Perte de poids & Sèche",
    labelEn: "Weight Loss & Toning",
  },
  {
    value: "Prise de masse",
    labelFr: "Prise de masse & Force",
    labelEn: "Muscle Gain & Strength",
  },
  {
    value: "Boxe & Cardio",
    labelFr: "Boxe & Cardio Performance",
    labelEn: "Boxing & Cardio Performance",
  },
  {
    value: "Remise en forme & Hammam",
    labelFr: "Remise en forme & Récupération Hammam",
    labelEn: "Wellness & Moroccan Hammam Recovery",
  },
  {
    value: "Coaching Personnel",
    labelFr: "Coaching Personnel & Diététique",
    labelEn: "Personal Coaching & Nutrition",
  },
];

export type ScheduleCategory =
  | "all"
  | "boxe"
  | "hiit"
  | "cardio"
  | "musculation"
  | "hammam";

export type DayKey = "all" | "lun" | "mar" | "mer" | "jeu" | "ven" | "sam" | "dim";

export interface ScheduleSession {
  id: string;
  day: Exclude<DayKey, "all">;
  time: string;
  durationMin: number;
  category: Exclude<ScheduleCategory, "all">;
  titleFr: string;
  titleEn: string;
  coach: string;
  zoneFr: string;
  zoneEn: string;
  intensityFr: string;
  intensityEn: string;
}

export const WEEKLY_SCHEDULE: ScheduleSession[] = [
  {
    id: "mon-0630",
    day: "lun",
    time: "06:30",
    durationMin: 45,
    category: "cardio",
    titleFr: "Technogym Sunrise Cardio Burn",
    titleEn: "Technogym Sunrise Cardio Burn",
    coach: "Coach Brice N.",
    zoneFr: "2e Étage · Plateau Cardio",
    zoneEn: "2nd Floor · Cardio Deck",
    intensityFr: "Élevée",
    intensityEn: "High",
  },
  {
    id: "mon-1830",
    day: "lun",
    time: "18:30",
    durationMin: 60,
    category: "boxe",
    titleFr: "Boxe Anglaise & Sac de Frappe",
    titleEn: "Boxing Technique & Heavy Bag",
    coach: "Coach Rodrigue K.",
    zoneFr: "3e Étage · Zone Boxe",
    zoneEn: "3rd Floor · Boxing Studio",
    intensityFr: "Intense",
    intensityEn: "Intense",
  },
  {
    id: "tue-0700",
    day: "mar",
    time: "07:00",
    durationMin: 50,
    category: "musculation",
    titleFr: "Musculation Coachée Full Body",
    titleEn: "Coached Full-Body Strength",
    coach: "Coach Mireille T.",
    zoneFr: "1er Étage · Force & Poids Libres",
    zoneEn: "1st Floor · Strength & Free Weights",
    intensityFr: "Modérée à Élevée",
    intensityEn: "Moderate–High",
  },
  {
    id: "tue-1900",
    day: "mar",
    time: "19:00",
    durationMin: 45,
    category: "hiit",
    titleFr: "HIIT Metabolic Burner",
    titleEn: "HIIT Metabolic Burner",
    coach: "Coach Brice N.",
    zoneFr: "2e Étage · Studio Collectif",
    zoneEn: "2nd Floor · Group Studio",
    intensityFr: "Intense",
    intensityEn: "Intense",
  },
  {
    id: "wed-0630",
    day: "mer",
    time: "06:30",
    durationMin: 60,
    category: "musculation",
    titleFr: "Sculpt & Renforcement Dos / Core",
    titleEn: "Sculpt & Back / Core Strength",
    coach: "Coach Mireille T.",
    zoneFr: "1er Étage · Plateau Technogym",
    zoneEn: "1st Floor · Technogym Deck",
    intensityFr: "Modérée",
    intensityEn: "Moderate",
  },
  {
    id: "wed-1830",
    day: "mer",
    time: "18:30",
    durationMin: 60,
    category: "boxe",
    titleFr: "Boxe Cardio & Footwork Combat",
    titleEn: "Cardio Boxing & Combat Footwork",
    coach: "Coach Rodrigue K.",
    zoneFr: "3e Étage · Zone Boxe",
    zoneEn: "3rd Floor · Boxing Studio",
    intensityFr: "Intense",
    intensityEn: "Intense",
  },
  {
    id: "wed-2000",
    day: "mer",
    time: "20:00",
    durationMin: 60,
    category: "hammam",
    titleFr: "Stretching Profond & Rituel Hammam Eucalyptus",
    titleEn: "Deep Stretching & Eucalyptus Hammam Ritual",
    coach: "Équipe Bien-Être",
    zoneFr: "3e Étage · 2 Hammams Marocains",
    zoneEn: "3rd Floor · 2 Moroccan Hammams",
    intensityFr: "Récupération",
    intensityEn: "Recovery",
  },
  {
    id: "thu-1230",
    day: "jeu",
    time: "12:30",
    durationMin: 45,
    category: "hiit",
    titleFr: "Express Executive HIIT 45'",
    titleEn: "Express Executive HIIT 45'",
    coach: "Coach Brice N.",
    zoneFr: "2e Étage · Studio Collectif",
    zoneEn: "2nd Floor · Group Studio",
    intensityFr: "Élevée",
    intensityEn: "High",
  },
  {
    id: "thu-1830",
    day: "jeu",
    time: "18:30",
    durationMin: 55,
    category: "cardio",
    titleFr: "Afro-Cardio Burn & Endurance",
    titleEn: "Afro-Cardio Burn & Endurance",
    coach: "Coach Mireille T.",
    zoneFr: "2e Étage · Studio Collectif",
    zoneEn: "2nd Floor · Group Studio",
    intensityFr: "Élevée",
    intensityEn: "High",
  },
  {
    id: "fri-0700",
    day: "ven",
    time: "07:00",
    durationMin: 60,
    category: "musculation",
    titleFr: "Hypertrophie & Poids Libres Coachés",
    titleEn: "Coached Hypertrophy & Free Weights",
    coach: "Coach Rodrigue K.",
    zoneFr: "1er Étage · Force & Racks",
    zoneEn: "1st Floor · Strength & Racks",
    intensityFr: "Élevée",
    intensityEn: "High",
  },
  {
    id: "fri-1900",
    day: "ven",
    time: "19:00",
    durationMin: 75,
    category: "hammam",
    titleFr: "Décompression Afterwork & Hammam Marocain",
    titleEn: "Afterwork Decompression & Moroccan Hammam",
    coach: "Équipe Bien-Être",
    zoneFr: "3e Étage · 2 Hammams Marocains",
    zoneEn: "3rd Floor · 2 Moroccan Hammams",
    intensityFr: "Récupération",
    intensityEn: "Recovery",
  },
  {
    id: "sat-0800",
    day: "sam",
    time: "08:00",
    durationMin: 60,
    category: "boxe",
    titleFr: "Saturday Boxing & Conditioning",
    titleEn: "Saturday Boxing & Conditioning",
    coach: "Coach Rodrigue K.",
    zoneFr: "3e Étage · Zone Boxe",
    zoneEn: "3rd Floor · Boxing Studio",
    intensityFr: "Intense",
    intensityEn: "Intense",
  },
  {
    id: "sat-1000",
    day: "sam",
    time: "10:00",
    durationMin: 50,
    category: "cardio",
    titleFr: "Weekend Sweat Cardio & Abdos",
    titleEn: "Weekend Sweat Cardio & Core",
    coach: "Coach Brice N.",
    zoneFr: "2e Étage · Studio Collectif",
    zoneEn: "2nd Floor · Group Studio",
    intensityFr: "Élevée",
    intensityEn: "High",
  },
  {
    id: "dim-0930",
    day: "dim",
    time: "09:30",
    durationMin: 75,
    category: "hammam",
    titleFr: "Mobilité Douce, Nutrition & Hammam Huiles Essentielles",
    titleEn: "Gentle Mobility, Nutrition & Essential Oils Hammam",
    coach: "Coach Mireille T. & Spa",
    zoneFr: "3e Étage · Espace Bien-Être & Hammams",
    zoneEn: "3rd Floor · Wellness & Hammams",
    intensityFr: "Récupération",
    intensityEn: "Recovery",
  },
];
