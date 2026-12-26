import type { Metadata } from "next";

export function publicOrigin(input: string | undefined) {
  if (!input?.trim()) return null;
  try {
    const url = new URL(input.trim());
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      url.port ||
      !url.hostname.includes(".") ||
      /^(localhost|127\.|0\.)|\.(localhost|local|test|invalid|example)$/.test(
        url.hostname,
      )
    )
      return null;
    return url.origin;
  } catch {
    return null;
  }
}
const deployment = process.env.VERCEL_ENV;
const configured = process.env.SITE_URL?.trim();
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
export const origin =
  deployment && deployment !== "production"
    ? null
    : publicOrigin(
        configured ||
          (deployment === "production" && productionHost
            ? "https://" + productionHost
            : undefined),
      );
export const name = "Raia Haikal Rabbani";
const title = name + " — Developer & Entrepreneur";
const description =
  "Portofolio Raia Haikal Rabbani, developer dan mahasiswa Sistem Informasi di Tasikmalaya. Jelajahi proyek web serta pengalaman membangun PRIANGLAB dan SEEGLOSS.";
const image = origin ? origin + "/images/haikal-share.jpg" : null;
export const homeMetadata: Metadata = {
  title: { absolute: title },
  description,
  authors: [{ name }],
  robots: { index: !!origin, follow: !!origin },
  alternates: origin ? { canonical: origin + "/" } : null,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: name,
    title,
    description,
    ...(origin ? { url: origin + "/" } : {}),
    images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : [],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: image ? [image] : [],
  },
};
export const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  jobTitle: "Developer & Entrepreneur",
  homeLocation: { "@type": "City", name: "Tasikmalaya" },
  ...(origin ? { url: origin + "/", "@id": origin + "/#person" } : {}),
};
