"use client";

import { useState } from "react";
import { Coffee, Check, Copy } from "lucide-react";

const BUY_ME_A_COFFEE_URL = "https://buymeacoffee.com/takaphilography";
const PAYPAY_ID = "@hosoetakahiro";

// 開発支援(任意)。Buy Me a Coffee リンクと PayPay ID(タップでコピー)。
export function SupportSection() {
  const [copied, setCopied] = useState(false);

  function copyPayPayId() {
    navigator.clipboard?.writeText(PAYPAY_ID).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      },
      () => {
        /* クリップボード非対応時は何もしない(ID は画面上に表示済み) */
      },
    );
  }

  return (
    <section
      aria-labelledby="support-heading"
      className="rounded-2xl bg-bg-card border border-accent-cpl/30 p-5 mb-8 text-left"
    >
      <h3
        id="support-heading"
        className="text-base font-bold text-accent-cpl mb-1"
      >
        💝 開発支援（任意）
      </h3>
      <p className="text-xs text-text-secondary leading-relaxed mb-4">
        NDLab は無料で公開しています。もし撮影現場で役に立ったら、開発の継続を応援いただけると嬉しいです。
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={BUY_ME_A_COFFEE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Buy Me a Coffee を新しいタブで開く"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#ffdd00] text-[#1a1208] font-bold text-sm hover:brightness-105 transition"
        >
          <Coffee className="w-4 h-4" aria-hidden="true" /> Buy Me a Coffee
        </a>
        <button
          type="button"
          onClick={copyPayPayId}
          aria-label={`PayPay ID ${PAYPAY_ID} をコピー`}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#ff0033] to-[#ff4d6d] text-white font-bold text-sm hover:brightness-110 transition"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" /> コピーしました
            </>
          ) : (
            <>
              💴 PayPay ID: {PAYPAY_ID}
              <Copy className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      <p className="text-[11px] text-text-muted mt-3 leading-relaxed">
        PayPay アプリの「送る」→「PayPay ID 検索」で{" "}
        <span className="font-num text-text-secondary">{PAYPAY_ID}</span>{" "}
        を検索してください。
      </p>
    </section>
  );
}
