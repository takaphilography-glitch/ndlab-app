import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { GUIDES } from "@/lib/guides";

const LAST_MOD = new Date("2026-06-02T00:00:00+09:00");

export default function sitemap(): MetadataRoute.Sitemap {
  const home: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: LAST_MOD,
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];

  // ガイド/記事ページ。examples は 0.7、ガイド3記事は 0.8。
  const guides: MetadataRoute.Sitemap = GUIDES.map((g) => ({
    url: `${SITE_URL}${g.slug}`,
    lastModified: LAST_MOD,
    changeFrequency: "monthly",
    priority: g.slug === "/examples" ? 0.7 : 0.8,
  }));

  return [...home, ...guides];
}
