import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, MapPin, Linkedin } from 'lucide-react';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-900 text-white dark:bg-surface-950" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to={`/${lang}`} className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <svg width="20" height="20" viewBox="0 0 40 40" fill="currentColor">
                  <rect x="8" y="8" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <rect x="12" y="12" width="16" height="16" rx="2" fill="currentColor"/>
                  <circle cx="20" cy="20" r="3" fill="#4c6ef5"/>
                </svg>
              </div>
              <span className="text-lg font-bold">Square</span>
            </Link>
            <p className="text-sm leading-relaxed text-surface-400">{t('footer.tagline')}</p>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-surface-300">{t('footer.company')}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to={`/${lang}/about`} className="text-surface-400 transition-colors hover:text-white">{t('footer.aboutUs')}</Link></li>
              <li><Link to={`/${lang}/overview`} className="text-surface-400 transition-colors hover:text-white">{t('footer.technology')}</Link></li>
              <li><Link to={`/${lang}/about#contact`} className="text-surface-400 transition-colors hover:text-white">{t('footer.contact')}</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-surface-300">{t('footer.legal')}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to={`/${lang}/privacy`} className="text-surface-400 transition-colors hover:text-white">{t('footer.privacyPolicy')}</Link></li>
              <li><Link to={`/${lang}/terms`} className="text-surface-400 transition-colors hover:text-white">{t('footer.termsOfService')}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-surface-300">{t('footer.contactTitle')}</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-surface-400">
                <Mail className="h-4 w-4 shrink-0" />
                <span>hello@square-transport.com</span>
              </div>
              <div className="flex items-center gap-2 text-surface-400">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{t('footer.stockholmSweden')}</span>
              </div>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://linkedin.com/company/square-transport"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-800 text-surface-400 transition-colors hover:bg-brand-600 hover:text-white"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-surface-800 pt-6 text-center text-sm text-surface-500">
          <p>{t('footer.copyright', { year })}</p>
        </div>
      </div>
    </footer>
  );
}
