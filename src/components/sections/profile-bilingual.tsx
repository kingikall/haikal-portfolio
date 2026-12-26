import { readContact } from "../../lib/read-contact";
import { links } from "../../lib/contact-data";
import { cache, Suspense } from "react";
import { connection } from "next/server";
import { createPortfolioReader } from "../../lib/supabase/portfolio-public";
import { cols, usable, type Snapshot } from "../../lib/profile-data";
import { AboutView, SkillsView } from "./profile-view";

const loadProfile = cache(async () => {
  await connection();
  const reader = createPortfolioReader();
  if (reader.issue) return null;
  const { data, error } = await reader.client
    .from("portfolio_entries")
    .select(cols)
    .eq("section", "profile")
    .eq("slug", "bio-live")
    .eq("published", true)
    .abortSignal(AbortSignal.timeout(5000))
    .maybeSingle<Snapshot>();
  if (error || !data || !usable(data)) return null;
  return data;
});
async function Content({ about = false }: { about?: boolean }) {
  if (!about) return <SkillsView row={await loadProfile()} />;
  const [row, contact] = await Promise.all([loadProfile(), readContact()]);
  return <AboutView row={row} instagram={links(contact.channels)[0].href} />;
}
export function AboutSection() {
  return (
    <Suspense fallback={<AboutView row={null} />}>
      <Content about />
    </Suspense>
  );
}
export function SkillsSection() {
  return (
    <Suspense fallback={<SkillsView row={null} />}>
      <Content />
    </Suspense>
  );
}
