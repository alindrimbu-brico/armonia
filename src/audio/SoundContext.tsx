import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

interface SoundState {
  enabled: boolean;
  toggle: () => void;
  /** Play a soft consonant chord. No-op while muted. */
  playChord: (semitoneOffset?: number) => void;
}

const SoundContext = createContext<SoundState | null>(null);

// A gentle major-ish triad in a low, warm register (Hz).
const BASE_CHORD = [261.63, 329.63, 392.0]; // C4 E4 G4

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false); // muted by default — never autoplay
  const ctxRef = useRef<AudioContext | null>(null);

  const ensureCtx = useCallback(() => {
    if (!ctxRef.current) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (Ctor) ctxRef.current = new Ctor();
    }
    return ctxRef.current;
  }, []);

  const playChord = useCallback(
    (semitoneOffset = 0) => {
      if (!enabled) return;
      const ctx = ensureCtx();
      if (!ctx) return;
      if (ctx.state === 'suspended') void ctx.resume();

      const now = ctx.currentTime;
      const factor = Math.pow(2, semitoneOffset / 12);
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.06, now + 0.08);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
      master.connect(ctx.destination);

      BASE_CHORD.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq * factor;
        const g = ctx.createGain();
        g.gain.value = 1 - i * 0.18;
        osc.connect(g).connect(master);
        osc.start(now + i * 0.04);
        osc.stop(now + 1.7);
      });
    },
    [enabled, ensureCtx]
  );

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) {
        // Resume on the user gesture that enabled sound.
        const ctx = ensureCtx();
        if (ctx?.state === 'suspended') void ctx.resume();
      }
      return next;
    });
  }, [ensureCtx]);

  const value = useMemo<SoundState>(
    () => ({ enabled, toggle, playChord }),
    [enabled, toggle, playChord]
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSound(): SoundState {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be used within SoundProvider');
  return ctx;
}
