import { Suspense } from "react";
import { BusinessView } from "./business-view";
import { readChapter } from "./read-chapter";
async function Published() {
  return <BusinessView row={await readChapter("business")} />;
}
export function BusinessSection() {
  return (
    <Suspense fallback={<BusinessView row={null} />}>
      <Published />
    </Suspense>
  );
}
