import { RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050507] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <span className="font-display font-semibold text-white">{PROFILE.name}</span>
          <span aria-hidden="true">·</span>
          <span>Computer Science &amp; Engineering (AI &amp; ML)</span>
          <span aria-hidden="true">·</span>
          <span>REVA University</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-orange-400 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Replay Intro</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
