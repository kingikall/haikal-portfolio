import { createPortfolioReader } from "../../../lib/supabase/portfolio-public";
import { sessionClient, checkAdmin } from "../../../lib/supabase/admin-session";
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const rev = query.get("v");
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
  const missing = () => new Response(null, { status: 404, headers });
  if (!rev || !/^[a-f0-9-]{36}$/.test(rev)) return missing();
  const reader = createPortfolioReader();
  if (reader.issue) return missing();
  const admin = query.get("preview") === "1";
  const client = admin ? await sessionClient() : reader.client;
  if (admin && !(await checkAdmin(client))) return missing();
  const base = client
    .from("portfolio_entries")
    .select("cover_webp")
    .eq("section", "profile")
    .eq("slug", admin ? "bio-draft" : "bio-live")
    .eq("revision", rev);
  const { data, error } = await (
    admin ? base : base.eq("published", true)
  ).maybeSingle();
  if (error || !data?.cover_webp) return missing();
  return new Response(new Uint8Array(Buffer.from(data.cover_webp, "base64")), {
    headers: { ...headers, "Content-Type": "image/webp" },
  });
}
