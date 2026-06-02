// 露光計算のコアロジック。UI から独立した純粋関数として実装し、
// 将来 SS教科書などへコンポーネント/関数単位で再利用できるようにする。
import { FILTER_BY_NAME } from "@/lib/filters";

// フィルター選択状態: { フィルター名: 選択回数 }
export type FilterSelection = Record<string, number>;

/**
 * シャッタースピード入力を秒に変換する。
 * - "1/125" のような分数 → 0.008
 * - "0.5" / "8" のような小数 → そのまま秒
 * 不正値は NaN を返す(呼び出し側でバリデーション)。
 */
export function parseShutterSpeed(input: string): number {
  const s = input.trim();
  if (s === "") return NaN;

  if (s.includes("/")) {
    const parts = s.split("/");
    if (parts.length !== 2) return NaN;
    const num = Number(parts[0]);
    const denom = Number(parts[1]);
    if (!isFinite(num) || !isFinite(denom) || denom === 0) return NaN;
    return num / denom;
  }

  const v = Number(s);
  return isFinite(v) ? v : NaN;
}

/** 入力文字列が有効なシャッタースピードか(数値・「/」のみ、0より大)。 */
export function isValidShutterInput(input: string): boolean {
  const s = input.trim();
  if (s === "") return false;
  // 許可文字: 数字・小数点・スラッシュのみ
  if (!/^[0-9./]+$/.test(s)) return false;
  const v = parseShutterSpeed(s);
  return isFinite(v) && v > 0;
}

/**
 * 元の露光時間(秒)とフィルター選択から、実際の露光時間(秒)を計算する。
 * 総合倍率 = Π (filter.factor ^ count)。
 */
export function calculateExposureTime(
  baseTime: number,
  filters: FilterSelection,
): number {
  let totalFactor = 1;
  for (const [name, count] of Object.entries(filters)) {
    if (!count) continue;
    const filter = FILTER_BY_NAME[name];
    if (filter) {
      totalFactor *= Math.pow(filter.factor, count);
    }
  }
  return baseTime * totalFactor;
}

/** 選択中フィルターの合計減光段数(stop)。 */
export function totalStops(filters: FilterSelection): number {
  let stops = 0;
  for (const [name, count] of Object.entries(filters)) {
    if (!count) continue;
    const filter = FILTER_BY_NAME[name];
    if (filter) stops += filter.stops * count;
  }
  return stops;
}

/** 総合光量倍率(×N)。 */
export function totalFactor(filters: FilterSelection): number {
  let f = 1;
  for (const [name, count] of Object.entries(filters)) {
    if (!count) continue;
    const filter = FILTER_BY_NAME[name];
    if (filter) f *= Math.pow(filter.factor, count);
  }
  return f;
}

// 小数を最大 maxFrac 桁で丸めつつ、末尾の不要なゼロを除去して文字列化する。
// 例: trimDecimal(0.8, 2) => "0.8" / trimDecimal(8, 1) => "8"
function trimDecimal(n: number, maxFrac: number): string {
  return parseFloat(n.toFixed(maxFrac)).toString();
}

/**
 * 秒数を人間が読みやすい露光時間表記に整形する。
 * - 1秒未満で「1/N秒」が正確に表せる高速シャッター → "1/125秒""1/3秒"
 * - それ以外の1秒未満(0.8 等のキリの良い小数)        → "0.8秒"(四捨五入で歪めない)
 * - 1〜60秒未満  → "8秒" / "8.5秒"
 * - 1〜60分未満  → "2分30秒"
 * - 1時間以上    → "1時間2分30秒"
 */
export function formatExposureTime(seconds: number): string {
  if (!isFinite(seconds) || seconds <= 0) return "—";

  if (seconds < 1) {
    const denom = 1 / seconds;
    const rounded = Math.round(denom);
    // 「1/N秒」表記は 1/3秒 以上の高速側でのみ採用し、かつ実値を誤差3%以内で
    // 正確に表せる場合に限る。これにより 0.8秒 が "1/1秒" に化けるのを防ぐ。
    if (rounded >= 3 && Math.abs(1 / rounded - seconds) / seconds < 0.03) {
      return `1/${rounded}秒`;
    }
    // 0.8・0.5 などはそのまま小数で表示(入力値を四捨五入しない)。
    return `${trimDecimal(seconds, 2)}秒`;
  } else if (seconds < 60) {
    // 1〜10秒は小数1桁まで、10秒以上は整数で十分
    return seconds < 10 ? `${trimDecimal(seconds, 1)}秒` : `${Math.round(seconds)}秒`;
  } else if (seconds < 3600) {
    const min = Math.floor(seconds / 60);
    const sec = Math.round(seconds % 60);
    return sec === 0 ? `${min}分` : `${min}分${sec}秒`;
  } else if (seconds < 86400) {
    const hour = Math.floor(seconds / 3600);
    const min = Math.floor((seconds % 3600) / 60);
    const sec = Math.round(seconds % 60);
    let out = `${hour}時間`;
    if (min) out += `${min}分`;
    if (sec) out += `${sec}秒`;
    return out;
  } else {
    // 1日以上の極端な長秒は 日/時間/分 まで(秒は補助行で別途表示)。
    const day = Math.floor(seconds / 86400);
    const hour = Math.floor((seconds % 86400) / 3600);
    const min = Math.floor((seconds % 3600) / 60);
    let out = `${day}日`;
    if (hour) out += `${hour}時間`;
    if (min) out += `${min}分`;
    return out;
  }
}

/**
 * 総秒数を桁区切り付きで表示する補助フォーマット(時間単位表示の下に併記する用)。
 * 例: 1874625 => "1,874,625秒" / 930 => "930秒"
 */
export function formatTotalSeconds(seconds: number): string {
  if (!isFinite(seconds) || seconds <= 0) return "";
  const rounded =
    seconds >= 100 ? Math.round(seconds) : Math.round(seconds * 100) / 100;
  return `${rounded.toLocaleString("en-US")}秒`;
}

/** 入力欄に表示するための補助: 元の露光時間を整形(分数入力をそのまま見せたい場合用)。 */
export function formatBaseTime(seconds: number): string {
  return formatExposureTime(seconds);
}
