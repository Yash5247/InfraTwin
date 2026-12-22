import type { MetadataRoute } from "next";
import { site } from "@/data/project";

export default function sitemap(): MetadataRoute.Sitemap {
  if (site.url.includes("localhost")) return [];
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
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
