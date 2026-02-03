import type { MetadataRoute } from "next";
import { GRADES } from "@/lib/constants";

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kariemgerges.github.io/mathIt"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const gradeUrls = GRADES.map((g) => ({
    url: `${baseUrl}/grade/${g.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/grades`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...gradeUrls,
    {
      url: `${baseUrl}/parent-dashboard`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];
}
