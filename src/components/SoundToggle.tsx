import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  getSoundMuted,
  subscribeSoundMute,
  toggleSoundMuted,
} from '../utils/soundEffects';

export function SoundToggle() {
  const [muted, setMuted] = useState<boolean>(() => getSoundMuted());

  useEffect(() => {
    return subscribeSoundMute(setMuted);
  }, []);

  return (
    <button
      type="button"
      onClick={() => toggleSoundMuted()}
      aria-label={muted ? 'Enable subtle UI sound effects' : 'Mute UI sound effects'}
      aria-pressed={!muted}
      className={`fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all duration-200 shadow-[0_10px_28px_rgba(0,0,0,0.6)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF] ${
        muted
          ? 'bg-[#090A0F]/92 border-white/12 text-zinc-400 hover:text-white hover:border-white/25'
          : 'bg-[#0E1320]/95 border-[#00E5FF]/55 text-cyan-200 shadow-[0_0_24px_rgba(0,229,255,0.22)]'
      }`}
    >
      {muted ? (
        <VolumeX className="w-4 h-4 text-zinc-400" aria-hidden="true" />
      ) : (
        <Volume2 className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
      )}
      <span>{muted ? 'Sound Off' : 'Sound On'}</span>
    </button>
  );
}
