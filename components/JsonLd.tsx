// 構造化データ(JSON-LD)を <script type="application/ld+json"> として出力する。
// 1 つでも配列でも受け取り、配列は @graph としてまとめて 1 タグに出力する。
type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  const json = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : data;
  return (
    <script
      type="application/ld+json"
      // 信頼できる自前データのみ。XSS 対策に "<" をエスケープ。
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(json).replace(/</g, "\\u003c"),
      }}
    />
  );
}
