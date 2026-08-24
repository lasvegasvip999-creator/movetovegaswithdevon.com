'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { agent } from '@/lib/agent';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface LeadFormProps {
  id: string;
  variant?: 'onImage' | 'onCard';
  ctaLabel?: string;
}

function readUtm() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  return {
    campaign: params.get('campaign'),
    utmSource: params.get('utm_source'),
    utmMedium: params.get('utm_medium'),
    utmCampaign: params.get('utm_campaign'),
    utmContent: params.get('utm_content'),
    utmTerm: params.get('utm_term'),
  };
}

declare global {
  interface Window {
    ttq?: { track: (event: string, params?: Record<string, unknown>) => void };
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fires each ad-platform's lead-conversion event exactly once, right
 * after the server confirms a legitimate submission. Never called on
 * validation failure, API failure, or spam-rejection — only here.
 */
function fireConversionEvents() {
  try {
    // TikTok — SubmitForm is TikTok's recommended standard event for a
    // completed lead-gen form. See TikTok Events API / Pixel docs.
    window.ttq?.track('SubmitForm');
    // Meta Pixel — standard "Lead" event.
    window.fbq?.('track', 'Lead');
    // Google Analytics 4 — recommended "generate_lead" event.
    window.gtag?.('event', 'generate_lead');
  } catch {
    // Tracking must never break the user-facing success state.
  }
}

export default function LeadForm({ id, variant = 'onCard', ctaLabel = 'Get Started' }: LeadFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const renderedAt = useRef<number>(Date.now());
  const conversionFired = useRef(false);

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  // Fire the conversion exactly once per successful submission, even if
  // this component re-renders while the success state is showing.
  useEffect(() => {
    if (status === 'success' && !conversionFired.current) {
      conversionFired.current = true;
      fireConversionEvents();
    }
  }, [status]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const fullName = String(formData.get('fullName') || '');
    const phone = String(formData.get('phone') || '');
    const email = String(formData.get('email') || '');
    const company = String(formData.get('company') || ''); // honeypot

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          company,
          formRenderedAt: renderedAt.current,
          ...readUtm(),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
      setErrorMessage('We could not reach the server. Please check your connection and try again.');
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className={
          variant === 'onImage'
            ? 'rounded-2xl bg-white/95 p-7 shadow-soft animate-fadeUp'
            : 'rounded-2xl bg-white p-7 shadow-soft animate-fadeUp'
        }
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne/15">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="#8C6E3F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-4 font-display text-xl text-charcoal">You&rsquo;re all set.</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-graphite">
          Thanks for reaching out. I&rsquo;ll review your information and get in
          touch with you soon.
        </p>
        <a
          href={agent.phoneHref}
          className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-champagne-dark underline decoration-champagne/40 underline-offset-4 hover:text-charcoal"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4.5 5.5c0-.6.4-1 1-1h2.6c.5 0 .9.3 1 .8l.7 2.9c.1.4-.1.9-.5 1.1L7.8 10c1 2.3 2.9 4.2 5.2 5.2l.7-1.5c.2-.4.7-.6 1.1-.5l2.9.7c.5.1.8.5.8 1v2.6c0 .6-.4 1-1 1C9.9 18.5 5.5 14.1 4.5 6.5V5.5Z"
              stroke="#8C6E3F"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          Call Me: {agent.phone}
        </a>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-xl border bg-white px-4 py-3.5 text-[16px] text-charcoal placeholder:text-graphite/50 transition-colors focus:outline-none focus:ring-2 focus:ring-champagne/40 focus:border-champagne';

  return (
    <div
      className={
        variant === 'onImage'
          ? 'rounded-2xl bg-white/95 p-6 shadow-soft backdrop-blur-sm sm:p-7'
          : 'rounded-2xl bg-white p-6 shadow-soft sm:p-7'
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5" aria-describedby={`${id}-consent`}>
        {/* Honeypot — hidden from real visitors, catches basic bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${id}-company`}>Company</label>
          <input
            id={`${id}-company`}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div>
          <label htmlFor={`${id}-fullName`} className="sr-only">
            Full name
          </label>
          <input
            id={`${id}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Full name"
            className={inputBase + ' border-sand'}
          />
        </div>

        <div>
          <label htmlFor={`${id}-phone`} className="sr-only">
            Phone number
          </label>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="Phone number"
            className={inputBase + ' border-sand'}
          />
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="sr-only">
            Email address
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="Email address"
            className={inputBase + ' border-sand'}
          />
        </div>

        {status === 'error' && (
          <p role="alert" className="text-sm text-[#9A4A3A]">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="flex w-full items-center justify-center rounded-xl bg-charcoal px-6 py-4 text-[15px] font-medium tracking-wide text-ivory transition-colors hover:bg-graphite disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" opacity="0.25" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              Sending…
            </span>
          ) : (
            ctaLabel
          )}
        </button>

        <p className="text-center text-[13px] text-graphite/70">
          I&rsquo;ll personally reach out to discuss what you&rsquo;re looking for.
        </p>

        <p id={`${id}-consent`} className="text-center text-xs leading-relaxed text-graphite/60">
          By submitting this form, you agree to be contacted regarding your real
          estate inquiry.
        </p>
      </form>
    </div>
  );
}
