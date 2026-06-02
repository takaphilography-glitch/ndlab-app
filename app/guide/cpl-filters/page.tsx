import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { cplFiltersGuide } from "@/lib/guides/cpl-filters";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: cplFiltersGuide.metaTitle,
  description: cplFiltersGuide.metaDescription,
  path: cplFiltersGuide.slug,
});

export default function Page() {
  return <Article guide={cplFiltersGuide} />;
}
