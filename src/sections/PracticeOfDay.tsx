import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { useLang } from '../i18n/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { letterPath } from '../i18n/routes';
import { letters, pick, dayIndex } from '../data/content';
import { bookPalette } from '../theme/bookColors';

export function PracticeOfDay() {
  const { lang, t } = useLang();
  const reduced = useReducedMotion();
  // Deterministic per calendar day — the same practice for everyone today.
  const [idx, setIdx] = useState(() => dayIndex(letters.length));
  const [manual, setManual] = useState(false);

  const letter = letters[idx];
  const palette = bookPalette(letter.book);

  const another = () => {
    setManual(true);
    setIdx((p) => (p + 1 + Math.floor(Math.random() * (letters.length - 1))) % letters.length);
  };

  return (
    <section
      id="practica"
      className="relative px-4 py-24 sm:py-32"
      style={{ background: `linear-gradient(180deg, transparent, ${palette.soft}, transparent)` }}
    >
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
            {manual ? t('O practică', 'A practice') : t('Practica de azi', "Today's practice")}
          </p>
          <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
            {t('Un singur lucru de făcut', 'One thing to do')}
          </h2>
          <p className="mt-3 font-serif text-ink-soft">
            {t(
              'Filozofia care coboară în mâini devine caracter.',
              'Philosophy that descends into the hands becomes character.'
            )}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-4xl border border-gold/25 bg-panel/90 p-8 shadow-warm sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={letter.n}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="mx-auto mb-5 h-11 w-11 rounded-full"
                  style={{ background: `radial-gradient(circle at 30% 30%, ${palette.b}, ${palette.a})` }}
                />
                <p className="font-serif text-lg leading-relaxed text-ink sm:text-xl">
                  {pick(letter, 'practice', lang)}
                </p>
                <p className="mt-5 text-sm italic text-ink-soft">
                  — {t('din Scrisoarea', 'from Letter')}{' '}
                  <Link
                    to={letterPath(letter.n, lang)}
                    className="font-semibold underline-offset-2 hover:underline"
                    style={{ color: palette.a }}
                  >
                    {letter.n} · {pick(letter, 'title', lang)}
                  </Link>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <button
            type="button"
            onClick={another}
            className="mt-6 rounded-full border border-gold/40 px-6 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
          >
            {t('Altă practică', 'Another practice')}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
