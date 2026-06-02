import Link from "next/link";
import { ArrowRight, Calculator as CalcIcon } from "lucide-react";
import type { GuideContent, GuideSection } from "@/lib/guide-types";
import { GUIDES } from "@/lib/guides";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { SITE_ORIGIN } from "@/lib/site";
import { appUrl, articleSchema, SITE_NAME } from "@/lib/seo";

// ガイド記事の共通レイアウト。パンくず・本文・関連リンク・計算ツールへの導線を描画し、
// BreadcrumbList / Article の構造化データを出力する。
export function Article({ guide }: { guide: GuideContent }) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Photo × AI Studio", item: SITE_ORIGIN },
      { "@type": "ListItem", position: 2, name: SITE_NAME, item: appUrl("/") },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.breadcrumb,
        item: appUrl(guide.slug),
      },
    ],
  };

  const related = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <article className="max-w-2xl mx-auto px-4 py-5">
      <JsonLd
        data={[
          breadcrumbLd,
          articleSchema({
            title: guide.metaTitle,
            description: guide.metaDescription,
            path: guide.slug,
          }),
        ]}
      />

      <Breadcrumb
        items={[
          { name: "NDLab", href: "/" },
          { name: guide.breadcrumb },
        ]}
      />

      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-white leading-snug">
          {guide.emoji} {guide.h1}
        </h1>
        <p className="mt-3 text-sm md:text-base text-text-secondary leading-relaxed">
          {guide.lead}
        </p>
      </header>

      {/* 計算ツールへの導線(冒頭) */}
      <ToolCta />

      <div className="mt-8 space-y-8">
        {guide.sections.map((s, i) => (
          <Section key={i} section={s} />
        ))}
      </div>

      {/* 関連ガイド(内部リンク) */}
      <section className="mt-10" aria-labelledby="related-heading">
        <h2 id="related-heading" className="text-lg font-bold text-text-secondary mb-3">
          🔗 関連ガイド
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {related.map((g) => (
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

      {/* 計算ツールへの導線(末尾) */}
      <div className="mt-8">
        <ToolCta />
      </div>
    </article>
  );
}

function Section({ section }: { section: GuideSection }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-white mb-3 border-l-4 border-accent-nd pl-3">
        {section.heading}
      </h2>
      {section.body?.map((p, i) => (
        <p key={i} className="text-sm md:text-base text-text-secondary leading-relaxed mb-3">
          {p}
        </p>
      ))}
      {section.bullets && section.bullets.length > 0 && (
        <ul className="my-3 space-y-1.5">
          {section.bullets.map((b, i) => (
            <li
              key={i}
              className="text-sm text-text-secondary leading-relaxed pl-4 relative before:content-['▸'] before:absolute before:left-0 before:text-accent-nd"
            >
              {b}
            </li>
          ))}
        </ul>
      )}
      {section.table && (
        <div className="my-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-xs md:text-sm border-collapse">
            {section.table.caption && (
              <caption className="text-xs text-text-muted py-2">
                {section.table.caption}
              </caption>
            )}
            <thead>
              <tr className="bg-bg-elevated">
                {section.table.headers.map((h, i) => (
                  <th
                    key={i}
                    className="text-left font-bold text-text-secondary px-3 py-2 border-b border-border whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, ri) => (
                <tr key={ri} className="odd:bg-bg-card">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className="px-3 py-2 border-b border-border text-text-secondary align-top"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function ToolCta() {
  return (
    <Link
      href="/"
      className="flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-accent-nd/15 to-accent-cpl/10 border border-accent-nd/40 p-4 hover:border-accent-nd transition"
    >
      <span className="flex items-center gap-2">
        <CalcIcon className="w-5 h-5 text-accent-nd" />
        <span className="text-sm font-bold text-white">
          NDLab で実際の露光時間を計算する
        </span>
      </span>
      <ArrowRight className="w-4 h-4 text-accent-nd flex-shrink-0" />
    </Link>
  );
}
