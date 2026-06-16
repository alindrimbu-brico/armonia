import { Reveal } from '../components/Reveal';
import { Emblem } from '../components/Emblem';
import { useLang } from '../i18n/LangContext';
import { brand } from '../data/content';

// Editable author note — placeholder copy, no invented personal facts.
const AUTHOR_NOTE = {
  ro: 'Alin-Dragoș scrie despre felul în care adevărurile vechi pot fi trăite astăzi — simplu, cu mâinile, nu doar cu mintea. „Armonia" e încercarea lui de a pune filozofia înapoi acolo unde îi e locul: în viața de zi cu zi.',
  en: 'Alin-Dragoș writes about how old truths can be lived today — simply, with the hands, not only the mind. "Harmony" is his attempt to put philosophy back where it belongs: in everyday life.',
};

export function Author() {
  const { lang, t } = useLang();

  return (
    <section id="autor" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <div className="mx-auto mb-6 flex justify-center">
            <Emblem size={64} title={brand.author} />
          </div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
            {t('Autorul', 'The Author')}
          </p>
          <h2 className="font-display text-4xl font-semibold text-ink">{brand.author}</h2>
          <p className="mx-auto mt-5 max-w-xl font-serif text-lg leading-relaxed text-ink-soft">
            {lang === 'ro' ? AUTHOR_NOTE.ro : AUTHOR_NOTE.en}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
