import { motion } from 'framer-motion';
import { HarmonyField } from '../canvas/HarmonyField';
import { Emblem } from '../components/Emblem';
import { useLang } from '../i18n/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { brand, pick } from '../data/content';

export function Hero() {
  const { lang, t } = useLang();
  const reduced = useReducedMotion();

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 text-center"
    >
      {/* Generative field */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-90">
        <HarmonyField />
      </div>
      {/* Soft radial scrim behind the wordmark so text stays legible,
          while the colourful field still breathes around the edges. */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_38%_at_50%_50%,rgba(244,236,221,0.78),transparent_75%)]" />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
      <motion.div {...fade(0)} className="mb-6">
        <Emblem size={86} breathe title={pick(brand, 'title', lang)} />
      </motion.div>

      <motion.h1
        {...fade(0.1)}
        className="font-display text-[clamp(3rem,15vw,7rem)] font-semibold leading-none tracking-tight text-ink md:text-8xl"
      >
        {pick(brand, 'title', lang)}
      </motion.h1>

      <motion.p
        {...fade(0.25)}
        className="mt-5 max-w-xl text-balance font-serif text-lg italic text-ink-soft sm:text-xl"
      >
        {pick(brand, 'subtitle', lang)}
      </motion.p>

      <motion.p
        {...fade(0.35)}
        className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-gold-deep"
      >
        {pick(brand, 'tagline', lang)}
      </motion.p>

      <motion.div {...fade(0.5)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#idee"
          className="rounded-full bg-ink px-7 py-3 text-sm font-semibold text-paper-light shadow-warm transition-transform hover:-translate-y-0.5"
        >
          {t('Începe', 'Begin')}
        </a>
        <a
          href="#carte"
          className="rounded-full border border-gold-deep/50 px-7 py-3 text-sm font-semibold text-ink transition-colors hover:bg-gold/15"
        >
          {t('Cumpără cartea', 'Buy the book')}
        </a>
      </motion.div>
      </div>

      {!reduced && (
        <motion.div
          className="absolute bottom-7 left-1/2 -translate-x-1/2 text-gold-deep"
          animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      )}
    </section>
  );
}
