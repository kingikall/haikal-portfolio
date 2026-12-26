import { Suspense } from "react";
import { connection } from "next/server";
import { CredentialsView } from "./credentials-view";
import { createPortfolioReader } from "../../lib/supabase/portfolio-public";
import { columns, type Cert, valid } from "../../lib/certificate";
async function Published() {
  await connection();
  const reader = createPortfolioReader();
  if (reader.issue) return <CredentialsView rows={[]} />;
  const { data } = await reader.client
    .from("portfolio_entries")
    .select(columns)
    .eq("section", "certificates")
    .eq("published", true)
    .order("position")
    .order("slug")
    .abortSignal(AbortSignal.timeout(5000))
    .returns<Cert[]>();
  return <CredentialsView rows={(data ?? []).filter(valid)} />;
}
export function CredentialsSection() {
  return (
    <Suspense fallback={<CredentialsView rows={[]} />}>
      <Published />
    </Suspense>
  );
}
