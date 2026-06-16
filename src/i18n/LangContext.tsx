import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Lang } from '../data/content';

interface LangState {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (ro: string, en: string) => string;
}

const LangContext = createContext<LangState | null>(null);

const STORAGE_KEY = 'armonia.lang';

function detectInitial(): Lang {
  if (typeof window === 'undefined') return 'ro';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'ro' || stored === 'en') return stored;
  const nav = window.navigator.language?.toLowerCase() ?? '';
  // Default to Romanian, but honour an English-first browser on first visit.
  return nav.startsWith('en') ? 'en' : 'ro';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitial);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LangState>(
    () => ({
      lang,
      setLang: setLangState,
      toggle: () => setLangState((p) => (p === 'ro' ? 'en' : 'ro')),
      t: (ro: string, en: string) => (lang === 'ro' ? ro : en),
    }),
    [lang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang(): LangState {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}
