export const BUSINESS_SLUG = "st-pius-dental" as const;

export const CLINIC_INFO = {
  name: "St. Pius Dental Clinic",
  affiliation:
    "Affiliated with St. Pius International Community Reference Health Care Complex",
  shortAffiliation: "St. Pius Health Complex",
  locationBadge: "Mayor's Street, Molyko, Buea · St. Pius Health Complex",
  address: "Mayor's Street, Molyko (near St. Pius Hospital), Buea, South West Region, Cameroon",
  whatsappDisplay: "+237 6 72 52 66 86",
  whatsappUrl: "https://wa.me/237672526686",
  whatsappDigits: "237672526686",
  hospitalLineDisplay: "+237 6 75 45 55 99",
  hospitalLineHref: "tel:+237675455599",
  whatsappHref: "tel:+237672526686",
  email: "snkafuarnold11@gmail.com",
  hours: [
    { days: "Monday – Friday", time: "08:00 AM – 06:00 PM" },
    { days: "Saturday", time: "08:30 AM – 04:00 PM" },
    { days: "Emergency Dental Relief", time: "On-Call via St. Pius Complex" },
  ],
  demoBookingCode: "SPD-2026-1901",
} as const;

export interface DentalService {
  id: string;
  title: string;
  feeXaf: number;
  duration: string;
  category: string;
  summary: string;
  highlights: string[];
}

export const DENTAL_SERVICES: readonly DentalService[] = [
  {
    id: "consultation-checkup",
    title: "Dental Consultation & Oral Checkup",
    feeXaf: 10000,
    duration: "30 mins",
    category: "Diagnostics",
    summary:
      "Comprehensive clinical oral examination, gum health screening, and a clear, personalized treatment roadmap.",
    highlights: ["Full-mouth clinical exam", "Cavity & gum screening", "Written care plan"],
  },
  {
    id: "consultation-scaling",
    title: "Dental Consultation & Professional Scaling",
    feeXaf: 15000,
    duration: "45 mins",
    category: "Preventive Hygiene",
    summary:
      "Thorough oral checkup paired with ultrasonic plaque and tartar removal, stain polishing, and gum care guidance.",
    highlights: ["Ultrasonic scaling", "Enamel polishing", "Fresh breath protocol"],
  },
  {
    id: "cavity-filling",
    title: "Tooth-Colored Cavity Filling & Restoration",
    feeXaf: 20000,
    duration: "45–60 mins",
    category: "Restorative Care",
    summary:
      "Gentle decay removal and natural shade-matched composite restoration designed for strength and seamless aesthetics.",
    highlights: ["Shade-matched composite", "Painless local anesthesia", "Bite calibration"],
  },
  {
    id: "tooth-extraction",
    title: "Gentle Tooth Extraction & Pain Relief",
    feeXaf: 15000,
    duration: "30–45 mins",
    category: "Oral Surgery",
    summary:
      "Safe, atraumatic removal of severely damaged or painful teeth with sterile hospital-grade infection control.",
    highlights: ["Rapid pain stabilization", "Sterile surgical protocol", "Aftercare recovery kit"],
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening & Cosmetic Smile Care",
    feeXaf: 35000,
    duration: "60 mins",
    category: "Cosmetic Dentistry",
    summary:
      "Clinically supervised enamel-safe whitening treatment that visibly brightens your smile while minimizing sensitivity.",
    highlights: ["Enamel-safe whitening gel", "Gum barrier protection", "Instant shade lift"],
  },
  {
    id: "pediatric-family",
    title: "Pediatric & Family Preventive Care",
    feeXaf: 10000,
    duration: "30 mins",
    category: "Family & Kids",
    summary:
      "Calm, reassuring dental visits for children and families focused on early cavity prevention and healthy habits.",
    highlights: ["Child-friendly approach", "Fluoride & sealant advice", "Growth monitoring"],
  },
] as const;

export const AUTHORITATIVE_SERVICE_TITLES = DENTAL_SERVICES.map((s) => s.title);

export const TIME_SLOTS = [
  "08:30 AM",
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "01:30 PM",
  "02:30 PM",
  "03:30 PM",
  "04:30 PM",
] as const;

export const PATIENT_TYPES = [
  "New Patient",
  "Returning Patient",
  "Urgent / Toothache Relief",
  "Child / Family Visit",
] as const;

export function getServiceByTitle(title: string): DentalService | undefined {
  return DENTAL_SERVICES.find((service) => service.title === title);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-CM").format(amount)} XAF`;
}

export function generateBookingCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `SPD-2026-${randomPart}`;
}

export function buildWhatsAppBookingUrl(params: {
  bookingCode: string;
  customerName: string;
  serviceTitle: string;
  scheduledDate: string;
  scheduledTime: string;
  totalXaf: number;
}): string {
  const message = [
    `Hello St. Pius Dental Clinic,`,
    `I just booked an appointment online:`,
    `• Ref: ${params.bookingCode}`,
    `• Patient: ${params.customerName}`,
    `• Service: ${params.serviceTitle}`,
    `• Date & Time: ${params.scheduledDate} at ${params.scheduledTime}`,
    `• Indicative Fee: ${formatXaf(params.totalXaf)}`,
    `Please confirm my slot. Thank you!`,
  ].join("\n");

  return `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
