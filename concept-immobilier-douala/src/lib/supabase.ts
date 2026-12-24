import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const BUSINESS_SLUG = 'concept-immobilier' as const;

export const BUSINESS_CONTACT = {
  name: 'Concept Immobilier & Design',
  accreditation: 'MINHDU',
  address: '443 Rue Dominique Savio (Primaire), Bonapriso, Douala, Cameroun',
  phoneDisplay: '+237 6 95 00 35 95',
  phoneRaw: '237695003595',
  whatsappUrl: 'https://wa.me/237695003595',
  email: 'infosconceptdesign@gmail.com',
} as const;

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      key &&
      url.startsWith('http') &&
      !url.includes('your-project') &&
      !key.includes('your-publishable')
  );
}

export function getSupabaseServerClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      'Supabase environment variables NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are required.'
    );
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export function buildWhatsAppLink(message: string): string {
  return `${BUSINESS_CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
