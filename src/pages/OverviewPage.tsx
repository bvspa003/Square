import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Eye, Brain, Map, CloudSun, Lock, Snowflake, KeyRound, Ruler,
  Battery, Recycle, Sprout, Zap, Bot, Gauge, Cpu, Camera,
  Wifi, Download, ShoppingCart, Package, Pizza, FileText,
  Building2, Wrench, Mail, Store, Pill, HeartPulse, FlaskConical, Gift,
  ArrowDown
} from 'lucide-react';
import { ScrollReveal, SEOHead } from '@/components';

export default function OverviewPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const [activeTab, setActiveTab] = useState<'b2c' | 'b2b' | 'specialized'>('b2c');

  const useCaseTabs = [
    { id: 'b2c' as const, label: t('overview.useCases.tabB2C') },
    { id: 'b2b' as const, label: t('overview.useCases.tabB2B') },
    { id: 'specialized' as const, label: t('overview.useCases.tabSpecial') },
  ];

  const useCases = {
    b2c: [
      { icon: ShoppingCart, title: t('overview.useCases.grocery'), desc: t('overview.useCases.groceryDesc') },
      { icon: Package, title: t('overview.useCases.ecommerce'), desc: t('overview.useCases.ecommerceDesc') },
      { icon: Pizza, title: t('overview.useCases.food'), desc: t('overview.useCases.foodDesc') },
      { icon: FileText, title: t('overview.useCases.document'), desc: t('overview.useCases.documentDesc') },
    ],
    b2b: [
      { icon: Building2, title: t('overview.useCases.office'), desc: t('overview.useCases.officeDesc') },
      { icon: Wrench, title: t('overview.useCases.parts'), desc: t('overview.useCases.partsDesc') },
      { icon: Mail, title: t('overview.useCases.mail'), desc: t('overview.useCases.mailDesc') },
      { icon: Store, title: t('overview.useCases.retail'), desc: t('overview.useCases.retailDesc') },
    ],
    specialized: [
      { icon: Pill, title: t('overview.useCases.pharma'), desc: t('overview.useCases.pharmaDesc') },
      { icon: HeartPulse, title: t('overview.useCases.medical'), desc: t('overview.useCases.medicalDesc') },
      { icon: FlaskConical, title: t('overview.useCases.lab'), desc: t('overview.useCases.labDesc') },
      { icon: Gift, title: t('overview.useCases.gifts'), desc: t('overview.useCases.giftsDesc') },
    ],
  };

  return (
    <>
      <SEOHead titleKey="meta.overviewTitle" descKey="meta.overviewDesc" path="/overview" />

      {/* Hero */}
      <section className="flex min-h-[70vh] items-center bg-gradient-to-br from-surface-950 via-brand-950 to-surface-950 pt-16">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <ScrollReveal>
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">{t('overview.hero.title')}</h1>
            <p className="mt-6 text-lg text-surface-300">{t('overview.hero.subtitle')}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-brand-600/20 px-3 py-1 text-sm font-medium text-brand-300">{t('overview.hero.badgeAI')}</span>
              <span className="rounded-full bg-success-500/20 px-3 py-1 text-sm font-medium text-success-500">{t('overview.hero.badgeSustainable')}</span>
              <span className="rounded-full bg-warning-500/20 px-3 py-1 text-sm font-medium text-warning-500">{t('overview.hero.badgeAward')}</span>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="#product-showcase"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
              >
                {t('overview.hero.ctaPrimary')}
                <ArrowDown className="h-4 w-4" />
              </a>
              <Link
                to={`/${lang}/about`}
                className="inline-flex items-center gap-2 rounded-lg border border-surface-600 px-6 py-3 text-sm font-semibold text-white hover:bg-surface-800"
              >
                {t('overview.hero.ctaSecondary')}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="bg-white py-20 dark:bg-surface-900" id="product-showcase">
        <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">
          {/* Navigation System */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-surface-900 dark:text-white">{t('overview.showcase.navTitle')}</h2>
              <p className="mt-4 text-surface-600 dark:text-surface-400">{t('overview.showcase.navDesc')}</p>
              <ul className="mt-6 space-y-3">
                {[
                  { icon: Eye, text: t('overview.showcase.navFeature1') },
                  { icon: Brain, text: t('overview.showcase.navFeature2') },
                  { icon: Map, text: t('overview.showcase.navFeature3') },
                  { icon: CloudSun, text: t('overview.showcase.navFeature4') },
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                      <f.icon className="h-5 w-5 text-brand-600" />
                    </div>
                    <span className="text-surface-700 dark:text-surface-300">{f.text}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="flex flex-col items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-10 text-center text-white shadow-xl">
                <div className="relative">
                  <Eye className="h-20 w-20" />
                  <span className="absolute -right-1 -top-1 h-4 w-4 animate-pulse rounded-full bg-success-500" />
                </div>
                <h3 className="mt-4 text-lg font-bold">{t('overview.showcase.navVisualTitle')}</h3>
                <p className="text-sm text-brand-200">{t('overview.showcase.navVisualDesc')}</p>
              </div>
            </ScrollReveal>
          </div>

          {/* Storage */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <ScrollReveal className="lg:order-2">
              <h2 className="text-3xl font-bold text-surface-900 dark:text-white">{t('overview.showcase.storageTitle')}</h2>
              <p className="mt-4 text-surface-600 dark:text-surface-400">{t('overview.showcase.storageDesc')}</p>
              <ul className="mt-6 space-y-3">
                {[
                  { icon: Lock, text: t('overview.showcase.storageFeature1') },
                  { icon: Snowflake, text: t('overview.showcase.storageFeature2') },
                  { icon: KeyRound, text: t('overview.showcase.storageFeature3') },
                  { icon: Ruler, text: t('overview.showcase.storageFeature4') },
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-100 dark:bg-accent-900/30">
                      <f.icon className="h-5 w-5 text-accent-600" />
                    </div>
                    <span className="text-surface-700 dark:text-surface-300">{f.text}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal className="lg:order-1">
              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-surface-100 p-6 dark:bg-surface-800">
                {[
                  { icon: Package, label: 'Packages', color: 'bg-brand-600' },
                  { icon: ShoppingCart, label: 'Groceries', color: 'bg-success-600' },
                  { icon: Pizza, label: 'Food', color: 'bg-accent-600' },
                  { icon: Pill, label: 'Medicine', color: 'bg-error-500' },
                ].map((item, i) => (
                  <div key={i} className={`flex flex-col items-center gap-2 rounded-xl ${item.color} p-5 text-white`}>
                    <item.icon className="h-8 w-8" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </div>
                ))}
                <div className="col-span-2 mt-2 text-center">
                  <h3 className="font-bold text-surface-900 dark:text-white">{t('overview.showcase.storageVisualTitle')}</h3>
                  <p className="text-sm text-surface-500">{t('overview.showcase.storageVisualDesc')}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Sustainability */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-surface-900 dark:text-white">{t('overview.showcase.sustainTitle')}</h2>
              <p className="mt-4 text-surface-600 dark:text-surface-400">{t('overview.showcase.sustainDesc')}</p>
              <ul className="mt-6 space-y-3">
                {[
                  { icon: Battery, text: t('overview.showcase.sustainFeature1') },
                  { icon: Recycle, text: t('overview.showcase.sustainFeature2') },
                  { icon: Sprout, text: t('overview.showcase.sustainFeature3') },
                  { icon: Zap, text: t('overview.showcase.sustainFeature4') },
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success-50 dark:bg-success-500/10">
                      <f.icon className="h-5 w-5 text-success-600" />
                    </div>
                    <span className="text-surface-700 dark:text-surface-300">{f.text}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="flex flex-col items-center rounded-2xl bg-gradient-to-br from-success-600 to-success-800 p-10 text-center text-white shadow-xl">
                <div className="relative">
                  <Sprout className="h-20 w-20" />
                  <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600">
                    <Zap className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-bold">{t('overview.showcase.sustainVisualTitle')}</h3>
                <p className="text-sm text-green-200">{t('overview.showcase.sustainVisualDesc')}</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-surface-50 py-20 dark:bg-surface-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('overview.specs.title')}</h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Bot, title: t('overview.specs.physicalTitle'), desc: t('overview.specs.physicalDesc'),
                specs: [
                  [t('overview.specs.dimensions'), t('overview.specs.dimensionsVal')],
                  [t('overview.specs.weight'), t('overview.specs.weightVal')],
                  [t('overview.specs.payload'), t('overview.specs.payloadVal')],
                  [t('overview.specs.weatherRating'), t('overview.specs.weatherRatingVal')],
                ],
              },
              {
                icon: Gauge, title: t('overview.specs.perfTitle'), desc: t('overview.specs.perfDesc'),
                specs: [
                  [t('overview.specs.maxSpeed'), t('overview.specs.maxSpeedVal')],
                  [t('overview.specs.range'), t('overview.specs.rangeVal')],
                  [t('overview.specs.chargingTime'), t('overview.specs.chargingTimeVal')],
                  [t('overview.specs.operatingTemp'), t('overview.specs.operatingTempVal')],
                ],
              },
              {
                icon: Cpu, title: t('overview.specs.aiTitle'), desc: t('overview.specs.aiDesc'),
                specs: [
                  [t('overview.specs.cameras'), t('overview.specs.camerasVal')],
                  [t('overview.specs.processing'), t('overview.specs.processingVal')],
                  [t('overview.specs.connectivity'), t('overview.specs.connectivityVal')],
                  [t('overview.specs.updates'), t('overview.specs.updatesVal')],
                ],
              },
            ].map((card, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className="h-full rounded-xl border border-surface-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg dark:border-surface-700 dark:bg-surface-800">
                  <card.icon className="mb-4 h-8 w-8 text-brand-600" />
                  <h3 className="text-lg font-bold text-surface-900 dark:text-white">{card.title}</h3>
                  <p className="mt-2 text-sm text-surface-600 dark:text-surface-400">{card.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {card.specs.map(([label, val], j) => (
                      <li key={j} className="flex items-center justify-between border-b border-surface-100 py-2 last:border-0 dark:border-surface-700">
                        <span className="text-sm text-surface-500">{label}</span>
                        <span className="text-sm font-semibold text-surface-900 dark:text-white">{val}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-white py-20 dark:bg-surface-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('overview.useCases.title')}</h2>
            <p className="mt-4 text-center text-surface-600 dark:text-surface-400">{t('overview.useCases.subtitle')}</p>
          </ScrollReveal>

          <div className="mt-8 flex justify-center">
            <div className="inline-flex rounded-lg border border-surface-200 bg-surface-100 p-1 dark:border-surface-700 dark:bg-surface-800">
              {useCaseTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-surface-600 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {useCases[activeTab].map((uc, i) => (
              <ScrollReveal key={`${activeTab}-${i}`} delay={i * 100}>
                <div className="group h-full rounded-xl border border-surface-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg dark:border-surface-700 dark:bg-surface-800">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                    <uc.icon className="h-6 w-6 text-brand-600" />
                  </div>
                  <h3 className="text-base font-semibold text-surface-900 dark:text-white">{uc.title}</h3>
                  <p className="mt-2 text-sm text-surface-600 dark:text-surface-400">{uc.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="bg-surface-50 py-20 dark:bg-surface-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('overview.roadmap.title')}</h2>
          </ScrollReveal>

          <div className="relative mt-12">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-surface-200 dark:bg-surface-700 md:left-1/2 md:-translate-x-0.5" />
            {[
              { year: '2025', title: t('overview.roadmap.year2025'), desc: t('overview.roadmap.year2025Desc') },
              { year: 'Early 2026', title: t('overview.roadmap.year2026Early'), desc: t('overview.roadmap.year2026EarlyDesc') },
              { year: 'Mid 2026', title: t('overview.roadmap.year2026Mid'), desc: t('overview.roadmap.year2026MidDesc') },
              { year: '2027', title: t('overview.roadmap.year2027'), desc: t('overview.roadmap.year2027Desc') },
              { year: '2029', title: t('overview.roadmap.year2029'), desc: t('overview.roadmap.year2029Desc') },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className={`relative mb-8 flex items-start md:items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="absolute left-4 h-3 w-3 -translate-x-1/2 rounded-full bg-brand-600 ring-4 ring-white dark:ring-surface-950 md:left-1/2" />
                  <div className={`ml-10 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <span className="inline-block rounded-md bg-brand-600 px-2.5 py-1 text-xs font-bold text-white">{item.year}</span>
                    <h3 className="mt-2 text-lg font-bold text-surface-900 dark:text-white">{item.title}</h3>
                    <p className="mt-1 text-sm text-surface-600 dark:text-surface-400">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-brand-700 to-brand-900 py-20" id="contact">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{t('overview.cta.title')}</h2>
            <p className="mt-4 text-lg text-brand-200">{t('overview.cta.description')}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to={`/${lang}/about#contact`}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50"
              >
                {t('overview.cta.partnership')}
              </Link>
              <Link
                to={`/${lang}/about`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                {t('overview.cta.meetTeam')}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
