import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Navbar, Footer, CookieBanner, ScrollToTop } from '@/components';
import '@/i18n';

const HomePage = lazy(() => import('@/pages/HomePage'));
const OverviewPage = lazy(() => import('@/pages/OverviewPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));
const TermsPage = lazy(() => import('@/pages/TermsPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-surface-900">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
    </div>
  );
}

function ScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      // Delay slightly to let lazy-loaded page render
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function LangSync() {
  const { lang } = useParams<{ lang: string }>();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (lang && (lang === 'en' || lang === 'sv') && i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n]);

  return null;
}

function Layout() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<><LangSync /><HomePage /></>} />
            <Route path="/overview" element={<><LangSync /><OverviewPage /></>} />
            <Route path="/about" element={<><LangSync /><AboutPage /></>} />
            <Route path="/privacy" element={<><LangSync /><PrivacyPage /></>} />
            <Route path="/terms" element={<><LangSync /><TermsPage /></>} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ScrollToTop />
      <CookieBanner />
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTopOnNavigate />
        <Routes>
          <Route path="/" element={<Navigate to={`/${localStorage.getItem('sq-lang') || 'en'}`} replace />} />
          <Route path="/:lang/*" element={<Layout />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
}
