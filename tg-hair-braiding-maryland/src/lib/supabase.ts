import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL_FALLBACK = "https://mvqukkmcylosfxswlick.supabase.co";
const SUPABASE_ANON_KEY_FALLBACK =
  "sb_publishable_sOeNbOwZWd1DFo3xoq98Gg_hod4b_Dm";

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  if (cachedClient) {
    return cachedClient;
  }

  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    SUPABASE_URL_FALLBACK;
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    SUPABASE_ANON_KEY_FALLBACK;

  cachedClient = createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  return cachedClient;
}
