import type { MetadataRoute } from "next";
import { companyInfo } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = companyInfo.siteUrl ?? "https://turbotune.example.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
