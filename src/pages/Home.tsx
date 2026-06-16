import { Header } from '../components/Header';
import { Hero } from '../sections/Hero';
import { HarmonyIdea } from '../sections/HarmonyIdea';
import { NeedToday } from '../sections/NeedToday';
import { ThreeBooks } from '../sections/ThreeBooks';
import { MaximGarden } from '../sections/MaximGarden';
import { PracticeOfDay } from '../sections/PracticeOfDay';
import { BookProduct } from '../sections/BookProduct';
import { Author } from '../sections/Author';
import { Footer } from '../sections/Footer';
import { useLang } from '../i18n/LangContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { brand, pick } from '../data/content';

const BASE = import.meta.env.BASE_URL;

export function Home() {
  const { lang } = useLang();

  useDocumentMeta({
    title: `${pick(brand, 'title', lang)} — ${pick(brand, 'subtitle', lang)}`,
    description: pick(brand, 'tagline', lang),
    lang,
    image: `${BASE}og-image.svg`,
  });

  return (
    <div className="app-bg paper-grain relative">
      <Header />
      <main>
        <Hero />
        <HarmonyIdea />
        <NeedToday />
        <ThreeBooks />
        <MaximGarden />
        <PracticeOfDay />
        <BookProduct />
        <Author />
      </main>
      <Footer />
    </div>
  );
}
