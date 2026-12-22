import type { MetadataRoute } from "next";
import { site } from "@/data/project";

export default function robots(): MetadataRoute.Robots {
  if (site.url.includes("localhost")) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
