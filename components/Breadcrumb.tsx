import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  name: string;
  /** アプリ内リンク(basePath 自動付与)。最後の要素は省略で現在地として非リンク表示。 */
  href?: string;
}

// 視覚的なパンくず。構造化データ(BreadcrumbList)は各ページ側で別途出力する。
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="パンくずリスト" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1 text-xs text-text-muted">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.name} className="flex items-center gap-1">
              {c.href && !last ? (
                <Link href={c.href} className="hover:text-accent-nd transition">
                  {c.name}
                </Link>
              ) : (
                <span className={last ? "text-text-secondary" : ""}>{c.name}</span>
              )}
              {!last && <ChevronRight className="w-3 h-3" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
