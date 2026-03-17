import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useScrollToTop } from '@/hooks';

export default function ScrollToTop() {
  const { visible, scrollToTop } = useScrollToTop();
  const { t } = useTranslation();

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg transition-all hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
      aria-label={t('scrollToTop')}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
