import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const FALLBACK_SUPABASE_URL = "https://mvqukkmcylosfxswlick.supabase.co";
const FALLBACK_SUPABASE_ANON_KEY =
  "sb_publishable_sOeNbOwZWd1DFo3xoq98Gg_hod4b_Dm";

export function getSupabaseConfig(): { url: string; key: string } {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || FALLBACK_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    FALLBACK_SUPABASE_ANON_KEY;

  return { url, key };
}

export function getSupabaseClient(): SupabaseClient {
  const { url, key } = getSupabaseConfig();

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
