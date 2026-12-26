import type { MetadataRoute } from "next";
import { origin } from "../lib/portfolio-seo";
export default function robots(): MetadataRoute.Robots {
  return origin
    ? {
        rules: {
          userAgent: "*",
          allow: "/",
          disallow: ["/admin", "/api/supabase-check"],
        },
        sitemap: origin + "/sitemap.xml",
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
