import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { useLang } from '../i18n/LangContext';
import { books, letters, pick } from '../data/content';
import { bookPalette } from '../theme/bookColors';

const BOOK_BLURB: Record<number, { ro: string; en: string }> = {
  1: {
    ro: 'Întoarcerea la tine, timpul, clipa de față. Nimic nu se zidește pe nisip; întâi se sapă până la piatră.',
    en: 'Returning to yourself, time, the present moment. Nothing is built on sand; first you dig to stone.',
  },
  2: {
    ro: 'Mânia, frica, dorința, durerea. Arta de a fi stăpân în casa propriului suflet.',
    en: 'Anger, fear, desire, loss. The art of being master in the house of your own soul.',
  },
  3: {
    ro: 'Prietenia, bunătatea, munca cu rost, moartea care ne învață să trăim. Aici se strâng firele.',
    en: 'Friendship, kindness, meaningful work, the death that teaches us to live. Here the threads gather.',
  },
};

export function ThreeBooks() {
  const { lang, t } = useLang();

  return (
    <section id="carti" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
              {t('Trei mișcări', 'Three movements')}
            </p>
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              {t('Cele trei Cărți', 'The three Books')}
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {books.map((book, i) => {
            const palette = bookPalette(book.i);
            const titles = letters.filter((l) => l.book === book.i);
            return (
              <Reveal key={book.i} delay={i * 0.1}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                  className="group relative h-full overflow-hidden rounded-4xl border border-gold/20 bg-panel/80 p-7 shadow-soft"
                >
                  <div
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-40 blur-2xl transition-opacity group-hover:opacity-70"
                    style={{ background: `radial-gradient(circle, ${palette.a}, transparent 70%)` }}
                  />
                  <div
                    className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full font-display text-lg font-semibold text-paper-light"
                    style={{ background: `linear-gradient(135deg, ${palette.a}, ${palette.b})` }}
                  >
                    {book.i}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {pick(book, 'name', lang)}
                  </h3>
                  <p className="mt-3 font-serif text-sm leading-relaxed text-ink-soft">
                    {lang === 'ro' ? BOOK_BLURB[book.i].ro : BOOK_BLURB[book.i].en}
                  </p>

                  <ul className="mt-5 space-y-1.5">
                    {titles.map((l) => (
                      <li key={l.n} className="flex items-baseline gap-2 text-sm text-ink-soft">
                        <span className="font-semibold" style={{ color: palette.a }}>
                          {l.n}
                        </span>
                        <span className="opacity-80 transition-opacity group-hover:opacity-100">
                          {pick(l, 'title', lang)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
