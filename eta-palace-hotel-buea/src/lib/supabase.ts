import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const BUSINESS_SLUG = "eta-palace-hotel" as const;

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  return {
    url: url || "",
    anonKey: anonKey || "",
    configured: Boolean(url && anonKey && !url.includes("your-project")),
  };
}

export function createServerSupabaseClient(): SupabaseClient {
  const { url, anonKey, configured } = getSupabaseConfig();

  if (!configured) {
    throw new Error(
      "Supabase environment variables are missing. Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }

  return createClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
