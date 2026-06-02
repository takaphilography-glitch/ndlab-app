import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Calculator } from "@/components/Calculator";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/lib/guides";
import { FAQ_ITEMS } from "@/lib/faq";
import { SITE_ORIGIN } from "@/lib/site";
import { appUrl, faqSchema, howToSchema, SITE_NAME } from "@/lib/seo";

const homeBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Photo × AI Studio", item: SITE_ORIGIN },
    { "@type": "ListItem", position: 2, name: SITE_NAME, item: appUrl("/") },
  ],
};

export default function Home() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-5">
      {/* トップ固有の構造化データ: 手順(HowTo) + FAQ + パンくず */}
      <JsonLd data={[howToSchema(), faqSchema(FAQ_ITEMS), homeBreadcrumb]} />

      {/* SEO 用の見出し(視覚的にもリード文として機能) */}
      <section className="mb-5 text-center">
        <h1 className="text-xl md:text-2xl font-bold text-white leading-snug">
          NDフィルター + CPL 露光計算ツール
        </h1>
        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          ND・CPL を使ったとき、シャッタースピードがどうなるかを現場で即計算。
          <br className="hidden sm:block" />
          ND2〜ND1000 と CPL 3種類（超薄型/薄型/標準）に対応。
        </p>
      </section>

      <Calculator />

      {/* 計算例(SEO テキスト + ユーザーの理解補助) */}
      <section className="mt-8" aria-labelledby="examples-heading">
        <h2
          id="examples-heading"
          className="text-lg font-bold text-text-secondary mb-3"
        >
          🧮 計算例
        </h2>
        <div className="space-y-2 text-sm">
          {EXAMPLES.map((ex) => (
            <div
              key={ex.title}
              className="rounded-xl bg-bg-card border border-border p-3"
            >
              <p className="font-bold text-white">{ex.title}</p>
              <p className="text-text-secondary text-xs mt-1">{ex.detail}</p>
              <p className="text-result font-num text-sm mt-1">→ {ex.result}</p>
            </div>
          ))}
        </div>
        <Link
          href="/examples"
          className="mt-3 inline-flex items-center gap-1.5 text-sm text-accent-nd hover:underline"
        >
          シーン別の計算例集をもっと見る <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      {/* 解説ガイド(内部リンク強化) */}
      <section className="mt-8" aria-labelledby="guides-heading">
        <h2 id="guides-heading" className="text-lg font-bold text-text-secondary mb-3">
          📚 解説ガイド
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={g.slug}
              className="rounded-xl bg-bg-card border border-border p-3 hover:border-accent-nd transition flex items-start gap-2"
            >
              <span className="text-lg leading-none">{g.emoji}</span>
              <span>
                <span className="block text-sm font-bold text-white">
                  {g.breadcrumb}
                </span>
                <span className="block text-xs text-text-muted mt-0.5">
                  {g.cardDescription}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <FaqSection />
    </div>
  );
}

const EXAMPLES = [
  {
    title: "超薄型CPL ×1 のみ",
    detail: "元 1/125秒 × 超薄型CPL(×2.3)",
    result: "約 1/54秒",
  },
  {
    title: "標準CPL ×1 のみ",
    detail: "元 1/125秒 × 標準CPL(×4)",
    result: "約 1/31秒",
  },
  {
    title: "ND1000 + ND8(重ねづかい)",
    detail: "元 1/60秒 × ND1000(×1000) × ND8(×8)",
    result: "約 2分13秒",
  },
  {
    title: "ND16 + 超薄型CPL",
    detail: "元 1/125秒 × ND16(×16) × 超薄型CPL(×2.3)",
    result: "約 0.29秒",
  },
  {
    title: "ND1000 で長秒露光",
    detail: "元 1/30秒 × ND1000(×1000)",
    result: "約 33秒",
  },
];
