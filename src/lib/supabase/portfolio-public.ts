import { createClient } from "@supabase/supabase-js";

// Akses publik saja, tanpa sesi admin atau cookie pengunjung.
export function createPortfolioReader() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(url)) {
    return { issue: "CHECK_PROJECT_URL" } as const;
  }
  if (!/^sb_publishable_[a-zA-Z0-9_-]+$/.test(key)) {
    return { issue: "CHECK_PUBLISHABLE_KEY" } as const;
  }
  return {
    client: createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
      global: {
        fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
      },
    }),
  } as const;
}
