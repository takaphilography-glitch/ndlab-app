import type { MetadataRoute } from "next";
import { asset, BASE_PATH } from "@/lib/site";

// manifest のアイコン/URL は basePath の自動補正対象外のため asset() で /ndlab を明示する。
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NDLab — NDフィルター + CPL 露光計算",
    short_name: "NDLab",
    description:
      "NDフィルター(ND2〜ND1000)とCPL 3種類から実際の露光時間を瞬時に計算。オフライン対応の撮影現場ツール。",
    start_url: BASE_PATH,
    scope: BASE_PATH,
    display: "standalone",
    orientation: "portrait",
    background_color: "#000000",
    theme_color: "#000000",
    lang: "ja",
    categories: ["photo", "utilities", "productivity"],
    icons: [
      {
        src: asset("/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: asset("/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: asset("/icon-maskable-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
