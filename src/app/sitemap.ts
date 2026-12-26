import type { MetadataRoute } from "next";
import { origin } from "../lib/portfolio-seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return origin ? [{ url: origin + "/" }] : [];
}
