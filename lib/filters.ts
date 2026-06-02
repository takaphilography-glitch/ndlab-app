// NDフィルター + CPLフィルターのデータ定義。
// 計算は「光量倍率(factor)」に基づく。stops は表示・参考用。
// factor = 2 ^ stops の関係(ND2 = 1段 = ×2、ND1000 ≒ 10段 = ×1000)。

export interface NdFilter {
  /** 計算・選択管理に使う一意キー(例: "ND8") */
  name: string;
  /** 光量倍率(露光時間がこの倍だけ伸びる) */
  factor: number;
  /** 減光段数(stop) */
  stops: number;
}

export interface CplFilter {
  /** 計算・選択管理に使う一意キー(例: "超薄型") */
  name: string;
  /** ボタン/見出し表示名 */
  displayName: string;
  /** 光量倍率 */
  factor: number;
  /** 減光段数(stop) */
  stops: number;
  /** 種別の短い説明 */
  description: string;
  /** 代表的なメーカー・製品例 */
  examples: string[];
}

// ── NDフィルター ──────────────────────────────────────────
// ND400 は公称「約9段」だが、メーカー実測では約8.6段(×400)が一般的なため
// factor=400 / stops=8.6 を採用する(指示書の最終仕様準拠)。
export const ND_FILTERS: NdFilter[] = [
  { name: "ND2", factor: 2, stops: 1 },
  { name: "ND4", factor: 4, stops: 2 },
  { name: "ND8", factor: 8, stops: 3 },
  { name: "ND16", factor: 16, stops: 4 },
  { name: "ND32", factor: 32, stops: 5 },
  { name: "ND64", factor: 64, stops: 6 },
  { name: "ND400", factor: 400, stops: 8.6 },
  { name: "ND1000", factor: 1000, stops: 10 },
];

// ── CPLフィルター(3種類)──────────────────────────────────
// 透過率(=減光量)はモデルで差があるため、市場の実測レンジを 3 段階に整理。
export const CPL_FILTERS: CplFilter[] = [
  {
    name: "超薄型",
    displayName: "超薄型 CPL",
    factor: 2.3, // ×2.3 ≒ -1.2 stop
    stops: 1.2,
    description: "高透過HTC型の最新CPL",
    examples: [
      "マルミ EXUS Circular P.L Mark II",
      "マルミ PRIME Plasma Sputtering C-P.L",
      "その他 高透過HTC タイプ",
    ],
  },
  {
    name: "薄型",
    displayName: "薄型 CPL",
    factor: 2.83, // 2^1.5 ≒ ×2.83 ≒ -1.5 stop
    stops: 1.5,
    description: "中間値の CPL",
    examples: ["Kenko 薄めCPL", "マルミ EXUS(初代)", "Kenko PRO1D 等"],
  },
  {
    name: "標準",
    displayName: "標準 CPL",
    factor: 4.0, // ×4 = -2 stop
    stops: 2.0,
    description: "従来の一般的な CPL",
    examples: ["Kenko 標準CPL", "ハクバ サーキュラーPL", "一般的な従来型CPL"],
  },
];

// 計算用に名前 → factor を一括参照できるマップ。
export const FILTER_BY_NAME: Record<string, { factor: number; stops: number }> =
  Object.fromEntries(
    [...ND_FILTERS, ...CPL_FILTERS].map((f) => [
      f.name,
      { factor: f.factor, stops: f.stops },
    ]),
  );

// 1 フィルターあたりの最大選択回数(重ねづかいの上限)。
export const MAX_COUNT = 10;

// ── ND ボタンの「実際のフィルター濃度」を表すグレーを段数から生成 ──
// ND2(1段)= 明るめのグレー、ND1000(10段)= 黒に近いグレー、その間はグラデーション。
// 視認性のため、明るい背景には黒文字・暗い背景には白文字を返す。
export function ndShade(stops: number): { bg: string; fg: string; subFg: string } {
  const MIN_S = 1; // ND2
  const MAX_S = 10; // ND1000
  const t = Math.min(1, Math.max(0, (stops - MIN_S) / (MAX_S - MIN_S)));
  // 明度 62%(薄い)→ 9%(黒に近い)を線形補間。ND は中性灰のため無彩色。
  const L = Math.round(62 - t * 53);
  const bg = `hsl(0,0%,${L}%)`;
  const light = L > 46;
  return {
    bg,
    fg: light ? "#0a0a0a" : "#ffffff",
    subFg: light ? "rgba(0,0,0,0.65)" : "rgba(255,255,255,0.7)",
  };
}
