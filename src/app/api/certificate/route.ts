import { createPortfolioReader } from "../../../lib/supabase/portfolio-public";
import { sessionClient, checkAdmin } from "../../../lib/supabase/admin-session";
import { uuid } from "../../../lib/certificate";
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const slug = q.get("slug") ?? "",
    rev = q.get("v") ?? "";
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
  const missing = () => new Response(null, { status: 404, headers });
  if (
    !/^(draft|live)-/.test(slug) ||
    !uuid.test(slug.slice(slug.indexOf("-") + 1)) ||
    !uuid.test(rev)
  )
    return missing();
  const reader = createPortfolioReader();
  if (reader.issue) return missing();
  const draft = slug.startsWith("draft-");
  const client = draft ? await sessionClient() : reader.client;
  if (draft && !(await checkAdmin(client))) return missing();
  const { data, error } = await client
    .from("portfolio_entries")
    .select("cover_webp")
    .eq("section", "certificates")
    .eq("slug", slug)
    .eq("published", !draft)
    .eq("revision", rev)
    .maybeSingle();
  if (error || !data?.cover_webp) return missing();
  return new Response(new Uint8Array(Buffer.from(data.cover_webp, "base64")), {
    headers: { ...headers, "Content-Type": "image/webp" },
  });
}
