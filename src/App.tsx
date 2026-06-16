import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Home } from './pages/Home';
import { ScrollToTop } from './components/ScrollToTop';
import { useReducedMotion } from './hooks/useReducedMotion';

// Reading pages are lazy-loaded — they pull in the full letter texts.
const LetterPage = lazy(() =>
  import('./pages/LetterPage').then((m) => ({ default: m.LetterPage }))
);

function PageFade({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const location = useLocation();
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen app-bg" aria-hidden="true" />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageFade><Home /></PageFade>} />
            <Route path="/scrisoare/:n" element={<PageFade><LetterPage /></PageFade>} />
            <Route path="/letter/:n" element={<PageFade><LetterPage /></PageFade>} />
            <Route path="*" element={<PageFade><Home /></PageFade>} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </>
  );
}

export default App;
