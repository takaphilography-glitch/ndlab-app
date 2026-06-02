import { FAQ_ITEMS } from "@/lib/faq";

// FAQ の画面表示。<details> でアコーディオン化(JS 不要・SEO に強い)。
// 構造化データ(FAQPage)は layout/page 側で JsonLd により別途出力する。
export function FaqSection() {
  return (
    <section className="mt-8" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-lg font-bold text-text-secondary mb-3">
        ❓ よくある質問
      </h2>
      <div className="space-y-2">
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.question}
            className="group rounded-xl bg-bg-card border border-border overflow-hidden"
          >
            <summary className="cursor-pointer list-none px-4 py-3 text-sm font-bold text-white flex items-center justify-between gap-2">
              <span>{item.question}</span>
              <span className="text-text-muted transition group-open:rotate-45 text-lg leading-none">
                +
              </span>
            </summary>
            <p className="px-4 pb-4 text-sm text-text-secondary leading-relaxed">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
