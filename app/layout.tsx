import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteProtection } from "@/components/SiteProtection";
import { PwaRegister } from "@/components/PwaRegister";
import { JsonLd } from "@/components/JsonLd";
import { SITE_ORIGIN, SITE_URL, asset } from "@/lib/site";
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
} from "@/lib/seo";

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
  // 注: manifest は metadata では指定しない。Next が basePath を削って
  // "/manifest.webmanifest"(= photo-ai-studio.com 配信時に LP のマニフェストを指す)に
  // なるため、<head> に手動で basePath 付きの <link rel="manifest"> を出力する(下部参照)。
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
    images: [{ url: OG_IMAGE, width: 1024, height: 1024, alt: "NDLab" }],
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
      <head>
        {/* basePath(/ndlab)付きの絶対パスで明示。photo-ai-studio.com 配信時に
            LP の /manifest.webmanifest を誤って参照しないようにするための手動指定。 */}
        <link rel="manifest" href={asset("/manifest.webmanifest")} />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-black">
        {/* 全ページ共通の構造化データ: 組織・制作者・アプリ本体 */}
        <JsonLd
          data={[organizationSchema(), personSchema(), webApplicationSchema()]}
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
