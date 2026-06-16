import { useSound } from '../audio/SoundContext';
import { useLang } from '../i18n/LangContext';

export function SoundToggle({ className = '' }: { className?: string }) {
  const { enabled, toggle } = useSound();
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      title={enabled ? t('Oprește sunetul', 'Mute sound') : t('Pornește sunetul', 'Enable sound')}
      aria-label={enabled ? t('Oprește sunetul', 'Mute sound') : t('Pornește sunetul', 'Enable sound')}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-panel/70 text-ink-soft backdrop-blur transition-colors hover:text-ink ${className}`}
    >
      {enabled ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
          <path d="M16 8c1.2 1 2 2.4 2 4s-.8 3-2 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18.5 5.5C20.6 7 22 9.3 22 12s-1.4 5-3.5 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
          <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}
