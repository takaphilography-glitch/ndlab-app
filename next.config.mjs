/** @type {import('next').NextConfig} */

// 全ページ共通のセキュリティヘッダー。SEO には影響しない。
// 第三者による iframe 埋め込み(クローン)・MIME 詐称・リファラ漏洩を防止する。
const securityHeaders = [
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig = {
  poweredByHeader: false,
  // サブディレクトリ配信。アプリ全体を /ndlab 配下で動作させる。
  // - 本番(独自ドメイン): https://photo-ai-studio.com/ndlab (LP の Vercel Rewrites 経由)
  // - 既存(vercel.app)  : https://ndlab.vercel.app/ndlab
  basePath: "/ndlab",
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Service Worker は basePath 配下に置くが、キャッシュ抑止ヘッダを付与する。
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // ルート直アクセス(/)を /ndlab へ誘導。
      {
        source: "/",
        destination: "/ndlab",
        basePath: false,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
