import { connection } from "next/server";
import { createPortfolioReader } from "../../lib/supabase/portfolio-public";
import { columns, usable, type Kind, type Row } from "../../lib/chapters";
export async function readChapter(kind: Kind) {
  await connection();
  const reader = createPortfolioReader();
  if (reader.issue) return null;
  const { data, error } = await reader.client
    .from("portfolio_entries")
    .select(columns)
    .eq("section", kind)
    .eq("slug", "editor-live")
    .eq("published", true)
    .abortSignal(AbortSignal.timeout(5000))
    .maybeSingle<Row>();
  return error || !data || !usable(kind, data) ? null : data;
}
