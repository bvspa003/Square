import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import squareLogo from '@/assets/images/logo transwithout name.png';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lang = i18n.language;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const links = [
    { to: `/${lang}`, label: t('nav.home') },
    { to: `/${lang}/overview`, label: t('nav.overview') },
    { to: `/${lang}/about`, label: t('nav.about') },
  ];

  const isActive = (to: string) => {
    if (to === `/${lang}`) return location.pathname === `/${lang}` || location.pathname === `/${lang}/`;
    return location.pathname.startsWith(to);
  };

  // When not scrolled (transparent bg over dark hero), use light text/icons
  const onHero = !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-lg backdrop-blur-md dark:bg-surface-900/90'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" role="navigation" aria-label={t('nav.home')}>
        <Link to={`/${lang}`} className="flex items-center gap-2" aria-label="Square Transport">
          <img src={squareLogo} alt="Square" className={`h-8 w-8 transition-all duration-300 ${onHero ? 'invert' : 'dark:invert'}`} />
          <span className={`text-lg font-bold transition-colors duration-300 ${onHero ? 'text-white' : 'text-surface-900 dark:text-white'}`}>Square</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? onHero
                      ? 'bg-white/15 text-white'
                      : 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                    : onHero
                      ? 'text-white/80 hover:bg-white/10 hover:text-white'
                      : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900 dark:text-surface-300 dark:hover:bg-surface-800 dark:hover:text-white'
                }`}
                aria-current={isActive(link.to) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={() => {
              const newLang = lang === 'en' ? 'sv' : 'en';
              const pathWithoutLang = location.pathname.replace(/^\/(en|sv)/, '') || '/';
              i18n.changeLanguage(newLang);
              navigate(`/${newLang}${pathWithoutLang === '/' ? '' : pathWithoutLang}`, { replace: true });
            }}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand-500 ${
              onHero
                ? 'text-white hover:bg-white/15'
                : 'text-surface-700 hover:bg-surface-200 dark:text-surface-300 dark:hover:bg-surface-700'
            }`}
            aria-label={t('lang.switchTo')}
          >
            <span className="text-base leading-none">{lang === 'en' ? '🇸🇪' : '🇬🇧'}</span>
            <span className="hidden sm:inline">{lang === 'en' ? 'SV' : 'EN'}</span>
          </button>
          <button
            onClick={toggleTheme}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-brand-500 ${
              onHero
                ? 'text-white hover:bg-white/15'
                : 'hover:bg-surface-200 dark:hover:bg-surface-700'
            }`}
            aria-label={theme === 'dark' ? t('theme.light') : t('theme.dark')}
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className={`h-5 w-5 ${onHero ? 'text-white' : 'text-surface-700'}`} />
            )}
          </button>
          <Link
            to={`/${lang}/about#contact`}
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          >
            {t('nav.getStarted')}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`flex h-10 w-10 items-center justify-center rounded-lg md:hidden ${
            onHero
              ? 'text-white hover:bg-white/15'
              : 'hover:bg-surface-100 dark:hover:bg-surface-800'
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-white p-6 shadow-2xl transition-transform duration-300 dark:bg-surface-900 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="text-lg font-bold text-surface-900 dark:text-white">Square</span>
            <button
              onClick={() => setIsOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                  isActive(link.to)
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                    : 'text-surface-600 hover:bg-surface-100 dark:text-surface-300 dark:hover:bg-surface-800'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-6 border-t border-surface-200 pt-6 dark:border-surface-700">
            <div className="flex items-center gap-3 mb-4">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            <Link
              to={`/${lang}/about#contact`}
              className="block w-full rounded-lg bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              onClick={() => setIsOpen(false)}
            >
              {t('nav.getStarted')}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
