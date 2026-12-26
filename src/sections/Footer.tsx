import { useState, type FormEvent } from 'react';
import { Emblem } from '../components/Emblem';
import { LangToggle } from '../components/LangToggle';
import { useLang } from '../i18n/LangContext';
import { brand, pick } from '../data/content';

export function Footer() {
  const { lang, t } = useLang();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);

  // UI + validation only. Hook this up to a real service later.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      setError(true);
      return;
    }
    setError(false);
    setDone(true);
    // TODO: connect onSubmit to an email service (e.g. Buttondown / Mailchimp).
  };

  const nav = [
    { href: '#idee', label: t('Armonia', 'Harmony') },
    { href: '#azi', label: t('De ce ai nevoie azi?', 'What do you need today?') },
    { href: '#gradina', label: t('Maxime', 'Maxims') },
    { href: '#carte', label: t('Cartea', 'The Book') },
    { href: '#autor', label: t('Autorul', 'The Author') },
  ];

  return (
    <footer className="relative mt-10 border-t border-gold/20 bg-panel/60 px-4 pb-12 pt-16">
      <div className="mx-auto max-w-5xl">
        {/* App teaser + email capture */}
        <div className="mx-auto mb-14 max-w-2xl rounded-4xl border border-gold/25 bg-paper/70 p-8 text-center shadow-soft">
          <h3 className="font-display text-2xl font-semibold text-ink">
            {t('În curând: o aplicație', 'Coming soon: an app')}
          </h3>
          <p className="mx-auto mt-3 max-w-lg font-serif text-ink-soft">
            {t(
              'O aplicație care, în funcție de situația ta, îți oferă pe loc un citat sau o explicație — filozofică, spirituală și psihologică.',
              'An app that, depending on your situation, gives you the right insight on the spot — philosophical, spiritual, and psychological.'
            )}
          </p>

          {done ? (
            <p className="mt-6 font-medium text-sage">
              {t('Mulțumim! Te anunțăm când e gata.', "Thank you! We'll let you know when it's ready.")}
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row" noValidate>
              <label htmlFor="footer-email" className="sr-only">
                {t('Adresa ta de email', 'Your email address')}
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(false);
                }}
                placeholder={t('email@exemplu.ro', 'you@example.com')}
                aria-invalid={error}
                className={`flex-1 rounded-full border bg-panel px-5 py-3 text-sm text-ink outline-none transition-colors ${
                  error ? 'border-terracotta' : 'border-gold/40 focus:border-gold-deep'
                }`}
              />
              <button
                type="submit"
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper-light transition-transform hover:-translate-y-0.5"
              >
                {t('Anunță-mă', 'Notify me')}
              </button>
            </form>
          )}
          {error && (
            <p className="mt-2 text-sm text-terracotta">
              {t('Te rugăm introdu un email valid.', 'Please enter a valid email.')}
            </p>
          )}
        </div>

        <div className="gold-rule mb-10" />

        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <div className="flex flex-col items-center gap-2 text-center">
            <Emblem size={44} title={pick(brand, 'title', lang)} />
            <div className="text-center">
              <p className="font-display text-lg font-semibold text-ink">{pick(brand, 'title', lang)}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">
                {pick(brand, 'imprint', lang)}
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-center" aria-label={t('Subsol', 'Footer')}>
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-ink-soft hover:text-gold-deep">
                {item.label}
              </a>
            ))}
          </nav>

          <LangToggle />
        </div>

        <p className="mt-10 text-center text-xs text-ink-soft/70">
          © {new Date().getFullYear()} {brand.author} · {pick(brand, 'imprint', lang)}
        </p>
      </div>
    </footer>
  );
}
