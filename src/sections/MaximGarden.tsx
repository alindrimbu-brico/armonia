import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { useLang } from '../i18n/LangContext';
import { useSound } from '../audio/SoundContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { letterPath } from '../i18n/routes';
import { letters, getLetter, pick, type Letter } from '../data/content';
import { bookPalette } from '../theme/bookColors';

export function MaximGarden() {
  const { lang, t } = useLang();
  const { playChord } = useSound();
  const reduced = useReducedMotion();
  const [openN, setOpenN] = useState<string | null>(null);

  const open = (n: string) => {
    setOpenN(n);
    playChord(2);
  };

  const openLetter: Letter | undefined = openN ? getLetter(openN) : undefined;
  const openPalette = openLetter ? bookPalette(openLetter.book) : bookPalette(3);

  return (
    <section id="gradina" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
              {t('Grădina', 'The Garden')}
            </p>
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              {t('Cele 21 de maxime', 'The 21 maxims')}
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-serif text-ink-soft">
              {t(
                'Cuvintele scurte sunt cuie: bătute des, țin greutatea unei vieți. Atinge un card.',
                'Short words are nails: driven often, they hold the weight of a life. Touch a card.'
              )}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {letters.map((l, i) => {
            const palette = bookPalette(l.book);
            return (
              <motion.button
                key={l.n}
                type="button"
                onClick={() => open(l.n)}
                initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reduced ? undefined : { y: -5, scale: 1.02 }}
                className="group relative flex min-h-[140px] flex-col justify-between overflow-hidden rounded-3xl border border-gold/20 bg-panel/80 p-4 text-left shadow-soft transition-shadow hover:shadow-warm"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1 opacity-70 transition-opacity group-hover:opacity-100"
                  style={{ background: `linear-gradient(90deg, ${palette.a}, ${palette.b})` }}
                />
                <span
                  className="font-display text-sm font-bold"
                  style={{ color: palette.a }}
                >
                  {l.n}
                </span>
                <span className="mt-2 font-serif text-sm leading-snug text-ink">
                  “{pick(l, 'maxim', lang)}”
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {openLetter && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button
              type="button"
              aria-label={t('Închide', 'Close')}
              onClick={() => setOpenN(null)}
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={pick(openLetter, 'title', lang)}
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 20 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg overflow-hidden rounded-4xl border border-gold/25 bg-panel p-8 shadow-warm sm:p-10"
            >
              <div
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ background: `linear-gradient(90deg, ${openPalette.a}, ${openPalette.b})` }}
              />
              <button
                type="button"
                onClick={() => setOpenN(null)}
                aria-label={t('Închide', 'Close')}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper hover:text-ink"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>

              <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: openPalette.a }}>
                {t('Scrisoarea', 'Letter')} {openLetter.n} · {pick(openLetter, 'book', lang)}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                {pick(openLetter, 'title', lang)}
              </h3>
              <blockquote className="mt-4 font-display text-xl font-medium leading-snug text-ink">
                “{pick(openLetter, 'maxim', lang)}”
              </blockquote>
              <div className="mt-5 rounded-2xl bg-paper/70 p-4">
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  {t('Practica zilei', 'Practice for the day')}
                </p>
                <p className="font-serif text-sm leading-relaxed text-ink-soft">
                  {pick(openLetter, 'practice', lang)}
                </p>
              </div>
              <Link
                to={letterPath(openLetter.n, lang)}
                onClick={() => setOpenN(null)}
                className="mt-6 inline-flex rounded-full px-6 py-2.5 text-sm font-semibold text-paper-light shadow-soft transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: openPalette.a }}
              >
                {t('Citește scrisoarea întreagă', 'Read the whole letter')}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
