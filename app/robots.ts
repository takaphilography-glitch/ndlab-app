import type { MetadataRoute } from "next";
import { SITE_URL, SITE_ORIGIN } from "@/lib/site";

// AI 学習クローラー・スクレイピング系を遮断(検索インデックス用 Googlebot/Bingbot は許可 = SEO 維持)。
const BLOCKED_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "PerplexityBot",
  "cohere-ai",
  "Bytespider",
  "CCBot",
  "Diffbot",
  "DataForSeoBot",
  "SemrushBot",
  "AhrefsBot",
  "MJ12bot",
  "DotBot",
  "PetalBot",
  "node-fetch",
  "python-requests",
  "Go-http-client",
  "HTTrack",
  "Wget",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...BLOCKED_BOTS.map((ua) => ({ userAgent: ua, disallow: "/" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
