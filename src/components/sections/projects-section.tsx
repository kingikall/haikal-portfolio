import { Suspense } from "react";
import { connection } from "next/server";
import { createPortfolioReader } from "../../lib/supabase/portfolio-public";
import { columns, isEntry, type Entry } from "../../lib/project-entry";
import { ProjectsView } from "./projects-view";
async function Published() {
  await connection();
  const reader = createPortfolioReader();
  if (reader.issue) return <ProjectsView entries={[]} failed />;
  const { data, error } = await reader.client
    .from("portfolio_entries")
    .select(columns)
    .eq("section", "projects")
    .eq("published", true)
    .order("position")
    .order("slug")
    .abortSignal(AbortSignal.timeout(6000))
    .returns<Entry[]>();
  if (error || !data) return <ProjectsView entries={[]} failed />;
  const entries = data
    .filter((e) => e.published && isEntry(e))
    .map((e) => ({ ...e, id: e.slug }));
  return <ProjectsView entries={entries} />;
}
export function ProjectsSection() {
  return (
    <Suspense fallback={<ProjectsView entries={[]} loading />}>
      <Published />
    </Suspense>
  );
}
