// サブディレクトリ配信用のベースパス。
// このアプリは /ndlab 配下で配信される(LP プロジェクトの Vercel Rewrites 経由)。
// next.config.mjs の basePath と必ず一致させること。
// - <Link> / next/image は basePath により自動補正されるが、
//   素の <img src="/..."> や manifest / Service Worker のパスは自動補正されないため asset() で補正する。
export const BASE_PATH = "/ndlab";

// 静的アセット(public 配下)への絶対パスに BASE_PATH を付与する。
// 例: asset("/icon-192.png") => "/ndlab/icon-192.png"
export function asset(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

// サイトの正規オリジン(metadataBase = OG/canonical の絶対 URL 解決に使用)。
export const SITE_ORIGIN = "https://photo-ai-studio.com";

// サイトの正規 URL(robots / sitemap で共通使用)。サブディレクトリを含む実 URL。
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

// 正規ホスト名の許可リスト(ドメインロック = クローン対策)。
// - localhost / 127.0.0.1 : ローカル開発
// - *.vercel.app          : 本番エイリアス + プレビューデプロイ
// - photo-ai-studio.com   : 本番独自ドメイン(LP 経由のリライト元ホスト)
export const ALLOWED_HOSTS = [
  // 本番エイリアス(ndlab.vercel.app は別ユーザーが取得済みのため -delta が実エイリアス)
  "ndlab-delta.vercel.app",
  "photo-ai-studio.com",
  "www.photo-ai-studio.com",
];

export function isAllowedHost(hostname: string): boolean {
  if (!hostname) return true; // SSR など hostname 不明時は許可(誤爆防止)
  if (hostname === "localhost" || hostname === "127.0.0.1") return true;
  if (hostname.endsWith(".vercel.app")) return true;
  return ALLOWED_HOSTS.includes(hostname);
}
