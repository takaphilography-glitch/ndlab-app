import { Youtube, Instagram, ExternalLink } from "lucide-react";
import { SupportSection } from "@/components/SupportSection";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-black">
      <div className="max-w-2xl mx-auto px-4 py-8 text-center space-y-4">
        <SupportSection />
        <div className="flex items-center justify-center gap-3">
          <a
            href="https://www.youtube.com/@takaphilography"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="p-2 rounded-lg bg-bg-card hover:bg-bg-elevated border border-border text-text-secondary hover:text-white transition"
          >
            <Youtube className="w-4 h-4" />
          </a>
          <a
            href="https://x.com/takaphilography"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="p-2 rounded-lg bg-bg-card hover:bg-bg-elevated border border-border text-text-secondary hover:text-white transition"
          >
            <XIcon className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com/takaphilography/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2 rounded-lg bg-bg-card hover:bg-bg-elevated border border-border text-text-secondary hover:text-white transition"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href="https://photo-ai-studio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 rounded-lg bg-bg-card hover:bg-bg-elevated border border-border text-text-secondary hover:text-white transition flex items-center gap-1.5 text-xs"
          >
            <ExternalLink className="w-3.5 h-3.5" /> 公式サイト
          </a>
        </div>
        <div className="text-xs text-text-muted space-y-1">
          <p>NDLab — NDフィルター + CPL 露光計算ツール</p>
          <p>© 2026 Takahiro Hosoe / Photo × AI Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
