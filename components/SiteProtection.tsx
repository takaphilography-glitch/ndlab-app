"use client";
import { useEffect } from "react";
import { SITE_URL, isAllowedHost } from "@/lib/site";

/**
 * サイトの模倣・無断複製に対する軽量な抑止策(クライアント側)。
 *  1. ドメインロック: 正規ホスト以外で配信された場合 = ミラー/クローンとみなし正規サイトへ誘導
 *  2. フレーム破棄  : 他サイトの iframe 内に読み込まれた場合は最上位へ復帰(CSP の保険)
 * いずれも検索エンジンのクロール(SEO)には影響しない。
 */
export function SiteProtection() {
  useEffect(() => {
    // --- 1. ドメインロック(クローン対策) ---
    const host = window.location.hostname;
    if (!isAllowedHost(host)) {
      window.location.replace(SITE_URL);
      return;
    }

    // --- 2. フレーム破棄(他サイト埋め込み対策) ---
    try {
      if (window.top && window.top !== window.self) {
        window.top.location.href = window.location.href;
      }
    } catch {
      window.location.href = SITE_URL;
    }
  }, []);

  return null;
}
