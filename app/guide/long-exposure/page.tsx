import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { longExposureGuide } from "@/lib/guides/long-exposure";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: longExposureGuide.metaTitle,
  description: longExposureGuide.metaDescription,
  path: longExposureGuide.slug,
});

export default function Page() {
  return <Article guide={longExposureGuide} />;
}
