import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { ndFiltersGuide } from "@/lib/guides/nd-filters";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: ndFiltersGuide.metaTitle,
  description: ndFiltersGuide.metaDescription,
  path: ndFiltersGuide.slug,
});

export default function Page() {
  return <Article guide={ndFiltersGuide} />;
}
