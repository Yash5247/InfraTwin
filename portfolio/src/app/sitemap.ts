import type { MetadataRoute } from "next";
import { site } from "@/data/project";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/architecture",
    "/cicd",
    "/observability",
    "/incident-lab",
    "/benchmarks",
    "/case-studies",
    "/documentation",
  ];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date("2026-12-22"),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
