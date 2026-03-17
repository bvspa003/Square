import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight, Bot, Camera, Box, Truck, CloudRain, MapPin,
  TrendingDown, Leaf, Zap, Trophy, Check
} from 'lucide-react';
import { ScrollReveal, AnimatedCounter, SEOHead } from '@/components';
import heroVideo from '@/assets/images/Product.mp4';
import heroPoster from '@/assets/images/logo NEW1 BW 1.png';

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <>
      <SEOHead titleKey="meta.homeTitle" descKey="meta.homeDesc" path="" />

      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-surface-950 pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950/40 via-surface-950 to-surface-950" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <ScrollReveal>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t('home.hero.title')}{' '}
              <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
                {t('home.hero.titleHighlight')}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-surface-300">
              {t('home.hero.subtitle')}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to={`/${lang}/overview`}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/25"
              >
                {t('home.hero.ctaPrimary')}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={`/${lang}/about`}
                className="inline-flex items-center gap-2 rounded-lg border border-surface-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-surface-400 hover:bg-surface-800"
              >
                {t('home.hero.ctaSecondary')}
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <AnimatedCounter end={70} suffix="%" className="text-3xl font-extrabold text-white" />
                <p className="mt-1 text-sm text-surface-400">{t('home.hero.statCost')}</p>
              </div>
              <div>
                <AnimatedCounter end={90} suffix="%" className="text-3xl font-extrabold text-white" />
                <p className="mt-1 text-sm text-surface-400">{t('home.hero.statCarbon')}</p>
              </div>
              <div>
                <AnimatedCounter end={500} prefix="$" suffix="M" className="text-3xl font-extrabold text-white" />
                <p className="mt-1 text-sm text-surface-400">{t('home.hero.statMarket')}</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Video */}
          <ScrollReveal direction="right">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <video
                className="aspect-video w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster={heroPoster}
              >
                <source src={heroVideo} type="video/mp4" />
              </video>
              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" />
                  {t('home.hero.liveBadge')}
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-white py-20 dark:bg-surface-900" id="problem">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('home.problem.title')}</h2>
            <p className="mt-4 text-lg text-surface-600 dark:text-surface-400">{t('home.problem.description')}</p>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { stat: t('home.problem.stat1'), text: t('home.problem.stat1Text') },
              { stat: t('home.problem.stat2'), text: t('home.problem.stat2Text') },
              { stat: t('home.problem.stat3'), text: t('home.problem.stat3Text') },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-xl border border-surface-200 bg-surface-50 p-6 dark:border-surface-700 dark:bg-surface-800">
                  <p className="text-4xl font-extrabold text-brand-600">{item.stat}</p>
                  <p className="mt-2 text-sm text-surface-600 dark:text-surface-400">{item.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="bg-surface-50 py-20 dark:bg-surface-950" id="solution">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('home.solution.title')}</h2>
              <p className="mt-4 text-lg text-surface-600 dark:text-surface-400">{t('home.solution.description')}</p>

              <ul className="mt-8 space-y-3">
                {[
                  { icon: Camera, text: t('home.solution.feature1') },
                  { icon: Box, text: t('home.solution.feature2') },
                  { icon: Truck, text: t('home.solution.feature3') },
                  { icon: CloudRain, text: t('home.solution.feature4') },
                  { icon: MapPin, text: t('home.solution.feature5') },
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                      <Check className="h-4 w-4 text-brand-600" />
                    </div>
                    <span className="text-surface-700 dark:text-surface-300">{f.text}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/${lang}/overview`}
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
              >
                {t('home.solution.learnMore')}
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-12 shadow-xl">
                <div className="text-center">
                  <Bot className="mx-auto h-24 w-24 text-white/90" />
                  <h3 className="mt-4 text-xl font-bold text-white">{t('home.solution.robotTitle')}</h3>
                  <p className="mt-1 text-brand-200">{t('home.solution.robotDesc')}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-20 dark:bg-surface-900" id="benefits">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">
              {t('home.benefits.title')}
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              { num: 70, suffix: '%', title: t('home.benefits.cost'), desc: t('home.benefits.costDesc'), icon: TrendingDown, color: 'brand' },
              { num: 80, suffix: '%', title: t('home.benefits.energy'), desc: t('home.benefits.energyDesc'), icon: Zap, color: 'accent' },
              { num: 90, suffix: '%', title: t('home.benefits.carbon'), desc: t('home.benefits.carbonDesc'), icon: Leaf, color: 'success' },
            ].map((b, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className="group rounded-xl border border-surface-200 bg-white p-8 text-center transition-all hover:-translate-y-1 hover:shadow-lg dark:border-surface-700 dark:bg-surface-800">
                  <b.icon className={`mx-auto h-8 w-8 text-${b.color}-500 mb-4`} />
                  <AnimatedCounter end={b.num} suffix={b.suffix} className="text-4xl font-extrabold text-surface-900 dark:text-white" />
                  <h3 className="mt-2 text-lg font-semibold text-surface-900 dark:text-white">{b.title}</h3>
                  <p className="mt-2 text-sm text-surface-600 dark:text-surface-400">{b.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Market */}
      <section className="bg-surface-50 py-20 dark:bg-surface-950">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('home.market.title')}</h2>
            <p className="mt-4 text-lg text-surface-600 dark:text-surface-400">{t('home.market.description')}</p>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { value: '$500M', label: t('home.market.tam') },
              { value: '$200M', label: t('home.market.sam') },
              { value: '$15M', label: t('home.market.som') },
            ].map((s, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="rounded-xl border border-surface-200 bg-white p-8 dark:border-surface-700 dark:bg-surface-800">
                  <p className="text-3xl font-extrabold text-brand-600">{s.value}</p>
                  <p className="mt-2 text-sm text-surface-600 dark:text-surface-400">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Preview */}
      <section className="bg-white py-20 dark:bg-surface-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('home.roadmap.title')}</h2>
              <p className="mt-4 text-lg text-surface-600 dark:text-surface-400">{t('home.roadmap.description')}</p>

              <div className="mt-8 space-y-4">
                {[
                  { year: '2025', text: t('home.roadmap.year2025') },
                  { year: '2026', text: t('home.roadmap.year2026') },
                  { year: '2027', text: t('home.roadmap.year2027') },
                  { year: '2029', text: t('home.roadmap.year2029') },
                ].map((r, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="shrink-0 rounded-md bg-brand-600 px-2.5 py-1 text-xs font-bold text-white">{r.year}</span>
                    <span className="text-surface-700 dark:text-surface-300">{r.text}</span>
                  </div>
                ))}
              </div>

              <Link
                to={`/${lang}/overview`}
                className="mt-8 inline-flex items-center gap-2 rounded-lg border border-surface-300 px-5 py-2.5 text-sm font-semibold text-surface-700 hover:bg-surface-100 dark:border-surface-600 dark:text-surface-300 dark:hover:bg-surface-800"
              >
                {t('home.roadmap.viewFull')}
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="rounded-2xl bg-gradient-to-br from-brand-800 to-surface-900 p-8 text-center text-white shadow-xl">
                <h3 className="mb-4 text-lg font-semibold text-surface-300">{t('home.roadmap.awardTitle')}</h3>
                <div className="rounded-xl bg-brand-700/50 p-6">
                  <Trophy className="mx-auto mb-3 h-12 w-12 text-yellow-400" />
                  <p className="text-lg font-bold">{t('home.roadmap.awardName')}</p>
                  <p className="text-sm text-brand-200">{t('home.roadmap.awardDesc')}</p>
                </div>
                <p className="mt-4 text-sm text-surface-400">{t('home.roadmap.awardNote')}</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-brand-700 to-brand-900 py-20" id="contact">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{t('home.cta.title')}</h2>
            <p className="mt-4 text-lg text-brand-200">{t('home.cta.description')}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to={`/${lang}/about#contact`}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50"
              >
                {t('home.cta.contact')}
              </Link>
              <Link
                to={`/${lang}/overview`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                {t('home.cta.learnMore')}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
