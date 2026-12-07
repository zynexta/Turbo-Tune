import type { MetadataRoute } from "next";
import { companyInfo } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = companyInfo.siteUrl ?? "https://turbotune.example.com";
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/mechanical-works`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/electrical-works`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/ac-works`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/oil-change`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
