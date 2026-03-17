import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, ArrowLeft, Bot } from 'lucide-react';
import { SEOHead } from '@/components';

export default function NotFoundPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const lang = i18n.language;

  return (
    <>
      <SEOHead titleKey="meta.notFoundTitle" descKey="meta.homeDesc" path="/404" />

      <main className="flex min-h-screen items-center justify-center bg-white px-4 dark:bg-surface-900">
        <div className="text-center">
          <div className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30">
            <Bot className="h-16 w-16 text-brand-600 animate-bounce" />
          </div>

          <h1 className="text-6xl font-extrabold text-surface-900 dark:text-white sm:text-8xl">404</h1>
          <h2 className="mt-4 text-2xl font-bold text-surface-900 dark:text-white">{t('notFound.title')}</h2>
          <p className="mt-2 text-lg text-surface-600 dark:text-surface-400">{t('notFound.subtitle')}</p>
          <p className="mt-2 text-surface-500">{t('notFound.description')}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to={`/${lang}`}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <Home className="h-4 w-4" />
              {t('notFound.goHome')}
            </Link>
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-lg border border-surface-300 px-6 py-3 text-sm font-semibold text-surface-700 hover:bg-surface-100 dark:border-surface-600 dark:text-surface-300 dark:hover:bg-surface-800"
            >
              <ArrowLeft className="h-4 w-4" />
              {t('notFound.goBack')}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
