import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import Image from 'next/image';
import { GuideCta, GuideHero, JsonLd, Section } from '@/components/guide/GuideBlocks';
import { imageForEmirate } from '@/content/images';
import { emirates, isLiveEmirate, SITE_URL, urls } from '@/content';
import { breadcrumbSchema } from '@/content/schema';
import { cn } from '@/lib/utils';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Emirates', path: urls.emirates },
];

export default function EmiratesIndex() {
  return (
    <PageLayout>
      <SEOHead
        title="Dentists by Emirate: UAE Licensing & Clinics"
        description="Find a dentist in any of the seven emirates. Who licenses clinics where, what insurance usually covers, and licensed dental clinics in Dubai, Abu Dhabi, Sharjah and the Northern Emirates."
        canonical={urls.emirates}
        ogImage={`${SITE_URL}${imageForEmirate('dubai').src}`}
      />
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Dentists by emirate',
            url: `${SITE_URL}${urls.emirates}`,
            hasPart: emirates.map((e) => ({ '@type': 'MedicalWebPage', name: `Dentists in ${e.name}`, url: `${SITE_URL}${urls.emirate(e.slug)}` })),
          },
        ]}
      />

      <GuideHero
        tone="sky"
        crumbs={crumbs}
        label="Seven emirates, three regulators"
        title={<>Dentists by{' '}<br />emirate</>}
        image={imageForEmirate('abu-dhabi')}
        badge={{ label: 'Regulators', value: 'DHA · DoH · MOHAP' }}
        answer="Dental clinics in Dubai are licensed by the Dubai Health Authority (or, in Dubai Healthcare City, its own authority), clinics in Abu Dhabi by the Department of Health - Abu Dhabi, and clinics in Sharjah and the Northern Emirates by the federal Ministry of Health and Prevention."
      >
        <Link href="/find-clinics/" className="btn-ink">Find a dentist <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        <Link href={urls.emirate('dubai')} className="btn-ghost">Dentists in Dubai</Link>
      </GuideHero>

      <div className="mx-auto max-w-[1320px] px-5 lg:px-9">
        <Section eyebrow="Seven emirates" title="Choose your emirate" className="!pt-0">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {emirates.map((e) => {
              const live = isLiveEmirate(e.slug);
              return (
                <Link key={e.slug} href={urls.emirate(e.slug)} className={cn('group flex flex-col justify-between overflow-hidden p-1.5', live ? 'feature-card shadow-elevated transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-brand-600' : 'block-card')}>
                  <span className="relative block aspect-[16/9] overflow-hidden rounded-[18px] bg-mist">
                    <Image src={imageForEmirate(e.slug).src} alt="" width={imageForEmirate(e.slug).width} height={imageForEmirate(e.slug).height} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className={cn('absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium', live ? 'bg-ink text-white' : 'bg-white/90 text-ink')}>
                      <span className={cn('size-1.5 rounded-full', live ? 'bg-ember' : 'bg-navy-300')} aria-hidden="true" />
                      {live ? 'Live now' : 'Coming soon'}
                    </span>
                  </span>
                  <span className="block px-4 pt-4">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="display text-4xl text-ink">{e.name}</span>
                      <span className="text-lg text-navy-700" lang="ar">{e.nameAr}</span>
                    </span>
                    <span className={cn('mt-3 block text-sm leading-relaxed', live ? 'text-ink/80' : 'text-navy-700')}>{e.summary}</span>
                  </span>
                  <span className="mt-5 flex items-center justify-between px-4 pb-4 text-sm font-semibold text-ink">
                    <span className={cn('rounded-full px-3 py-1.5', live ? 'bg-white/70' : 'bg-mist')}>{live ? 'Live now' : 'Coming soon'} · {e.regulator.short}</span>
                    <span className={cn('grid size-9 place-items-center rounded-full transition-colors group-hover:bg-ink group-hover:text-white', live ? 'bg-white/70' : 'bg-mist')} aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
                  </span>
                </Link>
              );
            })}
          </div>
        </Section>

        <Section eyebrow="Licensing and insurance" title="Comparing at a glance">
          <div className="overflow-x-auto rounded-[24px] border border-navy-100 bg-white shadow-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Dental licensing and insurance by emirate</caption>
              <thead className="bg-mist/70 text-[13px] font-medium text-navy-700">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-medium">Emirate</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Licensing body</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Insurance note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy-100/80">
                {emirates.map((e) => (
                  <tr key={e.slug}>
                    <th scope="row" className="px-5 py-4 font-semibold text-ink"><Link href={urls.emirate(e.slug)} className="inline-flex min-h-8 items-center gap-2 underline underline-offset-2"><span className={cn('size-1.5 rounded-full', isLiveEmirate(e.slug) ? 'bg-ember' : 'bg-navy-200')} aria-hidden="true" />{e.name}</Link></th>
                    <td className="px-5 py-4 text-navy-800">{e.regulator.name}</td>
                    <td className="px-5 py-4 text-navy-700">{e.insurance[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </div>

      <GuideCta title="Find a dentist near you" text="Use your location to see licensed clinics closest to you, wherever you are in the UAE." href="/find-clinics/?near=me" cta="Use my location" />
    </PageLayout>
  );
}
