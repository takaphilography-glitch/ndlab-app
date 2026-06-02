// ガイド/記事ページの共通コンテンツ型。
// 各記事はこの構造の純粋データとして定義し、Article コンポーネントが描画する。

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  /** 段落(複数) */
  body?: string[];
  /** 箇条書き */
  bullets?: string[];
  /** 比較表など */
  table?: GuideTable;
}

export interface GuideContent {
  /** /ndlab を含まない相対パス。例: "/guide/nd-filters" */
  slug: string;
  /** パンくず末尾のラベル */
  breadcrumb: string;
  /** 一覧/カードでの絵文字 */
  emoji: string;
  /** カード等の短い説明 */
  cardDescription: string;
  /** ページ見出し(h1) */
  h1: string;
  /** <title> 用 */
  metaTitle: string;
  /** meta description */
  metaDescription: string;
  /** リード文(導入段落) */
  lead: string;
  sections: GuideSection[];
}
