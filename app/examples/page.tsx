import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { examplesGuide } from "@/lib/guides/examples";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: examplesGuide.metaTitle,
  description: examplesGuide.metaDescription,
  path: examplesGuide.slug,
});

export default function Page() {
  return <Article guide={examplesGuide} />;
}
