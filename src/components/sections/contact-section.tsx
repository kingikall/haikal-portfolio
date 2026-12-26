import { Suspense } from "react";
import { ContactSectionView } from "./contact-section-view";
import { readContact } from "../../lib/read-contact";
import { initialContact } from "../../lib/contact-data";
async function Published() {
  return <ContactSectionView contact={await readContact()} />;
}
export function ContactSection() {
  return (
    <Suspense fallback={<ContactSectionView contact={initialContact()} />}>
      <Published />
    </Suspense>
  );
}
