export const BUSINESS_SLUG = "rising-star-academy" as const;

export const ACADEMY_INFO = {
  name: "Rising Star Academy",
  subtitle: "Bilingual Nursery, Primary & Vocational School",
  tagline:
    "Nurturing bilingual excellence through a dynamic Cameroonian-American curriculum in Kumba.",
  locationShort: "Barombi-Kang, Buea Road, Kumba",
  locationFull: "Barombi-Kang, Buea Road, Kumba, South West Region, Cameroon",
  whatsappNumber: "+237 6 77 75 91 49",
  whatsappDigits: "237677759149",
  whatsappUrl: "https://wa.me/237677759149",
  secondaryPhone: "+237 6 77 73 64 30",
  secondaryPhoneHref: "tel:+237677736430",
  primaryPhoneHref: "tel:+237677759149",
  demoTrackingRef: "RSA-2026-2601",
  demoAdminPin: "2370",
  hours: "Mon – Fri: 7:30 AM – 4:00 PM · Sat: 9:00 AM – 1:00 PM (Admissions)",
} as const;

export interface AcademicProgram {
  id: string;
  title: string;
  shortTitle: string;
  category: "Nursery" | "Primary" | "Vocational" | "Campus Visit";
  ageRange: string;
  feeXaf: number;
  feeLabel: string;
  recordType: "admission" | "campus_tour";
  summary: string;
  highlights: string[];
}

export const ACADEMIC_PROGRAMS: readonly AcademicProgram[] = [
  {
    id: "bilingual-nursery",
    title: "Bilingual Nursery School Admission (Ages 3–5)",
    shortTitle: "Bilingual Nursery",
    category: "Nursery",
    ageRange: "Ages 3 – 5",
    feeXaf: 20000,
    feeLabel: "20,000 XAF registration",
    recordType: "admission",
    summary:
      "Warm, play-based early childhood immersion in English and French designed to build phonics fluency, numeracy confidence, and social curiosity.",
    highlights: [
      "Daily English & French immersion",
      "Early literacy, phonics & numeracy foundations",
      "Supervised safe playground & creative arts",
    ],
  },
  {
    id: "bilingual-primary",
    title: "Bilingual Primary School Admission (Cameroonian-American Curriculum)",
    shortTitle: "Bilingual Primary",
    category: "Primary",
    ageRange: "Ages 6 – 12",
    feeXaf: 25000,
    feeLabel: "25,000 XAF registration",
    recordType: "admission",
    summary:
      "A rigorous dual-standard primary program blending the Cameroonian Ministry framework with American inquiry-based Mathematics, Sciences, and Digital Literacy.",
    highlights: [
      "Cameroonian & American blended curriculum",
      "Strong Mathematics, Sciences & English/French mastery",
      "Weekly hands-on Computer & Digital Lab sessions",
    ],
  },
  {
    id: "vocational-digital",
    title: "Vocational & Digital Computer Skills Track",
    shortTitle: "Vocational & Digital Track",
    category: "Vocational",
    ageRange: "Youth & Practical Track",
    feeXaf: 30000,
    feeLabel: "30,000 XAF registration",
    recordType: "admission",
    summary:
      "Applied vocational training paired with modern computer literacy, office productivity, and real-world problem solving to prepare learners for future careers.",
    highlights: [
      "Practical computer lab & digital productivity skills",
      "Applied vocational workshops & project mentorship",
      "Bilingual communication & career readiness",
    ],
  },
  {
    id: "campus-tour",
    title: "Parent Campus Tour & Curriculum Consultation",
    shortTitle: "Parent Campus Tour",
    category: "Campus Visit",
    ageRange: "All Prospective Families",
    feeXaf: 0,
    feeLabel: "0 XAF (Free Visit)",
    recordType: "campus_tour",
    summary:
      "Tour our Barombi-Kang campus on Buea Road, meet our bilingual educators, inspect the computer lab and safe playground, and review tuition plans.",
    highlights: [
      "Guided tour of classrooms, computer lab & playground",
      "One-on-one Cameroonian-American curriculum briefing",
      "Complimentary placement & admissions guidance",
    ],
  },
] as const;

export const ACADEMIC_PILLARS = [
  {
    id: "bilingual",
    title: "Bilingual EN/FR Excellence",
    description:
      "Structured English and French fluency woven into daily classroom instruction and communication.",
  },
  {
    id: "curriculum",
    title: "American-Cameroonian Blend",
    description:
      "Harmonizing national academic standards with American critical thinking and project-based learning.",
  },
  {
    id: "computer-lab",
    title: "Computer & Digital Lab",
    description:
      "Hands-on digital literacy, typing, and modern computer skills starting from early primary grades.",
  },
  {
    id: "stem",
    title: "STEM Math & Sciences",
    description:
      "Strong conceptual grounding in mathematics, natural sciences, and analytical problem solving.",
  },
  {
    id: "vocational",
    title: "Vocational Readiness",
    description:
      "Practical life skills and applied vocational modules that build self-reliance and leadership.",
  },
  {
    id: "playground",
    title: "Safe Playground",
    description:
      "Enclosed, supervised recreation grounds at Barombi-Kang promoting healthy physical development.",
  },
] as const;

export const PREFERRED_TIME_SLOTS = [
  "08:30 AM",
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "03:30 PM",
] as const;

export function findProgramByIdOrTitle(input: string): AcademicProgram | undefined {
  const normalized = input.trim().toLowerCase();
  return ACADEMIC_PROGRAMS.find(
    (p) =>
      p.id.toLowerCase() === normalized ||
      p.title.toLowerCase() === normalized ||
      p.shortTitle.toLowerCase() === normalized
  );
}

export function formatXaf(amount: number): string {
  if (amount <= 0) return "0 XAF (Free)";
  return `${new Intl.NumberFormat("en-US").format(amount)} XAF`;
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `RSA-2026-${num}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${ACADEMY_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
