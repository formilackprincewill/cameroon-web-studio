export type Locale = "fr" | "en";

export interface TreatmentItem {
  id: string;
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  priceXaf: number;
  durationMin: number;
  badgeFr?: string;
  badgeEn?: string;
  category: "diagnostic" | "prophylaxis" | "aesthetic" | "surgery" | "prosthetics" | "emergency";
}

export const BUSINESS_INFO = {
  name: "Cabinet Dentaire Dr Myriam Masso",
  shortName: "Dr Myriam Masso",
  district: "Bonanjo, Douala",
  country: "Cameroun",
  whatsappDigits: "237697533761",
  whatsappDisplay: "+237 6 97 53 37 61",
  whatsappUrl: "https://wa.me/237697533761",
  landlineHref: "tel:+237233427806",
  landlineDisplay: "+237 233 42 78 06",
  email: "cdmasso@yahoo.fr",
  demoCode: "CDM-2026-2101",
  demoPin: "2370",
} as const;

export const TREATMENTS: readonly TreatmentItem[] = [
  {
    id: "consultation-bonanjo",
    titleFr: "Consultation Odonto-Stomatologie (Bonanjo)",
    titleEn: "Odonto-Stomatology Consultation (Bonanjo)",
    subtitleFr: "Bilan complet & plan de traitement personnalisé",
    subtitleEn: "Comprehensive clinical exam & tailored treatment plan",
    descriptionFr:
      "Examen bucco-dentaire approfondi, diagnostic clinique précis, évaluation parodontale et devis transparent établi avec le Dr Myriam Masso.",
    descriptionEn:
      "Thorough oral and dental examination, precise clinical diagnosis, periodontal check, and transparent treatment plan with Dr. Myriam Masso.",
    priceXaf: 15000,
    durationMin: 30,
    badgeFr: "Tarif Vérifié",
    badgeEn: "Verified Standard",
    category: "diagnostic",
  },
  {
    id: "detartrage-executive",
    titleFr: "Détartrage & Prophylaxie Executive",
    titleEn: "Executive Scaling & Prophylaxis",
    subtitleFr: "Ultrasons doux, polissage & éclat dentaire",
    subtitleEn: "Gentle ultrasonic scaling, polishing & enamel shine",
    descriptionFr:
      "Élimination minutieuse du tartre sus et sous-gingival par ultrasons, aéropolissage anti-taches et conseils d'hygiène sur mesure — idéal sur pause déjeuner.",
    descriptionEn:
      "Precision ultrasonic tartar removal, stain-lifting micro-polishing, and tailored preventive care — designed to fit seamlessly into a lunch break.",
    priceXaf: 25000,
    durationMin: 45,
    badgeFr: "Pause Déjeuner 12h–14h",
    badgeEn: "Lunch Slot 12h–14h",
    category: "prophylaxis",
  },
  {
    id: "soins-conservateurs",
    titleFr: "Soins Conservateurs & Esthétique Dentaire",
    titleEn: "Restorative & Aesthetic Dentistry",
    subtitleFr: "Composites haute esthétique & soins des caries",
    subtitleEn: "High-aesthetic composite restorations & caries care",
    descriptionFr:
      "Traitement indolore des lésions carieuses et restaurations en résine composite mimétique respectant la teinte naturelle et l'harmonie du sourire.",
    descriptionEn:
      "Gentle caries treatment and biomimetic composite restorations calibrated to your natural enamel shade and smile harmony.",
    priceXaf: 20000,
    durationMin: 45,
    category: "aesthetic",
  },
  {
    id: "chirurgie-extraction",
    titleFr: "Chirurgie Dentaire & Extraction Douce",
    titleEn: "Oral Surgery & Gentle Extraction",
    subtitleFr: "Protocole atraumatique & anesthésie locale maîtrisée",
    subtitleEn: "Atraumatic protocol & controlled local anesthesia",
    descriptionFr:
      "Extractions dentaires simples ou complexes réalisées dans un environnement stérile rigoureux avec suivi post-opératoire attentif et confort optimal.",
    descriptionEn:
      "Simple or complex extractions performed under strict sterilization protocols with attentive post-operative guidance and maximum comfort.",
    priceXaf: 30000,
    durationMin: 45,
    category: "surgery",
  },
  {
    id: "prothese-rehabilitation",
    titleFr: "Prothèse & Réhabilitation Orale",
    titleEn: "Prosthodontics & Oral Rehabilitation",
    subtitleFr: "Couronnes, bridges & restauration fonctionnelle",
    subtitleEn: "Crowns, bridges & functional smile rehabilitation",
    descriptionFr:
      "Étude prothétique sur mesure, empreintes de précision et réhabilitation esthétique et masticatoire durable pour restaurer votre confort au quotidien.",
    descriptionEn:
      "Bespoke prosthetic planning, precision impressions, and durable aesthetic and functional restoration tailored to your bite.",
    priceXaf: 35000,
    durationMin: 60,
    badgeFr: "Sur Mesure",
    badgeEn: "Bespoke Care",
    category: "prosthetics",
  },
  {
    id: "urgence-journee",
    titleFr: "Urgence Dentaire Journée (Cadres & Entreprises)",
    titleEn: "Same-Day Dental Emergency (Executives & Corporate)",
    subtitleFr: "Prise en charge prioritaire douleur & traumatisme",
    subtitleEn: "Priority relief for acute pain, swelling & trauma",
    descriptionFr:
      "Créneaux dédiés aux urgences douloureuses, pulpite, dent fracturée ou descellement pour les professionnels, diplomates et familles de Bonanjo.",
    descriptionEn:
      "Dedicated priority slots for acute toothache, chipped teeth, or detached restorations for Bonanjo executives, diplomats, and families.",
    priceXaf: 20000,
    durationMin: 30,
    badgeFr: "Prioritaire",
    badgeEn: "Priority Slot",
    category: "emergency",
  },
] as const;

export const TIME_SLOTS = [
  { value: "08:30", lunch: false },
  { value: "09:30", lunch: false },
  { value: "10:30", lunch: false },
  { value: "11:30", lunch: false },
  { value: "12:15", lunch: true },
  { value: "13:00", lunch: true },
  { value: "13:45", lunch: true },
  { value: "14:30", lunch: false },
  { value: "15:30", lunch: false },
  { value: "16:30", lunch: false },
] as const;

export function findTreatmentById(id: string): TreatmentItem | undefined {
  return TREATMENTS.find((t) => t.id === id);
}

export function findTreatmentByIdOrTitle(value: string): TreatmentItem | undefined {
  const normalized = value.trim().toLowerCase();
  return TREATMENTS.find(
    (t) =>
      t.id.toLowerCase() === normalized ||
      t.titleFr.toLowerCase() === normalized ||
      t.titleEn.toLowerCase() === normalized
  );
}

export function formatXaf(amount: number, locale: Locale = "fr"): string {
  const formatted = new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US").format(amount);
  return `${formatted} FCFA`;
}

export function generateBookingCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `CDM-2026-${num}`;
}

export function buildWhatsAppBookingUrl(params: {
  bookingCode: string;
  customerName: string;
  treatmentTitle: string;
  scheduledDate: string;
  scheduledTime: string;
  totalXaf: number;
  urgent?: boolean;
  locale: Locale;
}): string {
  const {
    bookingCode,
    customerName,
    treatmentTitle,
    scheduledDate,
    scheduledTime,
    totalXaf,
    urgent,
    locale,
  } = params;

  const message =
    locale === "fr"
      ? [
          `Bonjour Cabinet Dentaire Dr Myriam Masso (Bonanjo),`,
          `Je souhaite confirmer mon rendez-vous :`,
          `• Référence : ${bookingCode}`,
          `• Patient : ${customerName}`,
          `• Soin : ${treatmentTitle}`,
          `• Date & Heure : ${scheduledDate} à ${scheduledTime}`,
          `• Tarif indicatif : ${formatXaf(totalXaf, "fr")}`,
          urgent ? `• Mention : Urgence dentaire signalée` : null,
          `Merci par avance.`,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Hello Dr. Myriam Masso Dental Practice (Bonanjo),`,
          `I would like to confirm my appointment:`,
          `• Reference: ${bookingCode}`,
          `• Patient: ${customerName}`,
          `• Treatment: ${treatmentTitle}`,
          `• Date & Time: ${scheduledDate} at ${scheduledTime}`,
          `• Standard Fee: ${formatXaf(totalXaf, "en")}`,
          urgent ? `• Note: Marked as dental urgency` : null,
          `Thank you.`,
        ]
          .filter(Boolean)
          .join("\n");

  return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
