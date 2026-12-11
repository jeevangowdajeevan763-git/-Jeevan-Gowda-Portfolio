import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { playEasterEggChord } from '../utils/soundEffects';

export function EasterEggOverlay() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    let buffer = '';

    const triggerEgg = () => {
      setActive(true);
      playEasterEggChord();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActive(false);
        return;
      }

      // Shortcut: Ctrl+Shift+K
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        triggerEgg();
        return;
      }

      // Never interfere with typing inside forms, inputs, or the developer terminal
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-8);
        if (buffer.endsWith('jeevan') || buffer.endsWith('devmode')) {
          buffer = '';
          triggerEgg();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!active) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/84"
      role="dialog"
      aria-modal="true"
      aria-label="Secret JG Developer Surprise"
      onClick={() => setActive(false)}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl p-[1.5px] bg-gradient-to-br from-[#8B5CF6] via-[#00E5FF] to-[#60A5FA] shadow-[0_0_96px_rgba(0,229,255,0.38)] overflow-hidden"
      >
        <div className="relative rounded-[15px] bg-[#07080D] p-8 sm:p-10 text-center overflow-hidden">
          {/* Animated Kinetic JG Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full border border-[#00E5FF]/25 animate-[spin_9s_linear_infinite]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full border border-[#8B5CF6]/25 animate-[spin_13s_linear_infinite_reverse]"
          />

          <button
            type="button"
            onClick={() => setActive(false)}
            aria-label="Close secret overlay"
            className="absolute top-4 right-4 w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-[#12162A] to-[#080A12] border border-[#00E5FF]/65 flex items-center justify-center shadow-[0_0_48px_rgba(0,229,255,0.35)] mb-5"
            >
              <span className="font-display text-3xl font-extrabold tracking-widest bg-gradient-to-r from-[#E0F2FE] via-[#00E5FF] to-[#A78BFA] bg-clip-text text-transparent">
                {PROFILE.initials}
              </span>
            </motion.div>

            <p className="font-mono text-xs tracking-[0.26em] text-[#00E5FF] uppercase">
              YOU FOUND THE SECRET.
            </p>
            <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-[#E0F2FE] to-[#A78BFA] bg-clip-text text-transparent">
              WELCOME TO JEEVAN&apos;S DIGITAL WORLD.
            </h3>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-sm">
              {PROFILE.tagline}
            </p>
            <p className="mt-5 font-mono text-[11px] text-zinc-500">
              Unlocked via &quot;jeevan&quot; or Ctrl+Shift+K · Press Esc to close
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
