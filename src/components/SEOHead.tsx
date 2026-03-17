import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

interface Props {
  titleKey: string;
  descKey: string;
  path: string;
}

export default function SEOHead({ titleKey, descKey, path }: Props) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const otherLang = lang === 'en' ? 'sv' : 'en';
  const base = 'https://sqrbots.com';

  return (
    <Helmet>
      <html lang={lang} />
      <title>{t(titleKey)}</title>
      <meta name="description" content={t(descKey)} />
      <link rel="canonical" href={`${base}/${lang}${path}`} />
      <link rel="alternate" hrefLang={lang} href={`${base}/${lang}${path}`} />
      <link rel="alternate" hrefLang={otherLang} href={`${base}/${otherLang}${path}`} />
      <link rel="alternate" hrefLang="x-default" href={`${base}/en${path}`} />
      <meta property="og:title" content={t(titleKey)} />
      <meta property="og:description" content={t(descKey)} />
      <meta property="og:url" content={`${base}/${lang}${path}`} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={lang === 'sv' ? 'sv_SE' : 'en_US'} />
      <meta property="og:site_name" content="Square Transport" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t(titleKey)} />
      <meta name="twitter:description" content={t(descKey)} />
    </Helmet>
  );
}
