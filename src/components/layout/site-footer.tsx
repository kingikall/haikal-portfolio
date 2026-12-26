import { Suspense } from "react";
import { SiteFooterView } from "./site-footer-view";
import { readContact } from "../../lib/read-contact";
import { initialContact } from "../../lib/contact-data";
async function Published() {
  return <SiteFooterView contact={await readContact()} />;
}
export function SiteFooter() {
  return (
    <Suspense fallback={<SiteFooterView contact={initialContact()} />}>
      <Published />
    </Suspense>
  );
}
