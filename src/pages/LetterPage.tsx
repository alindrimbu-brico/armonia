import { useEffect } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '../components/Header';
import { Footer } from '../sections/Footer';
import { useLang } from '../i18n/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { letterPath } from '../i18n/routes';
import {
  getLetter,
  getLetterFull,
  letters,
  pick,
  ROMAN_ORDER,
  brand,
} from '../data/content';
import { bookPalette } from '../theme/bookColors';

export function LetterPage() {
  const { n = '' } = useParams();
  const { lang, t, setLang } = useLang();
  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  // The URL prefix is the source of truth for language.
  const routeLang: 'ro' | 'en' = pathname.startsWith('/letter') ? 'en' : 'ro';
  useEffect(() => {
    if (lang !== routeLang) setLang(routeLang);
  }, [routeLang, lang, setLang]);

  const letter = getLetter(n);
  const full = getLetterFull(n);

  useDocumentMeta({
    title: letter
      ? `${pick(letter, 'title', routeLang)} · ${pick(brand, 'title', routeLang)}`
      : pick(brand, 'title', routeLang),
    description: letter ? pick(letter, 'maxim', routeLang) : pick(brand, 'tagline', routeLang),
    lang: routeLang,
  });

  if (!letter) {
    return <Navigate to="/" replace />;
  }

  const palette = bookPalette(letter.book);
  const idx = ROMAN_ORDER.indexOf(letter.n);
  const prev = idx > 0 ? letters[idx - 1] : undefined;
  const next = idx < letters.length - 1 ? letters[idx + 1] : undefined;

  const body = routeLang === 'ro' ? full?.body_ro : full?.body_en;

  return (
    <div
      className="app-bg paper-grain relative min-h-screen"
      style={{ background: `linear-gradient(180deg, ${palette.soft}, transparent 30%)` }}
    >
      <Header />
      <main className="mx-auto max-w-2xl px-4 pb-24 pt-28 sm:pt-32">
        <motion.article
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to="/#gradina"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-gold-deep"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M14 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t('Toate scrisorile', 'All letters')}
          </Link>

          <p
            className="mt-8 text-xs font-semibold uppercase tracking-[0.24em]"
            style={{ color: palette.a }}
          >
            {t('Scrisoarea', 'Letter')} {letter.n} · {pick(letter, 'book', routeLang)}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {pick(letter, 'title', routeLang)}
          </h1>

          <div className="mt-4 h-1 w-20 rounded-full" style={{ background: `linear-gradient(90deg, ${palette.a}, ${palette.b})` }} />

          {/* Full body */}
          <div className="mt-8 space-y-5 font-serif text-lg leading-relaxed text-ink/90">
            {body && body.length > 0 ? (
              body.map((para, i) => <p key={i}>{para}</p>)
            ) : (
              <p className="italic text-ink-soft">
                {t('Text integral în curând.', 'Full text coming soon.')}
              </p>
            )}
          </div>

          {/* Practice */}
          <div
            className="mt-10 rounded-3xl border p-6"
            style={{ borderColor: `${palette.a}44`, background: palette.soft }}
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: palette.a }}>
              {t('Practica zilei', 'Practice for the day')}
            </p>
            <p className="font-serif italic leading-relaxed text-ink-soft">
              {pick(letter, 'practice', routeLang)}
            </p>
          </div>

          {/* Maxim */}
          <blockquote className="mt-8 border-l-4 pl-5 font-display text-2xl font-medium leading-snug text-ink" style={{ borderColor: palette.a }}>
            “{pick(letter, 'maxim', routeLang)}”
          </blockquote>
        </motion.article>

        {/* Prev / next */}
        <nav className="mt-14 flex items-stretch justify-between gap-4" aria-label={t('Navigare scrisori', 'Letter navigation')}>
          {prev ? (
            <Link
              to={letterPath(prev.n, routeLang)}
              className="group flex flex-1 flex-col rounded-2xl border border-gold/25 bg-panel/70 p-4 transition-colors hover:border-gold"
            >
              <span className="text-xs uppercase tracking-wider text-ink-soft">{t('Înainte', 'Previous')}</span>
              <span className="mt-1 font-display font-semibold text-ink">
                {prev.n} · {pick(prev, 'title', routeLang)}
              </span>
            </Link>
          ) : (
            <span className="flex-1" />
          )}
          {next ? (
            <Link
              to={letterPath(next.n, routeLang)}
              className="group flex flex-1 flex-col rounded-2xl border border-gold/25 bg-panel/70 p-4 text-right transition-colors hover:border-gold"
            >
              <span className="text-xs uppercase tracking-wider text-ink-soft">{t('Următoarea', 'Next')}</span>
              <span className="mt-1 font-display font-semibold text-ink">
                {next.n} · {pick(next, 'title', routeLang)}
              </span>
            </Link>
          ) : (
            <span className="flex-1" />
          )}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
