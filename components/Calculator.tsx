"use client";

import { useMemo, useRef, useState } from "react";
import { RotateCcw, Info, X } from "lucide-react";
import { ND_FILTERS, CPL_FILTERS, MAX_COUNT, ndShade } from "@/lib/filters";
import {
  type FilterSelection,
  parseShutterSpeed,
  isValidShutterInput,
  calculateExposureTime,
  totalStops,
  totalFactor,
  formatExposureTime,
  formatTotalSeconds,
} from "@/lib/calc";

// よく使うシャッタースピード(プリセット)。スマホで「/」が打てなくてもタップで入力可。
const SHUTTER_PRESETS = [
  "1/1000",
  "1/500",
  "1/250",
  "1/125",
  "1/60",
  "1/30",
  "1/15",
  "1/8",
  "1/4",
  "1/2",
  "1",
  "2",
  "5",
  "10",
  "30",
];

export function Calculator() {
  // 入力は文字列で保持(分数「1/125」をそのまま扱うため)。
  const [shutter, setShutter] = useState("");
  const [filters, setFilters] = useState<FilterSelection>({});
  // CPL ツールチップの開閉(name 単位)。
  const [openTip, setOpenTip] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 「/」をカーソル位置に挿入(スマホの数値キーパッドに「/」が無い問題への対処)。
  // onMouseDown 側で preventDefault してフォーカス(=キーボード)を保持する。
  function insertSlash() {
    const el = inputRef.current;
    if (!el) {
      setShutter((s) => s + "/");
      return;
    }
    const start = el.selectionStart ?? shutter.length;
    const end = el.selectionEnd ?? shutter.length;
    setShutter(shutter.slice(0, start) + "/" + shutter.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + 1;
      try {
        el.setSelectionRange(pos, pos);
      } catch {
        /* setSelectionRange 非対応時は無視 */
      }
    });
  }

  const inputValid = shutter.trim() === "" || isValidShutterInput(shutter);
  const baseSeconds = isValidShutterInput(shutter)
    ? parseShutterSpeed(shutter)
    : NaN;

  const hasSelection = Object.values(filters).some((c) => c > 0);

  const result = useMemo(() => {
    if (!isFinite(baseSeconds) || baseSeconds <= 0) return null;
    return calculateExposureTime(baseSeconds, filters);
  }, [baseSeconds, filters]);

  const stops = totalStops(filters);
  const factor = totalFactor(filters);

  // フィルタータップ: +1(上限 MAX_COUNT)。
  function bump(name: string) {
    setFilters((prev) => {
      const cur = prev[name] ?? 0;
      if (cur >= MAX_COUNT) return prev;
      return { ...prev, [name]: cur + 1 };
    });
  }

  // CPL は重ねづかい(2枚使い)があり得ないため、選択は ON/OFF のトグル(最大1)。
  function toggleSingle(name: string) {
    setFilters((prev) => {
      const next = { ...prev };
      if (next[name]) delete next[name];
      else next[name] = 1;
      return next;
    });
  }

  // 個別リセット(右クリック / 長押し相当 = ボタン上の小さな×)。
  function clearOne(name: string) {
    setFilters((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  function resetAll() {
    setShutter("");
    setFilters({});
    setOpenTip(null);
  }

  return (
    <div className="space-y-5">
      {/* ── 元の露光時間 入力 ── */}
      <section className="rounded-2xl bg-bg-card border border-border p-4">
        <label
          htmlFor="shutter"
          className="flex items-center gap-2 text-sm font-bold text-text-secondary mb-2"
        >
          🎯 元の露光時間（シャッタースピード）
        </label>
        <div className="flex gap-2">
          <input
            id="shutter"
            ref={inputRef}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            enterKeyHint="done"
            value={shutter}
            onChange={(e) => setShutter(e.target.value)}
            onFocus={(e) => e.currentTarget.select()}
            placeholder="1/125 または 0.5"
            aria-invalid={!inputValid}
            className={`flex-1 min-w-0 bg-bg-elevated rounded-xl px-4 py-4 text-2xl md:text-3xl font-num text-center text-white placeholder:text-text-muted/60 outline-none border transition ${
              inputValid
                ? "border-border focus:border-accent-nd focus:shadow-glow-nd"
                : "border-danger shadow-[0_0_18px_#f8717155]"
            }`}
          />
          {/* スマホのテンキーに「/」が無いため、分数入力用の「/」ボタンを常設 */}
          <button
            type="button"
            aria-label="スラッシュを入力（分数）"
            onMouseDown={(e) => e.preventDefault()}
            onClick={insertSlash}
            className="w-16 shrink-0 rounded-xl bg-bg-elevated border border-border text-3xl font-num text-accent-nd active:scale-95 hover:border-accent-nd transition"
          >
            /
          </button>
        </div>

        {/* よく使うシャッタースピード(タップで入力 → 「/」を打たなくてもOK) */}
        <div className="mt-3 -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {SHUTTER_PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setShutter(p)}
              className={`shrink-0 px-2.5 py-1.5 rounded-lg text-xs font-num border transition ${
                shutter.trim() === p
                  ? "bg-accent-nd/15 border-accent-nd text-white"
                  : "bg-bg-elevated border-border text-text-secondary hover:border-text-muted active:scale-95"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <p
          className={`mt-2 text-xs text-center ${
            inputValid ? "text-text-muted" : "text-danger"
          }`}
        >
          {inputValid
            ? "「1/125」秒でも「0.5」秒でも入力できます（「/」ボタンや上のプリセットも利用可）"
            : "数字と「/」のみ・0より大きい値を入力してください"}
        </p>
      </section>

      {/* ── 実際の露光時間 結果 ── */}
      <section
        className="rounded-2xl border p-5 text-center transition"
        style={{
          background:
            "linear-gradient(180deg, rgba(74,222,128,0.08), rgba(0,0,0,0))",
          borderColor: result ? "#4ade8055" : "#26262c",
          boxShadow: result ? "0 0 36px #4ade8033" : "none",
        }}
      >
        <p className="flex items-center justify-center gap-2 text-sm font-bold text-text-secondary mb-1">
          ⏱ 実際の露光時間
        </p>
        <p
          className={`font-num font-bold leading-tight ${
            result ? "text-result" : "text-text-muted"
          } text-4xl md:text-5xl`}
        >
          {result ? `🌟 ${formatExposureTime(result)}` : "—"}
        </p>
        {/* 分/時間/日 表示のときは、秒単位の正確な値も併記する */}
        {result !== null && result >= 60 && (
          <p className="mt-1 text-base font-num text-result/80">
            = {formatTotalSeconds(result)}
          </p>
        )}
        {result && hasSelection && (
          <p className="mt-2 text-xs text-text-muted font-num">
            合計 約{stops.toFixed(1)} stop ・ ×
            {factor >= 100 ? Math.round(factor).toLocaleString() : factor.toFixed(1)}
          </p>
        )}
        {!result && (
          <p className="mt-2 text-xs text-text-muted">
            上にシャッタースピードを入力してください
          </p>
        )}
      </section>

      {/* ── NDフィルター ── */}
      <section className="rounded-2xl bg-bg-card border border-border p-4">
        <h2 className="flex items-center gap-2 text-sm font-bold text-accent-nd mb-3">
          🎚 NDフィルター
        </h2>
        <div className="grid grid-cols-4 gap-2">
          {ND_FILTERS.map((f) => {
            const count = filters[f.name] ?? 0;
            const active = count > 0;
            return (
              <FilterButton
                key={f.name}
                active={active}
                count={count}
                accent="nd"
                shade={ndShade(f.stops)}
                onTap={() => bump(f.name)}
                onClear={() => clearOne(f.name)}
                title={f.name}
                sub={`-${f.stops}stop`}
              />
            );
          })}
        </div>
      </section>

      {/* ── CPLフィルター(3種類) ── */}
      <section className="rounded-2xl bg-bg-card border border-border p-4">
        <h2 className="flex items-center gap-2 text-sm font-bold text-accent-cpl mb-3">
          🔆 CPLフィルター
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {CPL_FILTERS.map((f) => {
            const count = filters[f.name] ?? 0;
            const active = count > 0;
            return (
              <div key={f.name} className="relative">
                <FilterButton
                  active={active}
                  count={count}
                  accent="cpl"
                  single
                  onTap={() => toggleSingle(f.name)}
                  onClear={() => clearOne(f.name)}
                  title={f.name}
                  titleSub="CPL"
                  sub={`-${f.stops.toFixed(1)} stop`}
                />
                <button
                  type="button"
                  aria-label={`${f.displayName} の詳細`}
                  onClick={() =>
                    setOpenTip((cur) => (cur === f.name ? null : f.name))
                  }
                  className="absolute top-1 right-1 p-1 rounded-md text-text-muted hover:text-white"
                >
                  <Info className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* ツールチップ(タップで詳細表示) */}
        {openTip && (
          <div className="mt-3 rounded-xl bg-bg-elevated border border-accent-cpl/40 p-3 text-sm relative">
            <button
              type="button"
              aria-label="閉じる"
              onClick={() => setOpenTip(null)}
              className="absolute top-2 right-2 p-1 rounded-md text-text-muted hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
            {CPL_FILTERS.filter((f) => f.name === openTip).map((f) => (
              <div key={f.name} className="pr-6">
                <p className="font-bold text-accent-cpl">
                  🔘 {f.displayName}（-{f.stops.toFixed(1)} stop）
                </p>
                <p className="text-text-secondary mt-1">{f.description}</p>
                <p className="text-text-muted text-xs mt-2">メーカー例：</p>
                <ul className="mt-1 space-y-0.5">
                  {f.examples.map((ex) => (
                    <li key={ex} className="text-text-secondary text-xs">
                      ✅ {ex}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── リセット ── */}
      <button
        type="button"
        onClick={resetAll}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-bg-card hover:bg-bg-elevated border border-border text-text-secondary hover:text-white transition text-sm"
      >
        <RotateCcw className="w-4 h-4" /> リセット
      </button>

      {/* ── CPL の使い分け 注意書き ── */}
      <section className="rounded-2xl bg-bg-card border border-border p-4 text-sm">
        <h3 className="font-bold text-text-secondary mb-3">💡 CPL の使い分け</h3>
        <ul className="space-y-3">
          {CPL_FILTERS.map((f) => (
            <li key={f.name}>
              <p className="font-bold text-accent-cpl">
                🔘 {f.displayName}（-{f.stops.toFixed(1)} stop）
              </p>
              <p className="text-text-secondary text-xs mt-0.5">
                {f.description}
              </p>
              <p className="text-text-muted text-xs mt-0.5">
                例：{f.examples.slice(0, 2).join(" / ")} 等
              </p>
            </li>
          ))}
        </ul>
        <p className="text-text-muted text-xs mt-4 leading-relaxed border-t border-border pt-3">
          ※ 実際の露光減衰は使用条件・フィルターのモデルで多少変動する場合があります。
          表示値は目安としてご利用ください。
        </p>
      </section>
    </div>
  );
}

// 共通フィルターボタン。タップで +1、選択中は色変化 + 回数バッジ + 個別クリア。
// shade を渡すと、ボタン背景を実際のフィルター濃度を表すグレーで塗る(ND 用)。
function FilterButton({
  active,
  count,
  accent,
  shade,
  single,
  onTap,
  onClear,
  title,
  titleSub,
  sub,
}: {
  active: boolean;
  count: number;
  accent: "nd" | "cpl";
  shade?: { bg: string; fg: string; subFg: string };
  /** ON/OFF トグル(最大1)。回数バッジと個別クリアを出さない。CPL 用。 */
  single?: boolean;
  onTap: () => void;
  onClear: () => void;
  title: string;
  titleSub?: string;
  sub: string;
}) {
  const ring =
    accent === "nd"
      ? "border-accent-nd bg-accent-nd/15 shadow-glow-nd text-white"
      : "border-accent-cpl bg-accent-cpl/15 shadow-glow-cpl text-white";
  const badge = accent === "nd" ? "bg-accent-nd text-black" : "bg-accent-cpl text-black";

  // 濃度グレーを敷く場合は背景/文字色をインラインで指定し、選択時は枠とグローで示す。
  const shadedClass = active
    ? "border-2 border-accent-nd shadow-glow-nd"
    : "border border-border hover:brightness-110 active:scale-95";
  const plainClass = active
    ? ring
    : "border border-border bg-bg-elevated text-text-secondary hover:border-text-muted active:scale-95";

  return (
    <button
      type="button"
      onClick={onTap}
      aria-pressed={active}
      style={shade ? { backgroundColor: shade.bg, color: shade.fg } : undefined}
      className={`relative w-full rounded-xl px-1 py-3 min-h-[64px] flex flex-col items-center justify-center gap-0.5 transition select-none ${
        shade ? shadedClass : plainClass
      }`}
    >
      <span className="font-bold text-sm md:text-base leading-tight">
        {title}
        {titleSub && (
          <span className="block text-[10px] font-normal opacity-80 leading-none">
            {titleSub}
          </span>
        )}
      </span>
      <span
        className="text-[10px] font-num opacity-80"
        style={shade ? { color: shade.subFg, opacity: 1 } : undefined}
      >
        {sub}
      </span>

      {/* ND は回数バッジ + 個別クリア。CPL(single) は重ねづかい不可のためチェックのみ。 */}
      {active && single && (
        <span
          className={`absolute -top-2 -left-2 w-[22px] h-[22px] rounded-full text-[11px] font-bold flex items-center justify-center ${badge}`}
        >
          ✓
        </span>
      )}
      {active && !single && (
        <>
          <span
            className={`absolute -top-2 -left-2 min-w-[22px] h-[22px] px-1 rounded-full text-[11px] font-bold font-num flex items-center justify-center ${badge}`}
          >
            ×{count}
          </span>
          <span
            role="button"
            tabIndex={-1}
            aria-label={`${title} を解除`}
            onClick={(e) => {
              e.stopPropagation();
              onClear();
            }}
            className="absolute -bottom-2 -right-2 w-5 h-5 rounded-full bg-bg-base border border-border text-text-muted flex items-center justify-center hover:text-danger"
          >
            <X className="w-3 h-3" />
          </span>
        </>
      )}
    </button>
  );
}
