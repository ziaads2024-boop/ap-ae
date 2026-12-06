'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowRight, Check, Loader2, MessageCircle, Phone, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { dubaiAreas } from '@/content/dubai';
import { TIME_WINDOWS, cleanPhoneNumber, isValidPhone, EMAIL } from '@/components/booking/appointmentRequestOptions';
import { useAnalytics } from '@/hooks/useAnalytics';
import { cn } from '@/lib/utils';

/**
 * "Get matched with a clinic" lead form. Inserts into the `leads` table with
 * the anon key (RLS allows insert only, so no returning select). Used on
 * treatment guides, reason pages and the cost calculator.
 */

export interface LeadCaptureProps {
  /** Stored in leads.source, e.g. "guide:dental-implants" or "reason:toothache" */
  source: string;
  /** Human-readable treatment or reason, written into the message */
  topic?: string;
  /** Pre-selected area slug */
  defaultArea?: string;
  title?: string;
  intro?: string;
  className?: string;
  /** Called after a successful insert (the sheet uses it to keep its own state) */
  onSuccess?: () => void;
}

const AREA_OPTIONS = [...dubaiAreas]
  .map((a) => ({ slug: a.slug, name: a.name }))
  .filter((a, i, all) => all.findIndex((x) => x.name === a.name) === i)
  .sort((a, b) => a.name.localeCompare(b.name));
const ANY_AREA = 'any';

const HONEST_NOTE = 'We pass your details to clinics in your area; a clinic or the AppointPanda team will call you. This is not a confirmed appointment.';

type Errors = Partial<Record<'name' | 'phone' | 'email' | 'consent' | 'form', string>>;

const fieldClass = 'h-11 w-full rounded-2xl border border-navy-100 bg-white px-4 text-[15px] text-ink placeholder:text-navy-500 transition-[border-color,box-shadow] focus:border-navy-300 focus:outline-none focus:ring-4 focus:ring-navy-300/25 aria-[invalid=true]:border-ember-600';
const labelClass = 'mb-1.5 block text-[13px] font-medium text-navy-800';

function utmFromUrl() {
  if (typeof window === 'undefined') return {};
  const p = new URLSearchParams(window.location.search);
  const get = (k: string) => (p.get(k) || '').slice(0, 120) || null;
  return { utm_source: get('utm_source'), utm_medium: get('utm_medium'), utm_campaign: get('utm_campaign') };
}

export function LeadCaptureForm({ source, topic, defaultArea, title = 'Get matched with a clinic', intro, className, onSuccess }: LeadCaptureProps) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const router = useRouter();
  const { trackEvent } = useAnalytics();
  const started = useRef(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [area, setArea] = useState(defaultArea && AREA_OPTIONS.some((a) => a.slug === defaultArea) ? defaultArea : ANY_AREA);
  const [time, setTime] = useState<string>('any');
  const [consent, setConsent] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [trap, setTrap] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'done') successRef.current?.focus();
  }, [status]);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    trackEvent('form_start', { form_name: 'lead_capture', source });
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = 'Please enter your name.';
    if (!phone.trim()) e.phone = 'Please enter a mobile number.';
    else if (!isValidPhone(phone)) e.phone = 'Enter a UAE number (e.g. 050 123 4567) or an international number starting with +.';
    if (email.trim() && !EMAIL.test(email.trim())) e.email = 'Check the email address, or leave it blank.';
    if (!consent) e.consent = 'Please agree so we can pass your details to clinics.';
    return e;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (status === 'sending') return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = (['name', 'phone', 'email', 'consent'] as const).find((k) => e[k]);
      if (first) document.getElementById(id(first))?.focus();
      return;
    }
    // Bots fill the hidden field; show success without saving anything.
    if (trap) { setStatus('done'); return; }

    setStatus('sending');
    const areaName = area === ANY_AREA ? 'Anywhere in Dubai' : AREA_OPTIONS.find((a) => a.slug === area)?.name ?? area;
    const timeLabel = TIME_WINDOWS.find((t) => t.value === time)?.label ?? time;
    const path = (router.asPath || '/').split(/[?#]/)[0];
    const message = [
      topic ? `Treatment or reason: ${topic}` : null,
      `Area: ${areaName}`,
      `Preferred time: ${timeLabel}`,
      `Page: ${path}`,
    ].filter(Boolean).join(' | ');

    try {
      const { supabase } = await import('@/integrations/supabase/client');
      const { error } = await supabase.from('leads').insert({
        patient_name: name.trim().slice(0, 120),
        patient_phone: cleanPhoneNumber(phone),
        patient_email: email.trim() || null,
        message,
        source: source.slice(0, 120),
        ...utmFromUrl(),
      });
      if (error) throw error;
      trackEvent('form_submit', { form_name: 'lead_capture', source, treatment_type: topic, filter_value: areaName, page_location: path });
      setStatus('done');
      onSuccess?.();
    } catch {
      setStatus('idle');
      setErrors({ form: 'We could not send your details just now. Please try again, or search clinics directly.' });
    }
  };

  if (status === 'done') {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className={cn('outline-none', className)}>
        <span className="grid size-12 place-items-center rounded-full bg-ink text-white" aria-hidden="true"><Check className="h-5 w-5" /></span>
        <p className="mt-4 text-xl font-medium tracking-[-0.02em] text-ink">Thanks, {name.trim().split(' ')[0] || 'we have your details'}.</p>
        <p className="mt-2 text-[15px] leading-relaxed text-navy-800">{HONEST_NOTE}</p>
        <p className="mt-2 text-sm leading-relaxed text-navy-700">If it is urgent, you can also contact a clinic yourself.</p>
        <Link prefetch={false} href="/find-clinics/" className="btn-ghost mt-5 w-full">Browse clinics now <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] ? <p id={id(`${k}-err`)} className="mt-1.5 text-[13px] font-medium text-ember-600">{errors[k]}</p> : null;

  return (
    <form noValidate onSubmit={submit} onFocus={onStart} className={className} aria-labelledby={id('title')}>
      <p id={id('title')} className="text-xl font-medium tracking-[-0.02em] text-ink">{title}</p>
      {intro && <p className="mt-1.5 text-[13.5px] leading-relaxed text-navy-700">{intro}</p>}

      <div className="mt-4 space-y-3">
        <div>
          <label htmlFor={id('name')} className={labelClass}>Your name</label>
          <input id={id('name')} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? id('name-err') : undefined} />
          {err('name')}
        </div>
        <div>
          <label htmlFor={id('phone')} className={labelClass}>Mobile number</label>
          <input id={id('phone')} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="050 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? id('phone-err') : undefined} />
          {err('phone')}
        </div>
        {showEmail ? (
          <div>
            <label htmlFor={id('email')} className={labelClass}>Email <span className="font-normal text-navy-700">(optional)</span></label>
            <input id={id('email')} name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? id('email-err') : undefined} />
            {err('email')}
          </div>
        ) : (
          <button type="button" onClick={() => setShowEmail(true)} className="-my-1.5 inline-flex min-h-11 items-center text-[13px] font-medium text-navy-800 underline decoration-navy-200 underline-offset-2 hover:text-ink">+ Add an email (optional)</button>
        )}
        <div>
          <label htmlFor={id('area')} className={labelClass}>Area</label>
          <select id={id('area')} name="area" value={area} onChange={(e) => setArea(e.target.value)} className={cn(fieldClass, 'appearance-none bg-[length:16px] bg-[right_14px_center] bg-no-repeat pr-10')} style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23111318%27 stroke-width=%272%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")' }}>
            <option value={ANY_AREA}>Anywhere in Dubai</option>
            {AREA_OPTIONS.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
          </select>
        </div>
        <fieldset>
          <legend className={labelClass}>Preferred time</legend>
          <div className="grid grid-cols-4 gap-1 rounded-full bg-mist p-1">
            {TIME_WINDOWS.map((t) => (
              <label key={t.value} title={t.hint} className={cn('flex min-h-11 cursor-pointer items-center justify-center rounded-full px-1 text-[12.5px] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-brand-600', time === t.value ? 'bg-ink text-white' : 'text-ink hover:bg-white')}>
                <input type="radio" name={id('time')} value={t.value} checked={time === t.value} onChange={() => setTime(t.value)} className="sr-only" />
                {t.value === 'any' ? 'Any' : t.label}
                <span className="sr-only">{t.value === 'any' ? ' time' : ''} ({t.hint})</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Honeypot: hidden from people and assistive tech */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Company<input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
        </div>

        <div>
          <label htmlFor={id('consent')} className="flex min-h-11 cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-navy-800">
            <input id={id('consent')} type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-navy-300 accent-ink" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? id('consent-err') : undefined} />
            <span>I agree that AppointPanda may share these details with dental clinics in my area so they can call me. <Link prefetch={false} href="/privacy/" className="font-medium text-ink underline underline-offset-2">Privacy</Link></span>
          </label>
          {err('consent')}
        </div>
      </div>

      {errors.form && <p role="alert" className="mt-4 rounded-2xl bg-coral-light px-4 py-3 text-sm font-medium text-ink">{errors.form} <Link prefetch={false} href="/find-clinics/" className="underline">Find a clinic</Link></p>}

      <button type="submit" disabled={status === 'sending'} className="btn-ink mt-4 w-full">
        {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…</> : <>Get matched <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
      </button>
      <p className="mt-3 text-[12.5px] leading-relaxed text-navy-700">{HONEST_NOTE}</p>
    </form>
  );
}

/** Rail / inline card wrapper around the form. */
export function LeadCaptureCard(props: LeadCaptureProps & { eyebrow?: string }) {
  const { eyebrow = 'Free, no obligation', className, ...rest } = props;
  return (
    <div className={cn('glass-card !rounded-[28px] p-5 xl:p-6', className)}>
      <p className="module-label mb-3"><span className="dot" aria-hidden="true" />{eyebrow}</p>
      <LeadCaptureForm {...rest} />
    </div>
  );
}

/**
 * Mobile: a sticky bottom bar with "Get matched" that opens the same form in a
 * bottom sheet. Hidden from lg up, where the rail shows the form.
 */
export function MobileLeadBar({ label = 'Get matched with a clinic', sub, secondary, ...form }: LeadCaptureProps & { label?: string; sub?: string; /** Optional extra action, e.g. a tel: link */ secondary?: { href: string; label: string } }) {
  const [open, setOpen] = useState(false);
  const { trackEvent } = useAnalytics();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openSheet = useCallback(() => {
    trackEvent('cta_click', { cta: 'mobile_get_matched', source: form.source });
    setOpen(true);
  }, [trackEvent, form.source]);

  const bar = useMemo(() => cn(
    'fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-200 motion-reduce:transition-none lg:hidden',
    visible || open ? 'translate-y-0' : 'translate-y-[120%]',
  ), [visible, open]);

  return (
    <>
      {/* Spacer so the bar never hides the end of the page */}
      <div className="h-24 lg:hidden" aria-hidden="true" />
      <div className={bar}>
        <div className="glass-card flex items-center gap-2 !rounded-full p-1.5 pl-5 shadow-portal">
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-ink">{label}</span>
            {sub && <span className="block truncate text-xs text-navy-700">{sub}</span>}
          </span>
          {secondary && (
            <a href={secondary.href} className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-mist px-3 text-sm font-semibold text-ink hover:bg-[#E3E6EA]">
              <Phone className="h-4 w-4" aria-hidden="true" /><span className="max-[399px]:sr-only">{secondary.label}</span>
            </a>
          )}
          <button type="button" onClick={openSheet} className="btn-ink shrink-0 !px-4" aria-haspopup="dialog">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> Get matched
          </button>
        </div>
      </div>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] overflow-y-auto rounded-t-[28px] bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 shadow-portal outline-none data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom motion-reduce:animate-none lg:hidden"
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-navy-100" aria-hidden="true" />
            <div className="flex items-start justify-between gap-3">
              <Dialog.Title className="module-label"><span className="dot" aria-hidden="true" />Free, no obligation</Dialog.Title>
              <Dialog.Close className="icon-btn -mr-1 -mt-1" aria-label="Close"><X className="h-4 w-4" /></Dialog.Close>
            </div>
            <LeadCaptureForm {...form} className="mt-2" />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
