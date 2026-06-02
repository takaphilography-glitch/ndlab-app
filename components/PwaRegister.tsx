"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { asset } from "@/lib/site";

// beforeinstallprompt の最小型(標準 lib に含まれないため自前定義)。
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * Service Worker の登録と「ホーム画面に追加」誘導バナー。
 * - SW は /ndlab/sw.js(basePath 込み)を scope /ndlab/ で登録。
 * - インストール可能になったら控えめなバナーを表示。
 */
export function PwaRegister() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Service Worker 登録(本番のみ。dev はキャッシュ干渉を避け登録しない)。
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register(asset("/sw.js")).catch(() => {
        /* 登録失敗時はオフライン非対応のまま通常動作 */
      });
    }

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!deferred || dismissed) return null;

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-sm">
      <div className="flex items-center gap-3 rounded-xl bg-bg-elevated border border-accent-nd/50 shadow-glow-nd px-4 py-3">
        <Download className="w-5 h-5 text-accent-nd flex-shrink-0" />
        <div className="flex-1 text-xs text-text-secondary leading-snug">
          <p className="font-bold text-white">NDLab をホーム画面に追加</p>
          <p>オフラインでも現場で瞬時に起動できます</p>
        </div>
        <button
          type="button"
          onClick={async () => {
            await deferred.prompt();
            await deferred.userChoice;
            setDeferred(null);
          }}
          className="px-3 py-1.5 rounded-lg bg-accent-nd text-black text-xs font-bold whitespace-nowrap"
        >
          追加
        </button>
        <button
          type="button"
          aria-label="閉じる"
          onClick={() => setDismissed(true)}
          className="p-1 text-text-muted hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
