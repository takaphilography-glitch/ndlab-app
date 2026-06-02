import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 撮影現場で目に優しい黒基調 + 高コントラストのアクセント
        "bg-base": "#000000",
        "bg-card": "#0d0d0f",
        "bg-elevated": "#16161a",
        "text-primary": "#ffffff",
        "text-secondary": "#c7ccd4",
        "text-muted": "#7a808c",
        // ND = シアン系 / CPL = アンバー系で役割を色分け
        "accent-nd": "#22d3ee",
        "accent-nd-glow": "#22d3ee66",
        "accent-cpl": "#fbbf24",
        "accent-cpl-glow": "#fbbf2466",
        result: "#4ade80",
        "result-glow": "#4ade8066",
        danger: "#f87171",
        border: "#26262c",
      },
      fontFamily: {
        sans: ['"Noto Sans JP"', "sans-serif"],
        num: ['"Inter"', '"Noto Sans JP"', "sans-serif"],
      },
      boxShadow: {
        "glow-nd": "0 0 24px #22d3ee55",
        "glow-cpl": "0 0 24px #fbbf2455",
        "glow-result": "0 0 36px #4ade8055",
      },
    },
  },
  plugins: [],
};
export default config;
