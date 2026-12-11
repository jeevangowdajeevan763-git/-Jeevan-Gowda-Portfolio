import { RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { IndiaClock } from './IndiaClock';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050507] py-10 px-4 sm:px-6 pb-20 sm:pb-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
          <span className="font-display font-semibold text-white">{PROFILE.name}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#00E5FF] font-mono text-[11px]">{PROFILE.tagline}</span>
          <span aria-hidden="true">·</span>
          <span>REVA University</span>
        </div>

        <IndiaClock compact />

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
            className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Replay Intro</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
