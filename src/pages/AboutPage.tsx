import { useTranslation } from 'react-i18next';
import {
  Sprout, Microscope, Users, Target, Zap, ShieldCheck,
  Trophy, Newspaper, Share2, Bot, ScrollText, Leaf,
  Briefcase, Rocket, BatteryCharging, Store, Package, Building,
  Cpu, GraduationCap, Cloud, Mail, Handshake, Megaphone, UserPlus,
  MapPin, ExternalLink, Linkedin
} from 'lucide-react';
import { ScrollReveal, AnimatedCounter, ContactForm, SEOHead } from '@/components';

export default function AboutPage() {
  const { t } = useTranslation();

  const team = [
    { key: 'prajwal', initials: 'PP', linkedin: 'https://www.linkedin.com/in/prajwal-mahesh-palled-849502231', gradient: 'from-success-500 to-brand-600' },
    { key: 'deepak', initials: 'DB', linkedin: 'https://www.linkedin.com/in/deepak-bellikatti/', gradient: 'from-brand-600 to-brand-800' },
    { key: 'aditya', initials: 'AM', linkedin: 'https://www.linkedin.com/in/aditya-mocherla-0978b022a/', gradient: 'from-brand-600 to-brand-900' },
    { key: 'yaksh', initials: 'YK', linkedin: 'https://www.linkedin.com/in/yaksh-kumar-13934060/', gradient: 'from-purple-500 to-brand-600' },
    { key: 'zainab', initials: 'ZF', linkedin: 'https://www.linkedin.com/in/zainab-fatima-bokhari/', gradient: 'from-accent-500 to-brand-600' },
    { key: 'venkat', initials: 'VS', linkedin: 'https://www.linkedin.com/in/bvspa003/', gradient: 'from-warning-500 to-brand-600' },
  ];

  const values = [
    { icon: Sprout, key: 'sustainability', color: 'text-success-500' },
    { icon: Microscope, key: 'innovation', color: 'text-brand-500' },
    { icon: Users, key: 'collaboration', color: 'text-purple-500' },
    { icon: Target, key: 'customer', color: 'text-accent-500' },
    { icon: Zap, key: 'execution', color: 'text-warning-500' },
    { icon: ShieldCheck, key: 'safety', color: 'text-error-500' },
  ];

  const achievements = [
    { icon: Trophy, key: 'innovatum', date: '2025', link: 'https://innovatumsciencepark.se/en/news/square-vinner-startup-challenge-med-ai-baserade-leveransrobotar/', linkKey: 'readMore' },
    { icon: Newspaper, key: 'linkedin', date: '2025', link: 'https://www.linkedin.com/pulse/square-wins-startup-challenge-ai-based-xt6if/', linkKey: 'readArticle' },
    { icon: Share2, key: 'social', date: '2025', link: 'https://www.instagram.com/p/DJ_qEpBRvlX/', linkKey: 'viewPost' },
    { icon: Bot, key: 'aiAward', date: '2025' },
    { icon: ScrollText, key: 'patent', date: '2024-2025' },
    { icon: Leaf, key: 'sustainPioneer', date: '2025' },
  ];

  const partners = {
    investors: [
      { icon: Briefcase, key: 'innovatum' },
      { icon: GraduationCap, key: 'hogskolan' },
      { icon: Rocket, key: 'nationalInterest' },
    ],
    strategic: [
      { icon: Building, key: 'trollhattan' },
      { icon: Store, key: 'beveragePartner' },
      { icon: Package, key: 'foodManufacturer' },
    ],
    technology: [
      { icon: Cpu, key: 'invisionxr', logo: '/logos/ixrs.png' },
      { icon: BatteryCharging, key: 'layerscraft', logo: '/logos/lc3d.png' },
      { icon: Cloud, key: 'openSource' },
    ],
  };

  const jobs = [
    { roleKey: 'aiEngineer', deptKey: 'engineering', location: 'Trollhättan' },
    { roleKey: 'hwEngineer', deptKey: 'engineering', location: 'Trollhättan' },
    { roleKey: 'pm', deptKey: 'product', location: 'Trollhättan' },
    { roleKey: 'ops', deptKey: 'operations', locationKey: 'stockholmRemote' },
  ];

  return (
    <>
      <SEOHead titleKey="meta.aboutTitle" descKey="meta.aboutDesc" path="/about" />

      {/* Hero */}
      <section className="flex min-h-[60vh] items-center bg-gradient-to-br from-surface-950 via-brand-950 to-surface-950 pt-16">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <ScrollReveal>
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{t('about.hero.title')}</h1>
            <p className="mt-6 text-lg text-surface-300">{t('about.hero.subtitle')}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-8">
              <div className="text-center">
                <AnimatedCounter end={5} className="text-4xl font-extrabold text-white" />
                <p className="mt-1 text-sm text-surface-400">{t('about.hero.teamMembers')}</p>
              </div>
              <div className="text-center">
                <AnimatedCounter end={2} className="text-4xl font-extrabold text-white" />
                <p className="mt-1 text-sm text-surface-400">{t('about.hero.yearsBuilding')}</p>
              </div>
              <div className="text-center">
                <AnimatedCounter end={1} className="text-4xl font-extrabold text-white" />
                <p className="mt-1 text-sm text-surface-400">{t('about.hero.awardsWon')}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-20 dark:bg-surface-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-surface-900 dark:text-white">{t('about.story.title')}</h2>
              <div className="mt-6 space-y-4 text-surface-600 dark:text-surface-400">
                <p>{t('about.story.p1')}</p>
                <p>{t('about.story.p2')}</p>
                <p>{t('about.story.p3')}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 p-12 shadow-xl">
                <div className="text-center text-white">
                  <Building className="mx-auto h-20 w-20" />
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-sm font-medium">
                    <span>EST. 2025</span>
                    <span>|</span>
                    <span>Trollhättan 🇸🇪</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-surface-50 py-20 dark:bg-surface-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('about.team.title')}</h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => (
              <ScrollReveal key={member.key} delay={i * 100}>
                <div className="group rounded-xl border border-surface-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg dark:border-surface-700 dark:bg-surface-800">
                  <div className="flex flex-col items-center text-center">
                    <div className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${member.gradient} text-2xl font-bold text-white shadow-lg`}>
                      {member.initials}
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-surface-900 dark:text-white">
                      {t(`about.team.${member.key}.name`)}
                    </h3>
                    <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
                      {t(`about.team.${member.key}.role`)}
                    </p>
                    <p className="mt-3 text-sm text-surface-600 dark:text-surface-400">
                      {t(`about.team.${member.key}.bio`)}
                    </p>
                    <div className="mt-4 w-full border-t border-surface-100 pt-4 dark:border-surface-700">
                      <p className="text-xs text-surface-500">
                        <strong>{t('about.team.focusLabel')}:</strong> {t(`about.team.${member.key}.focus`)}
                      </p>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400"
                      >
                        <Linkedin className="h-4 w-4" />
                        {t('about.team.connect')}
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20 dark:bg-surface-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('about.values.title')}</h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <ScrollReveal key={v.key} delay={i * 100}>
                <div className="rounded-xl border border-surface-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg dark:border-surface-700 dark:bg-surface-800">
                  <v.icon className={`mb-4 h-8 w-8 ${v.color}`} />
                  <h3 className="text-lg font-bold text-surface-900 dark:text-white">{t(`about.values.${v.key}`)}</h3>
                  <p className="mt-2 text-sm text-surface-600 dark:text-surface-400">{t(`about.values.${v.key}Desc`)}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-surface-50 py-20 dark:bg-surface-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('about.achievements.title')}</h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((a, i) => (
              <ScrollReveal key={a.key} delay={i * 100}>
                <div className="h-full rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800">
                  <a.icon className="mb-4 h-8 w-8 text-brand-600" />
                  <h3 className="text-base font-bold text-surface-900 dark:text-white">{t(`about.achievements.${a.key}`)}</h3>
                  <p className="mt-2 text-sm text-surface-600 dark:text-surface-400">{t(`about.achievements.${a.key}Desc`)}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-medium text-surface-500">{a.date}</span>
                    {a.link && (
                      <a
                        href={a.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400"
                      >
                        {t(`about.achievements.${a.linkKey}`)}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-white py-20 dark:bg-surface-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('about.partners.title')}</h2>
            <p className="mt-4 text-center text-surface-600 dark:text-surface-400">{t('about.partners.subtitle')}</p>
          </ScrollReveal>

          <div className="mt-12 space-y-12">
            {(Object.keys(partners) as (keyof typeof partners)[]).map((category) => (
              <ScrollReveal key={category}>
                <h3 className="mb-6 text-xl font-bold text-surface-900 dark:text-white">{t(`about.partners.${category}`)}</h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {partners[category].map((p) => (
                    <div key={p.key} className="group relative flex items-center gap-4 rounded-xl border border-surface-200 bg-surface-50 p-4 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-surface-700 dark:bg-surface-800 overflow-hidden">
                      {'logo' in p && p.logo ? (
                        <>
                          <div className="flex h-12 w-full items-center justify-center py-1">
                            <img src={p.logo} alt={t(`about.partners.${p.key}`)} className="h-10 max-w-[160px] object-contain dark:invert" loading="lazy" />
                          </div>
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-900/90 opacity-0 transition-opacity duration-200 group-hover:opacity-100 rounded-xl">
                            <p className="font-semibold text-white text-sm">{t(`about.partners.${p.key}`)}</p>
                            <p className="text-xs text-surface-300 mt-1">{t(`about.partners.${p.key}Desc`)}</p>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                            <p.icon className="h-6 w-6 text-brand-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-surface-900 dark:text-white">{t(`about.partners.${p.key}`)}</p>
                            <p className="text-sm text-surface-500">{t(`about.partners.${p.key}Desc`)}</p>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="bg-surface-50 py-20 dark:bg-surface-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="text-center text-3xl font-bold text-surface-900 dark:text-white sm:text-4xl">{t('about.careers.title')}</h2>
            <p className="mt-4 text-center text-surface-600 dark:text-surface-400">{t('about.careers.description')}</p>
          </ScrollReveal>

          <div className="mt-10">
            <h3 className="mb-4 text-lg font-bold text-surface-900 dark:text-white">{t('about.careers.openings')}</h3>
            <div className="space-y-3">
              {jobs.map((job, i) => (
                <ScrollReveal key={i} delay={i * 100}>
                  <div className="flex flex-col justify-between gap-2 rounded-lg border border-surface-200 bg-white p-4 sm:flex-row sm:items-center dark:border-surface-700 dark:bg-surface-800">
                    <span className="font-semibold text-surface-900 dark:text-white">{t(`about.careers.${job.roleKey}`)}</span>
                    <div className="flex gap-3 text-sm text-surface-500">
                      <span>{t(`about.careers.${job.deptKey}`)}</span>
                      <span>|</span>
                      <span>{job.locationKey ? t(`about.careers.${job.locationKey}`) : job.location}</span>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <div className="mt-6 text-center">
              <a
                href="mailto:careers@square-transport.com"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
              >
                <UserPlus className="h-4 w-4" />
                {t('about.careers.viewAll')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white py-20 dark:bg-surface-900" id="contact">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-surface-900 dark:text-white">{t('about.contact.title')}</h2>
              <p className="mt-4 text-surface-600 dark:text-surface-400">{t('about.contact.description')}</p>

              <div className="mt-8 space-y-4">
                {[
                  { icon: Mail, title: t('about.contact.general'), email: 'hello@square-transport.com' },
                  { icon: Handshake, title: t('about.contact.partnerships'), email: 'partnerships@square-transport.com' },
                  { icon: Megaphone, title: t('about.contact.press'), email: 'press@square-transport.com' },
                  { icon: UserPlus, title: t('about.contact.careersEmail'), email: 'careers@square-transport.com' },
                ].map((c, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/30">
                      <c.icon className="h-5 w-5 text-brand-600" />
                    </div>
                    <div>
                      <p className="font-medium text-surface-900 dark:text-white">{c.title}</p>
                      <p className="text-sm text-surface-600 dark:text-surface-400">{c.email}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-surface-200 bg-surface-50 p-6 dark:border-surface-700 dark:bg-surface-800">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <div>
                    <p className="font-medium text-surface-900 dark:text-white">{t('about.contact.office')}</p>
                    <address className="mt-1 whitespace-pre-line text-sm not-italic text-surface-600 dark:text-surface-400">
                      {t('about.contact.address')}
                    </address>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="rounded-xl border border-surface-200 bg-white p-6 shadow-sm dark:border-surface-700 dark:bg-surface-800">
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
