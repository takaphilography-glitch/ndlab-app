import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const LAST_MOD = new Date("2026-06-02T00:00:00+09:00");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
