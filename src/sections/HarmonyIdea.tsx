import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { useLang } from '../i18n/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { brand, pick } from '../data/content';
import { ACCENTS } from '../theme/bookColors';

// Scattered start positions that resolve onto a calm horizontal line.
const SEEDS = [
  { sx: -120, sy: -40 },
  { sx: 90, sy: -70 },
  { sx: -70, sy: 60 },
  { sx: 140, sy: 30 },
  { sx: 20, sy: -90 },
  { sx: -150, sy: 10 },
  { sx: 60, sy: 80 },
];

export function HarmonyIdea() {
  const { lang, t } = useLang();
  const reduced = useReducedMotion();

  return (
    <section id="idee" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
            {t('Ideea', 'The Idea')}
          </p>
        </Reveal>

        {/* Notes that settle into one line — instruments finding the same note. */}
        <div className="relative mx-auto mb-10 flex h-16 max-w-md items-center justify-center gap-3">
          {SEEDS.map((s, i) => (
            <motion.span
              key={i}
              className="block h-4 w-4 rounded-full"
              style={{ backgroundColor: ACCENTS[i % ACCENTS.length] }}
              initial={reduced ? false : { x: s.sx, y: s.sy, opacity: 0, scale: 0.6 }}
              whileInView={reduced ? undefined : { x: 0, y: 0, opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 1.1,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}
        </div>

        <Reveal delay={0.1}>
          <blockquote className="font-display text-2xl font-medium leading-snug text-ink sm:text-3xl md:text-4xl">
            <span className="text-gold-deep">“</span>
            {pick(brand, 'epigraph', lang)}
            <span className="text-gold-deep">”</span>
          </blockquote>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-8 max-w-xl space-y-4 font-serif text-base leading-relaxed text-ink-soft">
            <p>
              {t(
                'Armonia nu e liniștea celui fără griji, ci ordinea lăuntrică a omului care și-a pus lucrurile la locul lor. Un singur instrument acordat nu face muzică; o face întregul, când nu se mai bate cap în cap.',
                'Harmony is not the calm of a man without cares, but the inner order of one who has set his things in their proper place. A single tuned instrument makes no music; the whole does, when it no longer works against itself.'
              )}
            </p>
            <p>
              {t(
                'Forma ta cea mai bună e clipa în care gândul, vorba și fapta încep, în sfârșit, să cânte aceeași notă.',
                'Your finest form is the moment when thought, word, and deed begin, at last, to sound the same note.'
              )}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
