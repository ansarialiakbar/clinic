import type { MetadataRoute } from "next";
import { clinicConfig } from "@/config/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = clinicConfig.siteUrl.replace(/\/$/, "");
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
