import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteProtection } from "@/components/SiteProtection";
import { PwaRegister } from "@/components/PwaRegister";
import { JsonLd } from "@/components/JsonLd";
import { SITE_ORIGIN, SITE_URL } from "@/lib/site";
import {
  HOME_TITLE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  AUTHOR_NAME,
  OG_IMAGE,
  organizationSchema,
  personSchema,
  webApplicationSchema,
  faqSchema,
} from "@/lib/seo";
import { FAQ_ITEMS } from "@/lib/faq";

export const metadata: Metadata = {
  // metadataBase はオリジンのみ。basePath(/ndlab)は Next.js が自動付与する。
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: AUTHOR_NAME }],
  creator: AUTHOR_NAME,
  publisher: "Photo × AI Studio",
  // canonical(/ndlab は basePath で自動付与されないため絶対 URL を明示)。
  alternates: { canonical: SITE_URL },
  manifest: `${SITE_URL}/manifest.webmanifest`,
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "NDLab",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: "ja_JP",
    type: "website",
    url: SITE_URL,
    images: [{ url: OG_IMAGE, width: 512, height: 512, alt: "NDLab" }],
  },
  twitter: {
    card: "summary",
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  category: "photography",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  // 現場で誤拡大しないよう最大1倍に固定(電卓的UI)。
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased min-h-screen flex flex-col bg-black">
        {/* 全ページ共通の構造化データ: 組織・制作者・アプリ・FAQ */}
        <JsonLd
          data={[
            organizationSchema(),
            personSchema(),
            webApplicationSchema(),
            faqSchema(FAQ_ITEMS),
          ]}
        />
        <SiteProtection />
        <PwaRegister />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
