export const BUSINESS_SLUG = "polyclinique-maetur" as const;

export const CLINIC_INFO = {
  name: "Polyclinique du Rond-Point Maetur",
  shortName: "Polyclinique Maetur",
  locationFr: "Rond-Point Maetur (Place Saint-Élie), Bonamoussadi, Douala, Cameroun",
  locationEn: "Rond-Point Maetur (Place Saint-Élie), Bonamoussadi, Douala, Cameroon",
  district: "Bonamoussadi, Douala",
  whatsappDisplay: "+237 6 99 68 15 33",
  whatsappRaw: "237699681533",
  whatsappUrl: "https://wa.me/237699681533",
  altMobileDisplay: "+237 6 99 15 59 33",
  altMobileRaw: "+237699155933",
  landline1Display: "+237 233 47 37 16",
  landline1Raw: "+237233473716",
  landline2Display: "+237 233 02 84 84",
  landline2Raw: "+237233028484",
  email: "polycliniquedurondpoint@yahoo.fr",
  hoursFr: "Ouvert 24h/24 · 7j/7 (Urgences & Hospitalisation continue)",
  hoursEn: "Open 24/7 (Continuous Emergency & Inpatient Care)",
  demoPin: "2370",
  demoCodes: ["PRM-2026-1501", "PRM-2026-1502"] as const,
} as const;

export const INSURANCE_PARTNERS = [
  { name: "Activa", code: "ACTIVA" },
  { name: "Allianz", code: "ALLIANZ" },
  { name: "AXA", code: "AXA" },
  { name: "Chanas", code: "CHANAS" },
  { name: "Gras Savoye", code: "GRAS SAVOYE" },
  { name: "NSIA", code: "NSIA" },
  { name: "Saham", code: "SAHAM" },
  { name: "Zenithe", code: "ZENITHE" },
] as const;

export const INSURANCE_OPTIONS = [
  "Paiement Direct",
  "AXA",
  "Allianz",
  "Activa",
  "NSIA",
  "Chanas",
  "Gras Savoye",
  "Saham",
  "Zenithe",
] as const;

export type InsuranceOption = (typeof INSURANCE_OPTIONS)[number];

export interface ConsultationService {
  id:
    | "medecine-generale"
    | "cardiologie"
    | "gynecologie-maternite"
    | "pediatrie"
    | "specialites-chirurgie"
    | "imagerie-laboratoire"
    | "urgences-24-7";
  titleFr: string;
  titleEn: string;
  priceXaf: number;
  durationMin: number;
}

export const CONSULTATION_SERVICES: readonly ConsultationService[] = [
  {
    id: "medecine-generale",
    titleFr: "Médecine Générale & Bilan",
    titleEn: "General Medicine & Health Checkup",
    priceXaf: 10000,
    durationMin: 30,
  },
  {
    id: "cardiologie",
    titleFr: "Cardiologie & Bilan Cardiovasculaire",
    titleEn: "Cardiology & Cardiovascular Workup",
    priceXaf: 20000,
    durationMin: 40,
  },
  {
    id: "gynecologie-maternite",
    titleFr: "Gynécologie & Suivi Maternité",
    titleEn: "Gynecology & Maternity Care",
    priceXaf: 15000,
    durationMin: 35,
  },
  {
    id: "pediatrie",
    titleFr: "Pédiatrie",
    titleEn: "Pediatrics",
    priceXaf: 15000,
    durationMin: 30,
  },
  {
    id: "specialites-chirurgie",
    titleFr: "Chirurgie / ORL / Dermatologie / Rhumatologie / Pneumologie",
    titleEn: "Surgery / ENT / Dermatology / Rheumatology / Pulmonology",
    priceXaf: 20000,
    durationMin: 40,
  },
  {
    id: "imagerie-laboratoire",
    titleFr: "Imagerie (Échographie / Radio) & Laboratoire",
    titleEn: "Medical Imaging (Ultrasound / X-Ray) & Laboratory",
    priceXaf: 15000,
    durationMin: 30,
  },
  {
    id: "urgences-24-7",
    titleFr: "Urgences 24h/24",
    titleEn: "24/7 Emergency Care",
    priceXaf: 15000,
    durationMin: 20,
  },
] as const;

export type ConsultationServiceId = ConsultationService["id"];

export function getServiceById(id: string): ConsultationService | undefined {
  return CONSULTATION_SERVICES.find((s) => s.id === id);
}

export type DepartmentCategory = "urgent" | "primary" | "specialty" | "diagnostic";

export interface MedicalDepartment {
  id: string;
  nameFr: string;
  nameEn: string;
  descFr: string;
  descEn: string;
  availabilityFr: string;
  availabilityEn: string;
  category: DepartmentCategory;
  serviceId: ConsultationServiceId;
  defaultUrgent?: boolean;
  icon:
    | "siren"
    | "stethoscope"
    | "heart"
    | "scalpel"
    | "baby"
    | "child"
    | "wind"
    | "activity"
    | "sparkles"
    | "bone"
    | "ear"
    | "microscope";
}

export const MEDICAL_DEPARTMENTS: readonly MedicalDepartment[] = [
  {
    id: "urgences",
    nameFr: "Urgences 24/7",
    nameEn: "24/7 Emergency Department",
    descFr: "Accueil immédiat des urgences médicales, chirurgicales et traumatologiques avec équipe de garde permanente.",
    descEn: "Immediate triage and acute care for medical, surgical, and trauma emergencies with 24/7 on-call physicians.",
    availabilityFr: "24h/24 · 7j/7",
    availabilityEn: "24/7 Continuous",
    category: "urgent",
    serviceId: "urgences-24-7",
    defaultUrgent: true,
    icon: "siren",
  },
  {
    id: "medecine-generale",
    nameFr: "Médecine Générale",
    nameEn: "General Medicine",
    descFr: "Consultations adultes, bilans de santé complets, suivi des pathologies chroniques et médecine préventive.",
    descEn: "Comprehensive adult consultations, executive checkups, chronic disease management, and preventive care.",
    availabilityFr: "Tous les jours · 24h/24",
    availabilityEn: "Daily · 24/7",
    category: "primary",
    serviceId: "medecine-generale",
    icon: "stethoscope",
  },
  {
    id: "cardiologie",
    nameFr: "Cardiologie",
    nameEn: "Cardiology",
    descFr: "ECG, bilan cardiovasculaire, prise en charge de l'hypertension artérielle et suivi cardiaque spécialisé.",
    descEn: "ECG, cardiovascular evaluations, hypertension management, and specialized cardiac follow-up.",
    availabilityFr: "Sur RDV & Urgences",
    availabilityEn: "By Appointment & Urgent",
    category: "specialty",
    serviceId: "cardiologie",
    icon: "heart",
  },
  {
    id: "chirurgie",
    nameFr: "Chirurgie",
    nameEn: "Surgery",
    descFr: "Consultations chirurgicales, bloc opératoire moderne, chirurgie générale, viscérale et soins post-opératoires.",
    descEn: "Surgical consultations, modern operating theater, general and visceral procedures, and post-op recovery.",
    availabilityFr: "Bloc 24h/24 · RDV",
    availabilityEn: "24/7 OR · Appointments",
    category: "specialty",
    serviceId: "specialites-chirurgie",
    icon: "scalpel",
  },
  {
    id: "maternite-gynecologie",
    nameFr: "Maternité & Gynécologie",
    nameEn: "Maternity & Gynecology",
    descFr: "Suivi prénatal, accouchements sécurisés 24h/24, échographie obstétricale et consultations gynécologiques.",
    descEn: "Prenatal monitoring, 24/7 safe deliveries, obstetric ultrasound, and comprehensive gynecologic care.",
    availabilityFr: "Maternité 24h/24 · 7j/7",
    availabilityEn: "24/7 Maternity Suite",
    category: "primary",
    serviceId: "gynecologie-maternite",
    icon: "baby",
  },
  {
    id: "pediatrie",
    nameFr: "Pédiatrie",
    nameEn: "Pediatrics",
    descFr: "Suivi du nourrisson et de l'enfant, vaccinations, urgences pédiatriques et accompagnement nutritionnel.",
    descEn: "Infant and child wellness, immunization schedules, pediatric urgent care, and growth monitoring.",
    availabilityFr: "Lun – Dim & Gardes",
    availabilityEn: "Mon – Sun & On-Call",
    category: "primary",
    serviceId: "pediatrie",
    icon: "child",
  },
  {
    id: "pneumologie",
    nameFr: "Pneumologie",
    nameEn: "Pulmonology",
    descFr: "Diagnostic et traitement de l'asthme, infections respiratoires, allergies bronchiques et bilans pulmonaires.",
    descEn: "Diagnosis and care for asthma, respiratory infections, bronchial allergies, and pulmonary evaluations.",
    availabilityFr: "Sur Rendez-vous",
    availabilityEn: "By Appointment",
    category: "specialty",
    serviceId: "specialites-chirurgie",
    icon: "wind",
  },
  {
    id: "reanimation",
    nameFr: "Réanimation / Soins Intensifs",
    nameEn: "ICU / Intensive Care",
    descFr: "Unité de surveillance continue monitorée pour la stabilisation et la prise en charge des états critiques.",
    descEn: "Continuously monitored intensive care unit for critical stabilization and high-dependency recovery.",
    availabilityFr: "24h/24 · 7j/7",
    availabilityEn: "24/7 Monitored",
    category: "urgent",
    serviceId: "urgences-24-7",
    defaultUrgent: true,
    icon: "activity",
  },
  {
    id: "dermatologie",
    nameFr: "Dermatologie",
    nameEn: "Dermatology",
    descFr: "Prise en charge des affections cutanées aiguës et chroniques, dermatologie pédiatrique et vénérologie.",
    descEn: "Diagnosis and treatment of acute and chronic skin conditions, pediatric dermatology, and skin care.",
    availabilityFr: "Sur Rendez-vous",
    availabilityEn: "By Appointment",
    category: "specialty",
    serviceId: "specialites-chirurgie",
    icon: "sparkles",
  },
  {
    id: "rhumatologie",
    nameFr: "Rhumatologie",
    nameEn: "Rheumatology",
    descFr: "Douleurs articulaires, arthrose, lombalgies, maladies inflammatoires et prise en charge ostéo-articulaire.",
    descEn: "Joint pain, osteoarthritis, spinal disorders, inflammatory conditions, and musculoskeletal care.",
    availabilityFr: "Sur Rendez-vous",
    availabilityEn: "By Appointment",
    category: "specialty",
    serviceId: "specialites-chirurgie",
    icon: "bone",
  },
  {
    id: "orl",
    nameFr: "ORL",
    nameEn: "ENT (Otolaryngology)",
    descFr: "Pathologies des oreilles, du nez, des sinus et de la gorge chez l'adulte et l'enfant.",
    descEn: "Specialized care for ear, nose, sinus, and throat disorders for both adults and children.",
    availabilityFr: "Sur Rendez-vous",
    availabilityEn: "By Appointment",
    category: "specialty",
    serviceId: "specialites-chirurgie",
    icon: "ear",
  },
  {
    id: "imagerie-laboratoire",
    nameFr: "Imagerie Médicale & Laboratoire",
    nameEn: "Medical Imaging & Laboratory",
    descFr: "Échographie, radiologie médicale et laboratoire d'analyses biologiques complet avec résultats rapides 24h/24.",
    descEn: "Ultrasound, diagnostic X-ray imaging, and full clinical pathology laboratory with rapid 24/7 turnaround.",
    availabilityFr: "24h/24 · Résultats Rapides",
    availabilityEn: "24/7 · Rapid Results",
    category: "diagnostic",
    serviceId: "imagerie-laboratoire",
    icon: "microscope",
  },
] as const;

export const TIME_SLOTS = [
  "08:00",
  "09:30",
  "11:00",
  "14:00",
  "15:30",
  "17:00",
  "19:00",
  "Urgence 24/7",
] as const;

export function formatXaf(amount: number, lang: "fr" | "en" = "fr"): string {
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US").format(amount);
  return lang === "fr" ? `${formatted} XAF` : `${formatted} XAF`;
}

export function buildWhatsAppLink(message: string): string {
  return `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
