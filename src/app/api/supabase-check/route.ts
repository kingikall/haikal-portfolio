import { createPortfolioReader } from "../../../lib/supabase/portfolio-public";

function reply(result: string, status: number, publishedProjects?: number) {
  return Response.json(
    { result, publishedProjects },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function GET() {
  if (process.env.NODE_ENV !== "development") {
    return new Response(null, { status: 404 });
  }
  try {
    const reader = createPortfolioReader();
    if (reader.issue) return reply(reader.issue, 400);

    const { count, error, status } = await reader.client
      .from("portfolio_entries")
      .select("id", { count: "exact", head: true })
      .eq("section", "projects")
      .eq("published", true)
      .abortSignal(AbortSignal.timeout(10000));

    if (error || count === null || status < 200 || status >= 300) {
      if (status === 401) return reply("CHECK_PROJECT_AND_KEY", 502);
      if (status === 403) return reply("CHECK_READ_ACCESS", 502);
      if (status === 404 || status === 204) return reply("CHECK_TABLE_OR_DATA_API", 502);
      return reply("CHECK_CONNECTION", 502);
    }
    return reply("PASS 10B", 200, count);
  } catch {
    return reply("CHECK_CONNECTION", 502);
  }
}
