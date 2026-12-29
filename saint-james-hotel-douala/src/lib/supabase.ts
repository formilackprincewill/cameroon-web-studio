import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL_FALLBACK = "https://mvqukkmcylosfxswlick.supabase.co";
const SUPABASE_ANON_KEY_FALLBACK =
  "sb_publishable_sOeNbOwZWd1DFo3xoq98Gg_hod4b_Dm";

export function getSupabaseClient(): SupabaseClient {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || SUPABASE_URL_FALLBACK;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    SUPABASE_ANON_KEY_FALLBACK;

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
