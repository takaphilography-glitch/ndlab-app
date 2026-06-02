// SEO 共通定義。メタデータ・構造化データ(JSON-LD)・キーワードを一元管理する。
import type { Metadata } from "next";
import { SITE_ORIGIN, SITE_URL, asset } from "@/lib/site";

export const SITE_NAME = "NDLab";
export const SITE_TAGLINE = "Photo × AI Studio";
export const AUTHOR_NAME = "細江貴寛";

export const HOME_TITLE =
  "NDLab | NDフィルター + CPL 露光計算アプリ | Photo × AI Studio";

// 160 文字前後の説明文。主要キーワードを自然に含める。
export const SITE_DESCRIPTION =
  "長秒露光撮影の必需品。NDフィルター(ND2〜ND1000)とCPLフィルター3種類(超薄型-1.2/薄型-1.5/標準-2.0 stop)の組み合わせから実際の露光時間を瞬時に計算。マルミ・Kenko・ハクバの主要メーカー対応。オフラインでも使える写真家の現場ツールです。";

export const SITE_KEYWORDS = [
  "ND 計算",
  "NDフィルター 計算",
  "ND フィルター",
  "CPL 露光",
  "CPLフィルター",
  "長秒露光 計算",
  "シャッタースピード 計算",
  "減光フィルター",
  "ND1000",
  "ND400",
  "マルミ EXUS Mark II",
  "Kenko 薄めCPL",
  "ハクバ CPL",
  "PLフィルター 露出",
  "露出 段数 計算",
  "長秒露光",
  "風景写真 ND",
  "滝 撮影 ND",
];

// アプリ内パス(/ndlab 配下)の絶対 URL。JSON-LD の url/@id・canonical に使用。
export function appUrl(path: string): string {
  const p = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}

// OG 画像(basePath 込みの絶対 URL)。
export const OG_IMAGE = `${SITE_ORIGIN}${asset("/icon-512.png")}`;

// 発行元組織(Organization)。
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_ORIGIN}/#organization`,
    name: "Photo × AI Studio",
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}${asset("/icon-512.png")}`,
    founder: { "@type": "Person", name: AUTHOR_NAME },
    sameAs: [
      "https://www.youtube.com/@takaphilography",
      "https://www.instagram.com/takaphilography/",
      "https://x.com/takaphilography",
    ],
  };
}

// 制作者(Person)。
export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_ORIGIN}/#person`,
    name: AUTHOR_NAME,
    url: SITE_ORIGIN,
    sameAs: [
      "https://www.youtube.com/@takaphilography",
      "https://www.instagram.com/takaphilography/",
      "https://x.com/takaphilography",
    ],
  };
}

// アプリ本体(WebApplication)。
export function webApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${SITE_URL}/#webapp`,
    name: SITE_NAME,
    url: SITE_URL,
    applicationCategory: "PhotographyApplication",
    operatingSystem: "Web (PWA / オフライン対応)",
    inLanguage: "ja",
    description: SITE_DESCRIPTION,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "JPY" },
    author: { "@id": `${SITE_ORIGIN}/#person` },
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
  };
}

// FAQ 構造化データ。items = [{question, answer}]
export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.question,
      acceptedAnswer: { "@type": "Answer", text: it.answer },
    })),
  };
}
