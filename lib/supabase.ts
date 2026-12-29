import { createClient } from "@supabase/supabase-js";
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://not-configured.supabase.co",
  process.env.NEXT_PUBLIC_SUPABASE_KEY || "not-configured",
);
export const field = "mt-1 block w-full rounded-md border border-forest/30 bg-white p-3";
export const button = "rounded-md bg-orange px-5 py-3 font-bold text-ink disabled:opacity-50";
