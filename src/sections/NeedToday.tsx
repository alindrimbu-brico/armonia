import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { useLang } from '../i18n/LangContext';
import { useSound } from '../audio/SoundContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { letterPath } from '../i18n/routes';
import { situations, getLetter, pick, type Situation } from '../data/content';
import { bookPalette } from '../theme/bookColors';

export function NeedToday() {
  const { lang, t } = useLang();
  const { playChord } = useSound();
  const reduced = useReducedMotion();
  const [active, setActive] = useState<Situation | null>(null);

  const choose = (s: Situation) => {
    setActive(s);
    playChord(0);
  };

  const surprise = () => {
    const pool = situations.filter((s) => s.key !== active?.key);
    const next = pool[Math.floor(Math.random() * pool.length)];
    choose(next);
  };

  const letter = active ? getLetter(active.n) : undefined;
  const palette = letter ? bookPalette(letter.book) : bookPalette(3);

  return (
    <section
      id="azi"
      className="relative px-4 py-24 sm:py-32"
      style={{ background: 'linear-gradient(180deg, transparent, rgba(250,246,239,0.6), transparent)' }}
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
              {t('Busola lăuntrică', 'Your inner compass')}
            </p>
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              {t('De ce ai nevoie azi?', 'What do you need today?')}
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-serif text-ink-soft">
              {t(
                'Alege cum te simți acum. Vei primi un gând de ținut minte și un singur lucru de făcut azi.',
                'Choose how you feel right now. You will receive a thought to keep and one small thing to do today.'
              )}
            </p>
          </div>
        </Reveal>

        {/* Situation chips */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {situations.map((s) => {
              const isActive = active?.key === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => choose(s)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? 'border-transparent text-paper-light shadow-soft'
                      : 'border-gold/35 bg-panel/70 text-ink-soft hover:border-gold hover:text-ink'
                  }`}
                  style={isActive ? { backgroundColor: palette.a } : undefined}
                >
                  {lang === 'ro' ? s.ro : s.en}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Result card — blooms into place */}
        <div className="mt-10 min-h-[1px]">
          <AnimatePresence mode="wait">
            {letter && active && (
              <motion.div
                key={active.key}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto max-w-2xl overflow-hidden rounded-4xl border border-gold/25 bg-panel/90 p-8 shadow-warm sm:p-10"
                style={{ boxShadow: `0 24px 60px -28px ${palette.a}66` }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ background: `linear-gradient(90deg, ${palette.a}, ${palette.b})` }}
                />
                <p
                  className="text-xs font-semibold uppercase tracking-[0.22em]"
                  style={{ color: palette.a }}
                >
                  {t('Scrisoarea', 'Letter')} {letter.n} · {pick(letter, 'book', lang)}
                </p>
                <blockquote className="mt-4 font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
                  “{pick(letter, 'maxim', lang)}”
                </blockquote>

                <div className="mt-7 rounded-2xl bg-paper/70 p-5">
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-gold-deep">
                    {t('Practica zilei', 'Practice for the day')}
                  </p>
                  <p className="font-serif leading-relaxed text-ink-soft">
                    {pick(letter, 'practice', lang)}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to={letterPath(letter.n, lang)}
                    className="rounded-full px-6 py-2.5 text-sm font-semibold text-paper-light shadow-soft transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: palette.a }}
                  >
                    {t('Citește scrisoarea întreagă', 'Read the whole letter')}
                  </Link>
                  <button
                    type="button"
                    onClick={surprise}
                    className="rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
                  >
                    {t('Surprinde-mă', 'Surprise me')}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* App teaser */}
        <Reveal delay={0.15}>
          <p className="mx-auto mt-12 max-w-xl text-center font-serif text-sm italic text-ink-soft/80">
            {t(
              'În curând, o aplicație care îți va da soluția potrivită în orice clipă.',
              'Coming soon: an app that gives you the right insight for any moment.'
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
