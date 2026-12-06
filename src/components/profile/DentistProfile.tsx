import Link from 'next/link';
import { ArrowUpRight, Award, Building2, CalendarCheck, GraduationCap, Languages, MapPin, Phone, ShieldCheck, Stethoscope, UserRound } from 'lucide-react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEOHead } from '@/components/seo/SEOHead';
import { Crumbs, FaqList, JsonLd } from '@/components/guide/GuideBlocks';
import { AppointmentRequest } from '@/components/booking/AppointmentRequest';
import { canonicalTreatment, isLiveEmirate, serviceBySlug, SITE_URL, urls, type Faq } from '@/content';
import { dubaiAreaBySlug } from '@/content/dubai';
import { breadcrumbSchema, faqSchema } from '@/content/schema';
import { cn } from '@/lib/utils';

export interface DentistProfileProps {
  dentist: {
    id: string; name: string; slug: string; title: string | null; bio: string | null; photoUrl: string | null;
    gender: string | null; languages: string[]; qualifications: string[]; specializations: string[]; yearsExperience: number | null;
  };
  clinic: {
    id: string; name: string; slug: string; address: string | null; phone: string | null; claimed: boolean;
    city: { name: string; slug: string } | null; emirate: { name: string; slug: string } | null;
  } | null;
  colleagues: { name: string; slug: string; title: string | null; photoUrl: string | null }[];
  treatments: { name: string; slug: string }[];
}

const list = (items: string[]) => (items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);

/** One-paragraph summary built only from listed facts, used when there is no bio. */
function factSummary({ dentist, clinic }: DentistProfileProps) {
  const parts = [`${dentist.name} is ${/^[aeiou]/i.test(dentist.title || 'dentist') ? 'an' : 'a'} ${(dentist.title || 'dentist').toLowerCase()}`];
  if (clinic) parts.push(`at ${clinic.name}${clinic.city ? ` in ${clinic.city.name}` : ''}`);
  let s = `${parts.join(' ')}.`;
  if (dentist.specializations.length) s += ` Listed areas of practice: ${list(dentist.specializations)}.`;
  if (dentist.languages.length) s += ` Speaks ${list(dentist.languages)}.`;
  return s;
}

function faqsFor(p: DentistProfileProps): Faq[] {
  const { dentist, clinic } = p;
  const out: Faq[] = [];
  if (clinic) {
    out.push({
      q: `Where does ${dentist.name} practise?`,
      a: `${dentist.name} is listed at ${clinic.name}${clinic.address ? `, ${clinic.address}` : clinic.city ? ` in ${clinic.city.name}` : ''}. Check with the clinic which days ${dentist.name} sees patients.`,
    });
    out.push({
      q: `How do I book an appointment with ${dentist.name}?`,
      a: clinic.emirate && !isLiveEmirate(clinic.emirate.slug)
        ? `Contact ${clinic.name} directly${clinic.phone ? ` on ${clinic.phone}` : ''}. AppointPanda takes online requests for Dubai clinics only at the moment.`
        : `Send a request on this page with your preferred day and time of day, or call ${clinic.name}${clinic.phone ? ` on ${clinic.phone}` : ''}. The appointment is confirmed only when the clinic agrees a time with you.`,
    });
  }
  if (dentist.languages.length) {
    out.push({ q: `Which languages does ${dentist.name} speak?`, a: `${dentist.name} lists ${list(dentist.languages)}.` });
  }
  out.push({
    q: `Is ${dentist.name} licensed?`,
    a: clinic?.emirate?.slug === 'dubai'
      ? `Dentists in Dubai must hold a Dubai Health Authority (DHA) licence, or a DHCC licence in Dubai Healthcare City. You can check a practitioner's licence on the DHA Sheryan portal before your visit.`
      : `Dentists in the UAE must be licensed by the health authority of their emirate. You can check a practitioner's licence with that authority before your visit.`,
  });
  return out;
}

export function DentistProfile(props: DentistProfileProps) {
  const { dentist, clinic, colleagues, treatments } = props;
  const path = `/dentist/${dentist.slug}/`;
  const role = (dentist.title || 'Dentist').replace(/^./, (c) => c.toUpperCase());
  const place = clinic?.city?.name;
  const live = !clinic?.emirate || isLiveEmirate(clinic.emirate.slug);
  const area = clinic?.emirate?.slug === 'dubai' && clinic.city ? dubaiAreaBySlug(clinic.city.slug) : undefined;
  const placeHref = area ? urls.dubaiArea(area.slug) : clinic?.emirate && clinic.city ? `/${clinic.emirate.slug}/${clinic.city.slug}/` : null;

  const title = `${dentist.name}, ${role}${clinic ? ` at ${clinic.name}` : ''}${place ? `, ${place}` : ''}`;
  const description = `${dentist.name}${clinic ? `, ${role.toLowerCase()} at ${clinic.name}${place ? ` in ${place}` : ''}` : ''}. ${
    dentist.languages.length ? `Speaks ${list(dentist.languages.slice(0, 3))}. ` : ''
  }See qualifications and treatments${live && clinic ? ', and request an appointment' : ''}.`;
  const summary = dentist.bio?.trim() || factSummary(props);
  // Thin profiles (no bio, no clinic) stay out of the index until they are filled in
  const indexable = !!clinic && (!!dentist.bio?.trim() || dentist.qualifications.length + dentist.specializations.length > 0);
  const faqs = faqsFor(props);

  const crumbs = [
    { name: 'Home', path: '/' },
    ...(clinic?.emirate ? [{ name: clinic.emirate.name, path: urls.emirate(clinic.emirate.slug) }] : []),
    ...(clinic ? [{ name: clinic.name, path: `/clinic/${clinic.slug}/` }] : []),
    { name: dentist.name, path },
  ];

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}${path}#person`,
    name: dentist.name,
    jobTitle: role,
    url: `${SITE_URL}${path}`,
    ...(dentist.photoUrl ? { image: dentist.photoUrl } : {}),
    ...(dentist.languages.length ? { knowsLanguage: dentist.languages } : {}),
    ...(dentist.specializations.length ? { knowsAbout: dentist.specializations } : {}),
    ...(dentist.qualifications.length ? { hasCredential: dentist.qualifications.map((q) => ({ '@type': 'EducationalOccupationalCredential', name: q })) } : {}),
    ...(clinic ? { worksFor: { '@type': 'Dentist', name: clinic.name, url: `${SITE_URL}/clinic/${clinic.slug}/`, ...(clinic.address ? { address: clinic.address } : {}) } } : {}),
  };

  const facts = [
    dentist.yearsExperience ? { icon: Award, label: 'Experience', value: `${dentist.yearsExperience} years` } : null,
    dentist.languages.length ? { icon: Languages, label: 'Languages', value: dentist.languages.join(', ') } : null,
    dentist.gender ? { icon: UserRound, label: 'Gender', value: dentist.gender[0].toUpperCase() + dentist.gender.slice(1) } : null,
    clinic ? { icon: Building2, label: 'Clinic', value: clinic.name } : null,
  ].filter(Boolean) as { icon: typeof Award; label: string; value: string }[];

  const clinicPhone = clinic?.phone ? clinic.phone.replace(/\s/g, '') : null;
  const stats = [
    dentist.yearsExperience ? { label: 'Experience', value: dentist.yearsExperience, unit: dentist.yearsExperience === 1 ? 'year' : 'years' } : null,
    dentist.languages.length ? { label: 'Languages', value: dentist.languages.length, unit: 'spoken' } : null,
    treatments.length ? { label: 'Treatments', value: treatments.length, unit: 'at the clinic' } : null,
  ].filter(Boolean) as { label: string; value: number; unit: string }[];

  return (
    <PageLayout>
      <SEOHead title={title} description={description} canonical={path} noindex={!indexable} ogImage={dentist.photoUrl || undefined} />
      <JsonLd data={[personSchema, breadcrumbSchema(crumbs), faqSchema(faqs)]} />

      {/* Header card */}
      <section className="px-3 pt-6 lg:px-6 lg:pt-8">
        <div className="mx-auto max-w-[1320px]">
          <div className="px-2 lg:px-3"><Crumbs items={crumbs} /></div>
          <div className="glass-card p-2.5 md:p-3">
            <div className={cn('grid gap-2.5 md:gap-3', stats.length > 0 && 'lg:grid-cols-[1.35fr_0.65fr]')}>
              <div className="rounded-[22px] border border-navy-100 bg-white p-5 md:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  {dentist.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={dentist.photoUrl} alt={`${dentist.name}, ${role}`} className="size-24 shrink-0 rounded-[24px] object-cover ring-1 ring-navy-100 sm:size-32" />
                  ) : (
                    <div className="feature-card flex size-24 shrink-0 items-center justify-center !rounded-[24px] sm:size-32" aria-hidden="true">
                      <Stethoscope className="h-10 w-10 text-ink/70" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip-label !bg-mist">{role}</span>
                      {place && (
                        placeHref ? (
                          <Link prefetch={false} href={placeHref} className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-mist px-3 text-[13px] font-medium text-ink hover:bg-navy-100">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />{place}
                          </Link>
                        ) : (
                          <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-mist px-3 text-[13px] font-medium text-ink"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{place}</span>
                        )
                      )}
                    </div>
                    <h1 className="mt-4 text-[clamp(2.1rem,4.6vw,3.75rem)] font-light leading-[1.02] tracking-[-0.045em] text-ink">{dentist.name}</h1>
                    {clinic && (
                      <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[15px] text-navy-800">
                        <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <Link prefetch={false} href={`/clinic/${clinic.slug}/`} className="font-semibold text-ink underline underline-offset-2">{clinic.name}</Link>
                      </p>
                    )}
                  </div>
                </div>

                <p className="mt-5 flex items-start gap-2 text-[13px] leading-relaxed text-navy-700">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                  <span>
                    {clinic?.emirate?.slug === 'dubai'
                      ? 'Dentists in Dubai must hold a Dubai Health Authority (DHA) licence, or a DHCC licence in Dubai Healthcare City. AppointPanda has not checked this dentist\'s licence; you can look it up before your visit.'
                      : 'Dentists in the UAE must be licensed by the health authority of their emirate. AppointPanda has not checked this dentist\'s licence.'}
                  </span>
                </p>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-navy-100 pt-5">
                  {clinic && live && <a href="#request" className="btn-ink"><CalendarCheck className="h-4 w-4" aria-hidden="true" /> Request appointment</a>}
                  {clinicPhone && <a href={`tel:${clinicPhone}`} className={live ? 'chip' : 'btn-ink'}><Phone className="h-4 w-4" aria-hidden="true" /> Call clinic</a>}
                  {clinic && <Link prefetch={false} href={`/clinic/${clinic.slug}/`} className="chip"><Building2 className="h-4 w-4" aria-hidden="true" /> Clinic profile</Link>}
                  {!clinic && <Link prefetch={false} href="/find-clinics/" className="btn-ink">Find a clinic</Link>}
                </div>
              </div>

              {/* Quick facts as stat tiles (listing data only, shown only when there is a figure) */}
              {stats.length > 0 && (
                <dl className="grid content-start gap-2.5 md:gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {stats.map((st, i) => (
                    <div key={st.label} className={i === 0 ? 'feature-card p-5' : 'rounded-[20px] border border-navy-100 bg-white p-5'}>
                      <dt className={cn('text-[13px] font-medium', i === 0 ? 'text-ink/80' : 'text-navy-700')}>{st.label}</dt>
                      <dd className="kpi mt-3 text-[3rem] text-ink">{st.value}<span className="ml-1.5 text-lg tracking-normal">{st.unit}</span></dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-6 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8 lg:px-6 lg:py-14">
        <div className="min-w-0 space-y-6">
          <section aria-labelledby="about" className="block-card-static p-6 md:p-8">
            <p className="module-label"><span className="dot" aria-hidden="true" />Profile</p>
            <h2 id="about" className="heading-section mt-3">About {dentist.name}</h2>
            <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-navy-800">{summary}</p>
            {facts.length > 0 && (
              <dl className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-start gap-3 rounded-[18px] bg-mist p-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink" aria-hidden="true"><f.icon className="h-4 w-4" /></span>
                    <div>
                      <dt className="text-[13px] font-medium text-navy-700">{f.label}</dt>
                      <dd className="text-[15px] font-medium text-ink">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            )}
          </section>

          {(dentist.qualifications.length > 0 || dentist.specializations.length > 0) && (
            <section aria-labelledby="credentials" className="grid gap-3 sm:grid-cols-2">
              <h2 id="credentials" className="sr-only">Qualifications and areas of practice</h2>
              {dentist.qualifications.length > 0 && (
                <div className="block-card-static p-6">
                  <p className="module-label !text-ink"><GraduationCap className="h-4 w-4" aria-hidden="true" /> Qualifications</p>
                  <ul className="mt-4 space-y-2 text-[15px] text-navy-800">{dentist.qualifications.map((q) => <li key={q} className="flex gap-2.5"><span className="dot mt-2" aria-hidden="true" />{q}</li>)}</ul>
                </div>
              )}
              {dentist.specializations.length > 0 && (
                <div className="block-card-static p-6">
                  <p className="module-label !text-ink"><Stethoscope className="h-4 w-4" aria-hidden="true" /> Areas of practice</p>
                  <ul className="mt-4 flex flex-wrap gap-2">{dentist.specializations.map((q) => <li key={q} className="rounded-full bg-mist px-3 py-1.5 text-sm font-medium text-ink">{q}</li>)}</ul>
                </div>
              )}
            </section>
          )}

          {treatments.length > 0 && (
            <section aria-labelledby="treatments" className="block-card-static p-6 md:p-8">
              <p className="module-label"><span className="dot" aria-hidden="true" />{treatments.length} listed by the clinic</p>
              <h2 id="treatments" className="heading-section mt-3">Treatments at {clinic?.name}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {treatments.map((t) => {
                  const guide = serviceBySlug(canonicalTreatment(t.slug));
                  return (
                    <li key={t.slug}>
                      {guide ? (
                        <Link prefetch={false} href={urls.service(guide.slug)} className="chip">{t.name} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                      ) : (
                        <span className="chip pointer-events-none">{t.name}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-xs text-navy-700">Treatments the clinic lists. Ask the clinic which of them {dentist.name} provides.</p>
            </section>
          )}

          {colleagues.length > 0 && clinic && (
            <section aria-labelledby="team" className="glass-card p-5 md:p-8">
              <p className="module-label"><span className="dot" aria-hidden="true" />Team</p>
              <h2 id="team" className="heading-section mt-3">Other dentists at {clinic.name}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {colleagues.map((c) => (
                  <li key={c.slug}>
                    <Link prefetch={false} href={`/dentist/${c.slug}/`} className="block-card group flex items-center gap-3 p-3">
                      {c.photoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.photoUrl} alt="" className="size-12 rounded-full object-cover" loading="lazy" />
                      ) : (
                        <span className="flex size-12 items-center justify-center rounded-full bg-mist" aria-hidden="true"><UserRound className="h-5 w-5" /></span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-ink">{c.name}</span>
                        {c.title && <span className="text-sm text-navy-700">{c.title}</span>}
                      </span>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mist text-ink transition-colors group-hover:bg-ink group-hover:text-white" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {faqs.length > 0 && (
            <section aria-labelledby="faq">
              <p className="module-label"><span className="dot" aria-hidden="true" />FAQ</p>
              <h2 id="faq" className="heading-section mb-5 mt-3">Common questions</h2>
              <FaqList faqs={faqs} />
            </section>
          )}

          <p className="flex items-start gap-3 rounded-[20px] border border-navy-100 bg-white/80 p-5 text-[13px] leading-relaxed text-navy-700">
            <ShieldCheck className="h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
            <span>
              Profile details come from the clinic and public sources and may change. AppointPanda does not rank dentists by quality.
              Check the practitioner&apos;s licence with the health authority, and confirm treatment and fees with the clinic.
            </span>
          </p>
        </div>

        {/* Sticky booking rail */}
        <aside id="request" aria-label="Request an appointment" className="min-w-0 scroll-mt-24 lg:sticky lg:top-24 lg:self-start">
          <div className="glass-card p-2.5">
            <div className="rounded-[22px] border border-navy-100 bg-white p-5">
              {clinic && live ? (
                <AppointmentRequest clinicId={clinic.id} clinicName={clinic.name} dentistId={dentist.id} clinicPhone={clinic.phone} clinicClaimed={clinic.claimed} compact />
              ) : clinic ? (
                <div className="text-sm leading-relaxed text-navy-800">
                  <p className="text-base font-semibold text-ink">Online requests coming soon to {clinic.emirate?.name}</p>
                  <p className="mt-2">To book with {dentist.name}, contact {clinic.name} directly.</p>
                  {clinicPhone && <a href={`tel:${clinicPhone}`} className="btn-ink mt-4 w-full"><Phone className="h-4 w-4" aria-hidden="true" /> Call {clinic.phone}</a>}
                  <Link prefetch={false} href="/dubai/" className="btn-ghost mt-2 w-full">Find a dentist in Dubai</Link>
                </div>
              ) : (
                <div className="text-sm text-navy-800">
                  <p className="text-base font-semibold text-ink">No clinic listed</p>
                  <p className="mt-2">This dentist is not linked to a clinic on AppointPanda yet.</p>
                  <Link prefetch={false} href="/find-clinics/" className="btn-ink mt-4 w-full">Find a clinic</Link>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {clinic && (live || clinicPhone) && (
        <>
          <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
            <div className="mx-2 mb-2 flex gap-2 rounded-full border border-white/80 bg-white/90 p-1.5 shadow-portal backdrop-blur">
              {live && <a href="#request" className="btn-ink flex-1 !px-4">Request appointment</a>}
              {clinicPhone && (live
                ? <a href={`tel:${clinicPhone}`} className="icon-btn shrink-0" aria-label={`Call ${clinic.name}`}><Phone className="h-4 w-4" aria-hidden="true" /></a>
                : <a href={`tel:${clinicPhone}`} className="btn-ghost flex-1"><Phone className="h-4 w-4" aria-hidden="true" /> Call</a>)}
            </div>
          </div>
          <div className="h-20 lg:hidden" aria-hidden="true" />
        </>
      )}
    </PageLayout>
  );
}
