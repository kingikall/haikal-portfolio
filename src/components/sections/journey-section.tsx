import { Suspense } from "react";
import { JourneyView } from "./journey-view";
import { readChapter } from "./read-chapter";
async function Published() {
  return <JourneyView row={await readChapter("experience")} />;
}
export function JourneySection() {
  return (
    <Suspense fallback={<JourneyView row={null} />}>
      <Published />
    </Suspense>
  );
}
