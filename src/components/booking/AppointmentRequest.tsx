'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { addDays, format, parseISO } from 'date-fns';
import { AlertTriangle, ArrowLeft, ArrowRight, CalendarCheck2, Check, CheckCircle2, Loader2, Phone, Zap } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { visitReasons } from '@/content/dubai';
import { cn } from '@/lib/utils';
import { useAnalytics } from '@/hooks/useAnalytics';
import {
  ASAP, EMAIL, INSURERS, OTHER_INSURER, OTHER_REASON, SELF_PAY, STEPS, TIME_WINDOWS,
  cleanPhoneNumber, isValidPhone,
} from './appointmentRequestOptions';

// Request-an-appointment wizard. Clinics do not publish live calendars on
// AppointPanda yet, so this never shows "available" times: the patient picks a
// reason, a preferred day and part of the day, and the clinic (or our team, for
// clinics that are not on AppointPanda yet) calls back to confirm.
// Nothing is sent until the final step: each step is validated in the browser.

interface Props {
  clinicId: string;
  clinicName: string;
  dentistId?: string | null;
  clinicPhone?: string | null;
  defaultReason?: string;
  /** The clinic manages its own requests on AppointPanda. Otherwise the AppointPanda team contacts the clinic for the patient. */
  clinicClaimed?: boolean;
  /** Weekdays (0 = Sunday) the clinic lists as closed; they are left out of the day picker. */
  closedDays?: number[];
  compact?: boolean;
  onDone?: () => void;
}

type Errors = Partial<Record<'reason' | 'day' | 'name' | 'phone' | 'email' | 'consent', string>>;

const inputClass =
  'h-12 w-full rounded-full border border-navy-200 bg-white px-4 text-base text-ink placeholder:text-navy-500 transition-[border-color,box-shadow] duration-150 hover:border-navy-300 focus:border-navy-500 focus:outline-none focus:ring-4 focus:ring-navy-300/30 aria-[invalid=true]:border-red-700';
const labelClass = 'mb-1.5 block px-1 text-sm font-semibold text-ink';
const hintClass = 'mt-1.5 px-1 text-xs leading-relaxed text-navy-700';
const errorClass = 'mt-1 flex items-start gap-1 text-sm font-medium text-red-700';

/** Radio rendered as a large tappable card. Native radios keep arrow-key and screen-reader behaviour. */
function OptionCard({ name, value, checked, onSelect, className, children, inputRef }: {
  name: string; value: string; checked: boolean; onSelect: (v: string) => void; className?: string; children: React.ReactNode;
  inputRef?: React.Ref<HTMLInputElement>;
}) {
  return (
    <label className={cn('relative block min-w-0 cursor-pointer', className)}>
      <input ref={inputRef} type="radio" name={name} value={value} checked={checked} onChange={() => onSelect(value)} className="peer sr-only" />
      <span
        className={cn(
          'flex h-full min-h-[44px] items-center gap-2 rounded-[18px] border px-3.5 py-2.5 text-ink transition-colors duration-150',
          'border-navy-100 bg-mist/60 hover:border-navy-300 hover:bg-white',
          'peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white',
          'peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink',
        )}
      >
        <span className="min-w-0 flex-1">{children}</span>
        {checked && <Check className="h-4 w-4 shrink-0" aria-hidden />}
      </span>
    </label>
  );
}

function FieldError({ id, message, className }: { id: string; message?: string; className?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={cn(errorClass, className)}>
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {message}
    </p>
  );
}

export function AppointmentRequest({ clinicId, clinicName, dentistId, clinicPhone, defaultReason = '', clinicClaimed = false, closedDays = [], compact = false, onDone }: Props) {
  const uid = useId();
  const ids = {
    reason: `${uid}-reason`, otherReason: `${uid}-other-reason`, day: `${uid}-day`, time: `${uid}-time`,
    name: `${uid}-name`, phone: `${uid}-phone`, email: `${uid}-email`, insurance: `${uid}-insurance`,
    insuranceOther: `${uid}-insurance-other`, firstVisit: `${uid}-first-visit`, notes: `${uid}-notes`, consent: `${uid}-consent`,
  };

  // Built in the browser: pages are cached for a day, so dates rendered on the server would go stale
  const [days, setDays] = useState<Date[]>([]);
  const closedKey = closedDays.join(',');
  useEffect(() => {
    const closed = new Set(closedKey ? closedKey.split(',').map(Number) : []);
    setDays(Array.from({ length: 21 }, (_, i) => addDays(new Date(), i + 1)).filter((d) => !closed.has(d.getDay())).slice(0, 14));
  }, [closedKey]);

  const { trackAppointmentRequest } = useAnalytics();
  const [step, setStep] = useState(0);
  const [editingFromReview, setEditingFromReview] = useState(false);
  const [reason, setReason] = useState(() => (visitReasons.some((r) => r.slug === defaultReason) ? defaultReason : ''));
  const [otherReason, setOtherReason] = useState('');
  const [urgent, setUrgent] = useState(false);
  const [day, setDay] = useState('');
  const [timeWindow, setTimeWindow] = useState('any');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [insurance, setInsurance] = useState('');
  const [insuranceOther, setInsuranceOther] = useState('');
  const [firstVisit, setFirstVisit] = useState<'' | 'yes' | 'no'>('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [allowAlternative, setAllowAlternative] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [sendError, setSendError] = useState('');
  const [reference, setReference] = useState('');

  const headingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const navigated = useRef(false);
  const reasonGroupRef = useRef<HTMLDivElement>(null);
  const dayGroupRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  // Move focus to the new step's heading so keyboard and screen-reader users land at the top of it.
  // Skipped on first render so the form never steals focus when the page loads.
  useEffect(() => {
    if (navigated.current) headingRef.current?.focus();
  }, [step]);
  useEffect(() => {
    if (state === 'sent') successRef.current?.focus();
  }, [state]);

  const selectedReason = visitReasons.find((r) => r.slug === reason);
  const isEmergencyReason = selectedReason?.urgency === 'emergency';
  const showEmergency = urgent || isEmergencyReason;
  const reasonLabel = reason === OTHER_REASON ? (otherReason.trim() ? `Something else: ${otherReason.trim()}` : 'Something else') : selectedReason?.label || 'Not specified';
  const windowLabel = TIME_WINDOWS.find((w) => w.value === timeWindow)?.label || 'Any time';
  const dayLabel = !day ? 'Not chosen' : day === ASAP ? 'As soon as possible' : format(parseISO(day), 'EEEE d MMMM');
  const insuranceLabel = insurance === OTHER_INSURER ? insuranceOther.trim() || 'Other' : insurance;
  const telHref = clinicPhone ? `tel:${clinicPhone.replace(/\s/g, '')}` : '';

  const clearError = (key: keyof Errors) => setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  const focusLater = (el?: HTMLElement | null) => window.setTimeout(() => el?.focus(), 0);
  const firstRadio = (group: HTMLDivElement | null) =>
    group?.querySelector<HTMLInputElement>('input[type="radio"]:checked') || group?.querySelector<HTMLInputElement>('input[type="radio"]');

  const validate = (s: number) => {
    const next: Errors = {};
    let focusEl: HTMLElement | null | undefined;
    if (s === 0 && !reason) {
      next.reason = 'Choose what you need, or pick "Something else".';
      focusEl = firstRadio(reasonGroupRef.current);
    }
    if (s === 1 && !day) {
      next.day = 'Choose a preferred day, or "As soon as possible".';
      focusEl = firstRadio(dayGroupRef.current);
    }
    if (s === 2) {
      if (name.trim().length < 2) { next.name = 'Please enter your name.'; focusEl ??= nameRef.current; }
      if (!isValidPhone(phone)) {
        next.phone = phone.trim()
          ? 'That number does not look right. Use a UAE number like 050 123 4567, or an international number starting with +.'
          : 'Please enter a mobile number so the clinic can call you.';
        focusEl ??= phoneRef.current;
      }
      if (email.trim() && !EMAIL.test(email.trim())) { next.email = 'Please check your email address, or leave it empty.'; focusEl ??= emailRef.current; }
    }
    if (s === 3 && !consent) {
      next.consent = 'Please confirm the clinic may contact you about this request.';
      focusEl = consentRef.current;
    }
    setErrors(next);
    if (focusEl) focusLater(focusEl);
    return Object.keys(next).length === 0;
  };

  const goTo = (s: number) => {
    navigated.current = true;
    setErrors({});
    setStep(s);
  };
  const back = () => {
    setEditingFromReview(false);
    goTo(Math.max(0, step - 1));
  };
  const edit = (s: number) => {
    setEditingFromReview(true);
    goTo(s);
  };

  const toggleUrgent = () => {
    const next = !urgent;
    setUrgent(next);
    // Urgent requests should aim for the first available slot
    if (next && !day) setDay(ASAP);
  };

  const send = async () => {
    if (state === 'sending') return;
    setSendError('');
    setState('sending');
    const cleanPhone = cleanPhoneNumber(phone);
    const appointmentId = crypto.randomUUID();
    const { error: insertError } = await supabase.from('appointments').insert({
      id: appointmentId,
      clinic_id: clinicId,
      dentist_id: dentistId || null,
      patient_name: name.trim(),
      patient_phone: cleanPhone,
      patient_email: email.trim() || null,
      preferred_date: day === ASAP ? format(new Date(), 'yyyy-MM-dd') : day,
      preferred_time: windowLabel,
      notes: [
        `Visit reason: ${reasonLabel}`,
        urgent ? 'Urgent: the patient says they are in pain or the problem is urgent.' : '',
        day === ASAP ? 'Wants the first available appointment (as soon as possible).' : '',
        insuranceLabel ? `Insurance: ${insuranceLabel}` : 'Insurance: not given',
        firstVisit ? `First visit to this clinic: ${firstVisit === 'yes' ? 'yes, new patient' : 'no, returning patient'}` : '',
        notes.trim() ? `Notes: ${notes.trim()}` : '',
        allowAlternative
          ? 'Patient agrees AppointPanda may suggest another clinic nearby if this clinic cannot be reached.'
          : 'Patient asked for this clinic only. Do not route to another clinic.',
        'Request made via AppointPanda; time to be confirmed by the clinic.',
      ].filter(Boolean).join('\n'),
      status: 'pending',
      source: 'website',
      // Unclaimed clinics have no dashboard: the request goes to the admin queue
      is_assigned: clinicClaimed,
    } as never);

    if (insertError) {
      setState('error');
      setSendError('We could not send your request. Please try again, or call the clinic directly.');
      return;
    }

    if (email.trim()) {
      supabase.functions
        .invoke('send-booking-email', { body: { appointmentId, type: 'new_booking', newStatus: 'pending' } })
        .catch(() => {});
    }
    // Free text from "Something else" is not sent to analytics
    trackAppointmentRequest({
      clinic_id: clinicId, clinic_name: clinicName, ...(dentistId ? { dentist_id: dentistId } : {}),
      treatment_type: reason === OTHER_REASON ? 'Something else' : selectedReason?.label || 'Not specified',
    });
    setReference(appointmentId.slice(0, 8).toUpperCase());
    setState('sent');
    onDone?.();
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state === 'sending' || !validate(step)) return;
    if (step < STEPS.length - 1) {
      if (editingFromReview) {
        setEditingFromReview(false);
        goTo(STEPS.length - 1);
      } else {
        goTo(step + 1);
      }
      return;
    }
    void send();
  };

  if (state === 'sent') {
    return (
      <div className="rounded-[22px] bg-tone-lime p-5 text-ink motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 sm:p-6">
        <CheckCircle2 className="h-9 w-9" aria-hidden />
        <h3 ref={successRef} tabIndex={-1} className="mt-3 scroll-mt-28 text-lg font-semibold leading-snug focus:outline-none">
          Request sent to {clinicName}
        </h3>
        <p className="mt-1 text-sm text-ink/80">
          Your reference: <span className="font-mono text-base font-semibold tracking-wider text-ink">{reference}</span>
        </p>
        <p className="mt-3 rounded-full bg-white/70 px-4 py-2 text-sm font-medium">This is not a confirmed appointment yet.</p>
        <h4 className="mt-4 text-sm font-semibold">What happens next</h4>
        <ol className="mt-2 space-y-2 text-sm leading-relaxed text-ink/85">
          {(clinicClaimed
            ? [
                `${clinicName} reviews your request.`,
                `The clinic calls you on ${phone.trim()} to agree an exact time.`,
                `Mention reference ${reference} if you call the clinic about it.`,
              ]
            : [
                `${clinicName} does not manage requests on AppointPanda yet, so our team contacts the clinic for you.`,
                `We call you on ${phone.trim()} with a time.`,
                `Mention reference ${reference} if you contact us about it.`,
              ]
          ).map((text, i) => (
            <li key={i} className="flex gap-2.5">
              <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white">{i + 1}</span>
              <span>{text}</span>
            </li>
          ))}
        </ol>
        {clinicPhone && (
          <>
            <p className="mt-4 text-sm text-ink/80">Need it sooner, or is it urgent? Call the clinic directly.</p>
            <a href={telHref} className="btn-ink mt-2 w-full">
              <Phone className="h-4 w-4" aria-hidden /> Call {clinicPhone}
            </a>
          </>
        )}
      </div>
    );
  }

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <form onSubmit={onSubmit} noValidate className="min-w-0" aria-labelledby={`${uid}-title`}>
      {/* Header + progress */}
      <div>
        <p id={`${uid}-title`} className="flex items-center gap-2.5 text-base font-semibold text-ink">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-white" aria-hidden><CalendarCheck2 className="h-4 w-4" /></span> Request an appointment
        </p>
        {step === 0 && (
          <p className="mt-1 text-xs leading-relaxed text-navy-700">
            Four short steps, about a minute.{' '}
            {clinicClaimed ? `${clinicName} will call you to confirm an exact time.` : 'We pass your request to the clinic and call you to confirm an exact time.'}
          </p>
        )}
        <div className="mt-3 flex items-baseline justify-between gap-2 text-xs font-semibold text-ink" aria-hidden>
          <span>Step {step + 1} of {STEPS.length}</span>
          <span className="truncate rounded-full bg-mist px-2.5 py-0.5 font-medium text-navy-800">{current.short}</span>
        </div>
        <div className="mt-1.5 grid grid-cols-4 gap-1.5" aria-hidden>
          {STEPS.map((s, i) => (
            <span key={s.short} className={cn('h-1.5 rounded-full transition-colors duration-200', i < step ? 'bg-ink' : i === step ? 'bg-ember' : 'bg-navy-100')} />
          ))}
        </div>
      </div>

      <div key={step} className="mt-4 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-right-2 motion-safe:duration-200">
        <h3 ref={headingRef} tabIndex={-1} className="scroll-mt-28 text-lg font-semibold leading-snug text-ink focus:outline-none">
          <span className="sr-only">Step {step + 1} of {STEPS.length}: </span>
          {current.title}
        </h3>

        {/* Step 1: reason */}
        {step === 0 && (
          <div className="mt-3 space-y-4">
            <div
              ref={reasonGroupRef}
              role="radiogroup"
              aria-labelledby={`${uid}-reason-label`}
              aria-invalid={!!errors.reason}
              aria-describedby={errors.reason ? ids.reason : undefined}
            >
              <span id={`${uid}-reason-label`} className="sr-only">Reason for your visit</span>
              <FieldError id={ids.reason} message={errors.reason} className="mb-2 mt-0" />
              <div className="grid grid-cols-2 gap-2">
                {[...visitReasons.map((r) => ({ value: r.slug, label: r.label })), { value: OTHER_REASON, label: 'Something else' }].map((r) => (
                  <OptionCard key={r.value} name={`${uid}-reason`} value={r.value} checked={reason === r.value} onSelect={(v) => { setReason(v); clearError('reason'); }}>
                    <span className="block text-sm font-medium leading-snug">{r.label}</span>
                  </OptionCard>
                ))}
              </div>
            </div>

            {reason === OTHER_REASON && (
              <div>
                <label htmlFor={ids.otherReason} className={labelClass}>Briefly, what is it for? <span className="font-normal text-navy-700">(optional)</span></label>
                <input id={ids.otherReason} value={otherReason} onChange={(e) => setOtherReason(e.target.value)} maxLength={80} placeholder="e.g. a loose filling" className={inputClass} />
              </div>
            )}

            <button
              type="button"
              role="switch"
              aria-checked={urgent}
              onClick={toggleUrgent}
              className={cn(
                'flex min-h-[52px] w-full items-center gap-3 rounded-[18px] border px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ink',
                urgent ? 'border-ink bg-tone-blush' : 'border-navy-100 bg-mist/60 hover:border-navy-300 hover:bg-white',
              )}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink">I am in pain or it is urgent</span>
                <span className="block text-xs text-navy-700">We will mark your request as urgent</span>
              </span>
              <span aria-hidden className={cn('relative h-7 w-12 shrink-0 rounded-full transition-colors duration-150', urgent ? 'bg-ink' : 'bg-navy-200')}>
                <span className={cn('absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-transform duration-150', urgent ? 'translate-x-6' : 'translate-x-1')} />
              </span>
            </button>

            {showEmergency && (
              <div className="rounded-[18px] bg-tone-blush p-4 text-sm leading-relaxed text-ink" role="note">
                <p className="flex items-center gap-2 font-semibold"><AlertTriangle className="h-4 w-4 shrink-0" aria-hidden /> If it is severe, do not wait for a call back</p>
                <p className="mt-1">
                  Swelling spreading to your eye or neck, trouble breathing or swallowing, or bleeding that will not stop: call 998 or go to a hospital emergency department.
                  For same-day dental help, calling the clinic is fastest.
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  {clinicPhone && <a href={telHref} className="btn-ink w-full whitespace-nowrap"><Phone className="h-4 w-4" aria-hidden /> Call the clinic</a>}
                  <a href="tel:998" className="btn-ghost w-full whitespace-nowrap">Call 998 (ambulance)</a>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 2: when */}
        {step === 1 && (
          <div className="mt-3 space-y-5">
            <div
              ref={dayGroupRef}
              role="radiogroup"
              aria-labelledby={`${uid}-day-label`}
              aria-invalid={!!errors.day}
              aria-describedby={errors.day ? ids.day : undefined}
            >
              <p id={`${uid}-day-label`} className={labelClass}>Preferred day</p>
              <FieldError id={ids.day} message={errors.day} className="mb-2 mt-0" />
              <OptionCard name={`${uid}-day`} value={ASAP} checked={day === ASAP} onSelect={(v) => { setDay(v); clearError('day'); }} className="mb-2">
                <span className="flex items-center gap-2">
                  <Zap className="h-4 w-4 shrink-0" aria-hidden />
                  <span>
                    <span className="block text-sm font-semibold">As soon as possible</span>
                    <span className="block text-xs opacity-75">First available appointment{showEmergency ? ' (suggested for urgent requests)' : ''}</span>
                  </span>
                </span>
              </OptionCard>
              {days.length === 0 ? (
                <div className={cn('grid gap-2', compact ? 'grid-cols-4' : 'grid-cols-4 sm:grid-cols-5')} aria-hidden>
                  {Array.from({ length: 8 }).map((_, i) => <span key={i} className="h-16 rounded-[18px] bg-mist" />)}
                </div>
              ) : (
                <div className={cn('grid gap-2', compact ? 'grid-cols-4' : 'grid-cols-4 sm:grid-cols-5')}>
                  {days.map((d) => {
                    const value = format(d, 'yyyy-MM-dd');
                    const checked = day === value;
                    return (
                      <label key={value} className="relative block cursor-pointer">
                        <input type="radio" name={`${uid}-day`} value={value} checked={checked} onChange={() => { setDay(value); clearError('day'); }} className="peer sr-only" aria-label={format(d, 'EEEE d MMMM')} />
                        <span className="flex min-h-[64px] flex-col items-center justify-center rounded-[18px] border border-navy-100 bg-mist/60 py-2 text-ink transition-colors duration-150 hover:border-navy-300 hover:bg-white peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink" aria-hidden>
                          <span className="text-xs font-medium">{format(d, 'EEE')}</span>
                          <span className="text-lg font-semibold leading-tight">{format(d, 'd')}</span>
                          <span className="text-[11px] opacity-70">{format(d, 'MMM')}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
              {closedDays.length > 0 && days.length > 0 && <p className={hintClass}>Days the clinic is closed are not shown.</p>}
            </div>

            <div role="radiogroup" aria-labelledby={`${uid}-time-label`}>
              <p id={`${uid}-time-label`} className={labelClass}>Time of day</p>
              <div className="grid grid-cols-2 gap-2">
                {TIME_WINDOWS.map((w) => (
                  <OptionCard key={w.value} name={`${uid}-time`} value={w.value} checked={timeWindow === w.value} onSelect={setTimeWindow}>
                    <span className="block text-sm font-semibold">{w.label}</span>
                    <span className="block text-xs opacity-75">{w.hint}</span>
                  </OptionCard>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: about you */}
        {step === 2 && (
          <div className="mt-3 space-y-4">
            <div>
              <label htmlFor={ids.name} className={labelClass}>Full name</label>
              <input
                ref={nameRef} id={ids.name} value={name}
                onChange={(e) => { setName(e.target.value); clearError('name'); }}
                autoComplete="name" enterKeyHint="next" required
                aria-invalid={!!errors.name} aria-describedby={errors.name ? `${ids.name}-err` : undefined}
                className={inputClass}
              />
              <FieldError id={`${ids.name}-err`} message={errors.name} />
            </div>

            <div>
              <label htmlFor={ids.phone} className={labelClass}>Mobile number</label>
              <input
                ref={phoneRef} id={ids.phone} value={phone}
                onChange={(e) => { setPhone(e.target.value); clearError('phone'); }}
                type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" placeholder="050 123 4567" required
                aria-invalid={!!errors.phone} aria-describedby={`${ids.phone}-hint${errors.phone ? ` ${ids.phone}-err` : ''}`}
                className={inputClass}
              />
              <p id={`${ids.phone}-hint`} className={hintClass}>UAE numbers can start with 05 or +971. Visiting? Use your number with its country code, e.g. +44.</p>
              <FieldError id={`${ids.phone}-err`} message={errors.phone} />
            </div>

            <div>
              <label htmlFor={ids.email} className={labelClass}>Email <span className="font-normal text-navy-700">(optional)</span></label>
              <input
                ref={emailRef} id={ids.email} value={email}
                onChange={(e) => { setEmail(e.target.value); clearError('email'); }}
                type="email" inputMode="email" autoComplete="email" enterKeyHint="next"
                aria-invalid={!!errors.email} aria-describedby={errors.email ? `${ids.email}-err` : undefined}
                className={inputClass}
              />
              <FieldError id={`${ids.email}-err`} message={errors.email} />
            </div>

            <div>
              <label htmlFor={ids.insurance} className={labelClass}>Insurance <span className="font-normal text-navy-700">(optional)</span></label>
              <select id={ids.insurance} value={insurance} onChange={(e) => setInsurance(e.target.value)} className={cn(inputClass, 'pr-8')}>
                <option value="">Choose your insurer</option>
                {INSURERS.map((i) => <option key={i} value={i}>{i}</option>)}
                <option value={SELF_PAY}>No insurance, I will pay myself</option>
                <option value={OTHER_INSURER}>Other insurer</option>
              </select>
              {insurance === OTHER_INSURER && (
                <div className="mt-2">
                  <label htmlFor={ids.insuranceOther} className="sr-only">Insurer name</label>
                  <input id={ids.insuranceOther} value={insuranceOther} onChange={(e) => setInsuranceOther(e.target.value)} maxLength={60} placeholder="Insurer name" className={inputClass} />
                </div>
              )}
              <p className={hintClass}>The clinic will check your cover when it calls.</p>
            </div>

            <fieldset className="min-w-0">
              <legend className={labelClass}>First visit to this clinic? <span className="font-normal text-navy-700">(optional)</span></legend>
              <div className="grid grid-cols-2 gap-2">
                {([['yes', 'Yes, first visit'], ['no', 'No, I have been before']] as const).map(([v, l]) => (
                  <OptionCard key={v} name={ids.firstVisit} value={v} checked={firstVisit === v} onSelect={() => setFirstVisit(v)}>
                    <span className="block text-sm font-medium leading-snug">{l}</span>
                  </OptionCard>
                ))}
              </div>
            </fieldset>

            {!compact && (
              <div>
                <label htmlFor={ids.notes} className={labelClass}>Anything the clinic should know? <span className="font-normal text-navy-700">(optional)</span></label>
                <textarea
                  id={ids.notes} value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} maxLength={600}
                  aria-describedby={`${ids.notes}-hint`}
                  className="w-full rounded-[18px] border border-navy-200 bg-white p-3.5 text-base text-ink placeholder:text-navy-500 focus:border-navy-500 focus:outline-none focus:ring-4 focus:ring-navy-300/30"
                />
                <p id={`${ids.notes}-hint`} className={cn(hintClass, 'flex justify-between gap-2')}>
                  <span>Please do not include medical history.</span>
                  <span aria-hidden>{notes.length}/600</span>
                </p>
              </div>
            )}
          </div>
        )}

        {/* Step 4: review and send */}
        {step === 3 && (
          <div className="mt-3 space-y-4">
            <dl className="divide-y divide-navy-100 rounded-[18px] border border-navy-100 bg-mist/40">
              {[
                { label: 'What', value: <>{reasonLabel}{urgent && <span className="ml-1.5 inline-block rounded-full bg-tone-blush px-2 py-0.5 text-xs font-semibold">Urgent</span>}</>, step: 0 },
                { label: 'When', value: `${dayLabel}, ${windowLabel.toLowerCase()}`, step: 1 },
                {
                  label: 'Contact',
                  value: <>{name.trim()}<br />{phone.trim()}{email.trim() && <><br /><span className="break-all">{email.trim()}</span></>}</>,
                  step: 2,
                },
                {
                  label: 'Details',
                  value: (
                    <>
                      Insurance: {insurance === SELF_PAY ? 'self-pay' : insuranceLabel || 'not given'}
                      {firstVisit && <><br />{firstVisit === 'yes' ? 'First visit' : 'Returning patient'}</>}
                      {notes.trim() && <><br /><span className="line-clamp-2 break-words text-navy-700">{notes.trim()}</span></>}
                    </>
                  ),
                  step: 2,
                },
              ].map((row) => (
                <div key={row.label} className="flex items-start gap-3 px-3 py-2.5">
                  <dt className="w-16 shrink-0 pt-0.5 text-xs font-semibold uppercase tracking-wide text-navy-700">{row.label}</dt>
                  <dd className="min-w-0 flex-1 text-sm leading-relaxed text-ink">{row.value}</dd>
                  <dd className="shrink-0">
                    <button
                      type="button"
                      onClick={() => edit(row.step)}
                      className="-my-2 -mr-1 inline-flex min-h-[44px] items-center rounded-lg px-2 text-sm font-semibold text-ink underline underline-offset-2 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
                    >
                      Edit<span className="sr-only"> {row.label.toLowerCase()}</span>
                    </button>
                  </dd>
                </div>
              ))}
            </dl>

            <div>
              <label htmlFor={ids.consent} className="flex min-h-[44px] cursor-pointer items-start gap-3 text-sm leading-relaxed text-navy-800">
                <input
                  ref={consentRef} id={ids.consent} type="checkbox" checked={consent}
                  onChange={(e) => { setConsent(e.target.checked); clearError('consent'); }}
                  aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${ids.consent}-err` : undefined}
                  className="mt-0.5 h-5 w-5 shrink-0 rounded border-navy-300 accent-ink"
                />
                <span>
                  I agree that AppointPanda will share these details with {clinicName} so it can contact me about this request.
                  See our <a href="/privacy/" className="underline">privacy policy</a>.
                </span>
              </label>
              <FieldError id={`${ids.consent}-err`} message={errors.consent} />
            </div>

            <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-sm leading-relaxed text-navy-800">
              <input type="checkbox" checked={allowAlternative} onChange={(e) => setAllowAlternative(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 rounded border-navy-300 accent-ink" />
              <span>Optional: if {clinicName} cannot be reached, AppointPanda may suggest another licensed clinic nearby. We will ask you before sharing your details with it.</span>
            </label>

            <p className="text-xs leading-relaxed text-navy-700">
              This sends a request, not a booking.{' '}
              {clinicClaimed ? `${clinicName} will call you to confirm a time.` : 'Our team will contact the clinic and call you to confirm a time.'}
            </p>

            {sendError && <p className="text-sm font-medium text-red-700" role="alert">{sendError}</p>}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-5 flex gap-2">
        {step > 0 && (
          <button type="button" onClick={back} disabled={state === 'sending'} className="btn-ghost !px-4 disabled:opacity-60">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back
          </button>
        )}
        <button type="submit" disabled={state === 'sending'} aria-busy={state === 'sending'} className="btn-ink flex-1 disabled:opacity-60">
          {isLast ? (
            state === 'sending'
              ? <><Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden /> Sending…</>
              : <><CalendarCheck2 className="h-4 w-4" aria-hidden /> Send request</>
          ) : editingFromReview ? (
            <>Save and review</>
          ) : (
            <>Next<span className="sr-only">: {STEPS[step + 1].title}</span> <ArrowRight className="h-4 w-4" aria-hidden /></>
          )}
        </button>
      </div>

      {clinicPhone && (
        <p className="mt-2 text-center text-sm text-navy-700">
          Prefer to talk?{' '}
          <a href={telHref} className="inline-flex min-h-[44px] items-center gap-1 font-semibold text-ink underline underline-offset-2">
            <Phone className="h-3.5 w-3.5" aria-hidden /> Call {clinicPhone}
          </a>
        </p>
      )}
      {!showEmergency && (
        <p className={cn('text-center text-xs text-navy-700', !clinicPhone && 'mt-3')}>In an emergency, call the clinic directly or 998 for an ambulance.</p>
      )}
    </form>
  );
}
