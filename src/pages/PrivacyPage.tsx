import { useTranslation } from 'react-i18next';
import { SEOHead } from '@/components';

export default function PrivacyPage() {
  const { t } = useTranslation();

  const sections = [
    { titleKey: 'section1Title', contentKey: 'section1' },
    { titleKey: 'section2Title', contentKey: 'section2', listKey: 'section2List' },
    { titleKey: 'section3Title', contentKey: 'section3', listKey: 'section3List' },
    { titleKey: 'section4Title', listKey: 'section4List' },
    { titleKey: 'section5Title', contentKey: 'section5' },
    { titleKey: 'section6Title', contentKey: 'section6', listKey: 'section6List' },
    { titleKey: 'section7Title', contentKey: 'section7' },
    { titleKey: 'section8Title', contentKey: 'section8' },
    { titleKey: 'section9Title', contentKey: 'section9' },
  ];

  return (
    <>
      <SEOHead titleKey="meta.privacyTitle" descKey="meta.privacyDesc" path="/privacy" />

      <main className="bg-white pt-24 pb-20 dark:bg-surface-900">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('privacy.title')}</h1>
          <p className="mt-2 text-sm text-surface-500">{t('privacy.lastUpdated')}</p>
          <p className="mt-6 text-surface-600 dark:text-surface-400">{t('privacy.intro')}</p>

          <div className="mt-10 space-y-8">
            {sections.map((s) => (
              <section key={s.titleKey}>
                <h2 className="text-xl font-bold text-surface-900 dark:text-white">{t(`privacy.${s.titleKey}`)}</h2>
                {s.contentKey && <p className="mt-3 text-surface-600 dark:text-surface-400">{t(`privacy.${s.contentKey}`)}</p>}
                {s.listKey && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-surface-600 dark:text-surface-400">
                    {(t(`privacy.${s.listKey}`, { returnObjects: true }) as string[]).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="rounded-lg border border-surface-200 bg-surface-50 p-4 dark:border-surface-700 dark:bg-surface-800">
              <p className="text-sm text-surface-600 dark:text-surface-400">{t('privacy.contactEmail')}</p>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
