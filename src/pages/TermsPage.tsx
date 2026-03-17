import { useTranslation } from 'react-i18next';
import { SEOHead } from '@/components';

export default function TermsPage() {
  const { t } = useTranslation();

  const sections = [
    { titleKey: 'section1Title', contentKey: 'section1' },
    { titleKey: 'section2Title', contentKey: 'section2' },
    { titleKey: 'section3Title', contentKey: 'section3' },
    { titleKey: 'section4Title', contentKey: 'section4' },
    { titleKey: 'section5Title', contentKey: 'section5' },
    { titleKey: 'section6Title', contentKey: 'section6' },
    { titleKey: 'section7Title', contentKey: 'section7' },
    { titleKey: 'section8Title', contentKey: 'section8' },
  ];

  return (
    <>
      <SEOHead titleKey="meta.termsTitle" descKey="meta.termsDesc" path="/terms" />

      <main className="bg-white pt-24 pb-20 dark:bg-surface-900">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('terms.title')}</h1>
          <p className="mt-2 text-sm text-surface-500">{t('terms.lastUpdated')}</p>
          <p className="mt-6 text-surface-600 dark:text-surface-400">{t('terms.intro')}</p>

          <div className="mt-10 space-y-8">
            {sections.map((s) => (
              <section key={s.titleKey}>
                <h2 className="text-xl font-bold text-surface-900 dark:text-white">{t(`terms.${s.titleKey}`)}</h2>
                <p className="mt-3 text-surface-600 dark:text-surface-400">{t(`terms.${s.contentKey}`)}</p>
              </section>
            ))}

            <div className="rounded-lg border border-surface-200 bg-surface-50 p-4 dark:border-surface-700 dark:bg-surface-800">
              <p className="text-sm text-surface-600 dark:text-surface-400">{t('terms.contactEmail')}</p>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
