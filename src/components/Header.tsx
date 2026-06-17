import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Emblem } from './Emblem';
import { LangToggle } from './LangToggle';
import { SoundToggle } from './SoundToggle';
import { MobileMenu } from './MobileMenu';
import { useLang } from '../i18n/LangContext';
import { brand, pick } from '../data/content';

export function Header() {
  const { lang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nav = [
    { href: '#idee', label: t('Armonia', 'Harmony') },
    { href: '#azi', label: t('De ce ai nevoie azi?', 'What do you need today?') },
    { href: '#gradina', label: t('Maxime', 'Maxims') },
    { href: '#carte', label: t('Cartea', 'The Book') },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-paper/85 shadow-soft backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label={pick(brand, 'title', lang)}>
          <Emblem size={36} breathe title={pick(brand, 'title', lang)} />
          <span className="font-display text-lg font-semibold tracking-wide text-ink">
            {pick(brand, 'title', lang)}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label={t('Navigare principală', 'Main navigation')}>
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-gold-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SoundToggle />
          {/* Language toggle stays visible on desktop; on mobile it lives inside the menu */}
          <div className="hidden md:block">
            <LangToggle />
          </div>
          <MobileMenu
            open={menuOpen}
            onOpen={() => setMenuOpen(true)}
            onClose={() => setMenuOpen(false)}
            nav={nav}
          />
        </div>
      </div>
    </header>
  );
}
