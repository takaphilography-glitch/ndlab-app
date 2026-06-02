// ガイド記事のレジストリ。内部リンク・サイトマップ・各ページの参照元として一元管理する。
import type { GuideContent } from "@/lib/guide-types";
import { ndFiltersGuide } from "@/lib/guides/nd-filters";
import { cplFiltersGuide } from "@/lib/guides/cpl-filters";
import { longExposureGuide } from "@/lib/guides/long-exposure";
import { examplesGuide } from "@/lib/guides/examples";

// 表示順 = 内部リンク/サイトマップでの並び。
export const GUIDES: GuideContent[] = [
  ndFiltersGuide,
  cplFiltersGuide,
  longExposureGuide,
  examplesGuide,
];

export function getGuide(slug: string): GuideContent | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
