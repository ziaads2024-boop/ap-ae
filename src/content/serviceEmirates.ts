import type { CostTable, ServiceEmirateContent } from './types';

// One hand-written entry per service + emirate guide. Each says something
// specific about getting that treatment in that emirate, so the pages are not
// interchangeable templates with the place name swapped.

// Dubai is the live market, so its local guides carry the most local detail:
// regulation (DHA / DHCC), insurance norms, where clinics cluster, and an
// indicative price table. Prices match the national guides' cost tables in
// src/content/services.ts.
//
// The Dubai guide (/dubai/services/<slug>/) owns the commercial Dubai intent
// for its treatment: "x dubai", "x price/cost dubai", "best x in dubai",
// "x near me". The national guide (/services/<slug>/) is the non-geo reference.

/** A treatment-specific H2 on a Dubai guide (e.g. bone grafting on the implants guide). */
export interface DubaiGuideSection {
  id: string;
  eyebrow?: string;
  title: string;
  paragraphs?: string[];
  table?: CostTable;
  bullets?: string[];
  /** Paragraphs shown after the table and bullets */
  after?: string[];
}

/** Fields only the Dubai guides use. Kept here so the shared types stay unchanged. */
export interface DubaiGuideExtras {
  /** H1, sentence case after the colon, with the primary query */
  h1?: string;
  /** Short title-case name used in "<heading> in Dubai" labels, e.g. "Invisalign" */
  heading?: string;
  /** H2 for the price table */
  costTitle?: string;
  /** Dubai price table with tier rows; prices consistent with services.ts */
  costTable?: CostTable;
  /** What a Dubai quote should include, and red flags in headline offers */
  quote?: { title: string; intro: string; include: string[]; redFlagsTitle: string; redFlags: string[] };
  regulationTitle?: string;
  /** "How to choose a <specialist> in Dubai" */
  choose?: { title: string; paragraphs: string[]; questions: string[]; redFlags?: string[] };
  sections?: DubaiGuideSection[];
}

export type DubaiServiceEmirateContent = ServiceEmirateContent & DubaiGuideExtras;

const DHA = { label: 'Dubai Health Authority (DHA)', url: 'https://www.dha.gov.ae/' };
const DHCC = { label: 'Dubai Healthcare City Authority', url: 'https://www.dhcc.ae/' };

const DUBAI_LICENSING =
  'Dentists and dental clinics in most of Dubai are licensed by the Dubai Health Authority (DHA). Clinics inside the Dubai Healthcare City free zone in Oud Metha are licensed by the Dubai Healthcare City Authority instead. Both regulators publish a way to look up a professional\'s licence, and the record shows whether the dentist is licensed as a general dentist or in a specialty.';

const dubaiGuides: DubaiServiceEmirateContent[] = [
  // ---------------------------------------------------------------- implants
  {
    service: 'dental-implants', emirate: 'dubai',
    metaTitle: 'Dental Implants in Dubai: Cost (AED 5,000–12,000) & Clinics',
    metaDescription: 'Dental implants in Dubai cost about AED 5,000–12,000 per tooth. Bone graft and sinus lift prices, what a quote should include and checking a DHA licence.',
    h1: 'Dental Implants in Dubai: prices, clinics and how to choose',
    heading: 'Dental Implants',
    answer:
      'Dental implants in Dubai usually cost AED 5,000 to 12,000 per tooth at private clinics, covering the implant post, abutment and crown. Bone grafting (AED 1,500 to 5,000 per site) and the CBCT scan are often charged on top. Expect 4 to 6 visits over 3 to 9 months, longer if the bone needs building up first.',
    localNote: [
      'Implant quotes in Dubai are hard to compare because clinics bundle different things. Ask each clinic to list the implant brand, the abutment, the crown material, the CBCT scan, any temporary tooth and the review visits. A low headline price sometimes covers the implant post only.',
      'Treatment runs over several months, so pick a clinic you can reach easily from home or work. If you might leave Dubai before the crown is fitted, ask for the implant brand, size and connection type in writing so another dentist can finish the work.',
      'Payment in instalments across the surgical and crown stages is commonly offered. Ask for the full total in writing before the first payment, including anything that depends on what the surgeon finds on the day.',
    ],
    costTitle: 'How much do dental implants cost in Dubai?',
    costTable: {
      caption: 'Dental implant prices in Dubai (indicative, private clinics)',
      rows: [
        { item: 'Single implant, abutment and crown (all-in)', from: 5000, to: 12000, unit: 'per tooth', note: 'Value systems sit at the lower end, premium brands at the upper end' },
        { item: 'Implant post and abutment only', from: 3000, to: 8000, unit: 'per implant' },
        { item: 'Crown on an implant (zirconia or porcelain)', from: 1500, to: 4000, unit: 'per crown' },
        { item: 'CBCT (3D) scan', from: 300, to: 1000, unit: 'per scan', note: 'Sometimes included in the consultation' },
        { item: 'Bone graft', from: 1500, to: 5000, unit: 'per site', note: 'See bone grafting below' },
        { item: 'Sinus lift (upper back teeth)', from: 3000, to: 8000, unit: 'per side' },
        { item: 'Full-arch fixed teeth (All-on-4 style)', from: 25000, to: 65000, unit: 'per arch' },
      ],
    },
    costNote: 'Implant prices in Dubai move more with the brand and what is bundled than with the neighbourhood. Clinics in Karama, Bur Dubai and Deira often quote lower than those in Downtown, Jumeirah or the Marina, so compare itemised quotes rather than headline prices.',
    quote: {
      title: 'What a Dubai implant quote should include',
      intro: 'Ask for the written quote after the CBCT scan, once the dentist knows whether you need grafting. A complete quote names each of these:',
      include: [
        'The implant brand and system, and where it is made',
        'The abutment (stock or custom-made) and the crown material',
        'The CBCT scan and any other X-rays',
        'Bone grafting or a sinus lift, if needed, priced per site',
        'A temporary tooth while the implant heals, if you want one',
        'Every review visit up to and including the crown fitting',
        'What the guarantee covers, for how long, and what would void it',
      ],
      redFlagsTitle: 'Red flags in "implants from AED 1,999" offers',
      redFlags: [
        'The advertised price covers the titanium post only, and the abutment and crown are added later',
        'No brand is named, or the clinic will not put it in writing',
        'You are asked to pay in full at the consultation',
        'A treatment plan or price is fixed before anyone has looked at a scan',
        '"Same-day teeth" promised before your bone has been assessed',
      ],
    },
    regulationTitle: 'Who can place dental implants in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      '"Implantologist" is a description clinics use for dentists who focus on implants. The register is what tells you their actual licence: a general dentist, or a specialist or consultant in oral surgery, periodontics or prosthodontics.',
    ],
    insurance: [
      'Health insurance is mandatory for Dubai residents, but the basic plan (the Essential Benefits Plan) generally excludes routine dental treatment, and implants are among the treatments most often excluded even on plans that have a dental benefit.',
      'Where an employer plan does pay towards implants, it is usually capped by an annual dental limit and needs pre-approval. Ask the clinic to send the treatment plan to your insurer and get the answer in writing before the implant is placed.',
    ],
    choose: {
      title: 'How to choose an implant dentist in Dubai',
      paragraphs: [
        'Start with the licence. Search the dentist\'s name in the DHA Sheryan medical directory, or on the Dubai Healthcare City Authority register if the clinic is inside Healthcare City. The record shows whether they are licensed as a general dentist or in oral surgery, periodontics or prosthodontics.',
        'Then judge the plan, not the brochure. A dentist who has studied your scan should be able to show you the bone, explain where each implant will go and tell you plainly if grafting is likely. For grafts, sinus lifts or full-arch work, ask who places the implant and who makes the teeth, because in some clinics these are two different people.',
      ],
      questions: [
        'Do you place and restore implants yourself, and how often do you do this kind of case?',
        'Which implant system will you use, and will I get the brand, size and batch details in writing?',
        'Will I need a bone graft or sinus lift, and is it in this quote?',
        'If the implant does not fuse with the bone, is the replacement charged?',
        'Who do I call if there is a problem out of hours while it heals?',
      ],
      redFlags: [
        'The dentist will not show you the scan or explain the plan on it',
        'Only the most expensive option is offered, with no mention of a bridge or denture',
        'Nobody asks about smoking, diabetes or gum disease before the plan is agreed',
        'The licence on the register does not match the title on the clinic website',
      ],
    },
    sections: [
      {
        id: 'bone-graft',
        eyebrow: 'Bone grafting',
        title: 'Bone grafting and sinus lifts in Dubai: when they are needed and what they cost',
        paragraphs: [
          'An implant needs enough bone around it to stay stable. After a tooth has been missing for some time, or after gum disease or a difficult extraction, the jawbone shrinks. The CBCT scan shows the height and width of bone at the site, and the dentist decides from it whether you need a graft.',
          'In the upper back jaw the floor of the sinus often sits just above where the roots used to be. A sinus lift raises the sinus lining and packs graft material under it so a longer implant can be placed. An internal (crestal) lift is done through the implant site; a lateral-window lift opens the side of the sinus and is a bigger procedure.',
        ],
        table: {
          caption: 'Bone graft and sinus lift prices in Dubai (indicative, private clinics)',
          rows: [
            { item: 'Socket graft when the tooth is removed', from: 1500, to: 5000, unit: 'per site', note: 'Preserves bone if an implant is planned later' },
            { item: 'Bone graft to rebuild the ridge', from: 1500, to: 5000, unit: 'per site', note: 'Usually with a collagen membrane' },
            { item: 'Sinus lift', from: 3000, to: 8000, unit: 'per side' },
            { item: 'CBCT (3D) scan', from: 300, to: 1000, unit: 'per scan' },
          ],
          note: 'The graft material (your own bone, donor bone or a synthetic substitute) and the size of the defect change the price.',
        },
        after: [
          'A small graft is often placed at the same visit as the implant. A larger graft or a lateral sinus lift is usually done first, and the implant goes in after several months of healing, which can add three to six months to the treatment. Ask which approach the clinic plans, why, and whether the graft is priced per site or per tooth.',
        ],
      },
    ],
    areas: [
      { slug: 'mirdif', note: 'Villa clinics with parking at the door, useful on surgery day; ask whether the implant surgeon is on site.' },
      { slug: 'palm-jumeirah', note: 'Clinics on and near the Palm for residents who want the four to six implant visits close to home.' },
      { slug: 'al-warqa', note: 'Community clinics that may handle the assessment and crown locally and refer the surgery; ask where each stage happens.' },
      { slug: 'motor-city', note: 'Clinics in the community retail areas; ask whether a visiting surgeon places the implants and on which days.' },
      { slug: 'healthcare-city', note: 'Specialist dental centres in the free zone, worth considering for grafting or full-arch work.' },
      { slug: 'jumeirah', note: 'Villa-based practices with easier parking for the several visits implant treatment needs.' },
    ],
    faqs: [
      { q: 'How much is a single dental implant in Dubai?', a: 'At private clinics a single implant with its abutment and crown usually costs AED 5,000 to 12,000. The post and abutment alone are about AED 3,000 to 8,000 and the crown AED 1,500 to 4,000. These are indicative ranges; ask for an itemised written quote.' },
      { q: 'How much does a bone graft cost in Dubai?', a: 'Usually AED 1,500 to 5,000 per site, depending on the size of the defect and the graft material. A sinus lift costs AED 3,000 to 8,000 per side. Both are normally priced on top of the implant.' },
      { q: 'Why are some implants in Dubai advertised from AED 1,999?', a: 'Low headline prices usually cover the implant post only, often from a value system, and leave out the abutment, crown, scan and any grafting. Ask for the all-in price of one finished tooth before you compare.' },
      { q: 'Does insurance in Dubai cover dental implants?', a: 'Rarely in full. The basic plan generally excludes them, and employer plans with a dental benefit often exclude implants or cap them under an annual limit. If your plan pays anything, get pre-approval in writing first.' },
      { q: 'Which implant brands do Dubai clinics use?', a: 'Clinics use a range of systems, from premium international brands such as Straumann and Nobel Biocare to lower-cost systems. The brand affects the price and how easily another dentist can source parts later, so ask which one you are getting.' },
      { q: 'Is it cheaper to get implants in Turkey than in Dubai?', a: 'Headline prices abroad are often lower. But implants need several visits over months, and problems during healing are harder to manage from another country. Add return flights, time off and the cost of fixing a loose crown before comparing.' },
      { q: 'Do Dubai clinics offer All-on-4 or full-arch implants?', a: 'Yes, some clinics offer fixed full-arch treatment, with indicative prices of AED 25,000 to 65,000 per arch. Ask about the surgeon\'s full-arch experience. The full mouth implants guide covers the cost per arch and what a quote should list.' },
      { q: 'Is the CBCT scan included in an implant consultation in Dubai?', a: 'It depends on the clinic. Some include the scan in the consultation fee, others charge AED 300 to 1,000 or send you to an imaging centre. Ask when you book.' },
      { q: 'Who is licensed to place implants in Dubai?', a: 'Implants are placed by licensed dentists (DHA, or DHCC inside Dubai Healthcare City): often an oral surgeon, periodontist or prosthodontist, sometimes a general dentist with implant training. Check the dentist\'s licence title on the DHA professional search, then ask how many implants they place and how often.' },
    ],
    sources: [DHA, DHCC, { label: 'American Dental Association (MouthHealthy): Dental implants', url: 'https://www.mouthhealthy.org/all-topics-a-z/implants' }],
  },

  // --------------------------------------------------------------- invisalign
  {
    service: 'invisalign', emirate: 'dubai',
    metaTitle: 'Invisalign in Dubai: Price (AED 6,000–25,000) & Providers',
    metaDescription: 'Invisalign in Dubai costs about AED 6,000–25,000. Lite, Moderate and Comprehensive compared, what quotes leave out, insurance and choosing a provider.',
    h1: 'Invisalign in Dubai: prices, clinics and how to choose',
    heading: 'Invisalign',
    answer:
      'Invisalign in Dubai usually costs AED 6,000 to 12,000 for a short Express or Lite course and AED 14,000 to 25,000 for Comprehensive treatment at private clinics. Most adult cases take 6 to 18 months, with a review every 6 to 10 weeks. Retainers (AED 800 to 2,500) are sometimes charged on top.',
    localNote: [
      'Invisalign is offered in Dubai by specialist orthodontists and by general dentists. Ask who will plan your case and whether they adjust the digital plan themselves or accept the automated set-up as it comes.',
      'Quotes differ mainly in what they leave out: refinement trays, attachments, retainers and review visits. Monthly instalment plans are common, so ask for the total figure in writing as well as the monthly one.',
      'Reviews run every 6 to 10 weeks for a year or more, so a clinic near home or work is easier to keep up with. If you travel often, ask whether the clinic can give you several sets of trays at once or check progress from photos between visits.',
    ],
    costTitle: 'How much does Invisalign cost in Dubai?',
    costTable: {
      caption: 'Invisalign prices in Dubai by package (indicative, private clinics)',
      rows: [
        { item: 'Invisalign Express or Lite', from: 6000, to: 12000, unit: 'per course', note: 'Minor crowding or spacing' },
        { item: 'Invisalign Moderate', from: 10000, to: 16000, unit: 'per course' },
        { item: 'Invisalign Comprehensive', from: 14000, to: 25000, unit: 'per course', note: 'Both arches, bite correction, refinements' },
        { item: 'Other clear aligner brands', from: 5000, to: 15000, unit: 'per course', note: 'Depends on the brand and case' },
        { item: 'Retainers after treatment (e.g. Vivera)', from: 800, to: 2500, unit: 'per set', note: 'Sometimes included' },
      ],
    },
    costNote: 'The package, the length of the course and whether an orthodontist plans the case move the price more than the neighbourhood. Other aligner brands are often priced below Invisalign; compare the number of trays and what happens if you need more.',
    quote: {
      title: 'What a Dubai Invisalign quote should include',
      intro: 'Two quotes for "Invisalign" can describe very different treatment. Ask for these in writing:',
      include: [
        'The package the price is based on: Express, Lite, Moderate or Comprehensive',
        'The iTero scan or impressions, X-rays and the ClinCheck plan',
        'Attachments and any IPR (polishing small amounts of enamel between teeth)',
        'Refinement trays, and how many rounds are included',
        'Every review visit until the last tray',
        'Retainers, and whether a replacement set is included',
        'What a lost or broken tray costs',
      ],
      redFlagsTitle: 'Red flags in low Invisalign offers',
      redFlags: [
        'No package named, so you cannot tell how many trays you are paying for',
        'Refinements charged per round with no cap',
        'Payment taken before X-rays or an in-person examination',
        'A monthly figure with no total',
        'A finish date promised before the ClinCheck plan exists',
      ],
    },
    regulationTitle: 'Who can provide Invisalign in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Align Technology, the maker of Invisalign, trains dentists before they can prescribe it, so a provider may be a general dentist or a specialist orthodontist. Orthodontics is a separate licence category; if a clinic calls the dentist an orthodontist, the register will show it.',
    ],
    insurance: [
      'Health insurance is mandatory in Dubai, but the basic plan generally excludes dental treatment beyond emergencies, and adult orthodontics, including aligners, is rarely covered by any plan.',
      'Some family plans include an orthodontic benefit for children with an age limit and a cap. If you have one, ask the clinic to request pre-approval before treatment starts.',
    ],
    sections: [
      {
        id: 'packages',
        eyebrow: 'Packages',
        title: 'Invisalign packages in Dubai: Lite vs Moderate vs Comprehensive',
        paragraphs: [
          'Align sells Invisalign to clinics in packages that limit how many aligner stages a case can use. Express and Lite suit small corrections, such as a crowded lower front tooth or a gap that has reopened years after braces. Moderate allows more movement. Comprehensive covers both arches and bite correction, and usually allows additional aligners if teeth do not track as planned.',
          'The package is chosen from the ClinCheck plan, a digital simulation built from an iTero scan that shows each tooth moving stage by stage. Ask to see your ClinCheck before you pay and ask how many stages it uses, because that decides the package and most of the price.',
        ],
        bullets: [
          'Express or Lite, AED 6,000 to 12,000: short courses of a few months for minor crowding or spacing.',
          'Moderate, AED 10,000 to 16,000: a middle tier for more movement without major bite change.',
          'Comprehensive, AED 14,000 to 25,000: full cases, often 12 to 18 months, with refinements.',
          'Other aligner brands, AED 5,000 to 15,000: fine for many mild cases. Check who designs the plan and what happens if more trays are needed.',
        ],
      },
    ],
    choose: {
      title: 'How to choose an Invisalign provider in Dubai',
      paragraphs: [
        'Check the licence first: search the name in the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register for clinics in Healthcare City. A specialist orthodontist is licensed in orthodontics. A general dentist is not, which can be fine for simple cases planned with care.',
        'Align gives providers tier names based on how many cases they start each year. That tells you about volume, not skill. It matters more that the dentist edits the ClinCheck plan personally and is honest about what aligners cannot do for your bite.',
      ],
      questions: [
        'Are you a specialist orthodontist or a general dentist, and who will see me at reviews?',
        'Will you change the ClinCheck plan yourself or accept the automated set-up?',
        'How many refinement rounds are included before extra charges apply?',
        'Would braces give a better result for my bite?',
        'What is the total including retainers, and what does the instalment plan add?',
      ],
      redFlags: [
        'Treatment started without X-rays or an in-person examination',
        'Retainers not mentioned until the last tray',
        'A ClinCheck you are not allowed to see before paying',
      ],
    },
    areas: [
      { slug: 'mirdif', note: 'Community clinics on the eastern side of the city, closer for residents of Mirdif and Al Rashidiya.' },
      { slug: 'palm-jumeirah', note: 'Clinics on and near the Palm, so reviews every six to ten weeks do not mean a drive across the city.' },
      { slug: 'jumeirah', note: 'Villa-based practices along the coast with parking outside, easy for short aligner reviews.' },
      { slug: 'al-warqa', note: 'Community clinics close to home; ask whether a general dentist or an orthodontist plans the aligners.' },
      { slug: 'jlt', note: 'Clinics in the tower podiums suit people who prefer early or lunchtime appointments.' },
      { slug: 'business-bay', note: 'Office-friendly hours make it easier to fit regular aligner reviews around work.' },
    ],
    faqs: [
      { q: 'How much does Invisalign cost in Dubai?', a: 'Indicative private-clinic prices are AED 6,000 to 12,000 for Express or Lite, AED 10,000 to 16,000 for Moderate and AED 14,000 to 25,000 for Comprehensive. Retainers add AED 800 to 2,500 if they are not included.' },
      { q: 'What is the cheapest Invisalign in Dubai?', a: 'The lowest prices are for Express or Lite, about AED 6,000 to 12,000, and they only suit minor crowding or spacing. Other aligner brands can cost less. To compare fairly, ask each clinic for the package, refinements and retainers in one written total.' },
      { q: 'Does insurance in Dubai cover Invisalign?', a: 'Adult aligners are rarely covered. The basic plan excludes orthodontics, and family plans with an orthodontic benefit usually limit it to children, with a cap and pre-approval. Check your policy wording before assuming any cover.' },
      { q: 'Is an orthodontist or a general dentist better for Invisalign in Dubai?', a: 'For minor crowding, an experienced general dentist can do well. For bite problems, missing teeth or teenagers, a specialist orthodontist is usually the safer choice. You can check either on the DHA Sheryan medical directory.' },
      { q: 'What is included in an Invisalign package in Dubai?', a: 'Usually the scan, ClinCheck plan, aligners, attachments and review visits. Refinements and retainers vary most between clinics, so ask for a written list of what is in the price.' },
      { q: 'Are cheaper aligner brands as good as Invisalign?', a: 'For mild cases they can work well. How carefully the clinician plans and monitors the treatment matters more than the brand. Check what happens, and what it costs, if you need more trays.' },
      { q: 'Can I pay for Invisalign in instalments in Dubai?', a: 'Instalment plans spread over the treatment are commonly offered, and some card providers offer instalments too. Ask for the total cost in writing before signing.' },
      { q: 'How do I find an Invisalign provider near me in Dubai?', a: 'Use the "Near me" button at the top of this page, or open the area pages below. Choose a clinic you can reach every 6 to 10 weeks for a year or more, close to home or work.' },
    ],
    sources: [DHA, DHCC, { label: 'Invisalign (Align Technology)', url: 'https://www.invisalign.com/' }],
  },

  // ------------------------------------------------------------------ braces
  {
    service: 'braces', emirate: 'dubai',
    metaTitle: 'Braces in Dubai: Price by Type (AED 6,000+) & Orthodontists',
    metaDescription: 'Braces in Dubai cost about AED 6,000–35,000: metal, ceramic or lingual. What quotes include, cover for children, Myobrace and choosing an orthodontist.',
    h1: 'Braces in Dubai: prices, clinics and how to choose',
    heading: 'Braces',
    answer:
      'Braces in Dubai usually cost AED 6,000 to 12,000 for metal, AED 9,000 to 16,000 for ceramic or self-ligating and AED 18,000 to 35,000 for lingual braces at private clinics. A full course takes 12 to 24 months, with an adjustment visit every 4 to 8 weeks, followed by retainers.',
    localNote: [
      'Specialist orthodontists and general dentists both fit braces in Dubai. For a child, an orthodontist\'s assessment helps decide whether to start early or wait for more adult teeth, and a second opinion before a two-year course is reasonable.',
      'Adjustments every 4 to 8 weeks usually fall after school, and those slots go first. Ask how easy late-afternoon appointments are to get and what happens if a bracket breaks between visits.',
      'Some employer family plans pay towards children\'s braces, but only with pre-approval before the braces go on. Start that paperwork as soon as you have the treatment plan.',
    ],
    costTitle: 'How much do braces cost in Dubai?',
    costTable: {
      caption: 'Braces prices in Dubai by type (indicative, private clinics)',
      rows: [
        { item: 'Metal braces', from: 6000, to: 12000, unit: 'per course' },
        { item: 'Ceramic (tooth-coloured) braces', from: 9000, to: 16000, unit: 'per course' },
        { item: 'Self-ligating braces (e.g. Damon)', from: 9000, to: 16000, unit: 'per course' },
        { item: 'Lingual braces (behind the teeth)', from: 18000, to: 35000, unit: 'per course' },
        { item: 'Retainers after treatment', from: 800, to: 2500, unit: 'per set', note: 'Sometimes included' },
      ],
    },
    costNote: 'The bracket type and the length of treatment drive the price. Clinics in older areas such as Karama and Deira often quote lower than central and coastal areas; check that retainers and repairs are in every quote you compare.',
    quote: {
      title: 'What a Dubai braces quote should include',
      intro: 'Braces are a long commitment, so the quote should cover the whole course, not just the day they go on:',
      include: [
        'The brace type and bracket system, for one arch or both',
        'Records: X-rays, photos and scans or moulds',
        'Every adjustment visit to the end of treatment',
        'Repairs for broken brackets or wires, and whether they are charged',
        'Retainers (fixed, removable or both) and the checks after the braces come off',
        'What happens to the price if treatment runs longer than planned',
      ],
      redFlagsTitle: 'Red flags in braces offers',
      redFlags: [
        'A monthly figure with no total and no expected end date',
        'Retainers or repairs left out of the quote',
        'Braces fitted without X-rays',
        'A per-visit adjustment fee added on top of a "package" price',
      ],
    },
    regulationTitle: 'Who can fit braces in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Orthodontics is a specialist licence category. If you want a specialist orthodontist, check the licence category on the DHA or Dubai Healthcare City register before your first visit.',
    ],
    insurance: [
      'Health insurance is mandatory in Dubai, but the basic plan generally excludes orthodontic treatment, and adult braces are rarely covered by any plan.',
      'Some employer family plans include an orthodontic benefit for children, usually with an age limit, a cap and pre-approval. Ask the clinic to submit the treatment plan to your insurer before the braces are fitted.',
    ],
    sections: [
      {
        id: 'types',
        eyebrow: 'Types',
        title: 'Metal, ceramic or lingual: braces prices in Dubai by type',
        bullets: [
          'Metal braces, AED 6,000 to 12,000: stainless steel brackets and wires. The lowest cost and the most robust, often chosen for children and teenagers.',
          'Ceramic braces, AED 9,000 to 16,000: tooth-coloured brackets that show less. They can stain if you drink a lot of tea or coffee, and they are a little bulkier than metal.',
          'Self-ligating braces such as Damon, AED 9,000 to 16,000: brackets with a built-in clip instead of elastic ties. Some people find them easier to clean; overall treatment time depends more on the case than the bracket.',
          'Lingual braces, AED 18,000 to 35,000: fixed behind the teeth so they are hidden. Fewer orthodontists offer them, speech feels different for a few weeks and adjustments take longer.',
        ],
        after: [
          'Braces and Invisalign overlap in price in Dubai. Metal braces usually cost less than a Comprehensive aligner course, while ceramic braces and Invisalign Moderate or Comprehensive often land in a similar range. Braces do not depend on you wearing trays 22 hours a day, which matters for some teenagers.',
        ],
      },
      {
        id: 'children',
        eyebrow: 'Children',
        title: 'Braces for children in Dubai: the first orthodontic check and Myobrace',
        paragraphs: [
          'An orthodontic check around age 7 lets an orthodontist spot crossbites, severe crowding or habits such as thumb-sucking while the jaw is still growing. Most children who need full braces start between about 10 and 14, once most adult teeth are through.',
          'Some Dubai clinics offer Myobrace, a removable pre-orthodontic appliance worn for an hour or two during the day and overnight, alongside exercises for breathing, tongue position and swallowing. It is aimed at younger children with developing crowding. Results depend heavily on the child wearing it, and it does not replace braces when teeth need precise movement. Ask an orthodontist whether it suits your child and what the plan is if it does not work.',
        ],
      },
    ],
    choose: {
      title: 'How to choose an orthodontist in Dubai',
      paragraphs: [
        'Search the name in the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register for clinics in Healthcare City. A specialist orthodontist is licensed in orthodontics, as a specialist or a consultant. General dentists may also fit braces; for a growing child or a complex bite, a specialist is usually the better choice.',
        'You will be back every 4 to 8 weeks for up to two years, so the same orthodontist at each visit, and a clinic you can reach after school, count for a lot.',
      ],
      questions: [
        'Is the treating dentist a specialist orthodontist, and will the same person see us at every adjustment?',
        'Why this brace type for this case, and what would aligners change?',
        'Does anything need treating first, such as decay or a habit?',
        'What is the retainer plan, and for how long?',
        'How are broken brackets handled between visits, and are repairs charged?',
      ],
      redFlags: [
        'Full braces proposed for a young child with no explanation of why now rather than later',
        'Healthy teeth to be removed without the reason being shown on the X-rays',
        'No retainer plan',
        'Pressure to sign on the day of the consultation',
      ],
    },
    areas: [
      { slug: 'motor-city', note: 'Clinics close to home, so adjustments every four to eight weeks are a short drive; ask which days the orthodontist is in.' },
      { slug: 'mirdif', note: 'Community clinics for families on the eastern side of the city.' },
      { slug: 'al-barsha', note: 'Family clinics near the metro and schools, convenient for regular after-school adjustments.' },
      { slug: 'jvc', note: 'Clinics close to home for families in Jumeirah Village Circle and nearby communities.' },
      { slug: 'karama', note: 'Established clinics with Green Line metro access, handy for teenagers travelling to adjustments on their own.' },
      { slug: 'healthcare-city', note: 'Specialist centres in the free zone for complex bites that may need an orthodontist working with a surgeon.' },
    ],
    faqs: [
      { q: 'How much are braces in Dubai?', a: 'Indicative private-clinic prices for a full course are AED 6,000 to 12,000 for metal braces, AED 9,000 to 16,000 for ceramic or self-ligating braces and AED 18,000 to 35,000 for lingual braces. Retainers may add AED 800 to 2,500.' },
      { q: 'Are braces cheaper than Invisalign in Dubai?', a: 'Metal braces usually are: about AED 6,000 to 12,000, against AED 14,000 to 25,000 for a Comprehensive Invisalign course. Ceramic braces and shorter aligner courses overlap in price.' },
      { q: 'Does insurance in Dubai cover braces for children?', a: 'Some employer family plans include an orthodontic benefit for children, usually with an age limit, a cap and pre-approval. The basic plan generally excludes braces, and adult braces are rarely covered.' },
      { q: 'How often are braces adjusted in Dubai clinics?', a: 'Every 4 to 8 weeks, depending on the stage of treatment and the bracket system. Visits are usually short. Book after-school slots early, as they fill first.' },
      { q: 'Do I need a specialist orthodontist in Dubai?', a: 'Every dentist in Dubai must be licensed by the DHA, or the Dubai Healthcare City Authority inside the free zone. Orthodontist is a separate specialist category. For children and complex bites a specialist is often the safer choice; simple adult cases are often handled well by experienced general dentists.' },
      { q: 'What are Myobraces and who offers them in Dubai?', a: 'Myobrace is a removable pre-orthodontic appliance for children, worn for an hour or two a day and overnight with exercises. Some Dubai clinics offer it. Ask an orthodontist whether it suits your child and what happens if braces are still needed later.' },
      { q: 'What happens if a bracket breaks?', a: 'Call the clinic. Most repairs are quick and can wait for your next convenient slot unless a wire is causing pain; orthodontic wax covers a sharp end in the meantime. Ask whether repair visits are in your quote.' },
      { q: 'Can adults get braces in Dubai?', a: 'Yes. Healthy gums matter more than age. Many adults choose ceramic or lingual braces, or aligners, because they show less.' },
    ],
    sources: [DHA, DHCC, { label: 'NHS: Braces and orthodontics', url: 'https://www.nhs.uk/tests-and-treatments/braces/' }, { label: 'Myobrace (Myofunctional Research Co.)', url: 'https://myobrace.com/' }],
  },

  // ----------------------------------------------------------------- veneers
  {
    service: 'veneers', emirate: 'dubai',
    metaTitle: 'Veneers in Dubai: Price per Tooth (AED 800–5,000) & Clinics',
    metaDescription: 'Veneers in Dubai cost about AED 800–2,000 per tooth for composite and AED 2,000–5,000 for porcelain or E.max. What quotes include and choosing a dentist.',
    h1: 'Veneers in Dubai: prices, clinics and how to choose',
    heading: 'Veneers',
    answer:
      'Veneers in Dubai usually cost AED 800 to 2,000 per tooth for composite and AED 2,000 to 5,000 per tooth for porcelain or E.max at private clinics, so six porcelain veneers come to about AED 12,000 to 30,000. Composite is done in one visit; porcelain needs 2 to 3 visits over 1 to 3 weeks.',
    localNote: [
      'Veneer prices in Dubai vary widely, and a low headline price is often for composite rather than porcelain, or leaves out the mock-up, temporaries or the lab fee. Ask each clinic to state the material, the number of teeth and what is included per tooth.',
      'Look at the proposed shade in daylight, not only under the clinic lights, and approve a mock-up before any enamel is removed. Take time to decide between the consultation and the preparation visit.',
      'Visitors sometimes plan veneers during a short stay. Porcelain veneers need two or three visits over one to three weeks, and the bite is often checked again a week or two after bonding, so plan to be in Dubai for the whole course or choose composite.',
    ],
    costTitle: 'How much do veneers cost in Dubai?',
    costTable: {
      caption: 'Veneer prices in Dubai per tooth (indicative, private clinics)',
      rows: [
        { item: 'Composite veneer (made in the chair)', from: 800, to: 2000, unit: 'per tooth', note: 'Usually one visit; lasts about 5 to 7 years' },
        { item: 'Porcelain veneer (lab-made)', from: 2000, to: 4500, unit: 'per tooth' },
        { item: 'E.max (lithium disilicate) veneer', from: 2000, to: 5000, unit: 'per tooth' },
        { item: 'Six porcelain or E.max veneers', from: 12000, to: 30000, unit: 'for six upper teeth' },
        { item: 'Mock-up or digital smile design', from: 500, to: 1500, unit: 'where charged', note: 'Often included in the treatment price' },
      ],
    },
    costNote: 'Material and the lab drive the price. Each clinic sets its own price, so when you compare quotes from different areas, compare the same material and number of teeth.',
    quote: {
      title: 'What a Dubai veneers quote should include',
      intro: 'Ask for the quote per tooth as well as in total, with these spelled out:',
      include: [
        'The material for each tooth: composite, porcelain, E.max or zirconia',
        'The number of teeth and which ones',
        'The mock-up or digital smile design, and temporaries between visits',
        'The lab, and whether a remake for shade or shape is included',
        'Any whitening of the other teeth before the shade is chosen',
        'VAT: cosmetic treatment is generally charged 5% VAT, so ask whether it is in the price',
        'The guarantee if a veneer chips or comes off',
      ],
      redFlagsTitle: 'Red flags in veneer offers',
      redFlags: [
        'A per-tooth price with no material named',
        'A low price that turns out to be composite when you expected porcelain',
        'No mock-up before enamel is removed',
        'A plan for 16 to 20 teeth when only 8 to 10 show when you smile, with no explanation',
      ],
    },
    regulationTitle: 'Who can place veneers in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Prosthodontics is the specialist licence category for dentists who focus on crowns, veneers and replacing teeth. A general dentist can place veneers; if a clinic calls the dentist a specialist, check the licence category on the regulator\'s register.',
    ],
    insurance: [
      'Veneers are treated as cosmetic, so health insurance in Dubai generally does not pay for them, whether you are on the basic mandatory plan or an employer plan with a dental benefit.',
      'If a veneer or crown is needed to repair a broken tooth rather than for appearance, some dental benefits may consider part of the cost with pre-approval. Ask the clinic to submit the case and check your policy wording.',
    ],
    sections: [
      {
        id: 'materials',
        eyebrow: 'Materials',
        title: 'Composite vs porcelain vs E.max veneers: Dubai prices compared',
        bullets: [
          'Composite, AED 800 to 2,000 per tooth: resin shaped directly on the tooth in one visit, often with little or no drilling. Cheaper and easy to repair, but it picks up stain and chips more readily, and usually lasts about 5 to 7 years.',
          'Porcelain, AED 2,000 to 4,500 per tooth: made by a dental lab after a thin layer of enamel is removed. Holds its colour and shine far better than composite.',
          'E.max (lithium disilicate), AED 2,000 to 5,000 per tooth: a strong glass-ceramic that can be made very thin, often quoted as the standard lab-made option.',
          'No-prep or minimal-prep veneers: very thin porcelain with little or no enamel removed. They only suit some teeth and can look bulky on teeth that already sit forward.',
        ],
        after: [
          'Whiten first if you want lighter teeth overall. Veneers are matched to the teeth around them and do not change colour afterwards, so the shade is chosen once the rest of your teeth are where you want them.',
        ],
      },
    ],
    choose: {
      title: 'How to choose a veneers dentist in Dubai',
      paragraphs: [
        'Veneers are placed by general dentists with cosmetic training and by prosthodontists. Search the dentist in the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register inside Healthcare City, to see which licence they actually hold.',
        'The most useful evidence is the dentist\'s own work. Ask for before-and-after photos of cases like yours, treated by that dentist, and ask how long ago they were done; a veneer that looks good after five years tells you more than one photographed on the day.',
      ],
      questions: [
        'How much enamel will you remove on each tooth?',
        'Can I see and approve a mock-up in my mouth first?',
        'Which lab makes the veneers, and is it in Dubai?',
        'What happens, and what do I pay, if one chips or comes off?',
        'Would whitening, bonding or aligners give a similar result with less drilling?',
      ],
      redFlags: [
        'Photos you cannot link to the dentist who will treat you',
        'No questions about grinding or your bite, which break veneers',
        'Pressure to treat more teeth than you asked about',
        'Preparation booked for the same day as the first consultation',
      ],
    },
    areas: [
      { slug: 'jumeirah-beach-residence', note: 'Cosmetic treatment is popular here; compare written quotes and ask for a mock-up.' },
      { slug: 'palm-jumeirah', note: 'Clinics on and near the Palm for residents who would rather not cross the city for each visit.' },
      { slug: 'umm-suqeim', note: 'Villa clinics near the beach communities, with parking outside for the longer porcelain preparation visit.' },
      { slug: 'dubai-marina', note: 'Clinics in the residential towers with evening slots, so the two or three porcelain visits fit around work.' },
      { slug: 'al-warqa', note: 'Community clinics for a single composite repair close to home; many residents compare a porcelain quote with Mirdif next door.' },
      { slug: 'bur-dubai', note: 'Long-established clinics near the Green Line; check the material and lab named in each quote.' },
    ],
    faqs: [
      { q: 'How much do veneers cost in Dubai per tooth?', a: 'Indicative private-clinic prices are AED 800 to 2,000 per tooth for composite, AED 2,000 to 4,500 for porcelain and AED 2,000 to 5,000 for E.max. Six porcelain or E.max veneers usually come to AED 12,000 to 30,000.' },
      { q: 'What is the price of E.max veneers in Dubai?', a: 'Usually AED 2,000 to 5,000 per tooth at private clinics. The lab, the dentist and whether a mock-up and temporaries are included explain most of the spread.' },
      { q: 'Are composite veneers in Dubai worth it?', a: 'They suit small changes and tighter budgets: AED 800 to 2,000 per tooth, done in one visit, often with little or no drilling. Expect polishing from time to time and replacement after about 5 to 7 years.' },
      { q: 'Does insurance cover veneers in Dubai?', a: 'Generally not, because veneers are cosmetic. If a tooth is broken and needs restoring, part of the cost may be considered under a dental benefit with pre-approval.' },
      { q: 'Why do veneer prices in Dubai vary so much?', a: 'Material, the lab, the dentist\'s experience and whether a mock-up and temporaries are included all change the price. Compare quotes for the same material and number of teeth.' },
      { q: 'Can I get veneers in one day in Dubai?', a: 'Composite veneers can be done in one visit. Porcelain veneers made by a lab usually take one to three weeks, unless the clinic mills them on site.' },
      { q: 'Veneers in Dubai vs Turkey: what is different?', a: 'Headline prices abroad can be lower, but a short trip leaves little time for a mock-up and adjustments, and follow-up is harder if a veneer chips or comes off. Count repairs and return trips as well as the first quote.' },
      { q: 'How do I find a veneers clinic near me in Dubai?', a: 'Use the "Near me" button at the top of this page, or open the area pages below. Porcelain veneers need two or three visits, so a clinic close to home or work saves time.' },
      { q: 'How do I choose a veneers dentist in Dubai?', a: 'Look for someone who shows you photos of their own cases, makes a mock-up on your teeth before any drilling, and names the material and lab in writing. Check the licence title on the DHA professional search; a prosthodontist has specialist training in this work. Be wary of a plan that treats more teeth than you asked about.' },
    ],
    sources: [DHA, DHCC, { label: 'American Dental Association (MouthHealthy): Veneers', url: 'https://www.mouthhealthy.org/all-topics-a-z/veneers' }],
  },

  // ----------------------------------------------------------- hollywood smile
  {
    service: 'hollywood-smile', emirate: 'dubai',
    metaTitle: 'Hollywood Smile in Dubai: Price (AED 12,000+) & Clinics',
    metaDescription: 'A Hollywood smile in Dubai costs about AED 12,000–100,000, set by the number of teeth and the material. Price table, what a quote covers and how to choose.',
    h1: 'Hollywood Smile in Dubai: prices, clinics and how to choose',
    heading: 'Hollywood Smile',
    answer:
      'A Hollywood smile in Dubai usually costs from AED 12,000 (composite) to AED 100,000 (porcelain or E.max on 16 to 20 teeth) at private clinics. Porcelain or E.max veneers on the 10 upper teeth typically come to AED 20,000 to 50,000. Expect 3 to 5 visits over 2 to 4 weeks once the design is agreed.',
    localNote: [
      'In Dubai the term "Hollywood smile" covers anything from composite bonding on a few front teeth to porcelain veneers or crowns on 20 teeth, so two quotes with the same name can describe very different treatment. Ask each clinic for the number of teeth, the material and the price per tooth.',
      'Ask whether whitening, gum contouring or a short course of aligners would let you treat fewer teeth, and why each tooth in the plan is included.',
      'If you are visiting Dubai for treatment, allow for the full course: the design and mock-up visit, preparation, two or three weeks of temporaries while the lab works, and a bite check after bonding. Ask what happens, and who pays, if a veneer chips after you leave.',
    ],
    costTitle: 'How much does a Hollywood smile cost in Dubai?',
    costTable: {
      caption: 'Hollywood smile prices in Dubai by teeth and material (indicative, private clinics)',
      rows: [
        { item: 'Porcelain or E.max veneers on 10 upper teeth', from: 20000, to: 50000, unit: 'upper arch' },
        { item: 'Porcelain or E.max veneers on 16 to 20 teeth', from: 32000, to: 100000, unit: 'upper and lower' },
        { item: 'Composite veneers on 16 to 20 teeth', from: 12000, to: 40000, unit: 'full makeover' },
        { item: 'Zirconia crowns on 16 to 20 teeth', from: 24000, to: 90000, unit: 'upper and lower', note: 'Crowns remove more tooth than veneers' },
        { item: 'Mock-up or digital smile design', from: 500, to: 1500, unit: 'where charged', note: 'Often included' },
        { item: 'Whitening the teeth not being veneered (take-home trays)', from: 700, to: 1800, unit: 'per course' },
      ],
    },
    costNote: 'The number of teeth and the material decide most of the price, so a 10-tooth porcelain plan and a 20-tooth plan can differ by tens of thousands of dirhams. Quotes vary between clinics and areas, so compare like for like.',
    quote: {
      title: 'What a Dubai Hollywood smile quote should include',
      intro: 'Get the plan tooth by tooth. A quote you can compare lists:',
      include: [
        'Which teeth are treated, by number, and the material for each',
        'The price per tooth as well as the total',
        'Digital smile design and a trial smile (mock-up) in your mouth',
        'Temporaries while the lab work is made',
        'Any fillings, gum treatment, whitening or gum contouring needed first, priced separately',
        'VAT, which generally applies to cosmetic treatment at 5%',
        'A written guarantee and the cost of replacing one veneer later',
      ],
      redFlagsTitle: 'Red flags in Hollywood smile packages',
      redFlags: [
        'A package price with no tooth count',
        'Crowns proposed on healthy teeth without a clear reason',
        'Final veneers bonded with no trial smile first',
        'A fixed number of teeth for everyone, whatever their smile shows',
      ],
    },
    regulationTitle: 'Who can do a Hollywood smile in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Cosmetic dental treatment, including veneers and crowns, must be carried out by a licensed dentist in a licensed facility. If a clinic describes the treating dentist as a prosthodontist or cosmetic specialist, check the licence category on the regulator\'s register.',
    ],
    insurance: [
      'A Hollywood smile is cosmetic, so health insurance in Dubai generally does not pay for it, on the basic plan or on employer plans with a dental benefit.',
      'Treatment of decay or gum disease needed before the makeover may be covered under a dental benefit. Ask the clinic to separate that work in the quote so you can claim it.',
    ],
    sections: [
      {
        id: 'by-teeth',
        eyebrow: 'Number of teeth',
        title: 'Hollywood smile price in Dubai by number of teeth and material',
        paragraphs: [
          'Stand in front of a mirror and smile widely. Most people show 8 to 10 upper teeth, and the lower teeth only a little. That count, plus the material, sets most of the price.',
        ],
        bullets: [
          '10 upper teeth in porcelain or E.max, AED 20,000 to 50,000: the usual starting point when the lower teeth barely show.',
          '16 to 20 teeth in porcelain or E.max, AED 32,000 to 100,000: upper and lower arches, for a wide smile or worn lower teeth.',
          '16 to 20 teeth in composite, AED 12,000 to 40,000: lower cost and one or two long visits, but more polishing and repairs over the years.',
          '16 to 20 zirconia crowns, AED 24,000 to 90,000: removes much more tooth, so it only makes sense for heavily filled or broken teeth.',
        ],
        after: [
          'A plan that crowns healthy teeth deserves a second opinion. Filing a tooth down for a full crown cannot be undone, and veneers or bonding usually keep far more of your own tooth.',
        ],
      },
    ],
    choose: {
      title: 'How to choose a cosmetic dentist for a Hollywood smile in Dubai',
      paragraphs: [
        '"Cosmetic dentist" is a description, not a specialist licence category. Smile makeovers are done by general dentists with cosmetic training and by prosthodontists. Check the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register for Healthcare City clinics, to see the dentist\'s actual licence.',
        'Then judge the planning. A careful dentist photographs your face and smile, checks your gums and bite, and shows you a trial smile before touching enamel. Ask to see that dentist\'s own cases with a starting point like yours.',
      ],
      questions: [
        'Why does each tooth in the plan need treatment?',
        'How much enamel will you remove, and will any tooth need a crown?',
        'Can I wear a trial smile before I decide?',
        'What shade are you suggesting, and how will it look next to the teeth you are not treating?',
        'If a veneer chips after I leave Dubai, what do you do and what do I pay?',
      ],
      redFlags: [
        'A very white shade chosen for you with no trial',
        'Gums and bite not checked before the plan is agreed',
      ],
    },
    areas: [
      { slug: 'motor-city', note: 'Family practices where your own dentist can say whether a few veneers or bonding would be enough; ask whether the case is referred.' },
      { slug: 'healthcare-city', note: 'Specialist centres in the free zone, including prosthodontists for large or complex makeovers.' },
      { slug: 'dubai-marina', note: 'Cosmetic clinics in the residential towers; ask to see the dentist\'s own before-and-after cases.' },
      { slug: 'jumeirah', note: 'Cosmetic practices along the coast with parking for the several visits a makeover needs.' },
      { slug: 'karama', note: 'Established clinics near the Green Line; confirm the material, the number of teeth and the lab in writing.' },
      { slug: 'deira', note: 'Long-established clinics near the Red and Green Lines; confirm the material and lab.' },
    ],
    faqs: [
      { q: 'How much is a Hollywood smile in Dubai?', a: 'Indicative private-clinic prices are AED 12,000 to 40,000 for composite on 16 to 20 teeth, AED 20,000 to 50,000 for porcelain or E.max on 10 upper teeth, and AED 32,000 to 100,000 for porcelain or E.max on 16 to 20 teeth.' },
      { q: 'Why do Hollywood smile prices in Dubai vary so much?', a: 'The number of teeth, the material, the lab and the dentist all change the price, and some packages include whitening or a trial smile while others do not. Compare the price per tooth for the same material.' },
      { q: 'What is the cheapest way to get a Hollywood smile in Dubai?', a: 'Treat fewer teeth, or use composite. Whitening plus bonding on a few front teeth, or veneers on the 8 to 10 teeth that show, often costs far less than a 20-tooth plan. Ask whether the lower teeth really need treating.' },
      { q: 'How many teeth does a Hollywood smile cover?', a: 'It depends on how wide your smile is. Many people show 8 to 10 upper teeth when they smile, so treating those may be enough. Plans with 16 to 20 teeth include lower teeth as well. Ask why each tooth is included.' },
      { q: 'How long do I need to stay in Dubai for a Hollywood smile?', a: 'For porcelain or E.max, plan on two to four weeks once the design is agreed, with three to five visits. Composite can often be finished in one or two long visits.' },
      { q: 'Is a Hollywood smile cheaper in Turkey than in Dubai?', a: 'Headline prices are often lower. A short trip leaves little time for a trial smile and adjustments, though, and repairs mean another flight. Ask any clinic what their guarantee covers once you have gone home.' },
      { q: 'Does insurance cover a Hollywood smile in Dubai?', a: 'No, as a rule: it is cosmetic. Fillings or gum treatment needed beforehand may be covered under a dental benefit, so ask the clinic to price that work separately.' },
      { q: 'Is a Hollywood smile with crowns different from veneers?', a: 'Crowns cover the whole tooth and need more of it removed; veneers cover the front. Crowns may suit heavily filled or broken teeth, while veneers keep more natural tooth. Ask why the clinic recommends one over the other for each tooth.' },
      { q: 'What should a Hollywood smile quote include?', a: 'The number of teeth, veneers or crowns for each, the material (composite, porcelain or E.max), the smile design and mock-up, temporaries, any whitening of untreated teeth, a night guard, and review visits. Ask too what the clinic charges to repair or replace a veneer that chips in the first years.' },
    ],
    sources: [DHA, DHCC, { label: 'American Dental Association (MouthHealthy): Veneers', url: 'https://www.mouthhealthy.org/all-topics-a-z/veneers' }],
  },

  // -------------------------------------------------------------- whitening
  {
    service: 'teeth-whitening', emirate: 'dubai',
    metaTitle: 'Teeth Whitening in Dubai: Prices (AED 700–4,000) & Clinics',
    metaDescription: 'Teeth whitening in Dubai costs about AED 700–1,800 for take-home trays and AED 1,200–3,000 in-chair. Zoom, laser or trays, sensitivity, and where to book.',
    h1: 'Teeth Whitening in Dubai: prices, clinics and how to choose',
    heading: 'Teeth Whitening',
    answer:
      'Teeth whitening in Dubai usually costs AED 700 to 1,800 for custom take-home trays and AED 1,200 to 3,000 for an in-chair session at private clinics, or AED 1,800 to 4,000 for both. An in-chair session takes 60 to 90 minutes; take-home trays are worn daily for 1 to 2 weeks.',
    localNote: [
      'Whitening offers in Dubai are often sold by the name of the system, such as "laser" or a branded lamp. The light matters less than the peroxide gel and how carefully the gums are protected, so ask which gel and strength the clinic uses and whether custom trays for top-ups are included.',
      'A check-up and a scale and polish should come before whitening, so decay and tartar are dealt with first. Whitening over untreated decay or exposed roots can be painful. Ask whether the cleaning is in the price.',
      'Clinics near offices in Downtown and Business Bay can often fit an in-chair session into a long lunch break or an evening. If you have crowns, veneers or fillings on front teeth, ask how they will match afterwards, because they do not whiten.',
    ],
    costTitle: 'How much does teeth whitening cost in Dubai?',
    costTable: {
      caption: 'Teeth whitening prices in Dubai (indicative, private clinics)',
      rows: [
        { item: 'Take-home whitening (custom trays and gel)', from: 700, to: 1800, unit: 'per course' },
        { item: 'In-chair whitening session (e.g. Zoom or laser-activated)', from: 1200, to: 3000, unit: 'per session' },
        { item: 'In-chair session plus take-home trays', from: 1800, to: 4000, unit: 'per course' },
        { item: 'Scale and polish before whitening', from: 250, to: 800, unit: 'per visit' },
        { item: 'Top-up gel', from: 150, to: 400, unit: 'per pack' },
      ],
    },
    costNote: 'In-chair systems cost more than take-home trays, and combined packages cost most. Clinics in Karama, Bur Dubai and Deira often price whitening lower than central and coastal areas; check whether the cleaning and trays are included before comparing.',
    quote: {
      title: 'What a Dubai whitening quote should include',
      intro: 'Whitening prices look simple until you ask what is in them. Check for:',
      include: [
        'An examination first, and whether the scale and polish is included',
        'In-chair, take-home or both, and the gel and strength used',
        'Custom trays you keep for top-ups',
        'Desensitising gel or toothpaste if your teeth are sensitive',
        'The shade change the dentist expects for your teeth',
        'VAT: whitening is cosmetic and generally charged 5% VAT',
      ],
      redFlagsTitle: 'Red flags in whitening deals',
      redFlags: [
        'Whitening offered with no examination',
        'A "guaranteed" number of shades',
        'No mention that crowns, veneers and fillings will not change colour',
        'Repeat sessions sold before you have seen the first result',
      ],
    },
    regulationTitle: 'Who can whiten teeth in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Professional whitening with clinical-strength gel should be done or supervised by a licensed dentist. If a salon or spa offers whitening, ask who carries it out and whether a dentist examines your teeth first.',
    ],
    insurance: [
      'Whitening is cosmetic, so health insurance in Dubai generally does not cover it.',
      'The check-up and scale and polish you should have first may be covered if your employer plan includes a dental benefit; the basic mandatory plan generally does not include them. Ask the clinic to bill the cleaning separately.',
    ],
    sections: [
      {
        id: 'options',
        eyebrow: 'Options',
        title: 'Zoom, laser and home kits: whitening options in Dubai clinics',
        bullets: [
          'In-chair whitening, AED 1,200 to 3,000: a higher-strength hydrogen peroxide gel applied in the clinic with the gums covered, often under a light. Philips Zoom is one widely used system. You see a change the same day.',
          'Laser whitening: a laser or light is used to speed the gel up. The gel, the time it is left on and your starting shade decide the result, so treat "laser" as a method, not a promise of whiter teeth.',
          'Take-home trays, AED 700 to 1,800: custom trays made from a scan or mould, used with a lower-strength carbamide peroxide gel for 1 to 2 weeks. Slower, often easier on sensitive teeth, and you keep the trays for top-ups.',
          'Both together, AED 1,800 to 4,000: an in-chair session to start, then trays to finish and maintain the shade.',
          'Internal bleaching: for a single tooth that has darkened after a root canal, gel is placed inside the tooth. Ask about it if one front tooth is darker than the rest.',
        ],
        after: [
          'Strips and pens from a pharmacy use weaker gels and mainly shift surface stain. Whatever you choose, have a check-up first: decay or exposed roots make whitening painful.',
        ],
      },
    ],
    choose: {
      title: 'How to choose a clinic for teeth whitening in Dubai',
      paragraphs: [
        'Clinical-strength whitening is dental treatment. Have it at a dental clinic licensed by the DHA, or by the Dubai Healthcare City Authority inside Healthcare City, after a dentist has looked at your teeth. You can look up the dentist in the DHA Sheryan medical directory.',
        'If a salon, spa or mall kiosk offers whitening, ask who carries it out, what gel strength they use and whether a dentist examines you first. Vague answers are your cue to go elsewhere.',
      ],
      questions: [
        'Which gel and strength do you use, and for how long is it applied?',
        'What shade change is realistic for my teeth?',
        'Will my fillings or crowns stand out afterwards?',
        'Are the take-home trays mine to keep?',
        'What do you do if my teeth become sensitive?',
      ],
    },
    areas: [
      { slug: 'mirdif', note: 'Clinics near City Centre Mirdif and in villas; ask whether in-chair whitening, trays or both are offered.' },
      { slug: 'umm-suqeim', note: 'Family practices near the beach; ask for a check-up and cleaning before any gel is used.' },
      { slug: 'business-bay', note: 'Office-friendly hours, useful for a lunchtime or after-work session.' },
      { slug: 'dubai-marina', note: 'Evening slots in the residential towers for people living in the Marina and JBR.' },
      { slug: 'jumeirah', note: 'Villa-based cosmetic practices along the coast, quieter for a 60 to 90 minute in-chair session.' },
      { slug: 'karama', note: 'Established clinics near the Green Line; compare whether the cleaning and trays are in the price.' },
    ],
    faqs: [
      { q: 'How much is teeth whitening in Dubai?', a: 'Indicative private-clinic prices are AED 700 to 1,800 for take-home trays, AED 1,200 to 3,000 for an in-chair session and AED 1,800 to 4,000 for both. A scale and polish beforehand costs AED 250 to 800 if it is not included.' },
      { q: 'How much is Zoom whitening in Dubai?', a: 'Zoom is an in-chair system, so expect prices within the in-chair range of about AED 1,200 to 3,000 per session, more if take-home trays are added. Ask whether the cleaning and trays are included.' },
      { q: 'Is laser teeth whitening in Dubai worth it?', a: 'The laser or light mainly speeds the gel up. The result depends on the peroxide gel, how long it is applied and your starting shade. Ask the clinic what change to expect for your teeth before paying for a premium system.' },
      { q: 'Can salons whiten teeth in Dubai?', a: 'Some salons and spas advertise whitening. Clinical-strength gel should only be used after a dental examination, under a licensed dentist. If you have decay, gum problems or sensitive teeth, see a dentist first.' },
      { q: 'Does insurance cover teeth whitening in Dubai?', a: 'No. Whitening is cosmetic. The check-up and cleaning beforehand may be covered by an employer plan with a dental benefit, so ask the clinic to bill them separately.' },
      { q: 'Where can I get teeth whitening near Dubai Mall?', a: 'There are dental clinics in Downtown Dubai and Business Bay, a short taxi ride from Dubai Mall and near the Burj Khalifa/Dubai Mall metro station. Use the Downtown Dubai area page to see clinics listed there, and phone to confirm whitening slots.' },
      { q: 'Does whitening make teeth sensitive?', a: 'It can, for a day or two. Take-home trays with a lower-strength gel, a desensitising toothpaste beforehand and shorter sessions help. Tell the dentist if your teeth are already sensitive.' },
      { q: 'How long does teeth whitening last?', a: 'It fades gradually, faster with coffee, tea or smoking. Occasional top-ups with your custom trays keep the shade. Crowns, veneers and fillings stay the colour they were made.' },
    ],
    sources: [DHA, DHCC, { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' }],
  },

  // ----------------------------------------------------------- root canal
  {
    service: 'root-canal', emirate: 'dubai',
    metaTitle: 'Root Canal Treatment in Dubai: Cost (AED) & Endodontists',
    metaDescription: 'Root canal treatment in Dubai costs about AED 1,000–4,500 per tooth, plus the crown. Prices by tooth, insurance, same-day treatment and endodontists.',
    h1: 'Root Canal Treatment in Dubai: prices, clinics and how to choose',
    heading: 'Root Canal Treatment',
    answer:
      'Root canal treatment in Dubai usually costs AED 1,000 to 2,500 for a front tooth and AED 1,800 to 4,500 for a molar at private clinics. Retreating an old root canal costs AED 2,500 to 6,000, and the crown afterwards (AED 1,200 to 4,500) is usually extra. Most teeth need 1 to 2 visits of 60 to 90 minutes.',
    localNote: [
      'In Dubai, root canals are done by general dentists and by specialist endodontists. A general dentist routinely treats front teeth and straightforward premolars; for molars, curved canals or a tooth treated before, ask whether the clinic has an endodontist who works with a microscope.',
      'Ask for the price of the root canal and the crown together, because back teeth usually need a crown within a few weeks to stop them cracking. Some quotes also leave out the X-rays and the temporary filling between visits.',
      'If you are in pain, say so when you call. Clinics can usually relieve pain on the day and book the full treatment afterwards, which also gives time for insurance pre-approval.',
    ],
    costTitle: 'How much does root canal treatment cost in Dubai?',
    costTable: {
      caption: 'Root canal prices in Dubai by tooth (indicative, private clinics)',
      rows: [
        { item: 'Front tooth (usually one canal)', from: 1000, to: 2500, unit: 'per tooth' },
        { item: 'Premolar (one or two canals)', from: 1300, to: 3000, unit: 'per tooth' },
        { item: 'Molar (three or four canals)', from: 1800, to: 4500, unit: 'per tooth' },
        { item: 'Retreatment of an old root canal', from: 2500, to: 6000, unit: 'per tooth', note: 'Often done by an endodontist' },
        { item: 'Crown afterwards (usually back teeth)', from: 1200, to: 4500, unit: 'per crown' },
        { item: 'Core build-up or post before the crown', from: 300, to: 1200, unit: 'per tooth' },
      ],
    },
    costNote: 'The tooth (front, premolar or molar) and whether a specialist treats it decide most of the price. Clinics in Karama, Bur Dubai and Deira often quote lower than coastal areas; compare quotes that include X-rays and say whether the crown is extra.',
    quote: {
      title: 'What a Dubai root canal quote should include',
      intro: 'A root canal quote should be for this tooth, after an X-ray, and should cover:',
      include: [
        'X-rays before, during and after treatment, or a CBCT scan if the canals are complex',
        'The root canal itself, priced for this tooth',
        'The temporary filling between visits',
        'The core build-up and the crown, with the crown material named',
        'A review visit if the tooth stays sore',
      ],
      redFlagsTitle: 'Red flags in root canal quotes',
      redFlags: [
        'A molar priced as if it had one canal',
        'A price given before any X-ray',
        'No mention of the crown on a back tooth',
        'Extraction pushed without an explanation of whether the tooth can be saved',
      ],
    },
    regulationTitle: 'Who does root canal treatment in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Endodontics is a specialist licence category. If a clinic refers you to an endodontist, you can check that title on the DHA or Dubai Healthcare City register.',
    ],
    insurance: [
      'Health insurance is mandatory in Dubai, but the basic plan generally covers only emergency dental care, such as relieving pain or treating an infection, rather than a full root canal.',
      'Employer plans with a dental benefit often treat root canals as basic restorative care, with a co-payment and an annual limit. The crown may be covered at a different rate or need separate approval, so ask the clinic to request pre-approval for both.',
    ],
    sections: [
      {
        id: 'by-tooth',
        eyebrow: 'By tooth',
        title: 'Front tooth, premolar or molar: root canal prices in Dubai',
        paragraphs: [
          'The number of canals sets most of the price. A front tooth usually has one straight canal. A molar has three or four, often narrow and curved, which takes longer, needs more instruments and is where a microscope earns its keep.',
        ],
        bullets: [
          'Front tooth, AED 1,000 to 2,500: often one visit, and a crown is not always needed.',
          'Premolar, AED 1,300 to 3,000: one or two canals.',
          'Molar, AED 1,800 to 4,500: three or four canals, and usually a crown within weeks.',
          'Retreatment, AED 2,500 to 6,000: removing the old root filling and cleaning the canals again, often by an endodontist.',
          'Crown afterwards, AED 1,200 to 4,500, depending on the material.',
        ],
        after: [
          'Some Dubai clinics advertise laser disinfection or single-visit root canals. A laser can be used as an extra step to disinfect the canals, but it does not replace cleaning and shaping them. Single-visit treatment is common when there is no significant infection; with an abscess, two visits with medicine in the tooth between them may be the safer plan.',
        ],
      },
    ],
    choose: {
      title: 'How to choose an endodontist in Dubai',
      paragraphs: [
        'Endodontists are dentists with specialist training in root canal treatment. In Dubai they are licensed in endodontics as a specialist or consultant; check the name in the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register for clinics in Healthcare City.',
        'You do not always need one. An endodontist is worth asking for with molars, curved or blocked canals, a tooth that has had a root canal before, or a tooth that is still painful after treatment.',
      ],
      questions: [
        'How many canals does this tooth have, and how will you make sure all of them are treated?',
        'Do you use a dental microscope and a rubber dam?',
        'Is this one visit or two, and why?',
        'Does the price include the crown, and when should it go on?',
        'What happens if the tooth still hurts afterwards?',
      ],
      redFlags: [
        'No rubber dam (the sheet that isolates the tooth) used during treatment',
        'Antibiotics handed over in place of treatment, with no plan',
        'A back tooth left without a crown for months',
      ],
    },
    areas: [
      { slug: 'palm-jumeirah', note: 'Clinics on and near the Palm that can see an aching tooth without a drive across the city; ask about an endodontist for molars.' },
      { slug: 'al-warqa', note: 'Community clinics close to home for a painful tooth; ask early whether a complex molar would be referred to an endodontist.' },
      { slug: 'mirdif', note: 'Villa and mall clinics with parking; ask whether an endodontist is available for molars and retreatments.' },
      { slug: 'karama', note: 'Established clinics on the Green Line; compare what each quote includes, such as X-rays and the crown.' },
      { slug: 'healthcare-city', note: 'Specialist centres in the free zone, useful for molars and retreatments.' },
      { slug: 'business-bay', note: 'Office-friendly hours for treatment that may need two visits.' },
    ],
    faqs: [
      { q: 'How much does a root canal cost in Dubai?', a: 'Indicative private-clinic prices are AED 1,000 to 2,500 for a front tooth, AED 1,300 to 3,000 for a premolar, AED 1,800 to 4,500 for a molar and AED 2,500 to 6,000 for retreatment. The crown is usually extra.' },
      { q: 'How much is a molar root canal in Dubai?', a: 'Usually AED 1,800 to 4,500 at private clinics, plus AED 1,200 to 4,500 for the crown most molars need afterwards. An endodontist may charge towards the upper end.' },
      { q: 'How much is a crown after a root canal in Dubai?', a: 'AED 1,200 to 4,500 depending on the material, plus AED 300 to 1,200 if a core build-up or post is needed. Ask for the root canal and crown to be quoted together.' },
      { q: 'Does insurance in Dubai cover root canal treatment?', a: 'Employer plans with a dental benefit often do, with a co-payment and an annual limit. The basic mandatory plan generally covers only emergency pain relief. Ask the clinic to request pre-approval for the root canal and the crown.' },
      { q: 'Should I see an endodontist or a general dentist in Dubai?', a: 'For molars, retreatments or complex canals, an endodontist is a good choice. Simple front-tooth root canals are routinely done by general dentists.' },
      { q: 'Can I get a same-day root canal in Dubai?', a: 'Often, yes, if there is no significant infection. Many clinics can at least relieve the pain on the day you call. With an abscess, treatment may take two visits.' },
      { q: 'Does a root canal hurt?', a: 'It is done under local anaesthetic, so it should feel much like a filling. The tooth is often tender for a few days afterwards, and normal pain relief usually manages it.' },
      { q: 'How do I find a root canal specialist near me in Dubai?', a: 'Use the "Near me" button at the top of this page, or open the area pages below. Ask each clinic whether an endodontist works there and on which days.' },
    ],
    sources: [DHA, DHCC, { label: 'NHS: Root canal treatment', url: 'https://www.nhs.uk/tests-and-treatments/root-canal-treatment/' }],
  },

  // ----------------------------------------------------------- cleaning
  {
    service: 'teeth-cleaning', emirate: 'dubai',
    metaTitle: 'Teeth Cleaning in Dubai: Scale & Polish Prices (AED 250+)',
    metaDescription: 'Teeth cleaning in Dubai costs about AED 250–800 for a scale and polish. AirFlow and check-up packages compared, insurance cover and hygienists.',
    h1: 'Teeth Cleaning in Dubai: prices, clinics and how to choose',
    heading: 'Teeth Cleaning',
    answer:
      'Teeth cleaning in Dubai usually costs AED 250 to 800 for a scale and polish at a private clinic, or AED 350 to 1,000 with a check-up and X-rays. AirFlow costs AED 400 to 1,000, and deep cleaning for gum disease AED 200 to 750 per quarter of the mouth. A visit takes 30 to 60 minutes.',
    localNote: [
      'Cleaning is often the first visit with a new clinic in Dubai, which makes it a practical way to try a clinic before you need larger treatment. Ask whether the price includes the dentist\'s examination and X-rays or covers the cleaning only.',
      'If your gums bleed or the hygienist finds deep pockets, you may be offered deep cleaning, charged per quarter of the mouth over more than one visit. Ask to see the gum measurements and get a written plan before agreeing.',
    ],
    costTitle: 'How much does teeth cleaning cost in Dubai?',
    costTable: {
      caption: 'Teeth cleaning prices in Dubai (indicative, private clinics)',
      rows: [
        { item: 'Scale and polish', from: 250, to: 800, unit: 'per visit' },
        { item: 'AirFlow or guided biofilm therapy (GBT)', from: 400, to: 1000, unit: 'per visit' },
        { item: 'Check-up, cleaning and X-rays together', from: 350, to: 1000, unit: 'per visit' },
        { item: 'Deep cleaning (scaling and root planing)', from: 200, to: 750, unit: 'per quarter of the mouth' },
      ],
    },
    costNote: 'Prices depend mostly on what is bundled: examination, X-rays and polishing. Clinics in Karama, Deira, Al Qusais and Bur Dubai often price check-up packages lower than central and coastal areas; compare what each package includes.',
    quote: {
      title: 'What to check before booking a cleaning in Dubai',
      intro: 'A "cleaning" can mean a 20-minute polish or a full hygiene visit. Ask:',
      include: [
        'Whether the dentist examines you, or the visit is with a hygienist only',
        'Whether X-rays are included, and how often the clinic takes them',
        'Scale and polish, AirFlow or both',
        'Gum measurements (pocket charting) and a written plan if deep cleaning is suggested',
        'The price per quarter and how many visits deep cleaning needs',
      ],
      redFlagsTitle: 'Red flags',
      redFlags: [
        'Deep cleaning recommended without the gum measurements being shown to you',
        'A cheap cleaning that becomes an expensive package once you are in the chair',
        'Polishing only, with no tartar removed, sold as a full clean',
      ],
    },
    regulationTitle: 'Who cleans teeth in Dubai: dentists and hygienists',
    regulation: [
      DUBAI_LICENSING,
      'Dental hygienists are licensed health professionals too, and periodontics, the treatment of gum disease, is a specialist licence category. For advanced gum disease, ask whether a periodontist will be involved.',
    ],
    insurance: [
      'Health insurance is mandatory in Dubai, but the basic plan generally excludes routine dental care, including check-ups and cleaning.',
      'Employer plans with a dental benefit often include one or two cleanings a year as preventive care, usually with a co-payment. Check whether your plan has a network list and choose an in-network clinic so it can bill the insurer directly.',
    ],
    sections: [
      {
        id: 'types',
        eyebrow: 'Types of cleaning',
        title: 'Scale and polish vs AirFlow vs deep cleaning: what Dubai clinics charge',
        bullets: [
          'Scale and polish, AED 250 to 800: an ultrasonic scaler and hand instruments remove tartar above and just under the gumline, then the teeth are polished.',
          'AirFlow or guided biofilm therapy, AED 400 to 1,000: a fine powder and water spray lifts plaque and stain, with a scaler used afterwards for any hard tartar. Many people find it gentler.',
          'Check-up package, AED 350 to 1,000: the dentist\'s examination, X-rays when due and a cleaning in one visit.',
          'Deep cleaning (scaling and root planing), AED 200 to 750 per quarter: cleaning below the gumline once gum disease has formed pockets, usually under local anaesthetic over two or more visits.',
        ],
        after: [
          'Bleeding when you brush is the usual early sign of gingivitis. A professional clean plus better brushing and flossing often settles it within a few weeks; if it does not, ask about a gum assessment.',
        ],
      },
    ],
    choose: {
      title: 'How to choose a clinic for teeth cleaning in Dubai',
      paragraphs: [
        'A cleaning is a low-risk way to try a new clinic. Look up the clinic\'s dentists in the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register for Healthcare City, and ask whether a licensed hygienist or the dentist will clean your teeth.',
        'If you have an employer plan with a dental benefit, start from your insurer\'s network list. An in-network clinic can bill the insurer directly, so you pay only the co-payment on the day.',
      ],
      questions: [
        'Is the examination included, or is it a separate fee?',
        'Will a hygienist or the dentist clean my teeth?',
        'Do you bill my insurer directly?',
        'How often do you recommend cleaning for me, and why?',
      ],
    },
    areas: [
      { slug: 'motor-city', note: 'Clinics close to home for residents of Motor City and the nearby communities.' },
      { slug: 'al-warqa', note: 'Small community clinics with parking outside; weekday mornings are easier to book than weekends.' },
      { slug: 'jlt', note: 'Clinics in the tower podiums for early-morning or lunchtime cleaning near work.' },
      { slug: 'business-bay', note: 'Office-friendly hours for a routine visit during the working day.' },
      { slug: 'karama', note: 'Established clinics where check-up packages are common; ask whether X-rays are included.' },
      { slug: 'al-qusais', note: 'Community clinics in the north-east of the city near the Green Line.' },
    ],
    faqs: [
      { q: 'How much is teeth cleaning in Dubai?', a: 'Indicative private-clinic prices are AED 250 to 800 for a scale and polish, AED 400 to 1,000 for AirFlow, AED 350 to 1,000 for a check-up with cleaning and X-rays, and AED 200 to 750 per quarter of the mouth for deep cleaning.' },
      { q: 'Does insurance in Dubai cover a scale and polish?', a: 'Employer plans with a dental benefit often cover one or two cleanings a year. The basic mandatory plan generally does not. Ask the clinic to check your cover before the visit.' },
      { q: 'How much is a deep cleaning in Dubai?', a: 'Usually AED 200 to 750 per quarter of the mouth. Deep cleaning treats gum disease, so the gum disease treatment guide has the full prices and what to ask.' },
      { q: 'Do Dubai clinics have dental hygienists?', a: 'Some clinics employ licensed dental hygienists; in others the dentist does the cleaning. Both are fine. Ask when you book who will see you.' },
      { q: 'Is AirFlow cleaning available in Dubai?', a: 'Yes, some clinics offer AirFlow or guided biofilm therapy, usually for AED 400 to 1,000. It removes stain and soft plaque well; hard tartar may still need an ultrasonic scaler.' },
      { q: 'How often should I get my teeth cleaned?', a: 'Every six months suits most people. Your dentist may suggest every three to four months if you have gum disease or build tartar quickly, or a longer gap if your gums are healthy.' },
      { q: 'Does teeth cleaning whiten teeth?', a: 'It removes surface stain from coffee, tea and smoking, so teeth often look brighter. It does not change the natural colour of the tooth; that needs whitening.' },
      { q: 'Where can I get teeth cleaning near me in Dubai?', a: 'Use the "Near me" button at the top of this page, or open the area pages below. If you have insurance with a dental benefit, check that the clinic is in your network first.' },
    ],
    sources: [DHA, DHCC, { label: 'NHS: Gum disease', url: 'https://www.nhs.uk/conditions/gum-disease/' }],
  },

  // ----------------------------------------------------------- emergency
  {
    service: 'emergency-dentist', emirate: 'dubai',
    metaTitle: 'Emergency Dentist in Dubai: Same-Day Care & Costs (AED)',
    metaDescription: 'Emergency dentist in Dubai: what to do first, consultations from about AED 200, when to go to hospital or call 998, and finding a clinic open late.',
    h1: 'Emergency Dentist in Dubai: same-day care, costs and when to go to hospital',
    heading: 'Emergency Dentist',
    answer:
      'An emergency dentist in Dubai usually charges AED 200 to 800 for the consultation and X-ray at a private clinic, with treatment on top: AED 300 to 1,500 to relieve pain or drain an abscess. Most visits take 30 to 90 minutes on the same day. Swelling towards the eye or neck, or trouble breathing, needs hospital or 998.',
    localNote: [
      'Phone before you travel. Describe the problem, ask whether a dentist can see you today and ask the consultation fee, including any out-of-hours surcharge. Hours vary between clinics, so use the clinic\'s own phone line to confirm.',
      'Dubai traffic at peak hours can add half an hour to a journey across the city, so the nearest clinic that can see you is usually a better choice than a favourite clinic further away. Bring your Emirates ID or passport, your insurance card and a list of any medicines you take.',
    ],
    costTitle: 'How much does an emergency dentist cost in Dubai?',
    costTable: {
      caption: 'Emergency dental costs in Dubai (indicative, private clinics)',
      rows: [
        { item: 'Emergency consultation and X-ray', from: 200, to: 800, unit: 'per visit' },
        { item: 'Out-of-hours surcharge', from: 100, to: 500, unit: 'where charged' },
        { item: 'Pain relief: opening the tooth or draining an abscess', from: 300, to: 1500, unit: 'per tooth' },
        { item: 'Temporary filling', from: 200, to: 600, unit: 'per tooth' },
        { item: 'Simple extraction', from: 300, to: 1000, unit: 'per tooth' },
      ],
    },
    costNote: 'Out-of-hours visits can cost more, and treatment done on the day is charged on top of the consultation. Ask for the consultation fee and an estimate before treatment begins.',
    quote: {
      title: 'What to ask before emergency treatment starts',
      intro: 'You may be in pain, but a short conversation about cost avoids surprises. Ask for:',
      include: [
        'The consultation fee and any out-of-hours surcharge',
        'Whether the X-ray is included',
        'An estimate for what is done today: opening the tooth, draining an abscess, a temporary filling or an extraction',
        'Which part is temporary, and roughly what the full treatment will cost later',
        'Whether the clinic bills your insurer directly for emergency care',
      ],
      redFlagsTitle: 'Be wary of',
      redFlags: [
        'Pressure to agree to crowns or implants while you are in pain',
        'Antibiotics handed over with no plan to treat the cause',
        'An extraction without an X-ray first',
      ],
    },
    regulationTitle: 'Who treats dental emergencies in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Hospital emergency departments in Dubai treat serious facial swelling, trauma and bleeding at any hour. For toothache alone, a licensed dental clinic is usually quicker and better equipped.',
    ],
    insurance: [
      'Emergency dental care to relieve pain or treat infection is the dental treatment most often covered by health plans in Dubai, and the basic mandatory plan generally includes some emergency cover. Follow-up treatment, such as a root canal or crown, is usually assessed separately.',
      'Ask the clinic whether it bills your insurer directly for emergency care, and keep the receipt and the dentist\'s report if you have to claim later. Visitors should do the same for their travel insurer.',
    ],
    sections: [
      {
        id: 'first-steps',
        eyebrow: 'First steps',
        title: 'Dental emergency in Dubai: what to do first',
        bullets: [
          'Severe toothache: take a painkiller you normally tolerate at the packet dose, and phone a clinic. Do not put aspirin on the gum.',
          'Knocked-out adult tooth: hold it by the crown, not the root, rinse briefly if dirty and push it back into the socket, or keep it in milk. Get to a dentist within 30 minutes. Do not replant a baby tooth.',
          'Broken or chipped tooth: keep the pieces, rinse with water and cover sharp edges with sugar-free gum or dental wax.',
          'Lost crown: keep it. Temporary dental cement from a pharmacy can hold it for a day or two until a dentist sees you.',
          'Facial swelling: a cold pack on the outside of the face helps; do not apply heat.',
          'Go to a hospital emergency department or call 998 if swelling spreads towards the eye or neck, you have trouble breathing or swallowing, bleeding will not stop, or there is a serious injury to the face or head.',
        ],
      },
      {
        id: 'open-late',
        eyebrow: 'Late and weekends',
        title: 'Late-night and weekend dentists in Dubai: finding one open now',
        paragraphs: [
          'Some private clinics open late into the evening or at weekends, but hours change, and listed hours on any directory, ours included, can be out of date. Phone and ask whether a dentist can see you today before you set off.',
          'Hospital emergency departments in Dubai are open around the clock. Rashid Hospital runs the city\'s main trauma centre, and private hospitals with emergency departments also see facial injuries and serious swelling. They manage pain, infection and injury; the dental follow-up usually happens at a dental clinic.',
          'Visiting Dubai? Bring your passport and travel insurance details. Private clinics generally treat visitors on a self-pay basis; ask for an itemised receipt and a short dentist\'s report so you can claim when you get home.',
        ],
      },
    ],
    choose: {
      title: 'How to choose an emergency dentist in Dubai',
      paragraphs: [
        'In an emergency the right clinic is usually the nearest licensed one that can see you today. Any dentist treating you must hold a DHA licence, or a Dubai Healthcare City Authority licence inside Healthcare City; you can check the name in the DHA Sheryan medical directory while you wait.',
        'For a child, look for a clinic that treats children, ideally with a pediatric dentist. For a knocked-out tooth, speed matters more than anything else.',
      ],
      questions: [
        'Can a dentist see me today, and at what time?',
        'What is the consultation fee, including any out-of-hours charge?',
        'Do you have X-ray facilities on site?',
        'Do you accept my insurance for emergency care?',
      ],
    },
    areas: [
      { slug: 'healthcare-city', note: 'Specialist centres in the free zone; call first, because hours vary from one clinic to the next.' },
      { slug: 'karama', note: 'Clinics close to the Green Line; phone to check a dentist is in before you travel.' },
      { slug: 'dubai-marina', note: 'Clinics in the residential towers, some with evening hours, for residents of the Marina, JBR and JLT.' },
      { slug: 'deira', note: 'Long-established clinics close to the Red and Green Lines.' },
      { slug: 'al-barsha', note: 'Medical centres near the metro, central for the inland communities.' },
      { slug: 'mirdif', note: 'Community clinics on the eastern side of the city, closer for residents of Mirdif and nearby areas.' },
    ],
    faqs: [
      { q: 'Are there 24-hour dentists in Dubai?', a: 'Hours change, so we do not label any clinic as open 24 hours. Some private clinics open late and at weekends; phone first. For serious swelling, bleeding or injury at night, go to a hospital emergency department or call 998.' },
      { q: 'How much does an emergency dentist cost in Dubai?', a: 'Indicative private-clinic prices are AED 200 to 800 for the consultation and X-ray. Treatment on the day costs extra: AED 300 to 1,500 for pain relief or draining an abscess, or AED 300 to 1,000 for a simple extraction.' },
      { q: 'Can I get an emergency dentist in Dubai on a Friday or Sunday?', a: 'Some private clinics open at weekends and some open late in the evening, but hours vary. Phone the clinic to confirm before you travel. For serious swelling or trauma, hospital emergency departments are open around the clock.' },
      { q: 'Which hospitals in Dubai treat dental emergencies?', a: 'Hospital emergency departments, government and private, treat facial swelling, injury and bleeding at any hour, and Rashid Hospital runs Dubai\'s main trauma centre. For toothache alone, a dental clinic is usually quicker.' },
      { q: 'Will my Dubai insurance cover emergency dental care?', a: 'Emergency treatment to relieve pain or treat infection is the dental care most often covered, including under the basic plan. Follow-up treatment may not be. Check your policy and ask the clinic about direct billing.' },
      { q: 'What should a tourist do for a dental emergency in Dubai?', a: 'Phone a nearby private clinic, bring your passport and travel insurance details, and expect to pay and claim later. Ask for an itemised receipt and a dentist\'s report. For serious swelling or injury, go to a hospital emergency department.' },
      { q: 'What should I do if a tooth is knocked out?', a: 'Hold it by the crown, not the root. Rinse briefly if dirty and put it back in the socket if you can, or keep it in milk. Get to a dentist within 30 minutes. Do not replant a baby tooth.' },
      { q: 'When should I go to hospital instead of a dentist?', a: 'Go to a hospital emergency department or call 998 if swelling is spreading to your eye or neck, you have difficulty breathing or swallowing, bleeding will not stop, or you have a serious injury to the face or head.' },
    ],
    sources: [DHA, DHCC, { label: 'International Association of Dental Traumatology: for patients', url: 'https://iadt-dentaltrauma.org/for-patients/' }],
  },

  // --------------------------------------------------------------- children
  {
    service: 'pediatric-dentistry', emirate: 'dubai',
    metaTitle: 'Pediatric Dentist in Dubai: Kids\' Clinics, Costs & Areas',
    metaDescription: 'Pediatric dentist in Dubai: check-ups about AED 200–500, sealants, fluoride, first visits, family insurance and how to check a DHA licence.',
    h1: 'Pediatric Dentist in Dubai: prices, clinics and how to choose',
    heading: 'Pediatric Dentist',
    answer:
      'A pediatric dentist in Dubai usually charges AED 200 to 500 for a child\'s check-up at a private clinic, with fissure sealants at AED 150 to 400 per tooth and fluoride varnish at AED 100 to 300. A check-up takes 20 to 45 minutes every six months, and the first visit is advised by the first birthday.',
    localNote: [
      'In Dubai, children are seen by specialist pediatric dentists and by family dentists. For routine check-ups a family dentist who sees children often is usually fine. For very young, anxious or medically complex children, or treatment that may need sedation, a pediatric dentist is trained for that work.',
      'After-school and weekend appointments go quickly, so book the next check-up as you leave. Ask whether a parent can stay in the room and how the clinic handles a nervous first visit.',
      'If your child needs extensive treatment, a clinic may suggest sedation or a general anaesthetic. Ask where it would be done, who gives the anaesthetic, and for a written estimate that includes hospital or facility fees.',
    ],
    costTitle: 'How much does a pediatric dentist cost in Dubai?',
    costTable: {
      caption: 'Children\'s dental prices in Dubai (indicative, private clinics)',
      rows: [
        { item: 'Child\'s check-up', from: 200, to: 500, unit: 'per visit' },
        { item: 'Fluoride varnish', from: 100, to: 300, unit: 'per application' },
        { item: 'Fissure sealant', from: 150, to: 400, unit: 'per tooth' },
        { item: 'Filling on a baby tooth', from: 300, to: 900, unit: 'per tooth' },
        { item: 'Treatment under general anaesthetic', from: 4000, to: 15000, unit: 'per session, including facility fees', note: 'Only when genuinely needed' },
      ],
    },
    costNote: 'Specialist pediatric practices tend to charge more than family clinics for the same check-up. Family clinics in Karama, Al Qusais and Al Nahda often price check-ups lower; compare what the visit includes, such as fluoride varnish.',
    quote: {
      title: 'What a children\'s dental quote in Dubai should include',
      intro: 'For anything beyond a check-up, ask for a written plan that lists:',
      include: [
        'Each tooth to be treated and what is planned for it',
        'Whether X-rays, fluoride varnish and sealants are in the check-up price',
        'How many visits the plan needs, and how long each one is',
        'For sedation or general anaesthetic: where, who gives it, and the facility fee',
        'What your insurer has pre-approved',
      ],
      redFlagsTitle: 'Red flags',
      redFlags: [
        'General anaesthetic recommended at the first visit, with no explanation of other options',
        'Many fillings planned without X-rays shown to you',
        'Parents kept out of the room with no reason given',
      ],
    },
    regulationTitle: 'Who treats children\'s teeth in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Pediatric dentistry is a specialist licence category. Sedation and general anaesthesia are carried out in facilities licensed for them, with an anaesthetist. Ask the clinic to confirm both before agreeing to treatment under sedation.',
    ],
    insurance: [
      'Health insurance is mandatory for residents in Dubai, including children, but the basic plan generally excludes routine dental care.',
      'Employer family plans with a dental benefit often cover children\'s check-ups and basic treatment such as fillings, usually with a co-payment and an annual limit. Treatment under general anaesthetic usually needs pre-approval.',
    ],
    sections: [
      {
        id: 'specialist-or-family',
        eyebrow: 'Who to book',
        title: 'Specialist pediatric dentist or family dentist: who to book in Dubai',
        paragraphs: [
          'A pediatric dentist, sometimes called a pedodontist, has completed specialist training in treating children, including toddlers, anxious children and children with medical or additional needs.',
          'For a healthy child who copes well in the chair, a family dentist who sees children regularly is usually fine for check-ups and small fillings. A pediatric dentist makes most sense for very young children, a lot of decay, strong anxiety, autism or other additional needs, or whenever sedation or a general anaesthetic is being discussed.',
        ],
      },
      {
        id: 'prevention',
        eyebrow: 'Prevention',
        title: 'First visit, fissure sealants and fluoride',
        bullets: [
          'First visit: when the first tooth appears or by the first birthday. It is short, often with the child on a parent\'s lap, and covers brushing, feeding habits and fluoride toothpaste.',
          'Fissure sealants, AED 150 to 400 per tooth: a thin coating painted into the grooves of the back teeth to keep food and bacteria out. Usually placed on the adult molars as they come through, around age 6 and again around 12.',
          'Fluoride varnish, AED 100 to 300 per application: painted on in a minute, and often repeated every three to six months for children at higher risk of decay.',
          'Baby-tooth fillings, AED 300 to 900: decay in milk teeth still needs treating, because these teeth hold space for adult teeth and can become infected. Deeper decay may need nerve treatment (a pulpotomy) or a small crown.',
          'Space maintainers: if a baby tooth is lost early, a small appliance can hold the gap so the adult tooth has room.',
          'Myobrace and early orthodontics: covered in the braces guide for Dubai, including who offers it and what to ask an orthodontist.',
        ],
      },
    ],
    choose: {
      title: 'How to choose a pediatric dentist in Dubai',
      paragraphs: [
        'Search the dentist\'s name in the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register for clinics in Healthcare City. A pediatric specialist shows pediatric dentistry as the specialty. "Kids\' dentist" on a clinic sign is a description, not a licence.',
        'If you can, visit before any treatment is needed. Watch how the team talks to your child, whether they explain each step in words a child understands, and whether you are welcome in the room.',
      ],
      questions: [
        'Is the dentist a pediatric specialist, or a general dentist who sees children?',
        'Can I stay with my child during the visit?',
        'How do you handle a child who will not open their mouth?',
        'Are sealants and fluoride varnish included in the check-up price?',
        'If sedation or general anaesthetic is ever needed, where is it done and who gives it?',
      ],
    },
    areas: [
      { slug: 'mirdif', note: 'Family-focused clinics on the eastern side of the city.' },
      { slug: 'motor-city', note: 'Community clinics with parking near the door for families in the villas and Uptown Motor City.' },
      { slug: 'al-barsha', note: 'Family clinics near schools and the metro.' },
      { slug: 'jumeirah', note: 'Villa-based family practices with easier parking for pushchairs.' },
      { slug: 'al-qusais', note: 'Community clinics in the north-east of the city; ask about after-school slots and fluoride varnish.' },
      { slug: 'umm-suqeim', note: 'Family practices among the villas near the beach; book after-school appointments a few weeks ahead.' },
    ],
    faqs: [
      { q: 'How much is a children\'s dental check-up in Dubai?', a: 'Indicative private-clinic prices are AED 200 to 500 for a check-up, AED 100 to 300 for fluoride varnish, AED 150 to 400 per tooth for sealants and AED 300 to 900 for a baby-tooth filling. Treatment under general anaesthetic can cost AED 4,000 to 15,000 including facility fees.' },
      { q: 'How much are dental sealants in Dubai?', a: 'Usually AED 150 to 400 per tooth. The dental sealants guide covers the cost and how long they last.' },
      { q: 'How do I find a DHA-licensed pediatric dentist in Dubai?', a: 'Search the dentist\'s name in the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register for Healthcare City clinics. A pediatric specialist is licensed in pediatric dentistry.' },
      { q: 'When should my child first see a dentist?', a: 'When the first tooth appears or by the first birthday, as advised by the American Academy of Pediatric Dentistry. Early visits are short and help the child get used to the clinic.' },
      { q: 'Does family insurance in Dubai cover children\'s dental care?', a: 'Plans with a dental benefit often cover check-ups and basic treatment for children. The basic mandatory plan generally does not include routine dental care. Check your policy wording.' },
      { q: 'Where are children treated under general anaesthetic in Dubai?', a: 'In hospitals and day-surgery facilities licensed for it, with an anaesthetist. Ask the dentist where they operate, and get a written estimate including facility fees (AED 4,000 to 15,000) and your insurer\'s pre-approval.' },
      { q: 'Are there pediatric dentists open at weekends in Dubai?', a: 'Some clinics offer weekend appointments, and these slots fill quickly. Book the next check-up as you leave each visit.' },
      { q: 'How do I find a kids dentist near me in Dubai?', a: 'Use the "Near me" button at the top of this page, or open the area pages below. A clinic near home or school makes six-monthly check-ups easier to keep.' },
    ],
    sources: [DHA, DHCC, { label: 'American Academy of Pediatric Dentistry: resources for parents', url: 'https://www.aapd.org/resources/parent/' }],
  },

  // ----------------------------------------------------------- wisdom teeth
  {
    service: 'wisdom-tooth-removal', emirate: 'dubai',
    metaTitle: 'Wisdom Tooth Removal in Dubai: Cost (AED) & Oral Surgeons',
    metaDescription: 'Wisdom tooth removal in Dubai costs about AED 500–1,500 simple and AED 1,200–4,500 surgical, per tooth. Sedation, insurance and choosing an oral surgeon.',
    h1: 'Wisdom Tooth Removal in Dubai: prices, clinics and how to choose',
    heading: 'Wisdom Tooth Removal',
    answer:
      'Wisdom tooth removal in Dubai usually costs AED 500 to 1,500 for a simple extraction and AED 1,200 to 4,500 per tooth for surgical removal at private clinics, with IV sedation (AED 1,000 to 3,000) extra. Each tooth takes 20 to 60 minutes. Plan 1 to 3 days of rest after surgical removal.',
    localNote: [
      'An X-ray, and sometimes a CBCT scan, shows whether a wisdom tooth needs a simple or a surgical extraction. Ask for the quote after the imaging, because the price depends on how the tooth sits and how close it is to the nerve.',
      'Book surgical removal before a weekend or a few quieter days at work, because swelling usually peaks on day two or three. If you want all four removed at once under sedation, ask whether that suits your case and where the sedation will be given.',
    ],
    costTitle: 'How much does wisdom tooth removal cost in Dubai?',
    costTable: {
      caption: 'Wisdom tooth removal prices in Dubai (indicative, private clinics)',
      rows: [
        { item: 'Simple wisdom tooth extraction (fully erupted)', from: 500, to: 1500, unit: 'per tooth' },
        { item: 'Surgical removal, partly erupted or under the gum', from: 1200, to: 3000, unit: 'per tooth' },
        { item: 'Surgical removal, impacted in bone', from: 2000, to: 4500, unit: 'per tooth' },
        { item: 'IV sedation', from: 1000, to: 3000, unit: 'per session' },
        { item: 'CBCT (3D) scan', from: 300, to: 1000, unit: 'per scan', note: 'When the tooth is close to the nerve' },
      ],
    },
    costNote: 'The type of extraction and whether sedation is used decide most of the price. Clinics in Karama, Deira and Bur Dubai often quote lower than central areas; check whether the scan, stitches and review visit are included.',
    quote: {
      title: 'What a Dubai wisdom tooth quote should include',
      intro: 'Get the quote per tooth, after the X-ray, listing:',
      include: [
        'The OPG (panoramic X-ray) or CBCT scan',
        'Simple or surgical extraction for each tooth',
        'Sedation, if you want it, and who gives it',
        'Stitches, medication and the review visit',
        'Whether the price can change if the tooth proves harder to remove',
      ],
      redFlagsTitle: 'Red flags',
      redFlags: [
        'A fixed price agreed before any X-ray',
        'All four teeth to come out with no reason given for each',
        'Sedation offered without saying where it is given and by whom',
      ],
    },
    regulationTitle: 'Who removes wisdom teeth in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Oral surgery and oral and maxillofacial surgery are specialist licence categories. IV sedation and general anaesthesia are given in facilities licensed for them; ask the clinic to confirm this before booking treatment under sedation.',
    ],
    insurance: [
      'Health insurance is mandatory in Dubai, but the basic plan generally covers only emergency dental care. A wisdom tooth causing infection or severe pain may fall under emergency cover; planned removal usually does not.',
      'Employer plans with a dental benefit often cover medically necessary extractions with pre-approval, sometimes under the medical part of the policy if the surgery is done in hospital. Ask the clinic to send the X-ray and plan to your insurer first.',
    ],
    sections: [
      {
        id: 'simple-vs-surgical',
        eyebrow: 'Simple or surgical',
        title: 'Simple vs surgical wisdom tooth extraction: Dubai prices',
        paragraphs: [
          'An OPG, the panoramic X-ray that shows all the teeth and both jaws, is the usual starting point. It shows how the wisdom tooth sits and whether a 3D scan is needed to see the nerve.',
        ],
        bullets: [
          'Simple wisdom tooth extraction, AED 500 to 1,500: the tooth is fully through the gum and is loosened and lifted out under local anaesthetic.',
          'Surgical removal, partly erupted or under the gum, AED 1,200 to 3,000: a small cut in the gum, sometimes a little bone removed, then stitches.',
          'Surgical removal, impacted in bone, AED 2,000 to 4,500: the tooth is often taken out in pieces, and a CBCT scan and an oral surgeon are more likely.',
          'IV sedation, AED 1,000 to 3,000 per session: useful if several teeth come out together or you are very anxious.',
        ],
        after: [
          'Not every wisdom tooth needs to come out. Removal is usually advised for repeated infection of the gum over the tooth (pericoronitis), decay that cannot be fixed, damage to the tooth in front, or a cyst. A wisdom tooth that is fully through, healthy and easy to clean can often stay.',
        ],
      },
    ],
    choose: {
      title: 'How to choose an oral surgeon for wisdom teeth in Dubai',
      paragraphs: [
        'Search the name in the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register for Healthcare City clinics, to see whether the person removing your tooth is a specialist in oral surgery or oral and maxillofacial surgery, or a general dentist.',
        'A general dentist with surgical experience removes most erupted and partly erupted wisdom teeth. For a tooth deep in bone, a root close to the nerve on the scan, or removal under general anaesthetic, ask for an oral and maxillofacial surgeon.',
      ],
      questions: [
        'Is this a simple or a surgical extraction, and why?',
        'How close is the root to the nerve, and what is the risk of numbness?',
        'Will you remove one side at a time or all at once?',
        'Which sedation options do you offer, and where are they given?',
        'Who do I contact if the pain gets worse after day three?',
      ],
      redFlags: [
        'No scan for a tooth that sits close to the nerve on the X-ray',
        'No written aftercare instructions',
      ],
    },
    areas: [
      { slug: 'mirdif', note: 'Villa clinics with parking at the door; ask whether an oral surgeon operates on site and on which days.' },
      { slug: 'al-warqa', note: 'Community clinics can examine and X-ray the tooth; teeth impacted in bone may be referred to an oral surgeon.' },
      { slug: 'healthcare-city', note: 'Specialist and hospital-based centres in the free zone for deeply impacted teeth or general anaesthetic.' },
      { slug: 'oud-metha', note: 'Clinics beside Healthcare City and the Green Line, central for referrals and review visits.' },
      { slug: 'bur-dubai', note: 'Clinics in the older part of the city near the Green Line; book surgery before a day off.' },
      { slug: 'al-barsha', note: 'Medical centres near the metro for residents of the inland communities.' },
    ],
    faqs: [
      { q: 'How much is wisdom tooth extraction in Dubai?', a: 'Indicative private-clinic prices are AED 500 to 1,500 for a simple extraction, AED 1,200 to 3,000 for surgical removal of a partly erupted tooth and AED 2,000 to 4,500 for a tooth impacted in bone. IV sedation adds AED 1,000 to 3,000.' },
      { q: 'How much is surgical wisdom tooth removal in Dubai?', a: 'Usually AED 1,200 to 3,000 per tooth if it is partly through or under the gum, and AED 2,000 to 4,500 if it is impacted in bone. A CBCT scan (AED 300 to 1,000) may be added if the root is near the nerve.' },
      { q: 'Should I see an oral surgeon in Dubai for an impacted wisdom tooth?', a: 'Not always. General dentists remove many partly erupted wisdom teeth. For deeply impacted teeth or roots close to the nerve, an oral and maxillofacial surgeon is often recommended. You can check the licence category in the DHA Sheryan directory.' },
      { q: 'Can I have wisdom teeth removed under sedation in Dubai?', a: 'Yes. IV sedation (AED 1,000 to 3,000) is offered in facilities licensed for it, and general anaesthetic in hospitals or day-surgery units. Ask who gives the sedation and where.' },
      { q: 'Does insurance in Dubai cover wisdom tooth removal?', a: 'It depends on your plan. Employer plans with a dental benefit often cover medically necessary removal with pre-approval. The basic plan generally covers only emergency care.' },
      { q: 'How many days off work do I need?', a: 'Expect one to three days off after surgical removal. Swelling usually peaks around day two or three. A simple extraction often needs no more than the rest of the day.' },
      { q: 'Do all wisdom teeth need to come out?', a: 'No. A wisdom tooth that is fully through, healthy and easy to clean can often stay. Removal is usually advised for repeated infection, decay that cannot be fixed, or damage to the neighbouring tooth.' },
      { q: 'Where can I get wisdom tooth removal near me in Dubai?', a: 'Use the "Near me" button at the top of this page, or open the area pages below. Choose a clinic close to home: you may want to go straight home afterwards, and someone should take you if you have sedation.' },
    ],
    sources: [DHA, DHCC, { label: 'NHS: Wisdom tooth removal', url: 'https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/' }],
  },

  // ----------------------------------------------------------------- crowns
  {
    service: 'dental-crowns', emirate: 'dubai',
    metaTitle: 'Dental Crowns in Dubai: Zirconia & E.max Prices (AED)',
    metaDescription: 'Dental crowns in Dubai cost about AED 1,200–4,500 each. Zirconia, E.max and PFM prices, same-day crowns, crowns after a root canal and insurance.',
    h1: 'Dental Crowns in Dubai: prices, clinics and how to choose',
    heading: 'Dental Crowns',
    answer:
      'A dental crown in Dubai usually costs AED 1,200 to 2,500 for porcelain fused to metal, AED 1,500 to 3,500 for zirconia and AED 1,800 to 4,500 for E.max at private clinics. It takes one visit with same-day milling, or two visits 1 to 2 weeks apart with a lab-made crown.',
    localNote: [
      'Some Dubai clinics mill crowns on site and fit them the same day, while others send the work to a dental lab, which means a temporary crown for one to two weeks. Same-day crowns suit people short on time; a lab-made crown may suit a front tooth where shade matching is harder.',
      'If the crown follows a root canal, ask for both to be priced together and whether the same dentist will do both. Ask what the guarantee covers if the crown chips or comes loose.',
    ],
    costTitle: 'How much do dental crowns cost in Dubai?',
    costTable: {
      caption: 'Dental crown prices in Dubai by material (indicative, private clinics)',
      rows: [
        { item: 'Porcelain fused to metal (PFM)', from: 1200, to: 2500, unit: 'per crown' },
        { item: 'Full zirconia', from: 1500, to: 3500, unit: 'per crown', note: 'Strong; often used on back teeth' },
        { item: 'E.max (lithium disilicate) or layered zirconia', from: 1800, to: 4500, unit: 'per crown', note: 'Often chosen for front teeth' },
        { item: 'Same-day milled crown (CAD/CAM)', from: 1800, to: 4000, unit: 'per crown' },
        { item: 'Core build-up or post before the crown', from: 300, to: 1200, unit: 'per tooth' },
      ],
    },
    costNote: 'Material and whether the crown is milled on site or made by a lab drive the price. Clinics in Karama, Bur Dubai and Deira often quote lower than central and coastal areas; compare the same material and ask whether the build-up is included.',
    quote: {
      title: 'What a Dubai crown quote should include',
      intro: 'Ask for a quote per tooth that names:',
      include: [
        'The crown material, and whether the clinic or a lab makes it',
        'Any core build-up or post',
        'The temporary crown between visits',
        'The X-ray and the scan or impression',
        'A remake if the shade or fit is wrong',
        'The guarantee if the crown chips or comes off',
      ],
      redFlagsTitle: 'Red flags',
      redFlags: [
        'A price with no material named',
        'A crown proposed for a tooth that a filling or onlay could fix, with no explanation',
        'No temporary crown between visits',
      ],
    },
    regulationTitle: 'Who can fit dental crowns in Dubai?',
    regulation: [
      DUBAI_LICENSING,
      'Prosthodontics is the specialist licence category for crowns, bridges and replacing teeth. General dentists place most crowns; for complex cases involving many teeth, ask whether a prosthodontist will plan the treatment.',
    ],
    insurance: [
      'Health insurance is mandatory in Dubai, but the basic plan generally excludes crowns. Employer plans with a dental benefit often include crowns as restorative care, sometimes at a lower rate than fillings or root canals, and usually with pre-approval.',
      'Crowns placed for appearance alone are treated as cosmetic and are generally not covered. Ask the clinic to send the X-ray and the reason for the crown to your insurer before treatment.',
    ],
    sections: [
      {
        id: 'materials',
        eyebrow: 'Materials',
        title: 'Zirconia, E.max or PFM: crown prices in Dubai',
        bullets: [
          'Porcelain fused to metal (PFM), AED 1,200 to 2,500: a metal core under porcelain. Strong and lower cost, but a dark line can show at the gum as it recedes.',
          'Full zirconia, AED 1,500 to 3,500: very strong, good for molars and people who grind.',
          'E.max or layered zirconia, AED 1,800 to 4,500: more translucent, often chosen for front teeth where shade matters most.',
          'Same-day milled crown, AED 1,800 to 4,000: scanned, designed and milled in the clinic with a CAD/CAM system such as CEREC, and fitted in one visit of a few hours.',
          'Core build-up or post, AED 300 to 1,200: needed when too little tooth is left to hold a crown, often after a root canal.',
        ],
        after: [
          'On a root-treated molar the crown is usually advised within a few weeks, because the tooth can crack without it. Ask for the root canal and crown to be quoted together.',
        ],
      },
    ],
    choose: {
      title: 'How to choose a dentist for crowns in Dubai',
      paragraphs: [
        'Most crowns are placed by general dentists. Prosthodontists specialise in crowns, bridges and replacing teeth, and are worth seeing for several crowns at once, worn-down teeth or bite problems. Check the licence category in the DHA Sheryan medical directory, or the Dubai Healthcare City Authority register for Healthcare City clinics.',
        'For a front tooth, ask whether the shade will be taken in daylight or by the lab technician in person, which helps the crown match its neighbours.',
      ],
      questions: [
        'Why does this tooth need a crown rather than a filling or an onlay?',
        'Which material do you recommend for this tooth, and why?',
        'Is the crown made on site or at a lab, and where is the lab?',
        'Is the build-up included in the price?',
        'What does the guarantee cover?',
      ],
    },
    areas: [
      { slug: 'motor-city', note: 'Community clinics; ask whether "full porcelain" means zirconia or E.max and whether an outside lab makes the crown.' },
      { slug: 'bur-dubai', note: 'Established clinics near the Green Line; ask for the crown material and any build-up in one written quote.' },
      { slug: 'downtown-dubai', note: 'Clinics close to offices and the Red Line, some with same-day milling.' },
      { slug: 'business-bay', note: 'Office-friendly hours for the one or two visits a crown needs.' },
      { slug: 'healthcare-city', note: 'Specialist centres in the free zone, including prosthodontists for complex cases.' },
      { slug: 'dubai-silicon-oasis', note: 'Community clinics for residents on the eastern side of the city.' },
    ],
    faqs: [
      { q: 'How much is a dental crown in Dubai?', a: 'Indicative private-clinic prices per crown are AED 1,200 to 2,500 for porcelain fused to metal, AED 1,500 to 3,500 for zirconia, AED 1,800 to 4,500 for E.max and AED 1,800 to 4,000 for a same-day milled crown.' },
      { q: 'How much is a zirconia crown in Dubai?', a: 'Usually AED 1,500 to 3,500 for full zirconia, and up to about AED 4,500 for layered zirconia on a front tooth. A core build-up adds AED 300 to 1,200 if needed.' },
      { q: 'How much is an E.max crown in Dubai?', a: 'Usually AED 1,800 to 4,500 at private clinics. E.max is often chosen for front teeth because it lets light through like natural enamel.' },
      { q: 'Which is better, zirconia or E.max?', a: 'Zirconia is stronger and often used on back teeth and for people who grind. E.max is more translucent and often chosen for front teeth. Your dentist should explain the choice for each tooth.' },
      { q: 'Can I get a same-day crown in Dubai?', a: 'Some clinics mill crowns on site and fit them in one visit of a few hours, usually for AED 1,800 to 4,000. Ask when booking whether the clinic has this option and whether it suits your tooth.' },
      { q: 'Is a crown after root canal included in the Dubai price?', a: 'Usually not. Root canal quotes in Dubai normally exclude the crown, which costs AED 1,200 to 4,500. Ask for both, and any build-up, in one written quote.' },
      { q: 'Does insurance in Dubai cover crowns?', a: 'Employer plans with a dental benefit often cover crowns needed to restore a damaged tooth, with pre-approval and a co-payment. The basic plan generally does not. Crowns for appearance alone are rarely covered.' },
      { q: 'How long does a dental crown last?', a: 'Often many years with good care, but it depends on the material, your bite and how well the tooth underneath is looked after. Grinding, decay at the edge and gum disease shorten it, so keep up check-ups.' },
    ],
    sources: [DHA, DHCC, { label: 'American Dental Association (MouthHealthy): Crowns', url: 'https://www.mouthhealthy.org/all-topics-a-z/crowns' }],
  },
];


export const serviceEmirates: ServiceEmirateContent[] = [
  ...dubaiGuides,

  // ---------------------------------------------------------------- implants
  {
    service: 'dental-implants', emirate: 'abu-dhabi',
    localNote: [
      'In Abu Dhabi, implants are commonly carried out by oral surgeons, periodontists or prosthodontists working in private clinics and hospital dental departments. Larger centres on the island and in Khalifa City often handle both the surgical and crown stages in one place.',
      'If your plan includes a dental benefit, implants are usually excluded or limited, so clinics in Abu Dhabi will often ask your insurer for a decision before treatment. Get that answer in writing.',
    ],
    faqs: [
      { q: 'Does Thiqa cover dental implants?', a: 'Coverage under Thiqa follows the programme\'s rules and can change. Ask a participating clinic to confirm what is covered for your case before you start.' },
      { q: 'Are implants available in Al Ain?', a: 'Yes. Al Ain has clinics offering implant treatment, so residents rarely need to travel to the capital for it.' },
    ],
  },
  {
    service: 'dental-implants', emirate: 'sharjah',
    localNote: [
      'Sharjah clinics often quote lower implant prices than central Dubai. When comparing, check that each quote names the implant brand, includes the abutment and crown, and says whether a scan and bone graft are extra.',
      'Many Sharjah residents commute, so evening surgery slots are popular. Placing an implant late in the day means the first sore evening is at home, which many people prefer.',
    ],
    faqs: [
      { q: 'Why are implant quotes in Sharjah sometimes much lower?', a: 'Lower overheads explain part of it. The rest is usually what is included: brand, crown material and grafting. Compare like for like.' },
      { q: 'Can a university dental hospital in Sharjah place implants?', a: 'Teaching hospitals may offer implant treatment under supervision. Appointments take longer, but it can be an option for some patients.' },
    ],
  },
  {
    service: 'dental-implants', emirate: 'ajman',
    localNote: [
      'Ajman has private clinics offering implants and university facilities with dental specialists. Because the emirate is compact, getting to repeat appointments during healing is usually easy.',
      'If you are weighing a clinic in Ajman against one in Sharjah, ask both which specialist places the implant and who fits the crown; it is sometimes two different people.',
    ],
    faqs: [
      { q: 'How many visits do implants need in Ajman?', a: 'Expect around four to six visits over several months: consultation and scan, placement, a check during healing, and fitting the final crown.' },
      { q: 'Is bone grafting available locally?', a: 'Many implant providers in Ajman can perform simple grafts. Complex grafting may be referred to an oral surgeon.' },
    ],
  },
  {
    service: 'dental-implants', emirate: 'ras-al-khaimah',
    localNote: [
      'An implant in Ras Al Khaimah means four to six visits spread over several months, from the first scan to the final crown. If you live north of RAK City, how easy the clinic is to reach on a weekday afternoon matters as much as the price.',
      'Find out if the clinic has its own 3D (CBCT) scanner. If it does not, you will need a separate trip to an imaging centre before the plan can be finalised.',
    ],
    faqs: [
      { q: 'Do I need to go to Dubai for implants?', a: 'Usually not. Implants are offered locally in Ras Al Khaimah; your dentist will refer you on only if your case needs specialist surgery that is not available.' },
      { q: 'How long until I get the final tooth?', a: 'Typically 3 to 6 months after placement, depending on bone quality and whether grafting was needed.' },
    ],
  },
  {
    service: 'dental-implants', emirate: 'fujairah',
    localNote: [
      'In Fujairah, implant treatment is centred on clinics in Fujairah City. If you live in Dibba or further along the coast, ask the clinic to combine steps where safe, such as scan and consultation on the same day, to limit driving.',
      'The final crown is usually made by a dental lab. A lab in another emirate can add days to the wait, so check where the clinic sends its work.',
    ],
    faqs: [
      { q: 'Can I get same-day teeth with implants in Fujairah?', a: 'Immediate temporary teeth depend on bone quality and the clinic\'s experience. Ask if your case is suitable after the 3D scan.' },
      { q: 'What if I have a problem with my implant while away?', a: 'Keep a record of the implant brand and size from your clinic. Any dentist familiar with that system can then help.' },
    ],
  },
  {
    service: 'dental-implants', emirate: 'umm-al-quwain',
    localNote: [
      'Local options for implants in Umm Al Quwain are limited, so many residents compare clinics in Ajman and Sharjah, which are a short drive away. Choosing one place for the whole course is more important than shaving a little off the price.',
      'Ask any clinic you are considering to explain who handles aftercare, since implant maintenance continues for years after the crown is fitted.',
    ],
    faqs: [
      { q: 'Are implants offered in Umm Al Quwain itself?', a: 'Some local clinics may offer implants or work with visiting specialists. Many residents also consider clinics in neighbouring Ajman and Sharjah.' },
      { q: 'Should I choose the nearest clinic for implants?', a: 'Distance matters because of follow-up visits, but experience and a clear, itemised plan matter more.' },
    ],
  },

  // --------------------------------------------------------------- invisalign
  {
    service: 'invisalign', emirate: 'abu-dhabi',
    localNote: [
      'Aligner check-ins in Abu Dhabi are usually every six to ten weeks for a year or more. For mainland residents, a clinic on the same side of the bridges as home or work avoids crossing at rush hour for each visit.',
      'Adult orthodontics is rarely covered by insurance in Abu Dhabi. If you have a plan with an orthodontic benefit, it is often limited to children, so check your policy before assuming any cover.',
    ],
    faqs: [
      { q: 'Can I get aligners in Al Ain?', a: 'Yes. Orthodontists and general dentists in Al Ain provide aligner treatment, so residents do not need to travel to the capital for it.' },
      { q: 'How often will I need to visit?', a: 'Usually every 6 to 10 weeks, with extra visits if refinement trays are needed.' },
    ],
  },
  {
    service: 'invisalign', emirate: 'sharjah',
    localNote: [
      'Aligner treatment in Sharjah is often priced below Dubai for similar cases. Check that the quote includes refinements and the retainers you will need afterwards, because these are the costs that most often surprise patients.',
      'Evening review appointments are popular with commuters; booking your next review as you leave each visit helps keep treatment on schedule.',
    ],
    faqs: [
      { q: 'Is cheaper aligner treatment in Sharjah lower quality?', a: 'Not necessarily. Compare the brand, the number of trays, refinements and who plans the case.' },
      { q: 'What if a tray cracks between visits?', a: 'Call the clinic. Usually you move to the next tray or wear the previous one until a replacement arrives.' },
    ],
  },
  {
    service: 'invisalign', emirate: 'ajman',
    localNote: [
      'Ajman is small enough that most residents are within a short drive of a clinic, which makes the regular aligner reviews easy to fit around work or school.',
      'If your bite is complex, find out who plans the tray sequence. When no orthodontist is involved, a second opinion before you start costs far less than correcting a poor result.',
    ],
    faqs: [
      { q: 'Can a general dentist in Ajman provide Invisalign?', a: 'Yes, for suitable cases. For complex bite problems a specialist orthodontist is often recommended.' },
      { q: 'How long does aligner treatment usually take?', a: 'Most adult cases take 6 to 18 months, depending on how much movement is needed and how consistently trays are worn.' },
    ],
  },
  {
    service: 'invisalign', emirate: 'ras-al-khaimah',
    localNote: [
      'Aligners need fewer chairside adjustments than braces, which helps if you live outside RAK City and would otherwise drive in every few weeks.',
      'Ask about remote check-ins using photos, which some clinics use to reduce the number of in-person visits.',
    ],
    faqs: [
      { q: 'Can I get my aligner trays posted to me?', a: 'Some clinics hand out several sets at once or arrange collection. In-person checks are still needed to confirm progress.' },
      { q: 'Are retainers included in RAK aligner quotes?', a: 'It varies. Ask for retainers to be listed in the quote.' },
    ],
  },
  {
    service: 'invisalign', emirate: 'fujairah',
    localNote: [
      'For people in Dibba, Kalba or Masafi, the main advantage of aligners over braces is fewer trips into Fujairah City for adjustments.',
      'Make sure you know what to do if a tray is lost, and keep your previous set as a backup until the clinic advises otherwise.',
    ],
    faqs: [
      { q: 'Are aligners or braces better if I live far from the clinic?', a: 'Aligners generally need fewer chairside visits, but braces do not depend on you wearing trays. Discuss both with your dentist.' },
      { q: 'How many hours a day must I wear them?', a: 'Align advises 20 to 22 hours a day, removing them only to eat, drink anything other than water, and clean.' },
    ],
  },
  {
    service: 'invisalign', emirate: 'umm-al-quwain',
    localNote: [
      'If aligner options in Umm Al Quwain do not suit you, clinics in Ajman and Sharjah are a short drive away. Because aligner reviews are spaced weeks apart, a slightly longer drive is usually manageable.',
      'Whichever clinic you choose, ask for the total price including refinements and retainers.',
    ],
    faqs: [
      { q: 'Can I start aligners in UAQ and continue elsewhere?', a: 'Switching clinics mid-treatment is complicated because the plan belongs to the treating clinic. Choose a clinic you can stay with.' },
      { q: 'Do I need X-rays before aligners?', a: 'Yes, usually. X-rays check roots, bone and existing dental work before teeth are moved.' },
    ],
  },

  // ------------------------------------------------------------------ braces
  {
    service: 'braces', emirate: 'abu-dhabi',
    localNote: [
      'In Abu Dhabi, braces are provided in private clinics and hospital dental departments. Some insurance plans include an orthodontic benefit for children, so check before your child\'s assessment.',
      'Families in the mainland suburbs often choose clinics in Khalifa City or MBZ to avoid bridge traffic for monthly adjustments.',
    ],
    faqs: [
      { q: 'Will my insurance pay for my child\'s braces?', a: 'Some plans include orthodontic cover for children, usually with a cap and age limits. Ask your insurer before treatment starts.' },
      { q: 'At what age should my child see an orthodontist?', a: 'An early check around age 7 helps spot problems; full treatment typically starts between 10 and 14.' },
    ],
  },
  {
    service: 'braces', emirate: 'sharjah',
    localNote: [
      'Sharjah has many clinics offering braces at competitive prices. Make sure the quote includes the retainers at the end, which are essential to keep the result.',
      'Because adjustments are frequent, a clinic close to school or home makes the most sense for children.',
    ],
    faqs: [
      { q: 'How much do braces cost in Sharjah?', a: 'Prices vary with the type of brace and complexity. Ask for an itemised quote that includes retainers.' },
      { q: 'Can adults get braces in Sharjah?', a: 'Yes, adults of any age can have braces if their gums are healthy.' },
    ],
  },
  {
    service: 'braces', emirate: 'ajman',
    localNote: [
      'Families in Ajman can choose between private clinics and university dental teaching clinics for braces. Short drives make the monthly adjustments easy to keep up.',
      'If you are comparing with Sharjah, check whether the same orthodontist will see you at every visit.',
    ],
    faqs: [
      { q: 'Do teaching clinics in Ajman offer braces?', a: 'Some university dental clinics offer orthodontic treatment under supervision. Appointments may be longer.' },
      { q: 'How long will my child need braces?', a: 'Usually 12 to 24 months, followed by retainers.' },
    ],
  },
  {
    service: 'braces', emirate: 'ras-al-khaimah',
    localNote: [
      'Braces need an adjustment visit every four to eight weeks for one to two years. For families outside RAK City, the route to the clinic is part of the decision.',
      'Ask what happens if a wire breaks between visits and whether the clinic can see you quickly.',
    ],
    faqs: [
      { q: 'Is there an orthodontist in Ras Al Khaimah?', a: 'Yes. Orthodontic care in Ras Al Khaimah is provided by specialist orthodontists and by general dentists with orthodontic training.' },
      { q: 'Are retainers included?', a: 'It varies by clinic, so ask for retainers to be listed in the quote.' },
    ],
  },
  {
    service: 'braces', emirate: 'fujairah',
    localNote: [
      'Braces mean an adjustment every few weeks, and most orthodontic care in Fujairah is in Fujairah City. Families in outlying towns can ask about aligners or brace systems with longer gaps between visits.',
      'Ask the orthodontist how often they need to see you; some systems allow longer gaps between visits.',
    ],
    faqs: [
      { q: 'Can I have fewer adjustment visits?', a: 'Some brace systems allow longer intervals. Your orthodontist will advise based on your case.' },
      { q: 'What should I do in an emergency with braces?', a: 'Cover sharp wires with orthodontic wax and call your clinic. Most problems can wait until the next working day.' },
    ],
  },
  {
    service: 'braces', emirate: 'umm-al-quwain',
    localNote: [
      'For braces, many Umm Al Quwain families look at orthodontists in Ajman and Sharjah. Because adjustment visits continue for a year or more, a predictable route and parking matter.',
      'Ask any clinic about after-school appointment availability before you commit.',
    ],
    faqs: [
      { q: 'Should I choose a specialist orthodontist?', a: 'For children and complex bites, a specialist is a sensible choice. Simple adult cases are often handled well by experienced general dentists.' },
      { q: 'How much school will my child miss?', a: 'Adjustment visits are usually short; booking after-school slots keeps missed school to a minimum.' },
    ],
  },

  // ----------------------------------------------------------------- veneers
  {
    service: 'veneers', emirate: 'abu-dhabi',
    localNote: [
      'Veneers are cosmetic, so in Abu Dhabi, as elsewhere in the UAE, expect to pay the full cost yourself, including Thiqa holders. Get the price per tooth in writing and confirm the material.',
      'If you are unsure about removing enamel, ask the dentist if your teeth suit a minimal-preparation or composite option instead.',
    ],
    faqs: [
      { q: 'Are veneers covered by insurance in Abu Dhabi?', a: 'Veneers are considered cosmetic and are generally not covered.' },
      { q: 'How do I choose a cosmetic dentist?', a: 'Look at their own case photos, ask about mock-ups, and choose someone who explains alternatives honestly.' },
    ],
  },
  {
    service: 'veneers', emirate: 'sharjah',
    localNote: [
      'Veneers in Sharjah are often priced lower than in Dubai. When comparing, confirm whether the price is for porcelain or composite and which lab makes the porcelain.',
      'Because porcelain veneers need two or three visits, a clinic near home avoids rushing between work and appointments.',
    ],
    faqs: [
      { q: 'Are composite veneers a good option?', a: 'They cost less and can be done in one visit, but they stain and chip more easily than porcelain and need more upkeep.' },
      { q: 'How many veneers do I need?', a: 'Often 6 to 10 on the upper teeth, depending on how wide your smile is. Ask why each tooth is being included.' },
    ],
  },
  {
    service: 'veneers', emirate: 'ajman',
    localNote: [
      'Before committing to veneers in Ajman, ask if whitening or a short course of aligners would get you most of the way. Treating fewer teeth costs less and keeps more enamel.',
      'Make sure you approve a mock-up before preparation; it is the best way to judge the final shape.',
    ],
    faqs: [
      { q: 'Can I whiten my teeth after veneers?', a: 'Whitening does not change the colour of veneers, so whiten first and match the veneers to your new shade.' },
      { q: 'Do veneers need special care?', a: 'Brush and floss as normal, avoid biting very hard objects, and wear a night guard if you grind.' },
    ],
  },
  {
    service: 'veneers', emirate: 'ras-al-khaimah',
    localNote: [
      'Cosmetic dentists in Ras Al Khaimah offer veneers, mostly in the city centre and Al Nakheel. Ask where the lab work is done, as this affects how long you wear temporaries.',
      'Check the guarantee: what happens if a veneer chips in the first year?',
    ],
    faqs: [
      { q: 'How long do temporaries last?', a: 'They are meant for one to three weeks while the lab makes the final veneers. Avoid hard and sticky foods while you wear them.' },
      { q: 'What if I do not like the result?', a: 'This is why a mock-up matters. Discuss shape and shade fully before bonding.' },
    ],
  },
  {
    service: 'veneers', emirate: 'fujairah',
    localNote: [
      'Porcelain veneers take two or three visits. If you are coming into Fujairah City from along the coast, ask the clinic to book them close together.',
      'Choose a natural shade that you will be happy with in daylight, not just under clinic lights.',
    ],
    faqs: [
      { q: 'How many visits do porcelain veneers need?', a: 'Usually two or three: consultation and mock-up, preparation, then bonding.' },
      { q: 'Can a veneer be repaired if it chips?', a: 'Small chips can sometimes be repaired with composite; larger damage means replacing the veneer.' },
    ],
  },
  {
    service: 'veneers', emirate: 'umm-al-quwain',
    localNote: [
      'For veneers, residents of Umm Al Quwain often compare cosmetic dentists in Ajman and Sharjah as well as local options.',
      'Whichever you choose, ask for a written plan listing each tooth, the material and the total cost.',
    ],
    faqs: [
      { q: 'Should I travel for cosmetic dentistry?', a: 'For a permanent change like veneers, a short drive to a dentist whose work you have seen and trust usually makes sense.' },
      { q: 'Are veneers suitable if I grind my teeth?', a: 'They can be, with a night guard. Heavy grinding increases the risk of chips.' },
    ],
  },

  // -------------------------------------------------------------- whitening
  {
    service: 'teeth-whitening', emirate: 'abu-dhabi',
    localNote: [
      'Whitening itself is cosmetic and not covered by insurance in Abu Dhabi. The check-up and cleaning you should have first may be, if your plan includes a dental benefit.',
      'If you have crowns or veneers on front teeth, ask how they will match after whitening.',
    ],
    faqs: [
      { q: 'Does insurance cover whitening in Abu Dhabi?', a: 'No, whitening is cosmetic. A preventive check-up and cleaning beforehand may be covered under some dental benefits.' },
      { q: 'Will whitening work on my fillings?', a: 'No, fillings, crowns and veneers do not change colour.' },
    ],
  },
  {
    service: 'teeth-whitening', emirate: 'sharjah',
    localNote: [
      'Sharjah clinics offer both in-clinic and take-home whitening, often at lower prices than central Dubai. Take-home trays are a good fit if evening appointments are hard to get.',
      'Choose custom-made trays over one-size kits: a close fit keeps the gel off your gums.',
    ],
    faqs: [
      { q: 'Is take-home whitening as effective?', a: 'Over 1 to 2 weeks it can reach similar results, with less sensitivity for some people.' },
      { q: 'How soon can I drink coffee?', a: 'It is best to avoid strongly coloured food and drinks for 48 hours after whitening.' },
    ],
  },
  {
    service: 'teeth-whitening', emirate: 'ajman',
    localNote: [
      'Book a scale and polish before whitening in Ajman. Removing surface stain first helps the gel work evenly and shows what colour your teeth really are.',
      'If you have sensitive teeth, ask about a lower-strength gel over a longer period.',
    ],
    faqs: [
      { q: 'Will whitening make my teeth sensitive?', a: 'Temporary sensitivity is common and usually settles within a few days.' },
      { q: 'How white can my teeth get?', a: 'Results vary. Your dentist will record your starting shade and set realistic expectations.' },
    ],
  },
  {
    service: 'teeth-whitening', emirate: 'ras-al-khaimah',
    localNote: [
      'Clinics in Ras Al Khaimah offer professional whitening. Take-home trays are convenient if you live outside the centre, with a follow-up visit to check the result.',
      'Keep your trays: they can be reused for occasional top-ups.',
    ],
    faqs: [
      { q: 'Can I reuse my whitening trays?', a: 'Yes, custom trays can be reused with top-up gel as advised by your dentist.' },
      { q: 'Is whitening safe for everyone?', a: 'It is not recommended during pregnancy or breastfeeding, or with untreated decay.' },
    ],
  },
  {
    service: 'teeth-whitening', emirate: 'fujairah',
    localNote: [
      'If you live along the coast, ask a Fujairah City clinic to do the check-up, cleaning and whitening on one day to save a second trip.',
      'Ask the clinic about top-up gel so you can maintain the result at home.',
    ],
    faqs: [
      { q: 'Can I whiten and clean on the same day?', a: 'Often yes; cleaning first helps the whitening gel work evenly.' },
      { q: 'How long does the result last?', a: 'Typically 6 months to 2 years, depending on diet and habits.' },
    ],
  },
  {
    service: 'teeth-whitening', emirate: 'umm-al-quwain',
    localNote: [
      'Local clinics in Umm Al Quwain can provide whitening, and take-home trays reduce the number of visits needed. Clinics in Ajman and Sharjah are an alternative if you want an in-clinic session.',
      'Whichever you choose, have a check-up first.',
    ],
    faqs: [
      { q: 'Do I need a check-up before whitening?', a: 'Yes. Decay, gum problems and exposed roots should be treated first.' },
      { q: 'Are shop-bought kits a good alternative?', a: 'They are weaker and less controlled. Professional whitening is more predictable.' },
    ],
  },

  // ----------------------------------------------------------- root canal
  {
    service: 'root-canal', emirate: 'abu-dhabi',
    localNote: [
      'In Abu Dhabi, clinics usually ask your insurer to approve a root canal and crown before starting, which can take a day or two. If you are in severe pain, say so: the clinic can relieve it while approval is pending.',
      'Expect a temporary filling to protect the tooth while the crown is approved and made.',
    ],
    faqs: [
      { q: 'Does insurance in Abu Dhabi cover root canals?', a: 'Plans with a dental benefit often do, with a co-payment. Basic plans may only cover emergency pain relief.' },
      { q: 'What if I am in pain while waiting for approval?', a: 'Tell the clinic. Emergency relief can usually be given straight away.' },
    ],
  },
  {
    service: 'root-canal', emirate: 'sharjah',
    localNote: [
      'In Sharjah, root canals are offered by many private clinics and by the university dental hospital. Compare prices for the specific tooth, because molars cost significantly more than front teeth.',
      'The crown is often quoted separately, so check before comparing prices.',
    ],
    faqs: [
      { q: 'Is a root canal cheaper in Sharjah?', a: 'Often, yes, for the same tooth. Check whether the crown and X-rays are included.' },
      { q: 'How soon do I need a crown after a root canal?', a: 'Ideally within a few weeks for back teeth, to protect them from cracking.' },
    ],
  },
  {
    service: 'root-canal', emirate: 'ajman',
    localNote: [
      'If the tooth has had a root canal before, the work is more complex. Ask an Ajman clinic if the dentist does retreatments personally or refers them to an endodontist.',
      'Being able to reach the clinic quickly matters if the tooth flares up between visits.',
    ],
    faqs: [
      { q: 'Can a failed root canal be redone?', a: 'Often, yes. Retreatment is more complex and is frequently done by an endodontist.' },
      { q: 'Will I need antibiotics?', a: 'Not usually, unless there is spreading swelling or you are unwell. Cleaning the tooth is the main treatment.' },
    ],
  },
  {
    service: 'root-canal', emirate: 'ras-al-khaimah',
    localNote: [
      'Root canals are carried out by dentists across Ras Al Khaimah. For complex molars, ask if a specialist is available locally or whether you will be referred.',
      'Plan your crown appointment soon after, especially for back teeth.',
    ],
    faqs: [
      { q: 'How long does a root canal take?', a: 'About 60 to 90 minutes per visit; some teeth need two visits.' },
      { q: 'Is it painful afterwards?', a: 'Tenderness for a few days is normal and usually eased with over-the-counter painkillers.' },
    ],
  },
  {
    service: 'root-canal', emirate: 'fujairah',
    localNote: [
      'A root canal and the crown that follows can take three or four visits. If you travel into Fujairah City, ask the clinic to plan them to keep trips to a minimum.',
      'Severe swelling should be seen the same day; do not wait for a routine appointment.',
    ],
    faqs: [
      { q: 'Can the root canal and crown be done together?', a: 'Sometimes the crown preparation is done at the final root canal visit; it depends on the tooth.' },
      { q: 'What if swelling gets worse?', a: 'Contact the clinic urgently. Swelling spreading to the eye or neck needs a hospital emergency department.' },
    ],
  },
  {
    service: 'root-canal', emirate: 'umm-al-quwain',
    localNote: [
      'Local clinics in Umm Al Quwain can often provide root canals for straightforward teeth. For complex molars or retreatments, a specialist in Ajman or Sharjah may be recommended.',
      'Ask for an X-ray after treatment to confirm the canals are well filled.',
    ],
    faqs: [
      { q: 'Should I travel for a root canal?', a: 'For simple teeth, a local dentist is fine. For complex cases, a nearby specialist can be the better choice.' },
      { q: 'Is extraction cheaper than a root canal?', a: 'Upfront, yes, but replacing the tooth later usually costs more.' },
    ],
  },

  // ----------------------------------------------------------- emergency
  {
    service: 'emergency-dentist', emirate: 'abu-dhabi',
    localNote: [
      'In Abu Dhabi and Al Ain, private clinics and hospital dental departments see urgent cases. Phone ahead, describe the problem and check if they bill your insurer directly for emergency care.',
      'Serious trauma or swelling affecting breathing or swallowing needs a hospital emergency department; call 998 for an ambulance.',
    ],
    faqs: [
      { q: 'Do hospitals in Abu Dhabi treat dental emergencies?', a: 'Hospital emergency departments manage serious infections and trauma. For toothache, a dental clinic is usually quicker.' },
      { q: 'Does Thiqa cover emergency dental care?', a: 'Thiqa covers care at participating providers under its rules; confirm with the clinic.' },
    ],
  },
  {
    service: 'emergency-dentist', emirate: 'sharjah',
    localNote: [
      'Many Sharjah clinics open into the evening, which helps for urgent problems after work. Call before travelling, especially at night, to confirm a dentist is on duty.',
      'If you work in Dubai, choose an emergency clinic near home; evening traffic can make crossing back slow.',
    ],
    faqs: [
      { q: 'What counts as a dental emergency?', a: 'Severe pain, facial swelling, a knocked-out adult tooth, a broken tooth with pain, or bleeding that will not stop.' },
      { q: 'Can I wait until morning?', a: 'Pain can often be managed overnight with painkillers. Spreading swelling or breathing difficulty cannot wait; go to a hospital.' },
    ],
  },
  {
    service: 'emergency-dentist', emirate: 'ajman',
    localNote: [
      'In Ajman, short distances help in an emergency: most clinics are a quick drive away. Phone first to check they can see you straight away.',
      'For a knocked-out tooth, speed matters; keep it in milk and go immediately.',
    ],
    faqs: [
      { q: 'What should I bring to an emergency appointment?', a: 'Your Emirates ID, insurance card, a list of medicines and, for a knocked-out tooth, the tooth itself in milk.' },
      { q: 'Will they fix the tooth on the same day?', a: 'The first priority is pain relief and stopping infection. Definitive treatment may be booked separately.' },
    ],
  },
  {
    service: 'emergency-dentist', emirate: 'ras-al-khaimah',
    localNote: [
      'Urgent dental care in Ras Al Khaimah is available at private clinics and hospital dental departments. If you live outside the centre, call before setting off to avoid a wasted journey.',
      'Serious facial injuries should go to a hospital emergency department.',
    ],
    faqs: [
      { q: 'Where do I go for a dental emergency at night in RAK?', a: 'Hospital emergency departments handle serious cases at night. For toothache, call clinics with evening hours.' },
      { q: 'Can I take painkillers before seeing the dentist?', a: 'Over-the-counter painkillers taken as directed can help. Tell the dentist what you have taken.' },
    ],
  },
  {
    service: 'emergency-dentist', emirate: 'fujairah',
    localNote: [
      'In Fujairah, urgent dental care is concentrated in Fujairah City. If you live in Dibba or elsewhere on the coast, call ahead so the clinic is ready when you arrive.',
      'Spreading swelling, especially towards the eye or throat, should be seen at a hospital emergency department.',
    ],
    faqs: [
      { q: 'Is there emergency dental care outside Fujairah City?', a: 'Local clinics may help with urgent problems during opening hours. Call first.' },
      { q: 'What can I do for a broken tooth until I get there?', a: 'Rinse with warm water, cover sharp edges with sugar-free gum or dental wax, and avoid chewing on that side.' },
    ],
  },
  {
    service: 'emergency-dentist', emirate: 'umm-al-quwain',
    localNote: [
      'For dental emergencies in Umm Al Quwain, call local clinics first; if none can see you, clinics in Ajman are nearby.',
      'Hospital emergency departments are the right place for serious swelling, trauma or bleeding that will not stop.',
    ],
    faqs: [
      { q: 'Should I go to Ajman for an emergency dentist?', a: 'If local clinics cannot see you promptly, a nearby clinic in Ajman is a sensible option.' },
      { q: 'How do I stop a tooth socket bleeding?', a: 'Bite firmly on clean gauze for 20 minutes. If it does not stop, seek urgent care.' },
    ],
  },

  // --------------------------------------------------------------- children
  {
    service: 'pediatric-dentistry', emirate: 'abu-dhabi',
    localNote: [
      'Families covered by Thiqa should check that a clinic participates in the programme for children\'s dentistry before booking; many private clinics and hospital dental departments in Abu Dhabi see children.',
      'Fissure sealants on new adult molars, usually around age 6 and 12, are a simple way to prevent decay.',
    ],
    faqs: [
      { q: 'Are children\'s check-ups covered in Abu Dhabi?', a: 'Plans with dental benefits often cover check-ups. Thiqa includes children\'s dental care at participating providers under its rules.' },
      { q: 'When should my child get sealants?', a: 'Commonly when the first and second adult molars come through, around ages 6 and 12.' },
    ],
  },
  {
    service: 'pediatric-dentistry', emirate: 'sharjah',
    localNote: [
      'Family dental clinics are common in Sharjah\'s residential areas such as Al Majaz and Al Nahda. Choosing one near school or home makes regular check-ups easier.',
      'When you call, ask which dentist regularly sees young children and how they handle a nervous first visit.',
    ],
    faqs: [
      { q: 'How can I prepare my child for the dentist?', a: 'Keep it positive, avoid scary words, and book a morning slot when your child is rested.' },
      { q: 'Should baby teeth with decay be filled?', a: 'Often yes, to prevent pain and infection and to hold space for adult teeth.' },
    ],
  },
  {
    service: 'pediatric-dentistry', emirate: 'ajman',
    localNote: [
      'Ajman\'s clinics and university dental facilities see children. Short travel distances make regular six-monthly check-ups easy to keep up.',
      'Teaching clinics can take longer, which some children find tiring, so a private clinic may suit younger children.',
    ],
    faqs: [
      { q: 'At what age should my child\'s first visit be?', a: 'When the first tooth appears or by the first birthday.' },
      { q: 'Is fluoride varnish safe for children?', a: 'Yes, professionally applied fluoride varnish is a safe and effective way to strengthen enamel.' },
    ],
  },
  {
    service: 'pediatric-dentistry', emirate: 'ras-al-khaimah',
    localNote: [
      'Children in Ras Al Khaimah are seen at family clinics and hospital dental departments. For a very young or anxious child, ask if a pediatric specialist works at the clinic.',
      'Regular check-ups catch problems early, which matters more when specialist care involves travel.',
    ],
    faqs: [
      { q: 'What if my child needs treatment under sedation?', a: 'Your dentist will explain the options. Sedation or general anaesthetic is used only when it is genuinely needed and is done in suitable facilities.' },
      { q: 'How often should children see a dentist?', a: 'Every 6 months for most children.' },
    ],
  },
  {
    service: 'pediatric-dentistry', emirate: 'fujairah',
    localNote: [
      'Families who drive into Fujairah City for a pediatric dentist can book check-ups in school holidays so children miss less school.',
      'Prevention is especially valuable when specialist care is a drive away.',
    ],
    faqs: [
      { q: 'Can local clinics see young children?', a: 'Many family clinics see children. Ask when booking whether a dentist regularly treats young children.' },
      { q: 'How can I prevent decay at home?', a: 'Brush twice a day with fluoride toothpaste, limit sugary snacks and drinks, and avoid bedtime bottles of milk or juice.' },
    ],
  },
  {
    service: 'pediatric-dentistry', emirate: 'umm-al-quwain',
    localNote: [
      'Local clinics in Umm Al Quwain can provide routine children\'s check-ups. For specialist pediatric care, families often look to Ajman and Sharjah.',
      'Keeping up with six-monthly check-ups locally helps avoid more complex treatment that might need travel.',
    ],
    faqs: [
      { q: 'Where can I find a pediatric specialist near UAQ?', a: 'Neighbouring Ajman and Sharjah have pediatric dental specialists within a short drive.' },
      { q: 'Is thumb-sucking a problem for teeth?', a: 'It is common in young children. If it continues after adult teeth start coming through, ask your dentist for advice.' },
    ],
  },
];

export const serviceEmirateContent = (service: string, emirate: string) =>
  serviceEmirates.find((c) => c.service === service && c.emirate === emirate);
