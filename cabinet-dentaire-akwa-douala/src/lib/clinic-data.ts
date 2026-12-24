export type Language = "fr" | "en";
export type PatientType = "adult" | "child";
export type AppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type InquiryStatus = "new" | "read" | "replied" | "resolved" | "archived";

export const BUSINESS_SLUG = "cabinet-dentaire-akwa" as const;

export const CLINIC_INFO = {
  name: "Cabinet Dentaire d'Akwa",
  doctor: "Dr Tatiana Tayou",
  rating: "4.7",
  addressLine1: "62 Rue Boué de Lapeyrère / Rue Mermoz",
  addressLandmarkFr: "Derrière le Drugstore, Akwa, Douala, Cameroun",
  addressLandmarkEn: "Behind Drugstore, Akwa, Douala, Cameroon",
  addressFull: "62 Rue Boué de Lapeyrère / Rue Mermoz (derrière Drugstore), Akwa, Douala, Cameroun",
  whatsappNumber: "+237 6 98 45 18 58",
  whatsappRaw: "237698451858",
  whatsappUrl: "https://wa.me/237698451858",
  secondaryMobile: "+237 6 99 92 90 13",
  landline1: "+237 233 42 58 65",
  landline2: "+237 233 43 69 72",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=62+Rue+Boue+de+Lapeyrere+Akwa+Douala+Cameroon",
  demoPin: "2370",
  hours: {
    weekdays: "08:00 – 18:30",
    saturday: "09:00 – 13:00",
    sundayFr: "Fermé",
    sundayEn: "Closed",
  },
} as const;

export const CLINIC_TIME_SLOTS = [
  "08:30",
  "09:30",
  "10:30",
  "11:30",
  "14:00",
  "15:30",
  "17:00",
] as const;

export type ClinicTimeSlot = (typeof CLINIC_TIME_SLOTS)[number];

export interface DentalTreatment {
  id: string;
  /** Canonical French name stored in dental_appointments.treatment_name */
  name: string;
  nameEn: string;
  /** Server-authoritative indicative consultation/treatment fee in XAF */
  feeXaf: number;
  durationMin: number;
  category: "general" | "pediatric" | "hygiene" | "restorative" | "orthodontics" | "emergency";
  recommendedPatientType: PatientType;
  suggestUrgent?: boolean;
  badgeFr: string;
  badgeEn: string;
  descriptionFr: string;
  descriptionEn: string;
}

export const DENTAL_TREATMENTS: readonly DentalTreatment[] = [
  {
    id: "consultation-bilan",
    name: "Consultation Dentaire & Bilan Complet",
    nameEn: "Comprehensive Dental Consultation & Check-up",
    feeXaf: 15000,
    durationMin: 30,
    category: "general",
    recommendedPatientType: "adult",
    badgeFr: "Bilan Initial",
    badgeEn: "Initial Check-up",
    descriptionFr:
      "Diagnostic bucco-dentaire complet, écoute attentive de vos besoins et élaboration d'un plan de soins clair et personnalisé.",
    descriptionEn:
      "Thorough oral diagnostic exam, attentive listening, and a transparent, personalized treatment plan.",
  },
  {
    id: "dentisterie-pediatrique",
    name: "Dentisterie Pédiatrique Douce & Bilan Enfant",
    nameEn: "Gentle Pediatric Dentistry & Child Check-up",
    feeXaf: 15000,
    durationMin: 35,
    category: "pediatric",
    recommendedPatientType: "child",
    badgeFr: "Spécialité Enfants",
    badgeEn: "Pediatric Specialty",
    descriptionFr:
      "Approche ludique, pédagogique et rassurante spécialement pensée pour mettre les enfants en confiance dès la première visite.",
    descriptionEn:
      "Playful, reassuring, child-friendly pedagogical care designed to build lasting confidence from the very first visit.",
  },
  {
    id: "detartrage-polissage",
    name: "Détartrage Complet & Polissage Prophylactique",
    nameEn: "Full Scaling & Prophylactic Polishing",
    feeXaf: 25000,
    durationMin: 40,
    category: "hygiene",
    recommendedPatientType: "adult",
    badgeFr: "Prévention & Éclat",
    badgeEn: "Hygiene & Radiance",
    descriptionFr:
      "Élimination douce du tartre par ultrasons, prévention gingivale rigoureuse et polissage pour un sourire sain et lumineux.",
    descriptionEn:
      "Gentle ultrasonic tartar removal, gingival prevention, and prophylactic polishing for healthy gums and natural brightness.",
  },
  {
    id: "soins-conservateurs",
    name: "Soins Conservateurs & Traitement des Caries",
    nameEn: "Conservative Care & Cavity Restorations",
    feeXaf: 20000,
    durationMin: 45,
    category: "restorative",
    recommendedPatientType: "adult",
    badgeFr: "Soins Indolores",
    badgeEn: "Painless Restorations",
    descriptionFr:
      "Traitement précoce des caries et restaurations composites esthétiques indolores préservant la structure naturelle de la dent.",
    descriptionEn:
      "Early cavity treatment and painless, tooth-colored aesthetic composite restorations preserving natural tooth structure.",
  },
  {
    id: "bilan-orthodontique",
    name: "Bilan Orthodontique & Alignement (Enfant / Adulte)",
    nameEn: "Orthodontic Assessment & Alignment (Child / Adult)",
    feeXaf: 30000,
    durationMin: 45,
    category: "orthodontics",
    recommendedPatientType: "child",
    badgeFr: "Enfant & Adulte",
    badgeEn: "Child & Adult",
    descriptionFr:
      "Évaluation de la croissance dentaire et de l'occlusion pour guider un alignement harmonieux chez l'enfant, l'adolescent et l'adulte.",
    descriptionEn:
      "Growth and occlusion evaluation to plan harmonious dental alignment for children, teens, and adults.",
  },
  {
    id: "chirurgie-urgence",
    name: "Chirurgie Dentaire & Prise en Charge Urgence",
    nameEn: "Dental Surgery & Emergency Pain Relief",
    feeXaf: 25000,
    durationMin: 40,
    category: "emergency",
    recommendedPatientType: "adult",
    suggestUrgent: true,
    badgeFr: "Priorité Douleur",
    badgeEn: "Urgent Relief",
    descriptionFr:
      "Prise en charge rapide des douleurs aiguës, infections ou traumatismes, et extractions douces sous anesthésie locale maîtrisée.",
    descriptionEn:
      "Prompt care for acute toothaches, infections, or dental trauma, plus gentle extractions under refined local anesthesia.",
  },
] as const;

export const SAMPLE_BOOKING_CODES = [
  { code: "CDA-2026-1201", labelFr: "Pédiatrie", labelEn: "Pediatric" },
  { code: "CDA-2026-1202", labelFr: "Adulte", labelEn: "Adult" },
] as const;

export function findTreatmentByNameOrId(input: string): DentalTreatment | undefined {
  const normalized = input.trim().toLowerCase();
  return DENTAL_TREATMENTS.find(
    (t) =>
      t.name.toLowerCase() === normalized ||
      t.nameEn.toLowerCase() === normalized ||
      t.id.toLowerCase() === normalized
  );
}

export function formatXaf(amount: number, lang: Language = "fr"): string {
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${formatted} XAF`;
}

export function generateBookingCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CDA-2026-${randomDigits}`;
}

export function buildWhatsAppAppointmentLink(params: {
  bookingCode: string;
  patientName: string;
  patientType: PatientType;
  treatmentName: string;
  preferredDate: string;
  preferredTime: string;
  estimatedFeeXaf: number;
  isUrgent: boolean;
  lang: Language;
}): string {
  const {
    bookingCode,
    patientName,
    patientType,
    treatmentName,
    preferredDate,
    preferredTime,
    estimatedFeeXaf,
    isUrgent,
    lang,
  } = params;

  const text =
    lang === "fr"
      ? [
          `Bonjour Dr Tatiana Tayou / Secrétariat du Cabinet Dentaire d'Akwa,`,
          `Je souhaite confirmer ma demande de rendez-vous :`,
          `• Référence : ${bookingCode}`,
          `• Patient : ${patientName} (${patientType === "child" ? "Enfant / Pédiatrie" : "Adulte"})`,
          `• Soin : ${treatmentName}`,
          `• Date souhaitée : ${preferredDate} à ${preferredTime}`,
          `• Tarif indicatif : ${formatXaf(estimatedFeeXaf, "fr")}`,
          isUrgent ? `• PRIORITÉ : Urgence dentaire / Douleur aiguë` : null,
          `Merci pour votre retour.`,
        ]
          .filter(Boolean)
          .join("\n")
      : [
          `Hello Dr Tatiana Tayou / Cabinet Dentaire d'Akwa Reception,`,
          `I would like to confirm my dental appointment request:`,
          `• Reference: ${bookingCode}`,
          `• Patient: ${patientName} (${patientType === "child" ? "Child / Pediatric" : "Adult"})`,
          `• Treatment: ${treatmentName}`,
          `• Preferred slot: ${preferredDate} at ${preferredTime}`,
          `• Indicative fee: ${formatXaf(estimatedFeeXaf, "en")}`,
          isUrgent ? `• PRIORITY: Dental Emergency / Acute Toothache` : null,
          `Thank you.`,
        ]
          .filter(Boolean)
          .join("\n");

  return `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppQuickLink(lang: Language, urgent = false): string {
  const text =
    lang === "fr"
      ? urgent
        ? "Bonjour Cabinet Dentaire d'Akwa (Dr Tatiana Tayou), j'ai une urgence dentaire / douleur aiguë et souhaiterais être reçu(e) rapidement."
        : "Bonjour Cabinet Dentaire d'Akwa (Dr Tatiana Tayou), je souhaite prendre un rendez-vous ou obtenir un renseignement."
      : urgent
        ? "Hello Cabinet Dentaire d'Akwa (Dr Tatiana Tayou), I have an urgent dental issue / acute toothache and would like to be seen as soon as possible."
        : "Hello Cabinet Dentaire d'Akwa (Dr Tatiana Tayou), I would like to book an appointment or ask a question.";

  return `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

export interface AppointmentRecord {
  id?: string;
  booking_code: string;
  patient_name: string;
  patient_phone: string;
  patient_email?: string | null;
  patient_type: PatientType;
  treatment_name: string;
  estimated_fee_xaf: number;
  preferred_date: string;
  preferred_time: string;
  is_urgent: boolean;
  preferred_language?: Language | string | null;
  notes?: string | null;
  status: AppointmentStatus;
  created_at?: string | null;
}

export interface InquiryRecord {
  id: string;
  business_slug?: string;
  sender_name: string;
  sender_phone: string;
  sender_email?: string | null;
  subject: string;
  message: string;
  status: InquiryStatus | string;
  created_at?: string | null;
}
