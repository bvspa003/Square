import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import type { ContactFormData } from '@/types';

export default function ContactForm() {
  const { t } = useTranslation();
  const [data, setData] = useState<ContactFormData>({ name: '', email: '', company: '', message: '' });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const errs: typeof errors = {};
    if (!data.name.trim()) errs.name = t('contactForm.validationName');
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = t('contactForm.validationEmail');
    if (!data.message.trim()) errs.message = t('contactForm.validationMessage');
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/xjgapekg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('success');
        setData({ name: '', email: '', company: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass = (field: keyof ContactFormData) =>
    `w-full rounded-lg border px-4 py-3 text-sm transition-colors bg-white dark:bg-surface-800 focus:outline-none focus:ring-2 focus:ring-brand-500 ${
      errors[field]
        ? 'border-error-500 dark:border-error-500'
        : 'border-surface-300 dark:border-surface-600'
    }`;

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-success-500/20 bg-success-50 p-8 text-center dark:bg-success-500/10" role="alert" aria-live="polite">
        <CheckCircle className="mx-auto mb-4 h-12 w-12 text-success-500" />
        <p className="text-lg font-semibold text-success-700 dark:text-success-500">{t('contactForm.success')}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <h3 className="text-xl font-bold text-surface-900 dark:text-white">{t('contactForm.title')}</h3>

      <div>
        <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">{t('contactForm.name')}</label>
        <input
          id="cf-name"
          type="text"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
          placeholder={t('contactForm.namePlaceholder')}
          className={inputClass('name')}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'cf-name-err' : undefined}
        />
        {errors.name && <p id="cf-name-err" className="mt-1 text-xs text-error-500">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">{t('contactForm.email')}</label>
        <input
          id="cf-email"
          type="email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
          placeholder={t('contactForm.emailPlaceholder')}
          className={inputClass('email')}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'cf-email-err' : undefined}
        />
        {errors.email && <p id="cf-email-err" className="mt-1 text-xs text-error-500">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="cf-company" className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">{t('contactForm.company')}</label>
        <input
          id="cf-company"
          type="text"
          value={data.company}
          onChange={(e) => setData({ ...data, company: e.target.value })}
          placeholder={t('contactForm.companyPlaceholder')}
          className={inputClass('company')}
        />
      </div>

      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-surface-700 dark:text-surface-300">{t('contactForm.message')}</label>
        <textarea
          id="cf-message"
          rows={4}
          value={data.message}
          onChange={(e) => setData({ ...data, message: e.target.value })}
          placeholder={t('contactForm.messagePlaceholder')}
          className={inputClass('message')}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'cf-msg-err' : undefined}
        />
        {errors.message && <p id="cf-msg-err" className="mt-1 text-xs text-error-500">{errors.message}</p>}
      </div>

      {status === 'error' && (
        <div className="flex items-center gap-2 rounded-lg bg-error-50 px-4 py-3 text-sm text-error-600 dark:bg-error-500/10 dark:text-error-400" role="alert" aria-live="polite">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {t('contactForm.error')}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
      >
        {status === 'sending' ? (
          <>{t('contactForm.sending')}</>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {t('contactForm.submit')}
          </>
        )}
      </button>
    </form>
  );
}
