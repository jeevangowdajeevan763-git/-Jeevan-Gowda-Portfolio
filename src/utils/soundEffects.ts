// Procedural Web Audio API micro-interaction sound engine (muted by default)

let audioCtx: AudioContext | null = null;
let isMuted = true;
const listeners = new Set<(muted: boolean) => void>();

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function getSoundMuted(): boolean {
  return isMuted;
}

export function setSoundMuted(nextMuted: boolean): void {
  isMuted = nextMuted;
  if (!isMuted) {
    playChime(540, 0.06, 0.03);
  }
  listeners.forEach((cb) => cb(isMuted));
}

export function toggleSoundMuted(): boolean {
  setSoundMuted(!isMuted);
  return isMuted;
}

export function subscribeSoundMute(cb: (muted: boolean) => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function playChime(freq: number, duration: number, volume: number, type: OscillatorType = 'sine') {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  } catch {
    // Ignore audio context restrictions
  }
}

export function playHoverTick() {
  playChime(680, 0.04, 0.014, 'triangle');
}

export function playClickSound() {
  playChime(460, 0.07, 0.028, 'sine');
}

export function playTerminalSound() {
  playChime(760, 0.055, 0.022, 'sine');
}

export function playEasterEggChord() {
  if (isMuted) return;
  const notes = [440, 554.37, 659.25, 880];
  notes.forEach((n, idx) => {
    window.setTimeout(() => playChime(n, 0.22, 0.028, 'triangle'), idx * 55);
  });
}
