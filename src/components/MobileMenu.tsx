import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Emblem } from './Emblem';
import { LangToggle } from './LangToggle';
import { useLang } from '../i18n/LangContext';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { brand, pick } from '../data/content';

interface NavItem {
  href: string;
  label: string;
}

interface MobileMenuProps {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  nav: NavItem[];
}

/**
 * Mobile navigation: a hamburger button (shown < md) that opens a calm,
 * parchment panel with the section links. Accessible — Esc to close, focus
 * moved into the panel and restored on close, background scroll locked,
 * gentle motion that honours prefers-reduced-motion.
 */
export function MobileMenu({ open, onOpen, onClose, nav }: MobileMenuProps) {
  const { lang, t } = useLang();
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Lock background scroll, wire Esc, and move focus into the panel while open.
  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current; // capture for focus restoration on close
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);

    const firstLink = panelRef.current?.querySelector<HTMLElement>('a, button');
    firstLink?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      trigger?.focus();
    };
  }, [open, onClose]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={onOpen}
        aria-label={t('Deschide meniul', 'Open menu')}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-haspopup="dialog"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-panel/70 text-ink backdrop-blur transition-colors hover:text-gold-deep"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Scrim */}
            <button
              type="button"
              aria-label={t('Închide meniul', 'Close menu')}
              onClick={onClose}
              className="absolute inset-0 bg-ink/30 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              id="mobile-menu-panel"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={t('Meniu', 'Menu')}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="app-bg paper-grain absolute inset-x-0 top-0 overflow-hidden rounded-b-4xl border-b border-gold/25 px-6 pb-9 pt-4 shadow-warm"
            >
              <div className="mx-auto flex max-w-6xl items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Emblem size={34} title={pick(brand, 'title', lang)} />
                  <span className="font-display text-lg font-semibold tracking-wide text-ink">
                    {pick(brand, 'title', lang)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('Închide meniul', 'Close menu')}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-panel/70 text-ink transition-colors hover:text-gold-deep"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <nav className="mt-7 flex flex-col" aria-label={t('Navigare', 'Navigation')}>
                {nav.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    initial={reduced ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: reduced ? 0 : 0.06 + i * 0.06 }}
                    className="border-b border-gold/15 py-3.5 font-display text-2xl font-medium text-ink transition-colors hover:text-gold-deep"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>

              <div className="mt-7 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-gold-deep">
                  {pick(brand, 'imprint', lang)}
                </span>
                <LangToggle />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
