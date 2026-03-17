import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, X } from 'lucide-react';

interface CookiePrefs {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = 'sq-cookie-consent';

export default function CookieBanner() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [prefs, setPrefs] = useState<CookiePrefs>({ necessary: true, analytics: false, marketing: false });

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  const save = (p: CookiePrefs) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4" role="dialog" aria-label={t('cookie.title')}>
      <div className="mx-auto max-w-2xl rounded-2xl border border-surface-200 bg-white p-6 shadow-2xl dark:border-surface-700 dark:bg-surface-900">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-brand-600" />
            <h3 className="font-semibold text-surface-900 dark:text-white">{t('cookie.title')}</h3>
          </div>
          <button onClick={() => save({ necessary: true, analytics: false, marketing: false })} className="text-surface-400 hover:text-surface-600 dark:hover:text-surface-300" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-surface-600 dark:text-surface-400">{t('cookie.description')}</p>

        {showCustomize && (
          <div className="mb-5 space-y-3 rounded-lg border border-surface-200 bg-surface-50 p-4 dark:border-surface-700 dark:bg-surface-800">
            <label className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-surface-900 dark:text-white">{t('cookie.necessary')}</span>
                <p className="text-xs text-surface-500">{t('cookie.necessaryDesc')}</p>
              </div>
              <input type="checkbox" checked disabled className="h-4 w-4 rounded accent-brand-600" />
            </label>
            <label className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-surface-900 dark:text-white">{t('cookie.analytics')}</span>
                <p className="text-xs text-surface-500">{t('cookie.analyticsDesc')}</p>
              </div>
              <input type="checkbox" checked={prefs.analytics} onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })} className="h-4 w-4 rounded accent-brand-600" />
            </label>
            <label className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-surface-900 dark:text-white">{t('cookie.marketing')}</span>
                <p className="text-xs text-surface-500">{t('cookie.marketingDesc')}</p>
              </div>
              <input type="checkbox" checked={prefs.marketing} onChange={(e) => setPrefs({ ...prefs, marketing: e.target.checked })} className="h-4 w-4 rounded accent-brand-600" />
            </label>
          </div>
        )}

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          {showCustomize ? (
            <button onClick={() => save(prefs)} className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
              {t('cookie.savePreferences')}
            </button>
          ) : (
            <>
              <button onClick={() => save({ necessary: true, analytics: false, marketing: false })} className="rounded-lg border border-surface-300 px-5 py-2.5 text-sm font-medium text-surface-700 hover:bg-surface-100 dark:border-surface-600 dark:text-surface-300 dark:hover:bg-surface-800">
                {t('cookie.rejectAll')}
              </button>
              <button onClick={() => setShowCustomize(true)} className="rounded-lg border border-surface-300 px-5 py-2.5 text-sm font-medium text-surface-700 hover:bg-surface-100 dark:border-surface-600 dark:text-surface-300 dark:hover:bg-surface-800">
                {t('cookie.customize')}
              </button>
              <button onClick={() => save({ necessary: true, analytics: true, marketing: true })} className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
                {t('cookie.acceptAll')}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
