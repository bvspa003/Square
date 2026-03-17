import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const toggle = () => {
    const newLang = i18n.language === 'en' ? 'sv' : 'en';
    const currentPath = location.pathname;
    const pathWithoutLang = currentPath.replace(/^\/(en|sv)/, '') || '/';
    i18n.changeLanguage(newLang);
    navigate(`/${newLang}${pathWithoutLang === '/' ? '' : pathWithoutLang}`, { replace: true });
  };

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors hover:bg-surface-200 dark:hover:bg-surface-700 focus-visible:outline-2 focus-visible:outline-brand-500"
      aria-label={t('lang.switchTo')}
    >
      <span className="text-base leading-none">{i18n.language === 'en' ? '🇸🇪' : '🇬🇧'}</span>
      <span className="hidden sm:inline">{i18n.language === 'en' ? 'SV' : 'EN'}</span>
    </button>
  );
}
