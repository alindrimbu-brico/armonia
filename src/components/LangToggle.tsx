import { useLang } from '../i18n/LangContext';

export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={`inline-flex items-center rounded-full border border-gold/40 bg-panel/70 p-0.5 backdrop-blur ${className}`}
      role="group"
      aria-label={lang === 'ro' ? 'Schimbă limba' : 'Change language'}
    >
      {(['ro', 'en'] as const).map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-colors ${
              active ? 'bg-gold-deep text-paper-light shadow-sm' : 'text-ink-soft hover:text-ink'
            }`}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
