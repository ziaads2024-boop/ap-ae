import Link from 'next/link';
import { PageLayout } from '@/components/layout/PageLayout';
import { ArrowDown, Building2, Info, Search, UserRound } from 'lucide-react';
import { ConversionCard, PortalHero } from '@/components/policy/PolicyPage';
import { SEOHead } from '@/components/seo/SEOHead';
import { FaqList, GuideCta, JsonLd, Section } from '@/components/guide/GuideBlocks';
import { formatAed, serviceBySlug, urls, type Faq } from '@/content';
import { breadcrumbSchema, faqSchema } from '@/content/schema';

// Answers are written to match the treatment guides and policy pages, and
// figures come from src/content so they cannot drift out of step.

const from = (slug: string) => {
  const s = serviceBySlug(slug);
  return s ? formatAed(s.price.from) : '';
};

const patients: Faq[] = [
  {
    q: 'How do I check that a dentist in Dubai is licensed?',
    a: 'Dentists in Dubai are licensed by the Dubai Health Authority (DHA), or by the Dubai Healthcare City Authority for clinics inside Dubai Healthcare City. You can look up a practitioner on the DHA Sheryan portal. Being listed on AppointPanda does not mean we have checked a licence; a "verified" label means only what our verification policy describes.',
  },
  {
    q: 'What does dental treatment cost in Dubai?',
    a: `Prices are set by each clinic. As a guide, private clinics in the UAE usually charge from ${from('teeth-cleaning')} for a scale and polish, from ${from('teeth-whitening')} for professional whitening, from ${from('root-canal')} for a root canal and from ${from('dental-implants')} per implant. Each treatment guide gives a full range and what pushes a quote up or down. Ask for an itemised quote in writing.`,
  },
  {
    q: 'Does my health insurance cover dental treatment?',
    a: 'Only if your plan has a dental benefit. The basic plans that meet the legal minimum in Dubai usually include little or no routine dental care; employer and enhanced plans often add dental cover with an annual limit and a co-payment. Cosmetic treatment is usually excluded. Our insurance guide lists the questions to ask your insurer.',
  },
  {
    q: 'Can I see a dentist the same day in an emergency?',
    a: 'Many clinics keep same-day slots for pain, swelling or a broken tooth, so call the clinic directly rather than sending a request. If swelling spreads towards your eye or neck, or you have difficulty breathing or swallowing, call 998 or go to a hospital emergency department.',
  },
  {
    q: 'How does requesting an appointment work?',
    a: 'You choose a clinic, a preferred day and a time of day. The request goes to the clinic, or to the AppointPanda team if the clinic does not manage requests on AppointPanda yet, and someone calls you to agree an exact time. It is not a confirmed appointment until then.',
  },
  {
    q: 'Is AppointPanda free for patients?',
    a: 'Yes. Searching, reading guides and sending appointment requests are free. You pay the clinic directly for any treatment.',
  },
  {
    q: 'Where do the ratings come from?',
    a: 'Clinic ratings and review counts come from Google and are shown as reported. We do not write, buy, filter or edit reviews, and lists are sorted by number of Google reviews, not by quality.',
  },
];

const clinics: Faq[] = [
  {
    q: 'How do I list my clinic?',
    a: 'Use the List your practice form. If your clinic is already listed, claim the existing profile instead so patients keep finding the same page.',
  },
  {
    q: 'What does a verified profile mean?',
    a: 'It means the checks described in our verification policy were completed for that clinic. Verification does not change where a clinic appears in search results; lists are sorted by Google review count.',
  },
  {
    q: 'How do I correct information on my profile?',
    a: 'Claim your profile to edit treatments, prices, hours and photos yourself, or contact us with the correction and a source.',
  },
];

const general: Faq[] = [
  {
    q: 'Which emirates does AppointPanda cover?',
    a: 'Appointment requests are open for Dubai, where we have guides for more than 30 areas. Listings and guides for the other emirates are available for information, and online requests there are coming soon.',
  },
  {
    q: 'Who licenses dentists in the other emirates?',
    a: 'The Department of Health (DoH) licenses dentists in Abu Dhabi. The Ministry of Health and Prevention (MOHAP) covers Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain, and Sharjah also has its own health authority for some facilities. Each emirate guide names the regulator to check.',
  },
  {
    q: 'How do I report wrong information?',
    a: 'Contact us with the page address and what is wrong. We correct factual errors and note significant changes on our guides.',
  },
];

const all = [...patients, ...clinics, ...general];

const TOPICS = [
  { id: 'patients', label: 'For patients', count: patients.length, icon: UserRound },
  { id: 'clinics', label: 'For clinics', count: clinics.length, icon: Building2 },
  { id: 'coverage', label: 'Coverage and corrections', count: general.length, icon: Info },
];

export default function FaqPage() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq/' }];
  return (
    <PageLayout>
      <SEOHead
        title="Dentist FAQ: Licensing, Costs and Insurance in Dubai"
        description="Answers about finding a licensed dentist in Dubai, typical treatment costs in AED, dental insurance, emergencies and how appointment requests work."
        canonical="/faq/"
      />
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(all)]} />
      <PortalHero
        kicker="FAQ"
        title={<>Questions, <span className="text-navy-700">answered</span></>}
        subtitle="Licensing, costs, insurance and how AppointPanda works. For treatment-specific questions, see the treatment guides."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
        actions={
          <>
            <Link href="/find-clinics/" className="btn-ink"><Search className="h-4 w-4" aria-hidden="true" /> Find a dentist</Link>
            <Link href="/contact/" className="btn-ghost">Ask us a question</Link>
          </>
        }
        aside={
          <nav aria-label="FAQ topics" className="glass-card p-2.5">
            <ul className="grid gap-2">
              {TOPICS.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="group flex min-h-14 items-center justify-between gap-3 rounded-[20px] border border-navy-100 bg-white px-4 py-3 hover:border-navy-200">
                    <span className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-full bg-mist text-ink" aria-hidden="true"><t.icon className="h-[18px] w-[18px]" /></span>
                      <span className="font-semibold text-ink">{t.label}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="rounded-full bg-mist px-2.5 py-1 text-[13px] text-navy-700">{t.count} questions</span>
                      <ArrowDown className="h-4 w-4 text-navy-500 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />
      <div className="mx-auto max-w-[1320px] px-5 lg:px-9">
        <div className="grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <Section id="patients" eyebrow="Patients" title="For patients" className="!pt-0">
              <FaqList faqs={patients} />
            </Section>
            <Section id="clinics" eyebrow="Clinics" title="For clinics">
              <FaqList faqs={clinics} />
            </Section>
            <Section id="coverage" eyebrow="About AppointPanda" title="Coverage and corrections">
              <FaqList faqs={general} />
            </Section>
            <Section eyebrow="Keep reading" title="More help">
              <div className="flex flex-wrap gap-2 pb-6">
                <Link href={urls.services} className="chip chip-active">Treatment guides</Link>
                <Link href="/insurance/" className="chip !bg-white hover:!bg-mist">Insurance guide</Link>
                <Link href={urls.emirate('dubai')} className="chip !bg-white hover:!bg-mist">Dentists in Dubai</Link>
                <Link href="/verification-policy/" className="chip !bg-white hover:!bg-mist">Verification policy</Link>
                <Link href="/contact/" className="chip !bg-white hover:!bg-mist">Contact us</Link>
              </div>
            </Section>
          </div>
          <aside className="hidden lg:block">
            <ConversionCard className="sticky top-24" text="Compare licensed clinics in Dubai by area, treatment and insurance, and request an appointment." />
          </aside>
        </div>
      </div>
      <GuideCta title="Find your dentist" text="Compare licensed clinics in Dubai by area, treatment and insurance, and request an appointment." href="/find-clinics/" cta="Find a dentist" />
    </PageLayout>
  );
}
