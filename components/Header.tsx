import Link from "next/link";
import { Youtube, Instagram, ExternalLink } from "lucide-react";

// X(旧Twitter)アイコンは lucide に無いため、簡易 SVG を自前定義。
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

const SNS = [
  {
    href: "https://www.youtube.com/@takaphilography",
    label: "YouTube",
    icon: Youtube,
  },
  {
    href: "https://x.com/takaphilography",
    label: "X",
    icon: XIcon,
  },
  {
    href: "https://www.instagram.com/takaphilography/",
    label: "Instagram",
    icon: Instagram,
  },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-black/85 border-b border-border">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* ロゴ = トップ(計算ツール)へ戻るリンク */}
        <Link href="/" aria-label="NDLab トップへ" className="flex-shrink-0 group">
          <span className="block text-xl md:text-2xl font-bold tracking-tight bg-gradient-to-r from-accent-nd to-accent-cpl bg-clip-text text-transparent leading-none group-hover:brightness-110 transition">
            NDLab
          </span>
          <p className="text-[10px] md:text-xs text-text-muted tracking-wider mt-0.5">
            Photo × AI Studio Presents
          </p>
        </Link>
        <nav className="flex items-center gap-1.5">
          {SNS.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2 rounded-lg bg-bg-card hover:bg-bg-elevated border border-border text-text-secondary hover:text-white transition"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
          <a
            href="https://photo-ai-studio.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="公式サイト"
            className="hidden sm:flex p-2 rounded-lg bg-bg-card hover:bg-bg-elevated border border-border text-text-secondary hover:text-white transition"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
