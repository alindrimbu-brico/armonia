import { motion } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { useLang } from '../i18n/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { brand, pick } from '../data/content';
import { BUY_LINKS, BUY_META, type BuyKey } from '../config/links';

const BASE = import.meta.env.BASE_URL;

export function BookProduct() {
  const { lang, t } = useLang();
  const reduced = useReducedMotion();

  const cover =
    lang === 'ro'
      ? `${BASE}covers/COVER_ARMONIA_front_RO.png`
      : `${BASE}covers/COVER_HARMONY_front_EN.png`;

  const activeLinks = (Object.keys(BUY_LINKS) as BuyKey[]).filter((k) => BUY_LINKS[k]);

  const contains = [
    t('21 de scrisori scurte, una pentru fiecare zi', '21 short letters, one for each day'),
    t('O practică a zilei la capătul fiecăreia', 'A practice for the day at the close of each'),
    t('21 de maxime de ținut minte', '21 maxims to keep'),
    t('Trei cărți: Temelia, Stăpânirea, Armonia', 'Three books: Foundation, Mastery, Harmony'),
  ];

  return (
    <section id="carte" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        {/* Cover */}
        <Reveal>
          <motion.div
            whileHover={reduced ? undefined : { rotate: -1.5, y: -6 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="relative mx-auto w-full max-w-xs"
          >
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-marigold/25 via-lagoon/15 to-plum/20 blur-2xl" />
            <img
              src={cover}
              alt={t(
                `Coperta cărții ${brand.title_ro} de ${brand.author}`,
                `Cover of the book ${brand.title_en} by ${brand.author}`
              )}
              width={420}
              height={630}
              loading="lazy"
              className="w-full rounded-lg shadow-warm ring-1 ring-gold/30"
            />
          </motion.div>
        </Reveal>

        {/* Details */}
        <Reveal delay={0.1}>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
              {t('Cartea', 'The Book')}
            </p>
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
              {pick(brand, 'title', lang)}
            </h2>
            <p className="mt-2 font-serif text-lg italic text-ink-soft">
              {pick(brand, 'subtitle', lang)}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {t('de', 'by')} {brand.author}
            </p>

            <ul className="mt-6 space-y-2.5">
              {contains.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-gold-deep" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-paper-deep/70 px-3 py-1 text-xs font-medium text-ink-soft">
                {t('Carte tipărită', 'Printed book')}
              </span>
              <span className="rounded-full bg-paper-deep/70 px-3 py-1 text-xs font-medium text-ink-soft">
                {t('Ebook', 'Ebook')}
              </span>
            </div>

            {activeLinks.length > 0 ? (
              <div className="mt-7 flex flex-wrap gap-3">
                {activeLinks.map((k) => (
                  <a
                    key={k}
                    href={BUY_LINKS[k]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper-light shadow-soft transition-transform hover:-translate-y-0.5"
                  >
                    {lang === 'ro' ? BUY_META[k].ro : BUY_META[k].en}
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-7 rounded-2xl border border-dashed border-gold/40 bg-panel/60 px-5 py-3 text-sm italic text-ink-soft">
                {t('În curând disponibilă pentru comandă.', 'Available to order soon.')}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
