import { cache } from "react";
import { connection } from "next/server";
import {
  columns,
  type Entry,
  unpack,
  issue,
  initialContact,
} from "./contact-data";
import { createPortfolioReader } from "./supabase/portfolio-public";
export const readContact = cache(async () => {
  await connection();
  const reader = createPortfolioReader();
  if (reader.issue) return initialContact();
  const { data, error } = await reader.client
    .from("portfolio_entries")
    .select(columns)
    .eq("section", "contact")
    .eq("slug", "channels-live")
    .eq("published", true)
    .abortSignal(AbortSignal.timeout(5000))
    .maybeSingle<Entry>();
  if (error || !data || issue(unpack(data))) return initialContact();
  return unpack(data);
});
