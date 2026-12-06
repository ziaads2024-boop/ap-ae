import { useState } from 'react';
import Link from 'next/link';
import { Building2, Loader2, Mail, MessageSquare, Send } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PortalHero } from '@/components/policy/PolicyPage';
import { SEOHead } from '@/components/seo/SEOHead';
import { supabase } from '@/integrations/supabase/client';

const CONTACT_EMAIL = 'hello@appointpanda.ae';
const TOPICS = [
  { value: 'patient', label: 'I am a patient' },
  { value: 'clinic', label: 'I represent a clinic' },
  { value: 'correction', label: 'Report wrong information' },
  { value: 'other', label: 'Something else' },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('patient');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    const { error } = await supabase.from('contact_submissions').insert({
      name: name.trim().slice(0, 120),
      email: email.trim().slice(0, 200) || null,
      subject: TOPICS.find((t) => t.value === topic)?.label || topic,
      message: message.trim().slice(0, 3000),
      status: 'new',
    });
    setState(error ? 'error' : 'sent');
  };

  const field = 'h-12 w-full rounded-full border border-navy-200 bg-white px-5 text-base md:text-[15px] focus:border-navy-300 focus:outline-none focus:ring-4 focus:ring-navy-300/30';

  return (
    <PageLayout>
      <SEOHead
        title="Contact AppointPanda"
        description="Contact the AppointPanda team about an appointment request, your clinic's listing or a correction."
        canonical="/contact/"
      />
      <PortalHero
        kicker="Contact"
        title={<>Contact <span className="text-navy-700">us</span></>}
        subtitle="Questions about a request, your clinic's listing, or something on the site that looks wrong? Send us a message."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        actions={
          <>
            <a href="#message" className="btn-ink"><Send className="h-4 w-4" aria-hidden="true" /> Send a message</a>
            <Link href="/find-clinics/" className="btn-ghost">Find a dentist</Link>
          </>
        }
      />

      <div className="mx-auto max-w-[1320px] px-5 pb-16 lg:px-9">
      <div className="glass-card grid gap-2.5 p-2.5 md:grid-cols-[0.85fr_1.15fr] md:gap-3 md:p-3">
        <div className="flex flex-col gap-2.5 md:gap-3">
          <div className="flex items-start gap-4 rounded-[22px] border border-navy-100 bg-white p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white" aria-hidden="true"><Mail className="h-[18px] w-[18px]" /></span>
            <div>
              <p className="font-semibold text-ink">Email</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center text-[15px] text-navy-800 underline underline-offset-2">{CONTACT_EMAIL}</a>
            </div>
          </div>
          <div className="feature-card flex items-start gap-4 !rounded-[22px] p-5 text-[15px] leading-relaxed text-ink">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/60 text-ink" aria-hidden="true"><MessageSquare className="h-[18px] w-[18px]" /></span>
            <p>
              <span className="font-semibold text-ink">Dental emergency?</span> AppointPanda cannot give medical advice. Call a clinic directly,
              or 998 for an ambulance if swelling spreads to your eye or neck or you have trouble breathing or swallowing.
            </p>
          </div>
          <div className="flex items-start gap-4 rounded-[22px] border border-navy-100 bg-white p-5 text-[15px] leading-relaxed text-navy-700">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><Building2 className="h-[18px] w-[18px]" /></span>
            <div>
              <p className="font-semibold text-ink">Clinics</p>
              <p className="mt-1">To update your listing, <Link href="/claim-profile/" className="font-medium text-ink underline">claim your profile</Link>. To add a new clinic, use <Link href="/list-your-practice/" className="font-medium text-ink underline">List your practice</Link>.</p>
            </div>
          </div>
        </div>

        <div id="message" className="scroll-mt-24 rounded-[22px] border border-navy-100 bg-white p-6 md:p-8">
          <p className="module-label mb-5"><span className="dot" aria-hidden="true" />Send a message</p>
          {state === 'sent' ? (
            <div className="py-8 text-center" role="status">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-ink text-white" aria-hidden="true"><Send className="h-6 w-6" /></span>
              <p className="mt-3 font-semibold text-ink">Message sent</p>
              <p className="mt-1 text-sm text-navy-700">Thank you. We reply by email{email ? ` to ${email}` : ''}.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block px-2 text-[13px] font-medium text-navy-800">Your name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="mb-1.5 block px-2 text-[13px] font-medium text-navy-800">Email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" className={field} />
              </label>
              <label className="block">
                <span className="mb-1.5 block px-2 text-[13px] font-medium text-navy-800">Topic</span>
                <select value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
                  {TOPICS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block px-2 text-[13px] font-medium text-navy-800">Message</span>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} required minLength={10} maxLength={3000} className="w-full rounded-[20px] border border-navy-200 bg-white p-4 text-base md:text-[15px] focus:border-navy-300 focus:outline-none focus:ring-4 focus:ring-navy-300/30" />
              </label>
              <p className="px-2 text-[13px] text-navy-700">Please do not include medical history. See our <Link href="/privacy/" className="underline">privacy policy</Link>.</p>
              {state === 'error' && (
                <p className="text-sm font-medium text-red-700" role="alert">We could not send your message. Please email {CONTACT_EMAIL} instead.</p>
              )}
              <button type="submit" disabled={state === 'sending'} className="btn-ink w-full disabled:opacity-60" aria-busy={state === 'sending'}>
                {state === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send message
              </button>
            </form>
          )}
        </div>
      </div>
      </div>
    </PageLayout>
  );
}
