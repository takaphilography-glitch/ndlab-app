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

// OG 画像(basePath 込みの絶対 URL)。1024x1024 の正方形(LINE/Twitter の summary カード用)。
// 注: ファイル名を専用の og-image.png にしているのは、LINE が URL 単位で OGP を
// 強くキャッシュするため。アイコン差し替え後も旧プレビューが残る問題を、
// 新しい URL にすることで強制的に再取得させる狙い。
export const OG_IMAGE = `${SITE_ORIGIN}${asset("/og-image.png")}`;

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

// 操作手順(HowTo)。トップの計算ツールの使い方を構造化。
export function howToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "NDフィルター・CPLでの露光時間の計算方法",
    description:
      "NDLab で、NDフィルターやCPLを使ったときの実際のシャッタースピード(露光時間)を計算する手順。",
    totalTime: "PT1M",
    tool: [{ "@type": "HowToTool", name: "NDLab" }],
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "現在の露光時間を入力",
        text: "フィルターを付ける前のシャッタースピードを「1/125」や「0.5」の形式で入力します。",
        url: appUrl("/"),
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "使うNDフィルターを選択",
        text: "ND2〜ND1000から使用するNDフィルターをタップ。重ねづかいは連続タップで枚数を増やせます。",
        url: appUrl("/"),
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "CPLフィルターを選択(任意)",
        text: "CPLを併用する場合は、超薄型(-1.2)/薄型(-1.5)/標準(-2.0)から該当するものを選びます。",
        url: appUrl("/"),
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "実際の露光時間が表示される",
        text: "選んだフィルターの合計減光量から、実際のシャッタースピードが即座に計算・表示されます。",
        url: appUrl("/"),
      },
    ],
  };
}

// パンくず(BreadcrumbList)。items = [{name, path}], path は /ndlab を含まない相対。
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: appUrl(it.path),
    })),
  };
}

// 解説記事(Article)。ガイド各ページで使用。
export function articleSchema({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: "ja",
    mainEntityOfPage: { "@type": "WebPage", "@id": appUrl(path) },
    image: OG_IMAGE,
    author: { "@id": `${SITE_ORIGIN}/#person` },
    publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#webapp` },
  };
}

// 各ページ共通のメタデータ生成。canonical(/ndlab は basePath で自動付与されない)を明示し、
// OG/Twitter を一括設定する。path は /ndlab を含まない相対(例: "/guide/nd-filters")。
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const full = `${title} | ${SITE_NAME} - ${SITE_TAGLINE}`;
  return {
    // title.absolute でルートの title.template(%s | NDLab)を上書きし、ブランド名の二重付与を防ぐ。
    title: { absolute: full },
    description,
    alternates: { canonical: appUrl(path) },
    openGraph: {
      title: full,
      description,
      type: "article",
      url: appUrl(path),
      images: [{ url: OG_IMAGE, width: 1024, height: 1024, alt: title }],
    },
    twitter: { card: "summary", title, description, images: [OG_IMAGE] },
  };
}
