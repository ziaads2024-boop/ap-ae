import type { CostTable, ServiceContent, Source } from './types';
import { extraServices } from './servicesExtra';

// Prices are indicative private-clinic ranges for Dubai, written as a guide
// for patients. They are not quotes; every page says so next to the figure.
// Ranges are deliberately wide and kept consistent across guides (for example,
// a Hollywood smile is priced as the veneer or crown range times the number
// of teeth).

/** Date the guide content and price tables in this file were last updated. */
export const GUIDES_UPDATED = '2026-11-15';

const DHA: Source = { label: 'Dubai Health Authority (DHA)', url: 'https://www.dha.gov.ae/' };
const MH = (topic: string, label: string): Source => ({ label: `American Dental Association (MouthHealthy): ${label}`, url: `https://www.mouthhealthy.org/all-topics-a-z/${topic}` });

const coreServices: ServiceContent[] = [
  {
    slug: 'dental-implants',
    name: 'Dental Implants',
    shortName: 'Implants',
    headingName: 'Dental Implants',
    h1: 'Dental implants: how they work, bone grafts and recovery',
    phrase: 'dental implants',
    costQuestion: 'How much do dental implants cost in Dubai?',
    summary:
      'A dental implant (also called a tooth implant) is a small titanium or zirconia post placed in the jawbone to replace a missing tooth root, topped with a crown that looks and works like a natural tooth.',
    answer:
      'A dental implant is a titanium or zirconia post placed in the jawbone to replace a tooth root, topped with a crown. At private clinics in Dubai, one implant with abutment and crown typically costs AED 5,000 to 12,000. It takes 3 to 9 months over 4 to 6 visits and suits adults with healthy gums and enough bone.',
    metaTitle: 'Dental Implants: Procedure, Bone Grafts, Risks & Cost',
    metaDescription:
      'What a dental implant is, each step from CBCT scan to crown, when a bone graft or sinus lift is needed, implant vs bridge vs denture, lifespan, risks and aftercare.',
    alternateName: ['tooth implant', 'implant crown', 'dental implant surgery', 'dental implantology', 'endosseous implant'],
    schemaType: 'SurgicalProcedure',
    bodyLocation: 'Jaw bone and teeth',
    costTable: {
      caption: 'Indicative dental implant prices at private clinics in Dubai',
      rows: [
        { item: 'Single implant, abutment and crown (all-in)', from: 5000, to: 12000, unit: 'per tooth', note: 'Value systems sit at the lower end, premium brands at the upper end' },
        { item: 'Implant post and abutment only', from: 3000, to: 8000, unit: 'per implant' },
        { item: 'Crown on an implant (zirconia or porcelain)', from: 1500, to: 4000, unit: 'per crown' },
        { item: 'CBCT (3D) scan', from: 300, to: 1000, unit: 'per scan', note: 'Sometimes included in the consultation' },
        { item: 'Bone graft', from: 1500, to: 5000, unit: 'per site' },
        { item: 'Sinus lift', from: 3000, to: 8000, unit: 'per side' },
        { item: 'Full-arch fixed teeth (All-on-4 style)', from: 25000, to: 65000, unit: 'per arch' },
      ],
      note: 'Ask whether the scan, abutment, temporary tooth and review visits are in the quote. A low headline price sometimes covers the implant post only.',
    },
    sources: [
      MH('implants', 'Dental implants'),
      { label: 'International Team for Implantology (ITI)', url: 'https://www.iti.org/' },
      DHA,
    ],
    intro: [
      'An implant replaces the part of a tooth you cannot see: the root. Once the post has fused with the bone (osseointegration), it anchors a crown, a bridge or even a full set of teeth. Because it is fixed in bone, it does not rely on neighbouring teeth the way a traditional bridge does.',
      'Implant treatment is a planned, multi-visit process rather than a single appointment. Most of the work happens before anything is placed: a 3D scan (CBCT) to measure bone height and width, a check of gum health, and a plan for where each post should sit.',
      'In Dubai, implants are almost always paid for privately or through a dental benefit with a capped annual limit. Ask whether the CBCT scan, abutment and crown are in the quote, because clinics bundle these differently.',
    ],
    goodFor: [
      'Replacing one or several missing teeth without filing down healthy neighbours',
      'People whose dentures move when eating or speaking',
      'Adults with healthy gums and enough jawbone, or who can have bone added',
    ],
    notIdealFor: [
      'Heavy smokers, unless they are willing to stop around treatment',
      'People with uncontrolled diabetes or active gum disease, until it is managed',
      'Teenagers whose jaws are still growing',
    ],
    steps: [
      { title: 'Consultation and 3D scan', detail: 'The dentist examines your mouth, reviews your medical history and takes a CBCT scan to check bone volume and nerve position.' },
      { title: 'Treatment plan and quote', detail: 'You receive a written plan listing the implant system, any bone graft, the type of crown and the number of visits.' },
      { title: 'Placing the implant', detail: 'Under local anaesthetic the post is placed in the bone. Expect soreness for 2 to 4 days, usually managed with paracetamol or ibuprofen.' },
      { title: 'Healing (osseointegration)', detail: 'The bone fuses to the implant over roughly 2 to 6 months. A temporary tooth can often be worn meanwhile.' },
      { title: 'Abutment and crown', detail: 'A connector (abutment) is fitted and a custom crown is made from a digital or traditional impression.' },
      { title: 'Review and maintenance', detail: 'Regular check-ups and hygienist visits keep the gum around the implant healthy for the long term.' },
    ],
    price: { from: 5000, to: 12000, unit: 'per tooth, including the abutment and crown', note: 'Bone grafting, sinus lifts and CBCT scans are usually charged on top.' },
    priceFactors: [
      'Implant brand and whether the crown is zirconia or porcelain fused to metal',
      'Need for bone grafting or a sinus lift',
      'Number of implants and whether a full-arch option such as All-on-4 is used',
      'Whether the CBCT scan, temporary tooth and follow-ups are included in the quote',
    ],
    duration: '3 to 9 months from first visit to final crown, depending on healing and grafting',
    recovery: 'Most people return to desk work the next day. Expect swelling for 2 to 4 days and soft foods for about a week.',
    risks: [
      'Infection around the implant (peri-implantitis) if cleaning is neglected',
      'Implant failing to fuse, more common in smokers',
      'Nerve or sinus complications, which careful 3D planning aims to avoid',
    ],
    alternatives: [
      { name: 'Dental bridge', note: 'Fixed and quicker, but the neighbouring teeth are reshaped to support it.', slug: 'dental-bridges' },
      { name: 'Partial or full dentures', note: 'Lower upfront cost and no surgery, but removable and less stable.', slug: 'dentures' },
      { name: 'All-on-4 full-arch implants', note: 'Fixed teeth for a whole jaw on four to six implants, for people missing most teeth.', slug: 'all-on-4-implants' },
    ],
    questionsToAsk: [
      'Which implant system do you use, and is it widely available if I need repairs later?',
      'Is the CBCT scan, abutment and final crown included in this price?',
      'Will I need a bone graft, and how did you decide that?',
      'What happens if the implant does not integrate?',
    ],
    overviewTitle: 'What is a dental implant?',
    preparation: 'A clinical examination, medical history review and CBCT (3D) scan to measure bone and locate the nerve and sinus; any gum disease or decay is treated first, and smokers are advised to stop around surgery.',
    costSummary: 'At private clinics in Dubai, one implant with its abutment and crown typically costs AED 5,000 to 12,000. A bone graft adds about AED 1,500 to 5,000 per site, a sinus lift AED 3,000 to 8,000 per side, and a CBCT scan AED 300 to 1,000 if it is not included. Full-arch fixed teeth run AED 25,000 to 65,000 per arch.',
    dubaiLinkLabel: 'Dental implant prices and clinics in Dubai',
    aftercare: [
      'Bite on gauze for the first hour and avoid rinsing, spitting hard or hot drinks for the rest of the day.',
      'Eat soft food and chew on the other side for about a week, or longer if a bone graft was placed.',
      'From the next day, rinse gently with warm salt water or the mouthwash you were given after meals.',
      'Do not smoke during healing: smoking is one of the main reasons implants fail to fuse.',
      'Once the crown is fitted, clean around it like a natural tooth, with interdental brushes or a water flosser, and keep hygiene visits every 6 to 12 months.',
    ],
    lifespan: {
      title: 'How long do dental implants last?',
      paragraphs: [
        'The titanium or zirconia post can stay in the bone for decades if the gum and bone around it stay healthy. The crown on top wears like any restoration and commonly needs replacing after 10 to 15 years, which costs far less than a new implant.',
        'The usual reason an implant is lost years later is peri-implantitis, an infection of the gum and bone around it. Smoking, poorly controlled diabetes, a history of gum disease and skipped hygiene visits all raise the risk. Grinding can loosen or chip the crown, so a night guard is often advised.',
      ],
    },
    comparison: {
      title: 'Implant vs bridge vs denture: which should you choose?',
      intro: 'Most people weighing up an implant are also offered a bridge or a partial denture. Each replaces a missing tooth; they differ in surgery, time, effect on the neighbouring teeth and long-term upkeep.',
      columns: ['Option', 'How it works', 'Time to finish', 'Effect on other teeth', 'Indicative Dubai cost'],
      rows: [
        { label: 'Single implant', cells: ['Post in the jawbone with a crown on top', '3 to 9 months', 'None; neighbours are left alone', 'AED 5,000 to 12,000 per tooth'] },
        { label: 'Dental bridge', slug: 'dental-bridges', cells: ['False tooth held by crowns on the teeth either side', '1 to 3 weeks', 'Neighbouring teeth are filed down for crowns', 'AED 3,600 to 12,000 for three units'] },
        { label: 'Partial denture', slug: 'dentures', cells: ['Removable plate with clasps around remaining teeth', '3 to 6 weeks', 'Clasps can trap plaque on the teeth they hold', 'AED 1,500 to 6,000 per arch'] },
        { label: 'All-on-4 full arch', slug: 'all-on-4-implants', cells: ['Fixed bridge for a whole jaw on four to six implants', 'Temporary teeth in days, final bridge in 3 to 6 months', 'Replaces all teeth in that jaw', 'AED 25,000 to 65,000 per arch'] },
      ],
      note: 'A bridge can make sense when the neighbouring teeth already need crowns. An implant keeps healthy neighbours untouched and is easier to floss around. A denture avoids surgery but moves more when you eat.',
    },
    sections: [
      {
        id: 'bone-graft',
        title: 'Do you need a bone graft for a dental implant?',
        paragraphs: [
          'Not always. A bone graft is needed when the CBCT scan shows the jaw is too thin or too short to hold an implant securely. Bone shrinks after a tooth is lost, so grafting is more likely when a tooth has been missing for years, after an infection or gum disease, or in the upper back jaw under the sinus.',
          'Small grafts are often placed at the same visit as the implant. Larger ones are placed first and left to heal, often for 4 to 9 months, before the implant goes in. Graft material can be your own bone, processed human bone, bovine bone (a xenograft such as Bio-Oss) or a synthetic substitute; ask which one is planned and why.',
          'In Dubai, a bone graft typically adds AED 1,500 to 5,000 per site and a sinus lift AED 3,000 to 8,000 per side, on top of the implant price. Expect more swelling than after an implant alone and a longer soft-food period.',
        ],
        bullets: [
          'Socket preservation: graft placed in the socket when a tooth is removed, to limit shrinkage before an implant',
          'Guided bone regeneration: granules and a membrane to widen a thin ridge, often at the same time as the implant',
          'Block graft: a piece of bone fixed to the jaw for larger defects, healed for several months first',
          'Sinus lift: raises the sinus floor in the upper back jaw, either through the implant hole (crestal) or a small side window (lateral)',
        ],
      },
      {
        id: 'types',
        title: 'Types of dental implants',
        after: 'overview',
        paragraphs: [
          'Most implants are titanium, which has the longest track record. Zirconia (ceramic) implants are metal-free and white, which some people prefer for appearance or metal sensitivity; there are fewer long-term studies on them and fewer restoration options.',
          'Implants are also described by how they are loaded. A conventional implant heals for 2 to 6 months before the crown. An immediate implant is placed on the day a tooth is removed, and immediate loading means a temporary tooth goes on the same day, which only works when the implant is very stable. Clinics in Dubai use systems such as Straumann, Nobel Biocare and Osstem among others; ask whether parts for your system are easy to find if you move.',
        ],
      },
    ],
    faqs: [
      { q: 'Does getting a dental implant hurt?', a: 'The placement is done under local anaesthetic, so you should feel pressure rather than pain. Afterwards, most people manage the soreness with over-the-counter painkillers for 2 to 4 days. Sedation is available for anxious patients or longer surgery.' },
      { q: 'How long do dental implants last?', a: 'The implant post can last decades with good cleaning and regular check-ups. The crown on top typically needs replacing after 10 to 15 years because it wears like any restoration.' },
      { q: 'Do I need a bone graft for an implant?', a: 'Only if the 3D scan shows there is not enough bone. It is more likely if the tooth has been missing for a long time or the implant is in the upper back jaw. In Dubai a graft typically adds AED 1,500 to 5,000 per site.' },
      { q: 'Can I get an implant the same day a tooth is removed?', a: 'Sometimes. Immediate implants are possible when the bone is healthy and there is no active infection. Your dentist will confirm this after reviewing the 3D scan.' },
      { q: 'Implant or bridge: which is better?', a: 'An implant leaves the neighbouring teeth untouched and is easier to clean. A bridge is quicker, needs no surgery and can make sense if the neighbouring teeth already need crowns. The comparison table above sets out the trade-offs.' },
      { q: 'Who is not suitable for dental implants?', a: 'Implants are usually delayed for heavy smokers, people with uncontrolled diabetes or active gum disease, and teenagers whose jaws are still growing. Some bone medicines and radiotherapy to the jaw also need a medical review first.' },
      { q: 'How successful are dental implants?', a: 'Implants have a long track record and most integrate well when planning, hygiene and health factors are right. Ask your dentist what could make failure more likely in your case and what happens, and what it costs, if the implant does not fuse.' },
      { q: 'How much is a dental implant in Dubai?', a: 'At private clinics, a single implant with abutment and crown usually costs AED 5,000 to 12,000. The Dubai implant guide lists every line, including scans, grafts and full-arch options.' },
    ],
    related: ['dental-crowns', 'wisdom-tooth-removal', 'veneers'],
    insuranceCategory: 'surgical',
    tone: 'sky',
  },
  {
    slug: 'invisalign',
    name: 'Invisalign & Clear Aligners',
    shortName: 'Invisalign',
    headingName: 'Invisalign & Clear Aligners',
    h1: 'Invisalign and clear aligners: how they work and how long they take',
    phrase: 'Invisalign',
    costQuestion: 'How much does Invisalign cost in Dubai?',
    summary:
      'Invisalign is a brand of clear, removable aligners that move teeth gradually using a series of custom trays, each worn for 20 to 22 hours a day.',
    answer:
      'Invisalign is a brand of clear, removable aligners that straighten teeth with a series of custom trays worn 20 to 22 hours a day. At private clinics in Dubai, a short course for minor crowding typically costs AED 6,000 to 12,000 and comprehensive treatment AED 14,000 to 25,000. Most adult cases take 6 to 18 months.',
    metaTitle: 'Invisalign: How It Works, Timeline & Invisalign vs Braces',
    metaDescription:
      'How Invisalign and clear aligners work: attachments, ClinCheck, wear time, Lite vs Comprehensive, how long treatment takes, Invisalign vs braces and retainers.',
    alternateName: ['clear aligners', 'invisible braces', 'aligner treatment'],
    schemaType: 'TherapeuticProcedure',
    procedureType: 'NoninvasiveProcedure',
    bodyLocation: 'Teeth',
    costTable: {
      caption: 'Indicative Invisalign and clear aligner prices at private clinics in Dubai',
      rows: [
        { item: 'Short course for minor crowding or spacing (e.g. Invisalign Express or Lite)', from: 6000, to: 12000, unit: 'per course' },
        { item: 'Moderate case', from: 10000, to: 16000, unit: 'per course' },
        { item: 'Comprehensive case (both arches, bite correction)', from: 14000, to: 25000, unit: 'per course' },
        { item: 'Other clear aligner brands', from: 5000, to: 15000, unit: 'per course', note: 'Depends on the brand and case' },
        { item: 'Retainers after treatment', from: 800, to: 2500, unit: 'per set', note: 'Sometimes included' },
      ],
      note: 'Package names and tray limits differ between clinics. Ask whether refinement trays and retainers are included.',
    },
    sources: [
      { label: 'Invisalign (Align Technology)', url: 'https://www.invisalign.com/' },
      { label: 'American Association of Orthodontists: Treatment', url: 'https://aaoinfo.org/treatment/' },
      DHA,
    ],
    intro: [
      'Clear aligners straighten teeth with a sequence of thin plastic trays. Each tray is slightly different from the last, so wearing them in order nudges teeth into a planned position. Invisalign is the best-known brand; several others work on the same principle.',
      'The result depends heavily on two things: the quality of the digital plan made by the dentist or orthodontist, and how consistently you wear the trays. Taking them out for long stretches is the most common reason treatment runs late.',
      'Aligners are removed to eat and brush, which makes them easier to keep clean than fixed braces. Results depend on you wearing the trays 20 to 22 hours a day.',
    ],
    goodFor: [
      'Mild to moderate crowding, spacing and some bite problems',
      'Adults and teens who want a discreet option',
      'People who relapsed after childhood braces',
    ],
    notIdealFor: [
      'Severe bite or jaw discrepancies that may need fixed braces or surgery',
      'Anyone who cannot commit to wearing trays 20 to 22 hours a day',
    ],
    steps: [
      { title: 'Assessment and scan', detail: 'An intraoral 3D scan replaces messy impressions. The clinician checks gums, existing fillings and bite.' },
      { title: 'Digital treatment plan', detail: 'You are shown a simulation of how your teeth should move and an estimate of how many trays you need.' },
      { title: 'Attachments and first trays', detail: 'Small tooth-coloured bumps may be bonded to some teeth to help the trays grip. You leave with your first sets.' },
      { title: 'Regular reviews', detail: 'Check-ins every 6 to 10 weeks confirm teeth are tracking to plan; refinement trays are added if needed.' },
      { title: 'Retention', detail: 'Retainers are essential afterwards. Without them, teeth tend to drift back.' },
    ],
    price: { from: 6000, to: 25000, unit: 'for a full course', note: 'Short courses for minor corrections sit at the lower end; retainers are sometimes extra.' },
    priceFactors: [
      'Complexity of the case and the number of trays',
      'Whether refinements and retainers are included',
      'Whether treatment is led by a specialist orthodontist or a general dentist',
    ],
    duration: 'About 6 to 18 months for most adult cases',
    recovery: 'No recovery time. Each new tray feels tight for a day or two.',
    risks: [
      'Slower or incomplete results if trays are not worn enough',
      'Tooth decay if trays are worn over sugary drinks',
      'Relapse if retainers are not worn after treatment',
    ],
    alternatives: [
      { name: 'Fixed braces', note: 'Better suited to complex movements and not dependent on wear time.', slug: 'braces' },
      { name: 'Veneers', note: 'Change the look of minor crowding without moving teeth, but require removing enamel.', slug: 'veneers' },
    ],
    questionsToAsk: [
      'Are refinement trays and retainers included in the price?',
      'Who will plan and monitor my treatment, and are they an orthodontist?',
      'How many trays does my plan include, and what happens if I need more?',
    ],
    overviewTitle: 'What is Invisalign?',
    preparation: 'An orthodontic check of teeth, gums and bite with an intraoral 3D scan and X-rays; decay and gum problems are treated before the aligners are made.',
    costSummary: 'In Dubai, a short Invisalign course for minor crowding typically costs AED 6,000 to 12,000, a moderate case AED 10,000 to 16,000 and comprehensive treatment of both arches AED 14,000 to 25,000. Other aligner brands run about AED 5,000 to 15,000. Retainers afterwards cost AED 800 to 2,500 if they are not included.',
    dubaiLinkLabel: 'Invisalign prices and clinics in Dubai',
    aftercare: [
      'Wear the trays 20 to 22 hours a day and move to each new set on the schedule your dentist gives.',
      'Take the trays out for anything except plain water, then brush or rinse before putting them back.',
      'Clean the trays morning and night with a soft brush and cool water; hot water can warp them.',
      'Keep the case with you. A lost tray usually means going back to the previous set and calling the clinic.',
      'After treatment, wear retainers as instructed, usually every night for the long term.',
    ],
    lifespan: {
      title: 'How long does Invisalign take, and do results last?',
      paragraphs: [
        'Minor crowding or spacing can take 3 to 6 months. Most adult cases take 6 to 18 months, and complex bites longer. Each tray is usually worn for one to two weeks, and many people need a round of refinement trays at the end.',
        'Teeth tend to drift back throughout life, whether they were straightened with aligners or braces. Results last when retainers are worn; many orthodontists advise night-time retainer wear indefinitely.',
      ],
    },
    comparison: {
      title: 'Invisalign vs braces vs other clear aligners',
      columns: ['Option', 'Best for', 'Visibility', 'What it depends on', 'Indicative Dubai cost'],
      rows: [
        { label: 'Invisalign', cells: ['Mild to moderate crowding and spacing, many bite cases', 'Nearly invisible; small attachments on some teeth', 'Wearing trays 20 to 22 hours a day', 'AED 6,000 to 25,000'] },
        { label: 'Other aligner brands', cells: ['Similar cases; range varies by brand', 'Nearly invisible', 'Wear time and the quality of the plan', 'AED 5,000 to 15,000'] },
        { label: 'Metal braces', slug: 'braces', cells: ['Any case, including complex rotations and bite correction', 'Visible', 'Regular adjustment visits; works without your wear time', 'AED 6,000 to 12,000'] },
        { label: 'Ceramic braces', slug: 'braces', cells: ['Most cases, more discreet than metal', 'Tooth-coloured brackets', 'Adjustments; brackets can stain', 'AED 9,000 to 16,000'] },
      ],
      note: 'Aligners from mail-order companies with little or no in-person examination are not the same as dentist-supervised treatment. Whatever you choose, ask who plans and monitors the movement.',
    },
    sections: [
      {
        id: 'packages',
        title: 'Invisalign Lite, Moderate, Comprehensive and Express: what is the difference?',
        paragraphs: [
          'Align Technology sells Invisalign in packages based on how many trays a case needs. Express and Lite cover minor changes with a limited number of aligners; Moderate covers more; Comprehensive allows as many aligners and refinements as the case needs within a set period. Clinics in Dubai use the same names but price them differently.',
          'The digital plan, called ClinCheck, shows the planned movement tray by tray and is made from an iTero or similar scan. Ask to see it before you agree, and ask whether IPR (filing small amounts of enamel between teeth to make space) and attachments are part of your plan.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does Invisalign take?', a: 'Minor cases can finish in 3 to 6 months; most adult cases take 6 to 18 months. Wearing the trays 20 to 22 hours a day is the biggest factor in staying on schedule.' },
      { q: 'Is Invisalign better than braces?', a: 'Not better, different. Aligners are discreet and removable, and suit many mild to moderate cases. Braces are often more predictable for complex rotations and bite problems and do not rely on wear time.' },
      { q: 'Does Invisalign hurt?', a: 'Each new tray feels tight for a day or two, which is a sign the teeth are moving. Most people describe pressure rather than pain. Attachments and trays can rub the cheeks at first.' },
      { q: 'Can Invisalign fix an overbite?', a: 'Many overbites and other bite problems can be improved with aligners and elastics. Severe jaw discrepancies may need braces or jaw surgery. Ask the orthodontist to explain what your plan can and cannot change.' },
      { q: 'What are Invisalign attachments?', a: 'Small tooth-coloured bumps bonded to some teeth so the trays can grip and push them in the right direction. They are polished off at the end of treatment.' },
      { q: 'Do I need a retainer after Invisalign?', a: 'Yes. Teeth tend to move back without one. Most people wear a removable retainer at night, and some also have a thin wire bonded behind the front teeth.' },
      { q: 'Can I drink coffee with aligners in?', a: 'Plain water is fine. Coffee, tea and juices are best taken with trays out, followed by rinsing or brushing, to avoid staining the trays and trapping sugar against the teeth.' },
      { q: 'How much does Invisalign cost in Dubai?', a: 'Indicative private-clinic prices run from AED 6,000 to 12,000 for a short course to AED 14,000 to 25,000 for comprehensive treatment. The Dubai Invisalign guide compares packages and what quotes include.' },
    ],
    related: ['braces', 'teeth-whitening', 'veneers'],
    insuranceCategory: 'orthodontic',
    tone: 'lime',
  },
  {
    slug: 'braces',
    name: 'Braces',
    shortName: 'Braces',
    headingName: 'Braces',
    h1: 'Braces: types, treatment time, aftercare and cost',
    phrase: 'braces',
    costQuestion: 'How much do braces cost in Dubai?',
    summary:
      'Braces are fixed brackets and wires that apply steady pressure to move teeth and correct the bite, suitable for children, teens and adults.',
    answer:
      'Braces are brackets bonded to the teeth and joined by a wire that an orthodontist adjusts to move teeth and correct the bite. At private clinics in Dubai, metal braces typically cost AED 6,000 to 12,000 and ceramic AED 9,000 to 16,000 for a full course. Treatment usually lasts 12 to 24 months and suits children, teens and adults.',
    metaTitle: 'Braces: Metal vs Ceramic vs Lingual, Treatment Time & Care',
    metaDescription:
      'Metal, ceramic, self-ligating and lingual braces compared with aligners: how braces work, the best age, how long they take, what to eat and retainers.',
    alternateName: ['orthodontic braces', 'fixed braces', 'orthodontic treatment'],
    schemaType: 'TherapeuticProcedure',
    procedureType: 'NoninvasiveProcedure',
    bodyLocation: 'Teeth',
    costTable: {
      caption: 'Indicative braces prices at private clinics in Dubai (full course)',
      rows: [
        { item: 'Metal braces', from: 6000, to: 12000, unit: 'per course' },
        { item: 'Ceramic (tooth-coloured) or self-ligating braces', from: 9000, to: 16000, unit: 'per course' },
        { item: 'Lingual braces (behind the teeth)', from: 18000, to: 35000, unit: 'per course' },
        { item: 'Retainers after treatment', from: 800, to: 2500, unit: 'per set', note: 'Sometimes included' },
      ],
      note: 'Single-arch or short courses cost less. Ask whether adjustment visits, breakages and retainers are in the price.',
    },
    sources: [
      { label: 'NHS: Braces and orthodontics', url: 'https://www.nhs.uk/tests-and-treatments/braces/' },
      { label: 'American Association of Orthodontists: Treatment', url: 'https://aaoinfo.org/treatment/' },
      MH('braces', 'Braces'),
    ],
    intro: [
      'Brackets are bonded to each tooth and connected by an archwire; the orthodontist adjusts the wire over time to guide teeth into place. Braces can make movements that aligners struggle with, such as large rotations and closing extraction spaces.',
      'Metal braces are the most economical and robust. Ceramic brackets blend in with the teeth, and lingual braces sit on the inside surface so they are hidden from view, at a higher cost.',
      'Because braces cannot be taken out, they do not depend on wear time, which is one reason orthodontists often use them for younger patients.',
    ],
    goodFor: [
      'Children and teens with crowding or bite problems',
      'Complex movements such as rotations and deep or open bites',
      'Patients who prefer not to manage removable trays',
    ],
    notIdealFor: [
      'People with active gum disease, until it is treated',
      'Anyone unable to attend regular adjustment appointments',
    ],
    steps: [
      { title: 'Orthodontic assessment', detail: 'X-rays, photos and a scan show how the teeth and jaws relate. The orthodontist explains options and timeline.' },
      { title: 'Fitting', detail: 'Brackets are bonded in one visit of about an hour. Teeth often feel tender for the first week.' },
      { title: 'Adjustments', detail: 'Visits every 4 to 8 weeks to change wires or elastics.' },
      { title: 'Removal and retainers', detail: 'Brackets are removed and polished off. Fixed or removable retainers hold the result.' },
    ],
    price: { from: 6000, to: 35000, unit: 'for a full course', note: 'Metal braces sit at the lower end and lingual braces at the upper end; retainers may be charged separately.' },
    priceFactors: [
      'Type of bracket: metal, ceramic, self-ligating or lingual',
      'Length and complexity of treatment',
      'Specialist orthodontist fees versus general dentist',
    ],
    duration: 'Usually 12 to 24 months',
    recovery: 'Soreness for a few days after fitting and after each adjustment.',
    risks: [
      'White spots or decay around brackets if brushing is poor',
      'Gum irritation and mouth ulcers early on',
      'Relapse without retainers',
    ],
    alternatives: [
      { name: 'Clear aligners', note: 'Removable and discreet, best for mild to moderate cases.', slug: 'invisalign' },
    ],
    questionsToAsk: [
      'How long do you expect my treatment to take, and what could extend it?',
      'Are retainers and emergency repairs included?',
      'What should I do if a bracket comes loose?',
    ],
    overviewTitle: 'What are braces?',
    preparation: 'An orthodontic assessment with X-rays (usually a panoramic OPG and sometimes a lateral ceph), photos and a scan; teeth and gums should be healthy and clean before brackets are bonded.',
    costSummary: 'At private clinics in Dubai, a full course of metal braces typically costs AED 6,000 to 12,000, ceramic or self-ligating braces AED 9,000 to 16,000 and lingual braces AED 18,000 to 35,000. Retainers cost AED 800 to 2,500 if they are not in the quote.',
    dubaiLinkLabel: 'Braces prices and orthodontists in Dubai',
    aftercare: [
      'Brush around every bracket after meals; an interdental brush and a water flosser help clean under the wire.',
      'Avoid hard, sticky and chewy foods such as nuts, toffee, ice and hard bread crusts, which break brackets.',
      'Use orthodontic wax on any bracket or wire that rubs, and call the clinic if a wire pokes or a bracket comes loose.',
      'Wear elastics exactly as instructed; skipping them slows treatment.',
      'Keep regular check-ups and cleanings with your dentist alongside the orthodontic visits.',
    ],
    lifespan: {
      title: 'How long do you need braces, and how long do results last?',
      paragraphs: [
        'Most full courses take 12 to 24 months; simple cases can be shorter and complex bites longer. Missed appointments, broken brackets and elastics not worn as instructed are the usual reasons treatment runs over.',
        'Straight teeth stay straight only with retainers. A fixed wire behind the front teeth, a removable retainer at night, or both, are normally advised for the long term.',
      ],
    },
    comparison: {
      title: 'Metal vs ceramic vs lingual braces vs aligners',
      columns: ['Type', 'What it looks like', 'Good to know', 'Indicative Dubai cost (full course)'],
      rows: [
        { label: 'Metal braces', cells: ['Stainless steel brackets and wire', 'Most robust and economical; suit every kind of case', 'AED 6,000 to 12,000'] },
        { label: 'Ceramic braces', cells: ['Tooth-coloured or clear brackets', 'Less visible; slightly more brittle and can stain with coffee or tea', 'AED 9,000 to 16,000'] },
        { label: 'Self-ligating (e.g. Damon)', cells: ['Brackets with a built-in clip instead of elastic ties', 'Can mean fewer or shorter visits; not always faster overall', 'AED 9,000 to 16,000'] },
        { label: 'Lingual braces', cells: ['Brackets bonded behind the teeth', 'Hidden from view; harder to clean and can affect speech at first', 'AED 18,000 to 35,000'] },
        { label: 'Clear aligners', slug: 'invisalign', cells: ['Removable clear trays', 'Discreet; results depend on wearing them 20 to 22 hours a day', 'AED 6,000 to 25,000'] },
      ],
    },
    sections: [
      {
        id: 'children',
        title: 'Braces for children: interceptive treatment and Myobrace',
        paragraphs: [
          'An orthodontic check around age 7 can spot problems such as a crossbite, crowding or a narrow upper jaw while the jaw is still growing. Some children benefit from early (interceptive) treatment with an expander or a removable appliance, which can make later braces simpler. Many children need nothing until their adult teeth are through, usually around 11 to 13.',
          'Myobrace is a removable myofunctional appliance worn for an hour or two in the day and overnight, aimed at habits such as mouth breathing and tongue position. It is not a replacement for braces in every case; ask the orthodontist what evidence supports it for your child and what the alternative would be.',
        ],
      },
    ],
    faqs: [
      { q: 'How long do you need braces?', a: 'Usually 12 to 24 months for a full course. Your orthodontist should give you an estimate at the start and explain what could extend it.' },
      { q: 'Which type of braces is best?', a: 'It depends on your bite, budget and how visible you mind them being. Metal braces suit every case and cost least; ceramic and lingual braces are less visible and cost more.' },
      { q: 'Do braces hurt?', a: 'Teeth feel sore for a few days after fitting and after each adjustment. Brackets can rub the cheeks early on; orthodontic wax and painkillers such as paracetamol help.' },
      { q: 'What is the best age for braces?', a: 'An orthodontic check around age 7 can spot problems early, but most full treatment starts between about 10 and 14. Adults can have braces at any age if their gums are healthy.' },
      { q: 'Ceramic vs metal braces: what is the difference?', a: 'Ceramic brackets are tooth-coloured and less noticeable but slightly more brittle and prone to staining. Metal brackets are tougher and cheaper. Both move teeth the same way.' },
      { q: 'Can adults get braces?', a: 'Yes. Age is not a barrier if the gums and bone are healthy. Adults often choose ceramic braces or aligners for discretion.' },
      { q: 'What can you not eat with braces?', a: 'Avoid very hard, sticky or chewy foods such as nuts, popcorn, toffee, ice and hard sweets. Cut apples and raw carrots into small pieces.' },
      { q: 'How much do braces cost in Dubai?', a: 'Indicative private-clinic prices are AED 6,000 to 12,000 for metal, AED 9,000 to 16,000 for ceramic and AED 18,000 to 35,000 for lingual braces. The Dubai braces guide lists what quotes usually include.' },
    ],
    related: ['invisalign', 'pediatric-dentistry', 'teeth-cleaning'],
    insuranceCategory: 'orthodontic',
    tone: 'lemon',
  },
  {
    slug: 'veneers',
    name: 'Veneers',
    shortName: 'Veneers',
    headingName: 'Veneers',
    h1: 'Veneers: composite, porcelain and E.max compared',
    phrase: 'veneers',
    costQuestion: 'How much do veneers cost in Dubai?',
    summary:
      'Veneers are thin shells of porcelain or composite bonded to the front of teeth to change their colour, shape or size.',
    answer:
      'Veneers are thin composite or porcelain shells bonded to the front of teeth. At private clinics in Dubai, composite veneers typically cost AED 800 to 2,000 per tooth and porcelain or E.max AED 2,000 to 5,000. Porcelain takes 2 to 3 visits over 1 to 3 weeks. They suit healthy teeth that are chipped, worn or discoloured.',
    metaTitle: 'Veneers: Composite vs Porcelain vs E.max, Lifespan & Risks',
    metaDescription:
      'Composite, porcelain and E.max veneers compared with bonding and crowns: what they fix, how much enamel is removed, how many you need, lifespan and care.',
    alternateName: ['dental veneers', 'porcelain veneers', 'composite veneers'],
    schemaType: 'MedicalProcedure',
    bodyLocation: 'Front teeth',
    costTable: {
      caption: 'Indicative veneer prices at private clinics in Dubai',
      rows: [
        { item: 'Composite veneer (made in the chair)', from: 800, to: 2000, unit: 'per tooth', note: 'Usually one visit; lasts about 5 to 7 years' },
        { item: 'Porcelain veneer (lab-made)', from: 2000, to: 4500, unit: 'per tooth' },
        { item: 'E.max (lithium disilicate) veneer', from: 2000, to: 5000, unit: 'per tooth' },
        { item: 'Six porcelain or E.max veneers', from: 12000, to: 30000, unit: 'for six upper teeth' },
        { item: 'Mock-up or digital smile design', from: 500, to: 1500, unit: 'where charged', note: 'Often included in the treatment price' },
      ],
      note: 'A low headline price may be for composite rather than porcelain. Ask which material, which lab and how many teeth the quote covers.',
    },
    sources: [
      MH('veneers', 'Veneers'),
      { label: 'NHS: Cosmetic procedures', url: 'https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/' },
      DHA,
    ],
    intro: [
      'A veneer covers the visible surface of a tooth. Porcelain veneers are made in a lab and are highly stain-resistant; composite veneers are sculpted directly onto the tooth in the chair and cost less, but they wear and stain faster.',
      'Most porcelain veneers need a thin layer of enamel removed so they sit flush. That step cannot be undone, so ask for a mock-up before any enamel is removed.',
      'Veneers change appearance; they do not straighten a bite or treat decay. Good candidates have healthy gums and teeth, or have had those problems treated first.',
    ],
    goodFor: [
      'Chipped, worn or slightly misshapen front teeth',
      'Discolouration that whitening cannot lift',
      'Small gaps that you would rather close without orthodontics',
    ],
    notIdealFor: [
      'People who grind their teeth heavily, unless a night guard is worn',
      'Teeth with large fillings or active decay',
      'Significant crowding, which is often better treated with orthodontics first',
    ],
    steps: [
      { title: 'Smile consultation', detail: 'Photos, a scan and a discussion of shade and shape, sometimes with a digital smile design.' },
      { title: 'Mock-up', detail: 'A temporary trial lets you see and feel the proposed shape before any enamel is removed.' },
      { title: 'Preparation', detail: 'A thin layer of enamel is removed where needed and an impression or scan is taken. Temporaries are fitted.' },
      { title: 'Bonding', detail: 'The finished veneers are checked for fit and colour, then bonded in place and the bite is adjusted.' },
    ],
    price: { from: 800, to: 5000, unit: 'per tooth', note: 'Composite veneers start lower; lab-made porcelain or E.max veneers sit at the higher end.' },
    priceFactors: [
      'Material: composite, porcelain or lithium disilicate (E.max)',
      'Number of teeth treated',
      'Whether a mock-up and digital smile design are included',
    ],
    duration: 'Two to three visits over about 1 to 3 weeks for porcelain; one visit for composite',
    recovery: 'Some temperature sensitivity for a few days is common.',
    risks: [
      'Irreversible enamel removal',
      'Chipping or debonding, especially with grinding',
      'Colour mismatch if not planned carefully',
    ],
    alternatives: [
      { name: 'Teeth whitening', note: 'Lightens natural teeth without removing enamel.', slug: 'teeth-whitening' },
      { name: 'Composite bonding', note: 'Repairs small chips with no or minimal preparation.', slug: 'dental-bonding' },
      { name: 'Clear aligners', note: 'Straighten teeth first so fewer or thinner veneers are needed.', slug: 'invisalign' },
    ],
    questionsToAsk: [
      'How much enamel will you remove, and on which teeth?',
      'Can I try a mock-up before you prepare my teeth?',
      'Which lab makes the veneers, and what is the guarantee?',
    ],
    overviewTitle: 'What are veneers?',
    preparation: 'A smile consultation with photos, a scan and a trial mock-up; gum disease, decay and grinding are dealt with first, and any whitening is done before the shade is chosen.',
    costSummary: 'At private clinics in Dubai, composite veneers typically cost AED 800 to 2,000 per tooth, porcelain AED 2,000 to 4,500 and E.max AED 2,000 to 5,000. Six porcelain or E.max veneers on the upper front teeth come to about AED 12,000 to 30,000.',
    dubaiLinkLabel: 'Veneer prices and clinics in Dubai',
    aftercare: [
      'Expect some sensitivity to hot and cold for a few days after porcelain veneers are bonded.',
      'Brush and floss as normal; veneers do not decay, but the tooth edges underneath can.',
      'Avoid biting hard objects such as ice, nails, pens and bottle tops with veneered teeth.',
      'Wear a night guard if you grind or clench; grinding is the most common reason veneers chip.',
      'Composite veneers stain more than porcelain, so limit coffee, tea and smoking, and have them polished at hygiene visits.',
    ],
    lifespan: {
      title: 'How long do veneers last?',
      paragraphs: [
        'Porcelain and E.max veneers commonly last 10 to 15 years with good care. Composite veneers usually need polishing or repair sooner and replacement after about 5 to 7 years.',
        'When a porcelain veneer is replaced, the tooth underneath still needs covering, because enamel was removed. That is why the first decision, how much enamel to remove, matters more than the material.',
      ],
    },
    comparison: {
      title: 'Composite vs porcelain vs E.max veneers vs bonding',
      columns: ['Option', 'How it is made', 'Lasts about', 'Enamel removed', 'Indicative Dubai cost'],
      rows: [
        { label: 'Composite bonding', slug: 'dental-bonding', cells: ['Resin added to part of the tooth in one visit', '4 to 8 years, with repairs', 'Usually none', 'AED 400 to 1,500 per tooth'] },
        { label: 'Composite veneer', cells: ['Resin covering the whole front surface, built in the chair', '5 to 7 years', 'Little or none', 'AED 800 to 2,000 per tooth'] },
        { label: 'Porcelain veneer', cells: ['Lab-made ceramic shell bonded on', '10 to 15 years', 'A thin layer, usually', 'AED 2,000 to 4,500 per tooth'] },
        { label: 'E.max veneer', cells: ['Lab-made lithium disilicate shell; strong and translucent', '10 to 15 years', 'A thin layer, sometimes very little', 'AED 2,000 to 5,000 per tooth'] },
        { label: 'Crown', slug: 'dental-crowns', cells: ['Covers the whole tooth', '10 to 15 years or more', 'Much more than a veneer', 'AED 1,200 to 4,500 per tooth'] },
      ],
      note: '"No-prep" veneers such as Lumineers need little or no enamel removal but can look bulky on some teeth. Ask to see a mock-up before deciding.',
    },
    sections: [
      {
        id: 'how-many',
        title: 'How many veneers do you need?',
        paragraphs: [
          'Count the teeth that show when you smile broadly. For many people that is 6 to 8 upper teeth; a wider smile may show 10. Treating fewer teeth than show can leave a visible colour step between natural and veneered teeth, which is why whitening the rest first is common.',
          'More veneers are not always better. If only two front teeth are chipped, bonding or two veneers may be enough. Ask the dentist to explain why each tooth is included; a plan of 16 to 20 veneers is a Hollywood smile, a different and much larger decision.',
        ],
      },
    ],
    faqs: [
      { q: 'How long do veneers last?', a: 'With good care, porcelain and E.max veneers commonly last 10 to 15 years. Composite veneers usually need polishing or repair sooner, often within 5 to 7 years.' },
      { q: 'Do they shave your teeth for veneers?', a: 'For most porcelain veneers, a thin layer of enamel, often under a millimetre, is removed so the veneer sits flush. Composite and no-prep veneers need little or none. Ask exactly how much and on which teeth.' },
      { q: 'Do veneers ruin your teeth?', a: 'Well-planned veneers protect the tooth underneath, but enamel removal cannot be undone and the teeth will always need covering. Over-preparation of healthy teeth is the main risk, so ask for a mock-up first.' },
      { q: 'Composite or porcelain veneers: which is better?', a: 'Composite costs less, is done in one visit and can be repaired, but stains and wears sooner. Porcelain lasts longer and keeps its colour, at a higher cost and usually with some enamel removed.' },
      { q: 'What are E.max veneers?', a: 'E.max is a brand of lithium disilicate ceramic. It is strong and translucent, so it can be made thin and looks natural. Prices are similar to or slightly above other porcelain.' },
      { q: 'Can veneers be whitened?', a: 'No. Porcelain does not change colour and composite does not respond to whitening, so whiten your natural teeth before the veneer shade is chosen.' },
      { q: 'Are veneers the same as a Hollywood smile?', a: 'A Hollywood smile usually means veneers or crowns on most of the upper and lower teeth that show. It is a larger, more expensive version of the same treatment.' },
      { q: 'How much are veneers in Dubai?', a: 'Indicative private-clinic prices are AED 800 to 2,000 per tooth for composite and AED 2,000 to 5,000 for porcelain or E.max. The Dubai veneers guide breaks down quotes for six or more teeth.' },
    ],
    related: ['hollywood-smile', 'teeth-whitening', 'invisalign'],
    insuranceCategory: 'cosmetic',
    tone: 'blush',
  },
  {
    slug: 'hollywood-smile',
    name: 'Hollywood Smile',
    shortName: 'Hollywood Smile',
    headingName: 'Hollywood Smile',
    h1: 'Hollywood smile: what it involves, how long it lasts and the risks',
    phrase: 'a Hollywood smile',
    costQuestion: 'How much does a Hollywood smile cost in Dubai?',
    summary:
      'A "Hollywood smile" is a full smile makeover, usually veneers or crowns on most visible upper and lower teeth, planned to give an even, bright result.',
    answer:
      'A Hollywood smile is a makeover with veneers or crowns on the teeth that show when you smile. At private clinics in Dubai, porcelain or E.max on 16 to 20 teeth typically costs AED 32,000 to 100,000, and composite AED 12,000 to 40,000. It takes 2 to 4 weeks after planning and suits several worn or discoloured teeth.',
    metaTitle: 'Hollywood Smile: What It Involves, Veneers vs Crowns, Risks',
    metaDescription:
      'What a Hollywood smile involves: how many teeth are treated, veneers vs crowns, composite vs porcelain, how long it lasts, over-preparation risks and going abroad.',
    alternateName: ['smile makeover', 'full-mouth veneers'],
    schemaType: 'MedicalProcedure',
    bodyLocation: 'Front teeth',
    costTable: {
      caption: 'Indicative Hollywood smile prices at private clinics in Dubai',
      rows: [
        { item: 'Composite veneers on 16 to 20 teeth', from: 12000, to: 40000, unit: 'full makeover' },
        { item: 'Porcelain or E.max veneers on 10 upper teeth', from: 20000, to: 50000, unit: 'upper arch' },
        { item: 'Porcelain or E.max veneers on 16 to 20 teeth', from: 32000, to: 100000, unit: 'upper and lower' },
        { item: 'Zirconia crowns on 16 to 20 teeth', from: 24000, to: 90000, unit: 'upper and lower', note: 'Crowns remove more tooth than veneers' },
      ],
      note: 'These are the per-tooth veneer and crown ranges multiplied by the number of teeth. Whitening, gum contouring or aligners done first are extra.',
    },
    sources: [
      MH('veneers', 'Veneers'),
      MH('crowns', 'Crowns'),
      { label: 'NHS: Cosmetic procedures', url: 'https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/' },
    ],
    intro: [
      'The term is used in the Gulf for a smile makeover that treats many front teeth at once, often 16 to 20 veneers or crowns. Poorly planned makeovers usually fail in one of two ways: teeth that are too thick, or a shade too white for the face.',
      'Most of the decisions (shape, length, shade, how many teeth) are made at the mock-up stage, before any tooth is prepared. Expect the dentist to check gums and bite first and to say whether whitening or aligners would reduce the number of teeth that need covering.',
      'Ask to see before-and-after photos of the dentist\'s own cases, and look at the proposed shade in daylight as well as under clinic lights.',
    ],
    goodFor: [
      'People with several worn, chipped or discoloured front teeth',
      'Patients who want a co-ordinated change rather than treating teeth one at a time',
    ],
    notIdealFor: [
      'Healthy teeth that only need whitening or minor bonding',
      'Untreated gum disease, decay or heavy grinding',
    ],
    steps: [
      { title: 'Full assessment', detail: 'Gum health, bite, existing restorations and facial proportions are reviewed.' },
      { title: 'Digital design and mock-up', detail: 'A digital plan and a trial smile let you approve shape and length.' },
      { title: 'Preparation and temporaries', detail: 'Teeth are prepared and a temporary smile is worn while the lab works.' },
      { title: 'Fit and fine-tune', detail: 'Final veneers or crowns are bonded and the bite is balanced. A night guard is often advised.' },
    ],
    price: { from: 12000, to: 100000, unit: 'for a full makeover', note: 'Depends mainly on the number of teeth and the material used.' },
    priceFactors: [
      'Number of teeth treated',
      'Composite, porcelain, E.max or zirconia',
      'Any gum contouring, whitening or orthodontics needed first',
    ],
    duration: 'Typically 2 to 4 weeks once planning is complete',
    recovery: 'Short-term sensitivity and a period of getting used to the new shape and bite.',
    risks: [
      'Over-preparation of healthy teeth',
      'Unnatural shade or bulky contours if poorly planned',
      'Gum inflammation if margins are not well finished',
    ],
    alternatives: [
      { name: 'Whitening plus bonding', note: 'Less invasive and lower cost for mostly healthy teeth.', slug: 'dental-bonding' },
      { name: 'Fewer veneers', note: 'Treating only the 6 to 10 teeth that show when you smile.', slug: 'veneers' },
    ],
    questionsToAsk: [
      'How many teeth do I actually need treated, and why?',
      'Can I see your own before-and-after cases?',
      'What shade do you recommend for my skin tone and age?',
    ],
    overviewTitle: 'What is a Hollywood smile?',
    preparation: 'A full check of gums, bite and existing fillings, photos and a digital smile design, then a trial mock-up worn in the mouth; whitening, gum treatment or aligners may come first.',
    costSummary: 'At private clinics in Dubai, a Hollywood smile with composite on 16 to 20 teeth typically costs AED 12,000 to 40,000. Porcelain or E.max on 10 upper teeth runs AED 20,000 to 50,000, and on 16 to 20 teeth AED 32,000 to 100,000. Zirconia crowns on 16 to 20 teeth cost AED 24,000 to 90,000.',
    dubaiLinkLabel: 'Hollywood smile prices and clinics in Dubai',
    aftercare: [
      'Allow a few weeks to get used to the new shape and bite; ask for an adjustment if the bite feels high.',
      'Wear the night guard if one is made for you, especially if you clench or grind.',
      'Clean the gum line carefully every day; inflamed gums around veneers or crowns spoil the look.',
      'Avoid biting hard objects and opening packets with your teeth.',
      'Book hygiene visits every 6 months and ask the dentist to check the edges of each veneer or crown.',
    ],
    lifespan: {
      title: 'How long does a Hollywood smile last?',
      paragraphs: [
        'Porcelain, E.max and zirconia restorations generally last 10 to 15 years, sometimes longer. Composite makeovers need polishing and repairs within a few years and replacement after about 5 to 7 years.',
        'It is long-lasting but not permanent. When veneers or crowns are replaced, the teeth underneath still need covering, so think of a Hollywood smile as a lifelong commitment to maintenance and future replacement costs.',
      ],
    },
    comparison: {
      title: 'Veneers vs crowns vs whitening and bonding for a smile makeover',
      columns: ['Approach', 'Suits', 'Tooth removed', 'Indicative Dubai cost'],
      rows: [
        { label: 'Whitening plus bonding', slug: 'dental-bonding', cells: ['Mostly healthy teeth with small chips or gaps', 'None or very little', 'AED 700 to 4,000 whitening, plus AED 400 to 1,500 per bonded tooth'] },
        { label: 'Composite veneers (16 to 20 teeth)', cells: ['A full change at lower cost; more upkeep', 'Little or none', 'AED 12,000 to 40,000'] },
        { label: 'Porcelain or E.max veneers', slug: 'veneers', cells: ['Worn, chipped or discoloured front teeth with good structure', 'A thin layer of enamel', 'AED 32,000 to 100,000 for 16 to 20 teeth'] },
        { label: 'Zirconia crowns', slug: 'dental-crowns', cells: ['Heavily filled or broken teeth', 'Much more, all round the tooth', 'AED 24,000 to 90,000 for 16 to 20 teeth'] },
      ],
      note: 'Crowns remove far more tooth than veneers. They are a reasonable choice for teeth that are already heavily restored, not for healthy teeth.',
    },
    sections: [
      {
        id: 'turkey',
        title: 'Is a Hollywood smile cheaper abroad?',
        paragraphs: [
          'Headline prices in Turkey and some other countries are lower than in Dubai, and many people compare the two. The price difference is only part of the decision. A makeover needs a mock-up, several visits over one to three weeks, and checks and repairs for years afterwards.',
          'Before booking abroad, ask how many teeth will be prepared and how much, which lab and material are used, what the warranty covers and who will fix a chipped veneer or a gum problem once you are back in Dubai. Some Dubai dentists decline to repair work done elsewhere or charge as for new treatment.',
        ],
      },
    ],
    faqs: [
      { q: 'How many teeth are in a Hollywood smile?', a: 'Usually the teeth that show when you smile: often 8 to 10 on the upper jaw, and sometimes the same on the lower, so 16 to 20 in total. Ask the dentist why each tooth is included.' },
      { q: 'Is a Hollywood smile permanent?', a: 'It is long-lasting but not permanent. Porcelain veneers and crowns generally need replacing after 10 to 15 years, and the underlying teeth will always need covering.' },
      { q: 'Veneers or crowns for a Hollywood smile?', a: 'Veneers keep more natural tooth and suit teeth with good structure. Crowns suit teeth that are already heavily filled or broken. A plan that crowns healthy teeth deserves a second opinion.' },
      { q: 'Does a Hollywood smile damage your teeth?', a: 'Preparing teeth removes enamel, which cannot grow back. Done conservatively and planned with a mock-up, the teeth stay healthy under the veneers; over-preparation is the main risk.' },
      { q: 'How long does a Hollywood smile take?', a: 'Typically 2 to 4 weeks from preparation to fitting, once planning is complete. Whitening, gum treatment or aligners beforehand add time.' },
      { q: 'Will it look fake?', a: 'Not if the shade, length and shape suit your face. Very white "BL" shades and thick, flat teeth are what make a smile look artificial. Ask for a mock-up and look at it in daylight.' },
      { q: 'How much is a Hollywood smile in Dubai?', a: 'Indicative private-clinic prices run from about AED 12,000 for composite on 16 to 20 teeth to AED 32,000 to 100,000 for porcelain or E.max. The Dubai guide compares quotes by number of teeth and material.' },
    ],
    related: ['veneers', 'teeth-whitening', 'dental-crowns'],
    insuranceCategory: 'cosmetic',
    tone: 'blush',
  },
  {
    slug: 'teeth-whitening',
    name: 'Teeth Whitening',
    shortName: 'Whitening',
    headingName: 'Teeth Whitening',
    h1: 'Teeth whitening: in-clinic vs home trays, results and safety',
    phrase: 'teeth whitening',
    costQuestion: 'How much does teeth whitening cost in Dubai?',
    summary:
      'Professional teeth whitening uses a peroxide gel, applied in the clinic or with custom home trays, to lighten the natural colour of teeth by several shades.',
    answer:
      'Professional teeth whitening lightens natural teeth with a peroxide gel, in the clinic or with custom trays at home. At private clinics in Dubai, take-home trays typically cost AED 700 to 1,800 and an in-clinic session AED 1,200 to 3,000. A session takes 60 to 90 minutes; trays take 1 to 2 weeks. It suits yellowing from age or coffee.',
    metaTitle: 'Teeth Whitening: In-Clinic vs Home Trays, Results & Safety',
    metaDescription:
      'In-clinic, take-home and shop whitening compared: how peroxide works, Zoom and laser, sensitivity, safety, how long results last and why crowns do not whiten.',
    alternateName: ['tooth whitening', 'teeth bleaching', 'laser teeth whitening'],
    schemaType: 'MedicalProcedure',
    procedureType: 'NoninvasiveProcedure',
    bodyLocation: 'Teeth',
    costTable: {
      caption: 'Indicative teeth whitening prices at private clinics in Dubai',
      rows: [
        { item: 'Take-home whitening (custom trays and gel)', from: 700, to: 1800, unit: 'per course' },
        { item: 'In-clinic whitening session (light- or laser-activated systems)', from: 1200, to: 3000, unit: 'per session' },
        { item: 'In-clinic session plus take-home trays', from: 1800, to: 4000, unit: 'per course' },
        { item: 'Scale and polish before whitening', from: 250, to: 800, unit: 'per visit' },
        { item: 'Top-up gel', from: 150, to: 400, unit: 'per pack' },
      ],
      note: '"Laser" whitening uses a light to activate the gel; the peroxide does the whitening. Crowns, veneers and fillings do not change colour.',
    },
    sources: [
      { label: 'NHS: Teeth whitening', url: 'https://www.nhs.uk/tests-and-treatments/teeth-whitening/' },
      MH('teeth-whitening', 'Teeth whitening'),
    ],
    intro: [
      'Whitening works by letting peroxide break down stain molecules inside the enamel. In-clinic whitening uses a stronger gel with the gums protected; take-home whitening uses custom trays with a milder gel over one to two weeks.',
      'Whitening only lightens natural tooth structure. Crowns, veneers and fillings stay the same colour, so if you have visible restorations near the front, plan for that before starting.',
      'Sensitivity during and after whitening is common and usually temporary. Your dentist can adjust strength and timing, and recommend a desensitising toothpaste.',
    ],
    goodFor: [
      'Yellowing from age, coffee, tea or smoking',
      'People planning veneers who want the remaining teeth lighter first',
    ],
    notIdealFor: [
      'Pregnant or breastfeeding patients',
      'Untreated decay or exposed roots',
      'Grey staining from certain medicines, which may need veneers instead',
    ],
    steps: [
      { title: 'Check-up and shade record', detail: 'The dentist checks for decay and gum issues and records your starting shade.' },
      { title: 'Cleaning', detail: 'A scale and polish removes surface stain so the gel works evenly.' },
      { title: 'Whitening session or trays', detail: 'Either a 60 to 90 minute in-clinic session or custom trays for home use.' },
      { title: 'Maintenance', detail: 'Occasional top-ups with your trays keep the result.' },
    ],
    price: { from: 700, to: 4000, unit: 'per course', note: 'Take-home tray kits sit at the lower end; in-clinic sessions combined with trays at the higher end.' },
    priceFactors: [
      'In-clinic system versus take-home trays, or both combined',
      'Whether a cleaning is included',
      'Number of sessions',
    ],
    duration: 'One clinic visit, or 1 to 2 weeks with home trays',
    recovery: 'Avoid strongly coloured food and drinks for 48 hours.',
    risks: [
      'Temporary sensitivity',
      'Gum irritation if gel touches soft tissue',
      'Uneven results where restorations do not whiten',
    ],
    alternatives: [
      { name: 'Scale and polish', note: 'Removes surface stain and is often enough on its own.', slug: 'teeth-cleaning' },
      { name: 'Veneers', note: 'For stains that whitening cannot shift.', slug: 'veneers' },
    ],
    questionsToAsk: [
      'Which whitening system do you use and what concentration?',
      'Are my fillings or crowns going to look different afterwards?',
      'Are custom trays included for top-ups?',
    ],
    overviewTitle: 'What is professional teeth whitening?',
    preparation: 'A check-up for decay, gum problems and exposed roots, a record of your starting shade and usually a scale and polish so the gel works evenly.',
    costSummary: 'At private clinics in Dubai, take-home whitening with custom trays typically costs AED 700 to 1,800, an in-clinic session AED 1,200 to 3,000 and the two combined AED 1,800 to 4,000. A scale and polish beforehand is AED 250 to 800 if it is not included.',
    dubaiLinkLabel: 'Teeth whitening prices and clinics in Dubai',
    aftercare: [
      'For 48 hours, avoid strongly coloured food and drink such as coffee, tea, red sauces, turmeric and cola.',
      'Use a toothpaste for sensitive teeth for a week or two if your teeth feel sensitive.',
      'Do not smoke in the first days, when teeth pick up stain most easily.',
      'Keep your custom trays for occasional top-ups, as your dentist advises.',
    ],
    lifespan: {
      title: 'How long does teeth whitening last?',
      paragraphs: [
        'Results typically last 6 months to 2 years. Coffee, tea, smoking and some spices shorten that; a straw for iced coffee and rinsing with water after dark drinks help.',
        'Occasional top-ups with your own trays and gel keep the shade. How many shades lighter teeth get varies from person to person and cannot be guaranteed in advance.',
      ],
    },
    comparison: {
      title: 'In-clinic whitening vs take-home trays vs shop products',
      columns: ['Method', 'How it works', 'Speed', 'Indicative Dubai cost'],
      rows: [
        { label: 'In-clinic (chairside, e.g. Philips Zoom)', cells: ['Stronger hydrogen peroxide gel with the gums shielded; sometimes light-activated', 'One visit of 60 to 90 minutes', 'AED 1,200 to 3,000'] },
        { label: 'Take-home trays', cells: ['Custom trays with milder carbamide or hydrogen peroxide gel', '1 to 2 weeks', 'AED 700 to 1,800'] },
        { label: 'In-clinic plus trays', cells: ['A session to start, trays to finish and maintain', '1 to 2 weeks', 'AED 1,800 to 4,000'] },
        { label: 'Strips and shop kits', cells: ['Low-strength gel on generic strips or trays', 'Several weeks; uneven results', 'Lower; no dental check'] },
      ],
      note: '"Laser" whitening uses a light to activate the gel; the peroxide does the whitening. Results with trays at home can be as good as in the chair, they just take longer.',
    },
    sections: [
      {
        id: 'restorations',
        title: 'Can you whiten crowns, veneers or fillings?',
        paragraphs: [
          'No. Whitening only lightens natural tooth. Crowns, veneers, bonding and white fillings keep their colour, so after whitening they can look darker than the teeth around them. If you have visible restorations at the front, whiten first and replace them afterwards to match, and budget for it.',
          'A single dark tooth after a root canal is a different problem. It can often be lightened from the inside (internal or non-vital bleaching), which a dentist does through the back of the tooth.',
        ],
      },
    ],
    faqs: [
      { q: 'Is teeth whitening safe?', a: 'Professional peroxide whitening is considered safe when a dentist checks your teeth first and you follow the instructions. Overuse increases sensitivity and gum irritation. It is not advised during pregnancy or breastfeeding.' },
      { q: 'How long does whitening last?', a: 'Typically 6 months to 2 years, depending on diet and habits. Occasional top-ups with custom trays extend the result.' },
      { q: 'Does teeth whitening hurt?', a: 'It should not hurt, but short, sharp twinges of sensitivity are common during and for a day or two after. Your dentist can lower the gel strength or space out sessions.' },
      { q: 'Zoom vs laser whitening: what is the difference?', a: 'Both are in-clinic systems that use a strong peroxide gel, sometimes with a light. The gel does the work; the light is the main difference. Ask which product and concentration the clinic uses.' },
      { q: 'Is home or in-clinic whitening better?', a: 'In-clinic is faster; trays at home are cheaper and give you a way to top up. Many dentists combine a session with trays. Both use peroxide and can reach similar results.' },
      { q: 'Does whitening damage enamel?', a: 'Used as directed, professional whitening does not damage enamel. Follow your dentist\'s schedule rather than adding extra sessions.' },
      { q: 'Are whitening kits from shops safe?', a: 'Over-the-counter products are weaker and generic trays can let gel touch the gums. Professional whitening is supervised and more predictable.' },
      { q: 'How much is teeth whitening in Dubai?', a: 'Indicative private-clinic prices are AED 700 to 1,800 for take-home trays and AED 1,200 to 3,000 for an in-clinic session. The Dubai whitening guide compares what packages include.' },
    ],
    related: ['teeth-cleaning', 'veneers', 'hollywood-smile'],
    insuranceCategory: 'cosmetic',
    tone: 'lemon',
  },
  {
    slug: 'root-canal',
    name: 'Root Canal Treatment',
    shortName: 'Root Canal',
    headingName: 'Root Canal Treatment',
    h1: 'Root canal treatment: what happens, does it hurt and recovery',
    phrase: 'root canal treatment',
    costQuestion: 'How much does a root canal cost in Dubai?',
    summary:
      'Root canal treatment (endodontic treatment) removes infected or inflamed pulp from inside a tooth, cleans and seals the canals, and lets you keep the tooth instead of extracting it.',
    answer:
      'Root canal treatment removes infected pulp from inside a tooth and seals the canals so the tooth can be kept. At private clinics in Dubai, it typically costs AED 1,000 to 2,500 for a front tooth and AED 1,800 to 4,500 for a molar, with the crown extra. It takes 1 to 2 visits and suits a painful, restorable tooth.',
    metaTitle: 'Root Canal Treatment: Steps, Pain, Recovery & Crowns',
    metaDescription:
      'Signs you need a root canal, what happens at each visit, whether it hurts, recovery, crowns afterwards, how long the tooth lasts and root canal vs extraction.',
    alternateName: ['endodontic treatment', 'root canal therapy'],
    schemaType: 'TherapeuticProcedure',
    bodyLocation: 'Tooth pulp and root canals',
    costTable: {
      caption: 'Indicative root canal prices at private clinics in Dubai (crown not included)',
      rows: [
        { item: 'Front tooth (usually one canal)', from: 1000, to: 2500, unit: 'per tooth' },
        { item: 'Premolar (one or two canals)', from: 1300, to: 3000, unit: 'per tooth' },
        { item: 'Molar (three or four canals)', from: 1800, to: 4500, unit: 'per tooth' },
        { item: 'Retreatment of an old root canal', from: 2500, to: 6000, unit: 'per tooth', note: 'Often done by an endodontist' },
        { item: 'Crown afterwards (usually back teeth)', from: 1500, to: 4500, unit: 'per crown' },
      ],
      note: 'X-rays and a temporary filling are sometimes charged separately. Ask for the root canal and the crown to be quoted together.',
    },
    sources: [
      { label: 'NHS: Root canal treatment', url: 'https://www.nhs.uk/tests-and-treatments/root-canal-treatment/' },
      MH('root-canals', 'Root canals'),
    ],
    intro: [
      'Inside each tooth is soft tissue called pulp. Deep decay, a crack or trauma can let bacteria reach it, causing pain, swelling or an abscess. A root canal removes that tissue, disinfects the canals and fills them.',
      'Modern root canal treatment is usually no more uncomfortable than a large filling. The pain people associate with it is normally the infection beforehand, which the treatment relieves.',
      'Back teeth that have had a root canal are more brittle, so a crown is often recommended afterwards to stop the tooth cracking.',
    ],
    goodFor: [
      'Lingering pain to hot or cold, or pain when biting',
      'An abscess or swelling linked to a tooth',
      'A tooth that is restorable and worth saving',
    ],
    notIdealFor: [
      'Teeth with too little structure left to restore, where extraction and replacement may be better',
    ],
    steps: [
      { title: 'Diagnosis', detail: 'X-rays and tests confirm which tooth is affected.' },
      { title: 'Numbing and access', detail: 'Local anaesthetic is given and a small opening made through the top of the tooth.' },
      { title: 'Cleaning and shaping', detail: 'The canals are cleaned with fine instruments and disinfecting solutions.' },
      { title: 'Filling and sealing', detail: 'Canals are filled with a rubber-like material and the access is sealed.' },
      { title: 'Crown if needed', detail: 'A crown protects back teeth from fracture.' },
    ],
    price: { from: 1000, to: 6000, unit: 'per tooth, crown extra', note: 'Molars and retreatments cost more than front teeth; the crown is usually a separate fee.' },
    priceFactors: [
      'Front tooth, premolar or molar (number of canals)',
      'Whether a specialist endodontist treats it',
      'Retreatment of an old root canal costs more',
    ],
    duration: '1 to 2 visits of about 60 to 90 minutes each',
    recovery: 'Tenderness for a few days. Avoid chewing hard food on the tooth until it is fully restored.',
    risks: [
      'Persistent infection that may need retreatment',
      'Tooth fracture if left without a crown',
      'Rarely, a broken instrument or missed canal',
    ],
    alternatives: [
      { name: 'Extraction and implant', note: 'Removes the tooth; replacement is then needed to avoid shifting.', slug: 'dental-implants' },
    ],
    questionsToAsk: [
      'Do I need a crown afterwards, and what will it cost?',
      'Is this being done by an endodontist or a general dentist?',
      'How will you know the infection has cleared?',
    ],
    overviewTitle: 'What is root canal treatment?',
    preparation: 'Tests and a periapical X-ray, sometimes a CBCT scan, to confirm which tooth is affected and how many canals it has; antibiotics are only needed for spreading infection.',
    costSummary: 'At private clinics in Dubai, root canal treatment typically costs AED 1,000 to 2,500 for a front tooth, AED 1,300 to 3,000 for a premolar and AED 1,800 to 4,500 for a molar. Retreatment of an old root canal runs AED 2,500 to 6,000, and the crown afterwards AED 1,500 to 4,500.',
    dubaiLinkLabel: 'Root canal prices and endodontists in Dubai',
    aftercare: [
      'Wait until the numbness wears off before eating, so you do not bite your cheek or tongue.',
      'Expect tenderness when biting for a few days; ibuprofen or paracetamol usually controls it if suitable for you.',
      'Do not chew hard food on the tooth until the permanent filling or crown is fitted; a temporary filling can crack.',
      'Book the crown promptly if one is advised. Back teeth left without one are prone to splitting.',
      'Call the clinic if swelling appears or grows, or pain gets worse after two or three days.',
    ],
    lifespan: {
      title: 'How long does a root-canal-treated tooth last?',
      paragraphs: [
        'A well-sealed root canal with a good crown or filling on top can keep a tooth for many years, often for life. The commonest reasons for later failure are a leaking filling that lets bacteria back in, a crack in the tooth, or a canal that was missed.',
        'If an old root canal flares up, retreatment or a small surgical procedure at the root tip (apicoectomy) can often still save the tooth. An endodontist usually handles these cases.',
      ],
    },
    comparison: {
      title: 'Root canal vs extraction and implant',
      columns: ['Option', 'What happens', 'Time', 'Indicative Dubai cost'],
      rows: [
        { label: 'Root canal and crown', cells: ['The infected pulp is removed and the tooth is kept, then capped', '1 to 2 visits, crown 1 to 2 weeks later', 'AED 3,300 to 9,000 for a molar with crown'] },
        { label: 'Extraction only', slug: 'tooth-extraction', cells: ['The tooth is removed and the gap left', 'One visit', 'AED 300 to 2,500'] },
        { label: 'Extraction and implant', slug: 'dental-implants', cells: ['The tooth is removed and replaced with an implant and crown', '3 to 9 months', 'AED 5,300 to 14,500 or more'] },
        { label: 'Extraction and bridge', slug: 'dental-bridges', cells: ['The tooth is removed and a bridge fitted on the neighbours', '2 to 6 weeks after healing', 'AED 3,900 to 14,500'] },
      ],
      note: 'Keeping a restorable tooth is usually the cheapest long-term choice. Extraction makes more sense when the tooth is cracked into the root or too broken down to rebuild.',
    },
    sections: [
      {
        id: 'signs',
        title: 'Signs you may need a root canal',
        after: 'overview',
        paragraphs: [
          'Only an examination and X-ray can confirm it, but these signs often point to an inflamed or infected pulp. If facial swelling spreads towards the eye or neck, or you have trouble breathing or swallowing, go to a hospital emergency department or call 998.',
        ],
        bullets: [
          'Pain to hot or cold that lingers for more than a few seconds after the trigger is gone',
          'Throbbing toothache that wakes you at night',
          'Pain when biting or pressing on one tooth',
          'A gum boil (small pimple) near a tooth, or a bad taste',
          'A tooth that has turned grey or dark after a knock',
        ],
      },
    ],
    faqs: [
      { q: 'Does a root canal hurt?', a: 'With local anaesthetic it should feel similar to having a filling. The pain people link with root canals is usually the infection beforehand. You may be tender for a few days afterwards.' },
      { q: 'How long does a root canal take?', a: 'Usually one or two visits of 60 to 90 minutes. Molars with several canals, or teeth with active infection, are more often done over two visits.' },
      { q: 'Can a root canal be done in one visit?', a: 'Often, yes, especially on front teeth and when there is no swelling. If infection needs time to settle, the dentist places medicine in the canals and finishes at a second visit.' },
      { q: 'Do I need a crown after a root canal?', a: 'Back teeth usually do, because they take strong biting forces and become more brittle. Front teeth with little damage can often be finished with a filling.' },
      { q: 'Is it better to pull the tooth?', a: 'Keeping a restorable tooth is usually best. Extraction is quicker, but replacing the tooth with an implant or bridge costs more over time, and leaving a gap can let teeth drift.' },
      { q: 'What is an endodontist?', a: 'A dentist with specialist training in root canal treatment. General dentists do many root canals; endodontists usually take on curved or calcified canals, retreatments and surgery at the root tip.' },
      { q: 'How much is a root canal in Dubai?', a: 'Indicative private-clinic prices are AED 1,000 to 2,500 for a front tooth and AED 1,800 to 4,500 for a molar, with the crown extra. The Dubai root canal guide lists what quotes include.' },
    ],
    related: ['dental-crowns', 'emergency-dentist', 'dental-implants'],
    insuranceCategory: 'restorative',
    tone: 'sand',
  },
  {
    slug: 'teeth-cleaning',
    name: 'Teeth Cleaning (Scale & Polish)',
    shortName: 'Cleaning',
    headingName: 'Teeth Cleaning',
    h1: 'Teeth cleaning: scale and polish vs deep cleaning',
    phrase: 'teeth cleaning',
    costQuestion: 'How much does a scale and polish cost in Dubai?',
    summary:
      'A professional scale and polish (also called a dental cleaning or hygiene visit) removes hardened plaque (tartar) and surface stains that brushing cannot shift, helping prevent gum disease and decay.',
    answer:
      'A scale and polish is a professional cleaning that removes tartar and surface stain that brushing misses, helping prevent gum disease. At private clinics in Dubai, it typically costs AED 250 to 800, or AED 350 to 1,000 with a check-up and X-rays. A visit takes 30 to 60 minutes, and most adults need one every 6 to 12 months.',
    metaTitle: 'Teeth Cleaning: Scale & Polish vs Deep Clean, How Often',
    metaDescription:
      'What happens at a scale and polish, AirFlow vs scaling vs deep cleaning for gum disease, whether it hurts, how often to go and aftercare.',
    alternateName: ['scale and polish', 'dental cleaning', 'hygienist appointment', 'dental prophylaxis'],
    schemaType: 'MedicalProcedure',
    procedureType: 'NoninvasiveProcedure',
    bodyLocation: 'Teeth and gums',
    costTable: {
      caption: 'Indicative teeth cleaning prices at private clinics in Dubai',
      rows: [
        { item: 'Scale and polish', from: 250, to: 800, unit: 'per visit' },
        { item: 'AirFlow or guided biofilm therapy', from: 400, to: 1000, unit: 'per visit' },
        { item: 'Check-up, cleaning and X-rays together', from: 350, to: 1000, unit: 'per visit' },
        { item: 'Deep cleaning (scaling and root planing) for gum disease', from: 200, to: 750, unit: 'per quarter of the mouth', note: 'See the gum disease guide' },
      ],
      note: 'Plans with a dental benefit often cover one or two cleanings a year. Ask whether X-rays are included.',
    },
    sources: [
      { label: 'NHS: Gum disease', url: 'https://www.nhs.uk/conditions/gum-disease/' },
      { label: 'NICE: Dental checks, intervals between oral health reviews (CG19)', url: 'https://www.nice.org.uk/guidance/cg19' },
      { label: 'European Federation of Periodontology: What is periodontitis?', url: 'https://www.efp.org/for-patients/what-is-periodontitis/' },
    ],
    intro: [
      'Even with good brushing, plaque hardens into tartar in places a toothbrush misses, especially behind the lower front teeth and along the gumline. A hygienist or dentist removes it with ultrasonic and hand instruments, then polishes the teeth.',
      'A scale and polish costs AED 250 to 800 in Dubai; treating the gum disease it helps prevent costs several times that. The visit also lets the dentist spot decay early, when a small filling is enough.',
      'If your gums bleed easily or you have pockets around the teeth, a deeper cleaning below the gumline may be recommended, often over more than one visit.',
    ],
    goodFor: [
      'Most adults, typically every 6 to 12 months',
      'People with bleeding gums, bad breath or visible tartar',
      'Before whitening, to get an even result',
    ],
    notIdealFor: [],
    steps: [
      { title: 'Check of gums', detail: 'The gums are checked for bleeding and pocket depth.' },
      { title: 'Scaling', detail: 'Tartar is removed with an ultrasonic scaler and hand tools.' },
      { title: 'Polishing', detail: 'Teeth are polished to remove stain and make them smoother.' },
      { title: 'Advice', detail: 'You get tailored brushing and flossing tips and a recall date.' },
    ],
    price: { from: 250, to: 1000, unit: 'per visit', note: 'Deep cleaning for gum disease is usually charged per quarter of the mouth and costs more.' },
    priceFactors: [
      'Routine scale and polish versus deep cleaning',
      'Air-polishing or stain removal add-ons',
      'Whether an examination and X-rays are bundled',
    ],
    duration: '30 to 60 minutes',
    recovery: 'None. Gums may feel tender for a day.',
    risks: ['Brief sensitivity', 'Minor gum bleeding, which settles quickly'],
    alternatives: [
      { name: 'Gum disease treatment', note: 'Deep cleaning below the gumline when pockets have formed.', slug: 'gum-treatment' },
    ],
    questionsToAsk: [
      'Do I need a deeper cleaning, and why?',
      'Is the check-up and X-ray included?',
      'How often should I come back?',
    ],
    overviewTitle: 'What is a professional teeth cleaning?',
    preparation: 'A check of the gums for bleeding and pocket depth, and X-rays if they are due, so the dentist can tell whether a routine scale and polish or a deeper clean is needed.',
    costSummary: 'At private clinics in Dubai, a scale and polish typically costs AED 250 to 800, AirFlow or guided biofilm therapy AED 400 to 1,000, and a check-up with cleaning and X-rays AED 350 to 1,000. Deep cleaning for gum disease is priced per quarter of the mouth, at AED 200 to 750 each.',
    dubaiLinkLabel: 'Teeth cleaning prices and clinics in Dubai',
    aftercare: [
      'Gums can feel tender and bleed a little for a day; keep brushing gently.',
      'If teeth feel sensitive to cold, use a sensitive toothpaste for a week or so.',
      'If fluoride varnish was applied, avoid eating and hot drinks for about 30 minutes, or as the hygienist advises.',
      'Clean between your teeth daily with floss or interdental brushes; that is where tartar returns first.',
      'Book your next cleaning at the interval your dentist suggests, usually 6 to 12 months.',
    ],
    comparison: {
      title: 'Scale and polish vs air polishing vs deep cleaning',
      columns: ['Type', 'What it does', 'Who it is for', 'Indicative Dubai cost'],
      rows: [
        { label: 'Scale and polish', cells: ['Removes tartar above and just below the gum line, then polishes', 'Most adults, every 6 to 12 months', 'AED 250 to 800'] },
        { label: 'AirFlow / guided biofilm therapy', cells: ['Air, water and fine powder remove plaque and stain, with an ultrasonic scaler for tartar', 'Heavy stain, braces, implants or a gentler feel', 'AED 400 to 1,000'] },
        { label: 'Deep cleaning (scaling and root planing)', slug: 'gum-treatment', cells: ['Cleans root surfaces inside gum pockets, usually under local anaesthetic', 'Periodontitis with pockets of 4 mm or more', 'AED 200 to 750 per quarter of the mouth'] },
      ],
      note: 'Air polishing is not a replacement for scaling when there is hard tartar; most clinics use both.',
    },
    sections: [
      {
        id: 'how-often',
        title: 'How often should you get your teeth cleaned?',
        paragraphs: [
          'Every 6 to 12 months suits most adults. The UK\'s NICE guidance sets recall intervals by individual risk rather than a fixed rule, so someone with healthy gums may go yearly while someone with gum disease, diabetes, braces or implants may need cleaning every 3 to 4 months.',
          'Signs you are due sooner: gums that bleed when you brush, visible yellow or brown deposits behind the lower front teeth, or bad breath that does not go away with brushing.',
        ],
      },
      {
        id: 'what-is-checked',
        title: 'What a hygienist looks for at a cleaning',
        paragraphs: [
          'A cleaning is also a check. Before scaling, the hygienist or dentist usually probes the gums to measure pocket depth and notes where they bleed; pockets of 4 mm or more suggest periodontitis rather than simple gingivitis and need a deeper clean. They also look for decay, worn or cracked fillings, signs of grinding and anything unusual on the tongue, cheeks or palate.',
          'Ask for your gum measurements to be written down. If they are compared at each visit, you can see whether your gums are improving, which a polished-looking smile does not tell you.',
        ],
      },
    ],
    faqs: [
      { q: 'How often should I get my teeth cleaned?', a: 'Every 6 to 12 months suits most adults. If you have gum disease or build tartar quickly, your dentist may suggest every 3 to 4 months.' },
      { q: 'Does teeth cleaning hurt?', a: 'A routine scale and polish is usually comfortable, with some scraping and vibration. Sensitive areas can be numbed. Deep cleaning is normally done under local anaesthetic.' },
      { q: 'What is the difference between scaling and deep cleaning?', a: 'A scale and polish removes tartar above and just below the gum line. A deep clean reaches further down the root surface inside gum pockets and treats gum disease.' },
      { q: 'Does teeth cleaning whiten teeth?', a: 'It removes surface stain from coffee, tea and smoking, so teeth often look brighter, but it does not change their natural colour. That needs whitening.' },
      { q: 'How long does a dental cleaning take?', a: 'About 30 to 60 minutes. A first visit with a check-up and X-rays takes longer.' },
      { q: 'Does cleaning damage enamel?', a: 'No. Professional scaling removes tartar, not enamel. Teeth can feel different afterwards simply because the tartar has gone.' },
      { q: 'How much is teeth cleaning in Dubai?', a: 'Indicative private-clinic prices are AED 250 to 800 for a scale and polish and AED 400 to 1,000 for AirFlow. The Dubai cleaning guide compares check-up packages.' },
    ],
    related: ['teeth-whitening', 'pediatric-dentistry', 'root-canal'],
    insuranceCategory: 'preventive',
    tone: 'lime',
  },
  {
    slug: 'emergency-dentist',
    name: 'Emergency Dentist',
    shortName: 'Emergency',
    headingName: 'Emergency Dentist',
    h1: 'Dental emergency: what to do now and when to see a dentist',
    phrase: 'emergency dental care',
    costQuestion: 'How much does an emergency dental visit cost in Dubai?',
    summary:
      'An emergency dentist treats urgent problems such as severe toothache, swelling, a knocked-out tooth or a broken tooth, usually the same day.',
    answer:
      'An emergency dentist treats severe toothache, facial swelling, a knocked-out or broken tooth, or bleeding that will not stop, usually the same day. At private clinics in Dubai, an emergency consultation with an X-ray typically costs AED 200 to 800, with treatment extra. The visit takes 30 to 90 minutes. Spreading swelling or breathing difficulty needs a hospital: call 998.',
    metaTitle: 'Dental Emergency: What to Do Now and When to Get Help',
    metaDescription:
      'What counts as a dental emergency, first aid for a knocked-out or broken tooth, toothache and swelling, and when to go to a dentist or hospital instead.',
    alternateName: ['urgent dental care', 'emergency dental treatment', '24 hour dentist'],
    schemaType: 'TherapeuticProcedure',
    bodyLocation: 'Teeth and gums',
    costTable: {
      caption: 'Indicative emergency dental prices at private clinics in Dubai',
      rows: [
        { item: 'Emergency consultation and X-ray', from: 200, to: 800, unit: 'per visit' },
        { item: 'Out-of-hours surcharge', from: 100, to: 500, unit: 'where charged' },
        { item: 'Pain relief: opening the tooth or draining an abscess', from: 300, to: 1500, unit: 'per tooth' },
        { item: 'Temporary filling', from: 200, to: 600, unit: 'per tooth' },
        { item: 'Simple extraction', from: 400, to: 1200, unit: 'per tooth' },
      ],
      note: 'The first visit aims to relieve pain and control infection. A root canal, crown or implant is quoted separately.',
    },
    sources: [
      { label: 'International Association of Dental Traumatology: For patients', url: 'https://iadt-dentaltrauma.org/for-patients/' },
      { label: 'NHS: Knocked-out tooth', url: 'https://www.nhs.uk/conditions/knocked-out-tooth/' },
      { label: 'NHS: Dental abscess', url: 'https://www.nhs.uk/conditions/dental-abscess/' },
      MH('dental-emergencies', 'Dental emergencies'),
    ],
    intro: [
      'Dental emergencies are usually pain, swelling, trauma or bleeding that will not stop. Private clinics in Dubai set their own hours and some keep same-day slots for urgent cases, so phone first to confirm a dentist can see you.',
      'Go straight to a hospital emergency department, or call 998 for an ambulance, if swelling is spreading to your eye or neck, you have difficulty breathing or swallowing, or there was a serious injury to the face or head.',
      'A first emergency visit aims to relieve pain and control infection. The full repair, such as a root canal or crown, is often booked separately.',
    ],
    goodFor: [
      'Severe or throbbing toothache',
      'A knocked-out or loosened adult tooth',
      'A cracked tooth, lost filling or crown with pain',
      'Facial swelling from a tooth',
    ],
    notIdealFor: [
      'Life-threatening swelling or breathing difficulty, which needs a hospital emergency department',
    ],
    steps: [
      { title: 'Call ahead', detail: 'Describe the problem so the clinic can prioritise and tell you what to bring.' },
      { title: 'Assessment', detail: 'Examination and an X-ray to find the cause.' },
      { title: 'Relief', detail: 'Pain relief, draining an abscess, a temporary filling or splinting a tooth.' },
      { title: 'Follow-up plan', detail: 'Booking the definitive treatment and, if needed, antibiotics.' },
    ],
    price: { from: 200, to: 800, unit: 'for the emergency consultation and X-ray', note: 'Any treatment done during the visit is charged on top.' },
    priceFactors: ['Out-of-hours surcharges', 'Treatment carried out on the day', 'Specialist involvement'],
    duration: '30 to 90 minutes',
    recovery: 'Depends on the cause and treatment given.',
    risks: ['Delaying care can let an infection spread'],
    alternatives: [],
    questionsToAsk: [
      'Can you see me today, and what is the consultation fee?',
      'Will you treat the problem today or only relieve the pain?',
      'Do you bill my insurance directly for emergency care?',
    ],
    overviewTitle: 'What counts as a dental emergency?',
    preparation: 'Phone the clinic first and describe the problem; bring a knocked-out tooth in milk, a list of your medicines and your insurance card.',
    costSummary: 'At private clinics in Dubai, an emergency consultation with an X-ray typically costs AED 200 to 800, plus an out-of-hours surcharge of AED 100 to 500 where one applies. Pain relief such as draining an abscess costs AED 300 to 1,500, a temporary filling AED 200 to 600 and a simple extraction AED 400 to 1,200.',
    dubaiLinkLabel: 'Emergency dentists in Dubai: hours and costs',
    aftercare: [
      'Take painkillers only as directed and finish any antibiotics you are prescribed.',
      'Keep a temporary filling or splinted tooth away from hard food until the follow-up visit.',
      'Book the definitive treatment the dentist recommends; pain relief alone rarely fixes the cause.',
      'Return or go to hospital if swelling spreads, fever develops or you struggle to swallow.',
    ],
    comparison: {
      title: 'Dentist, 24-hour clinic or hospital emergency department?',
      columns: ['Where to go', 'Go here for', 'Good to know'],
      rows: [
        { label: 'Your dentist or a same-day clinic', cells: ['Toothache, a broken tooth, a lost filling or crown, a small swelling', 'Phone first; many clinics keep same-day slots'] },
        { label: 'A late-night or 24-hour dental clinic', cells: ['The same problems outside normal hours', 'Confirm the dentist is on site before you travel; out-of-hours fees may apply'] },
        { label: 'Hospital emergency department or 998', cells: ['Swelling spreading to the eye or neck, trouble breathing or swallowing, heavy bleeding, a serious injury to the face or head', 'Hospitals treat the infection or injury; dental repair follows later'] },
      ],
    },
    sections: [
      {
        id: 'first-aid',
        title: 'What to do right now',
        after: 'overview',
        paragraphs: [
          'These steps buy time until you see a dentist. They do not replace treatment.',
        ],
        bullets: [
          'Knocked-out adult tooth: hold it by the crown, rinse briefly in milk or cold water if dirty, push it back into the socket and bite on a cloth. If you cannot, keep it in milk and get to a dentist within 30 minutes. Do not replant a baby tooth.',
          'Broken tooth: keep any pieces, rinse with warm water and cover sharp edges with sugar-free gum or dental wax.',
          'Toothache: paracetamol or ibuprofen if they are suitable for you. Do not put aspirin on the gum.',
          'Swelling: a cold pack on the outside of the face for 15 minutes at a time. Spreading swelling needs urgent care.',
          'Bleeding after an extraction: bite firmly on a rolled, damp gauze or tea bag for 20 minutes.',
        ],
      },
    ],
    faqs: [
      { q: 'What should I do if a tooth is knocked out?', a: 'Hold it by the crown, not the root. If it is dirty, rinse it briefly in milk or cold water. Replant it straight away if you can and bite on a clean cloth. If not, store it in milk and see a dentist within 30 minutes.' },
      { q: 'Can I go to a hospital for toothache?', a: 'Hospital emergency departments manage serious swelling, trauma and infection. For toothache alone, an emergency dental clinic is usually quicker and better equipped.' },
      { q: 'When is a swollen face a dental emergency?', a: 'Any swelling from a tooth needs a dentist soon. Swelling that spreads towards the eye or neck, with fever or difficulty swallowing or breathing, needs a hospital emergency department or 998 straight away.' },
      { q: 'Is a broken tooth an emergency?', a: 'It is urgent if it is painful, bleeding or the nerve is exposed. A small chip with no pain can wait for a normal appointment within a few days.' },
      { q: 'How do I get rid of tooth pain fast?', a: 'Paracetamol or ibuprofen, if suitable for you, and avoiding very hot, cold or sweet food can ease it for a while. Pain that comes back needs a dentist to find and treat the cause.' },
      { q: 'Does insurance cover emergency dental treatment?', a: 'Emergency treatment to relieve pain or control infection is the dental care most often covered, but what a basic plan pays depends on its wording. Follow-up work such as a crown is usually assessed separately.' },
      { q: 'How much does an emergency dentist cost in Dubai?', a: 'Indicative private-clinic prices are AED 200 to 800 for the consultation and X-ray, with any treatment on the day charged on top. The Dubai emergency guide covers late-night options.' },
    ],
    related: ['root-canal', 'wisdom-tooth-removal', 'dental-crowns'],
    insuranceCategory: 'emergency',
    tone: 'blush',
  },
  {
    slug: 'pediatric-dentistry',
    name: 'Children\'s Dentistry',
    shortName: 'Kids',
    headingName: 'Children\'s Dentist',
    h1: 'Children\'s dentist: first visits, prevention and treatment',
    phrase: 'children\'s dentistry',
    costQuestion: 'How much does a children\'s dental visit cost in Dubai?',
    summary:
      'Pediatric dentistry is dental care for babies, children and teens, focused on prevention, gentle treatment and keeping young patients comfortable.',
    answer:
      'A pediatric dentist looks after babies, children and teens, with a focus on prevention. At private clinics in Dubai, a child\'s check-up typically costs AED 200 to 500 and a fissure sealant AED 150 to 400 per tooth. Check-ups take 20 to 45 minutes. The first visit is advised when the first tooth appears or by age one.',
    metaTitle: 'Pediatric Dentistry: First Visits, Sealants & Fluoride',
    metaDescription:
      'When to book a child\'s first dental visit, what happens at each age, fluoride varnish and sealants, pediatric vs family dentist and help for nervous children.',
    alternateName: ['pediatric dentistry', 'paediatric dentist', 'kids dentist'],
    schemaType: 'MedicalProcedure',
    bodyLocation: 'Teeth and gums',
    costTable: {
      caption: 'Indicative children\'s dentistry prices at private clinics in Dubai',
      rows: [
        { item: 'Child\'s check-up', from: 200, to: 500, unit: 'per visit' },
        { item: 'Fluoride varnish', from: 100, to: 300, unit: 'per application' },
        { item: 'Fissure sealant', from: 150, to: 400, unit: 'per tooth' },
        { item: 'Filling on a baby tooth', from: 300, to: 900, unit: 'per tooth' },
        { item: 'Treatment under general anaesthetic', from: 4000, to: 15000, unit: 'per session, including facility fees', note: 'Only when genuinely needed' },
      ],
      note: 'A specialist pediatric dentist may charge more than a family dentist. Family plans with a dental benefit often cover check-ups.',
    },
    sources: [
      { label: 'American Academy of Pediatric Dentistry: Resources for parents', url: 'https://www.aapd.org/resources/parent/' },
      { label: 'NHS: Taking care of children\'s teeth', url: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/' },
      MH('sealants', 'Sealants'),
    ],
    intro: [
      'Children\'s teeth are smaller, have thinner enamel and decay faster than adult teeth. A pediatric dentist or family dentist focuses on prevention: check-ups, fluoride varnish, fissure sealants and diet advice.',
      'The first visit is recommended when the first tooth appears or by the first birthday. Early visits are short and mostly about getting the child comfortable in the chair.',
      'Baby teeth matter even though they fall out: they hold space for adult teeth and decay in them can cause pain and infection.',
    ],
    goodFor: [
      'First visits and routine check-ups',
      'Fissure sealants on new adult molars',
      'Nervous children who need extra time',
    ],
    notIdealFor: [],
    steps: [
      { title: 'Friendly introduction', detail: 'A short visit where the child meets the team and has a look around.' },
      { title: 'Check-up', detail: 'Teeth and gums are checked and parents get brushing and diet tips.' },
      { title: 'Prevention', detail: 'Fluoride varnish and fissure sealants where needed.' },
      { title: 'Treatment if needed', detail: 'Fillings or extractions with child-appropriate techniques, sometimes with sedation for extensive work.' },
    ],
    price: { from: 200, to: 600, unit: 'per check-up', note: 'Fillings, sealants and sedation are priced separately.' },
    priceFactors: ['Specialist pediatric dentist versus general dentist', 'Treatment needed', 'Sedation or general anaesthetic'],
    duration: '20 to 45 minutes for a check-up',
    recovery: 'None for check-ups.',
    risks: ['Anxiety, which a child-focused team helps manage'],
    alternatives: [],
    questionsToAsk: [
      'How do you help nervous children?',
      'Do you recommend fissure sealants for my child?',
      'Can I stay in the room during treatment?',
    ],
    overviewTitle: 'What does a pediatric dentist do?',
    preparation: 'Talk positively about the visit, avoid words like "hurt" or "needle", bring any previous X-rays and book a time of day when your child is usually rested.',
    costSummary: 'At private clinics in Dubai, a child\'s check-up typically costs AED 200 to 500, fluoride varnish AED 100 to 300 and a fissure sealant AED 150 to 400 per tooth. A filling on a baby tooth runs AED 300 to 900, and treatment under general anaesthetic AED 4,000 to 15,000 including facility fees.',
    dubaiLinkLabel: 'Children\'s dentists in Dubai: prices and clinics',
    aftercare: [
      'After fluoride varnish, give soft food and avoid hot drinks for a few hours, or as the dentist advises.',
      'After a filling, watch that your child does not chew a numb lip or cheek until the feeling returns.',
      'Brush twice a day with a fluoride toothpaste: a smear for under-threes, a pea-sized amount from three.',
      'Keep sugary snacks and drinks to mealtimes and avoid juice or milk in a bottle at bedtime.',
    ],
    comparison: {
      title: 'Pediatric specialist or family dentist?',
      columns: ['', 'Pediatric dentist (pedodontist)', 'Family or general dentist'],
      rows: [
        { label: 'Training', cells: ['Further specialist training in children\'s dentistry after dental school', 'Treats adults and children'] },
        { label: 'Best for', cells: ['Very young or anxious children, extensive decay, special needs, sedation or general anaesthetic', 'Routine check-ups, cleaning and simple fillings for children who cope well'] },
        { label: 'Practical point', cells: ['Often in larger clinics or hospitals; may cost more', 'The whole family can attend the same clinic'] },
      ],
    },
    sections: [
      {
        id: 'ages',
        title: 'What happens at each age',
        paragraphs: [
          'Prevention changes as children grow. This is a general guide; your dentist will tailor visits to your child\'s risk of decay.',
        ],
        bullets: [
          'First tooth to age 1: first visit, mostly a look in the mouth on your lap and advice on brushing and feeding',
          'Ages 1 to 5: check-ups every 6 to 12 months, fluoride varnish, treating early decay in baby teeth',
          'Around age 6: first adult molars appear; fissure sealants are often considered',
          'Around age 7: an orthodontic check for crowding or bite problems',
          'Around age 12: second adult molars appear and can be sealed',
        ],
      },
      {
        id: 'nervous-children',
        title: 'Helping a nervous child, and when sedation is used',
        paragraphs: [
          'Most children manage check-ups and small fillings with simple techniques: short visits, "tell-show-do" (explaining and showing each instrument before using it), praise and a parent nearby. Many clinics let a parent stay in the room; ask when you book.',
          'For a child who cannot cope or needs a lot of treatment, laughing gas (nitrous oxide) is often the next step. Extensive work in very young or very anxious children is sometimes done under general anaesthetic in a hospital or day-surgery unit, which costs AED 4,000 to 15,000 including facility fees in Dubai. Ask what the alternatives are and why general anaesthetic is recommended before agreeing.',
        ],
      },
    ],
    faqs: [
      { q: 'When should my child first see a dentist?', a: 'When the first tooth appears or by the first birthday. Early visits are short and make later ones easier.' },
      { q: 'What is the difference between a pediatric dentist and a general dentist?', a: 'A pediatric dentist has extra specialist training in treating children, including those who are very young, anxious or have special needs. Many general dentists also see children for routine care.' },
      { q: 'Do baby teeth need fillings?', a: 'Often, yes. Decay in baby teeth can cause pain and infection, and the teeth hold space for adult ones. Very small early decay may be managed with fluoride and diet changes.' },
      { q: 'Are fissure sealants worth it?', a: 'For many children, yes. They protect the grooves of back teeth, where childhood decay often starts. They are usually placed when the adult molars come through, around ages 6 and 12.' },
      { q: 'Is laughing gas safe for kids?', a: 'Nitrous oxide is widely used for children and wears off within minutes after the mask is removed. The dentist checks your child\'s health first and monitors them throughout.' },
      { q: 'How often should children see the dentist?', a: 'Usually every 6 to 12 months, depending on how likely they are to get decay. Children with past decay may be seen more often.' },
      { q: 'How do I prepare my child for the dentist?', a: 'Keep it matter-of-fact, read a picture book about a dental visit, let them practise opening wide, and avoid promising that nothing will happen. Dentists often use "tell-show-do" to explain each step.' },
      { q: 'How much is a children\'s dentist in Dubai?', a: 'Indicative private-clinic prices are AED 200 to 500 for a check-up and AED 150 to 400 per tooth for sealants. The Dubai children\'s dentist guide lists clinics and family insurance points.' },
    ],
    related: ['teeth-cleaning', 'braces', 'emergency-dentist'],
    insuranceCategory: 'pediatric',
    tone: 'lime',
  },
  {
    slug: 'wisdom-tooth-removal',
    name: 'Wisdom Tooth Removal',
    shortName: 'Wisdom Teeth',
    headingName: 'Wisdom Tooth Removal',
    h1: 'Wisdom tooth removal: surgery, recovery and aftercare',
    phrase: 'wisdom tooth removal',
    costQuestion: 'How much does wisdom tooth removal cost in Dubai?',
    summary:
      'Wisdom tooth removal is the extraction of one or more third molars, usually because they are impacted, infected or damaging neighbouring teeth.',
    answer:
      'Wisdom tooth removal takes out a third molar that is impacted, infected or damaging the tooth in front. At private clinics in Dubai, a simple extraction typically costs AED 500 to 1,500 and a surgical removal AED 1,200 to 4,500 per tooth, with sedation extra. It takes 20 to 60 minutes per tooth, plus 1 to 3 days off.',
    metaTitle: 'Wisdom Tooth Removal: Surgery, Recovery & Dry Socket',
    metaDescription:
      'When wisdom teeth need removing, simple vs surgical extraction, sedation, recovery time, what to eat, aftercare and how to avoid dry socket.',
    alternateName: ['wisdom teeth extraction', 'third molar removal'],
    schemaType: 'SurgicalProcedure',
    bodyLocation: 'Third molars and jaw',
    costTable: {
      caption: 'Indicative wisdom tooth removal prices at private clinics in Dubai',
      rows: [
        { item: 'Simple extraction (fully erupted tooth)', from: 500, to: 1500, unit: 'per tooth' },
        { item: 'Surgical removal, partly erupted or under the gum', from: 1200, to: 3000, unit: 'per tooth' },
        { item: 'Surgical removal, impacted in bone', from: 2000, to: 4500, unit: 'per tooth' },
        { item: 'IV sedation', from: 1000, to: 3000, unit: 'per session' },
        { item: 'CBCT (3D) scan', from: 300, to: 1000, unit: 'per scan', note: 'When the tooth is close to the nerve' },
      ],
      note: 'Removing several teeth in one session usually costs less per tooth. General anaesthetic in a hospital adds facility fees.',
    },
    sources: [
      { label: 'NHS: Wisdom tooth removal', url: 'https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/' },
      { label: 'NICE: Guidance on the extraction of wisdom teeth (TA1)', url: 'https://www.nice.org.uk/guidance/ta1' },
      MH('wisdom-teeth', 'Wisdom teeth'),
    ],
    intro: [
      'Wisdom teeth are the last molars to come through, usually between 17 and 25. When the jaw has no room for them, they come in at an angle or stay partly under the gum (impacted).',
      'Not every wisdom tooth needs removing. UK NICE guidance advises against removing healthy, symptom-free wisdom teeth; extraction is usually advised when there is repeated infection, decay, damage to the tooth in front, or a cyst.',
      'A simple extraction is quick. An impacted tooth needs a minor surgical procedure, which an oral surgeon or experienced dentist performs, sometimes with sedation.',
    ],
    goodFor: [
      'Repeated gum infections around a wisdom tooth (pericoronitis)',
      'Decay that cannot be cleaned or filled',
      'Damage to the second molar',
    ],
    notIdealFor: ['Healthy, fully erupted wisdom teeth that can be cleaned well'],
    steps: [
      { title: 'X-ray or 3D scan', detail: 'Shows the tooth\'s position and its relation to the nerve.' },
      { title: 'Anaesthesia', detail: 'Local anaesthetic, with sedation available for anxious patients or complex cases.' },
      { title: 'Removal', detail: 'Simple extraction, or a small incision and sectioning of the tooth if impacted.' },
      { title: 'Aftercare', detail: 'Stitches if needed, written instructions and a review appointment.' },
    ],
    price: { from: 500, to: 4500, unit: 'per tooth', note: 'Surgical removal of impacted teeth sits at the upper end; sedation is extra.' },
    priceFactors: ['Simple versus surgical extraction', 'Sedation or general anaesthetic', 'Oral surgeon versus general dentist'],
    duration: '20 to 60 minutes per tooth',
    recovery: 'Swelling peaks at 2 to 3 days; most people take 1 to 3 days off work after surgical removal.',
    risks: ['Dry socket', 'Infection', 'Temporary numbness if the tooth is close to the nerve'],
    alternatives: [
      { name: 'Monitoring', note: 'Regular X-rays to watch a symptom-free tooth.' },
    ],
    questionsToAsk: [
      'Does this tooth actually need removing, and what happens if I wait?',
      'How close is it to the nerve?',
      'Will I need sedation and time off work?',
    ],
    overviewTitle: 'What is wisdom tooth removal?',
    preparation: 'A panoramic X-ray (OPG) and, when the tooth is close to the nerve, a CBCT scan; a review of medicines, and an adult to take you home if you have sedation.',
    costSummary: 'At private clinics in Dubai, a simple wisdom tooth extraction typically costs AED 500 to 1,500, surgical removal of a partly erupted tooth AED 1,200 to 3,000 and of a tooth impacted in bone AED 2,000 to 4,500. IV sedation adds AED 1,000 to 3,000 per session and a CBCT scan AED 300 to 1,000.',
    dubaiLinkLabel: 'Wisdom tooth removal prices and clinics in Dubai',
    aftercare: [
      'Bite on gauze for 30 to 60 minutes and rest with your head raised for the first evening.',
      'Use cold packs on the cheek for the first 24 hours, 15 minutes at a time.',
      'No smoking, straws or hard rinsing for at least 3 days, to protect the blood clot and lower the risk of dry socket.',
      'From the next day, rinse gently with warm salt water after meals.',
      'Eat soft, lukewarm food such as yoghurt, soup, eggs and rice for the first few days.',
    ],
    sections: [
      {
        id: 'signs',
        title: 'Signs a wisdom tooth needs attention',
        after: 'overview',
        paragraphs: [
          'Many wisdom teeth cause no trouble and can be left. These are the problems that usually lead a dentist to suggest an X-ray and, sometimes, removal. Swelling that spreads to the cheek, eye or neck, fever or difficulty opening the mouth, swallowing or breathing needs urgent care: call 998 or go to a hospital emergency department.',
        ],
        bullets: [
          'Pain, swelling or a bad taste around a partly erupted tooth at the back (pericoronitis), especially if it keeps coming back',
          'Food trapping behind the second molar, leading to decay in either tooth',
          'Pain in the jaw or ear on one side that worsens when you bite',
          'A wisdom tooth biting into the cheek or gum',
          'A cyst or other change seen on a panoramic X-ray (OPG)',
        ],
      },
    ],
    lifespan: {
      title: 'How long is recovery after wisdom tooth removal?',
      paragraphs: [
        'After a simple extraction most people are back to normal in 2 to 3 days. After surgical removal, swelling peaks at around day 2 or 3 and settles over about a week; jaw stiffness can last a little longer. Most people take 1 to 3 days off work.',
        'Pain that gets worse rather than better around day 3 to 5, with a bad taste, is the classic sign of dry socket. Call the clinic; a dressing in the socket usually eases it quickly.',
      ],
    },
    comparison: {
      title: 'Simple vs surgical removal, and local anaesthetic vs sedation',
      columns: ['Option', 'When it is used', 'Indicative Dubai cost'],
      rows: [
        { label: 'Simple extraction', cells: ['Wisdom tooth fully through the gum', 'AED 500 to 1,500 per tooth'] },
        { label: 'Surgical, under the gum', cells: ['Tooth partly erupted; a small cut in the gum is needed', 'AED 1,200 to 3,000 per tooth'] },
        { label: 'Surgical, impacted in bone', cells: ['Tooth fully buried or angled into the tooth in front; bone removed and tooth sectioned', 'AED 2,000 to 4,500 per tooth'] },
        { label: 'IV sedation', slug: 'sedation-dentistry', cells: ['Anxiety, several teeth in one session, longer surgery', 'AED 1,000 to 3,000 per session'] },
        { label: 'General anaesthetic', cells: ['Complex cases, usually in a hospital or day-surgery unit', 'Facility and anaesthetist fees on top'] },
      ],
    },
    faqs: [
      { q: 'Do all wisdom teeth need to be removed?', a: 'No. NICE guidance in the UK advises against removing healthy, symptom-free wisdom teeth. Removal is usually advised for repeated infection, decay, damage to the tooth in front or a cyst.' },
      { q: 'How painful is wisdom tooth removal?', a: 'The procedure itself is numbed. Afterwards, soreness and swelling are normal for a few days and are usually controlled with painkillers your dentist recommends.' },
      { q: 'How long is recovery after wisdom tooth removal?', a: 'A few days after a simple extraction and about a week after surgical removal. Swelling peaks at 2 to 3 days.' },
      { q: 'What is a dry socket?', a: 'A painful condition when the blood clot is lost from the socket, usually 2 to 5 days after the extraction. Avoid smoking, straws and vigorous rinsing for the first few days to reduce the risk.' },
      { q: 'Should all four wisdom teeth be removed at once?', a: 'Sometimes it is convenient, particularly under sedation. Your dentist will advise based on which teeth are causing problems.' },
      { q: 'What can I eat after wisdom tooth extraction?', a: 'Soft, lukewarm food such as yoghurt, soup, scrambled eggs, rice and mashed potato. Avoid crunchy, spicy and very hot food until the sockets have closed over.' },
      { q: 'How much does wisdom tooth removal cost in Dubai?', a: 'Indicative private-clinic prices are AED 500 to 1,500 for a simple extraction and AED 1,200 to 4,500 for surgical removal per tooth, with sedation extra. The Dubai guide lists what quotes include.' },
    ],
    related: ['emergency-dentist', 'dental-implants', 'root-canal'],
    insuranceCategory: 'surgical',
    tone: 'sky',
  },
  {
    slug: 'dental-crowns',
    name: 'Dental Crowns',
    shortName: 'Crowns',
    headingName: 'Dental Crowns',
    h1: 'Dental crowns: materials, process and how long they last',
    phrase: 'dental crowns',
    costQuestion: 'How much does a dental crown cost in Dubai?',
    summary:
      'A dental crown (also called a cap) is a custom cover for a damaged or weakened tooth that restores its shape, strength and appearance.',
    answer:
      'A dental crown is a custom cap that covers a cracked, heavily filled or root-treated tooth. At private clinics in Dubai, a crown typically costs AED 1,200 to 2,500 in porcelain fused to metal, AED 1,500 to 3,500 in zirconia and AED 1,800 to 4,500 in E.max. It takes one same-day visit or two visits 1 to 2 weeks apart.',
    metaTitle: 'Dental Crowns: Zirconia vs E.max vs PFM, Lifespan & Steps',
    metaDescription:
      'When you need a crown instead of a filling, zirconia vs E.max vs PFM vs same-day crowns, the fitting process, aftercare and how long crowns last.',
    alternateName: ['tooth crown', 'dental cap', 'zirconia crown', 'E.max crown'],
    schemaType: 'TherapeuticProcedure',
    bodyLocation: 'Teeth',
    costTable: {
      caption: 'Indicative dental crown prices at private clinics in Dubai',
      rows: [
        { item: 'Porcelain fused to metal (PFM)', from: 1200, to: 2500, unit: 'per crown' },
        { item: 'Full zirconia', from: 1500, to: 3500, unit: 'per crown', note: 'Strong; often used on back teeth' },
        { item: 'E.max (lithium disilicate) or layered zirconia', from: 1800, to: 4500, unit: 'per crown', note: 'Often chosen for front teeth' },
        { item: 'Same-day milled crown', from: 1800, to: 4000, unit: 'per crown' },
        { item: 'Core build-up or post before the crown', from: 300, to: 1200, unit: 'per tooth' },
      ],
      note: 'A root canal, if needed first, is quoted separately. Ask whether the temporary crown is included.',
    },
    sources: [
      MH('crowns', 'Crowns'),
      { label: 'NHS: Root canal treatment (crowns after treatment)', url: 'https://www.nhs.uk/tests-and-treatments/root-canal-treatment/' },
    ],
    intro: [
      'Crowns protect teeth that are cracked, heavily filled or root-canal treated, and they cap dental implants. The tooth is shaped, scanned, and a crown is made to fit over it.',
      'Zirconia is very strong and suits back teeth; lithium disilicate (E.max) and layered porcelain give the most natural look for front teeth. Metal-based crowns are now less common but still durable.',
      'Clinics with an in-house milling unit can make and fit a crown the same day. Clinics that use an external lab fit a temporary crown for a week or two while the final one is made.',
    ],
    goodFor: ['Cracked or heavily filled teeth', 'Back teeth after a root canal', 'Covering an implant'],
    notIdealFor: ['Teeth that only need a small filling'],
    steps: [
      { title: 'Preparation', detail: 'The tooth is numbed and shaped to make room for the crown.' },
      { title: 'Scan or impression', detail: 'A digital scan or mould is taken and a shade chosen.' },
      { title: 'Temporary crown', detail: 'Protects the tooth while the final crown is made, unless it is milled same-day.' },
      { title: 'Fitting', detail: 'The crown is checked for fit and bite, then cemented or bonded.' },
    ],
    price: { from: 1200, to: 4500, unit: 'per crown', note: 'Zirconia and E.max cost more than metal-based crowns.' },
    priceFactors: ['Material', 'Same-day milling versus external lab', 'Any build-up or post needed first'],
    duration: 'One visit with same-day milling, or two visits about 1 to 2 weeks apart',
    recovery: 'Minor sensitivity for a few days.',
    risks: ['Sensitivity', 'Chipping of porcelain', 'Decay at the edge if hygiene is poor'],
    alternatives: [
      { name: 'Onlay', note: 'A partial crown that keeps more natural tooth.' },
      { name: 'Large filling', note: 'Cheaper short-term, but weaker on heavily damaged teeth.', slug: 'dental-fillings' },
    ],
    questionsToAsk: ['Which material do you recommend for this tooth, and why?', 'Is the crown made on site or by a lab?', 'Is there a guarantee?'],
    overviewTitle: 'What is a dental crown?',
    preparation: 'An examination and X-ray to check the root and nerve; a root canal or core build-up is done first if needed, and the shade is chosen in daylight before preparation.',
    costSummary: 'At private clinics in Dubai, a porcelain-fused-to-metal crown typically costs AED 1,200 to 2,500, full zirconia AED 1,500 to 3,500 and E.max or layered zirconia AED 1,800 to 4,500. A same-day milled crown runs AED 1,800 to 4,000, and a core build-up or post AED 300 to 1,200.',
    dubaiLinkLabel: 'Dental crown prices and clinics in Dubai',
    aftercare: [
      'With a temporary crown, avoid sticky food and floss by sliding the floss out sideways rather than pulling up.',
      'Expect some sensitivity to hot and cold for a few days after the final crown is fitted.',
      'If the bite feels high after the numbness wears off, go back for an adjustment; a high crown can make the tooth ache.',
      'Clean the gum line around the crown carefully; decay at the edge is the most common long-term problem.',
    ],
    lifespan: {
      title: 'How long do dental crowns last?',
      paragraphs: [
        'Crowns commonly last 10 to 15 years, and many last longer. Zirconia is the most resistant to chipping; layered porcelain and E.max look more natural but can chip under heavy grinding.',
        'Crowns rarely fail because the material wears out. More often new decay starts at the edge, the gum recedes and shows the margin, or the tooth underneath fractures. Regular check-ups catch these early.',
      ],
    },
    comparison: {
      title: 'Zirconia vs E.max vs PFM vs same-day crowns',
      columns: ['Material', 'Strengths', 'Watch out for', 'Indicative Dubai cost'],
      rows: [
        { label: 'Full zirconia', cells: ['Very strong; suits back teeth and people who grind', 'More opaque than E.max on front teeth', 'AED 1,500 to 3,500'] },
        { label: 'E.max or layered zirconia', cells: ['Translucent and natural-looking; often chosen for front teeth', 'Can chip under heavy biting forces', 'AED 1,800 to 4,500'] },
        { label: 'Porcelain fused to metal (PFM)', cells: ['Long track record; strong', 'A grey line can show at the gum over time', 'AED 1,200 to 2,500'] },
        { label: 'Same-day milled (CAD/CAM, e.g. CEREC)', cells: ['Scanned, milled and fitted in one visit; no temporary', 'Fewer shade layers than a lab-made crown', 'AED 1,800 to 4,000'] },
      ],
      note: 'Gold and full-metal crowns are still made and are very durable on back teeth, but few people in Dubai choose them for appearance reasons.',
    },
    sections: [
      {
        id: 'when-needed',
        title: 'When do you need a crown instead of a filling?',
        paragraphs: [
          'A filling replaces a missing part of a tooth; a crown wraps around what is left to hold it together. Dentists usually suggest a crown when a cavity or old filling takes up more than about half the tooth, a cusp has cracked off, or a back tooth has had a root canal.',
          'An onlay is a middle path: a lab-made or milled piece that covers only the damaged cusps and keeps more natural tooth. Ask whether an onlay is possible before agreeing to a full crown.',
        ],
      },
    ],
    faqs: [
      { q: 'How long does a crown last?', a: 'Commonly 10 to 15 years or more, depending on material, bite forces and how well the edge is kept clean.' },
      { q: 'Which crown material is best?', a: 'There is no single best. Zirconia suits back teeth and grinders; E.max often looks best on front teeth; PFM is a lower-cost, proven option. Your dentist should explain the choice for each tooth.' },
      { q: 'Zirconia or E.max: what is the difference?', a: 'Zirconia is stronger and suits back teeth and people who grind. E.max is more translucent and is often chosen for front teeth.' },
      { q: 'Does getting a crown hurt?', a: 'The tooth is numbed while it is prepared. It may feel sensitive for a few days afterwards.' },
      { q: 'Do I need a crown after a root canal?', a: 'Usually on back teeth, because they become brittle and take strong biting forces. Front teeth with little damage can often be finished with a filling.' },
      { q: 'Can you get a crown in one day?', a: 'Yes, at clinics with an in-house scanner and milling unit. Otherwise you wear a temporary crown for 1 to 2 weeks while a lab makes the final one.' },
      { q: 'How much is a crown in Dubai?', a: 'Indicative private-clinic prices are AED 1,200 to 2,500 for PFM, AED 1,500 to 3,500 for zirconia and AED 1,800 to 4,500 for E.max. The Dubai crowns guide lists what quotes include.' },
    ],
    related: ['root-canal', 'dental-implants', 'veneers'],
    insuranceCategory: 'restorative',
    tone: 'sand',
  },
];

/**
 * Fields added on top of the guides in servicesExtra.ts (headings, cost
 * tables, sources and schema type), kept here so that file stays as written.
 * Ranges match each guide's own price note.
 */
const extraEnrichment: Record<string, Partial<ServiceContent> & { costTable: CostTable }> = {
  'all-on-4-implants': {
    headingName: 'All-on-4 Implants',
    h1: 'All-on-4 implants in Dubai: process, cost per arch and recovery',
    phrase: 'All-on-4 implants',
    costQuestion: 'How much do All-on-4 implants cost in Dubai?',
    alternateName: ['full-arch implants', 'All-on-6', 'implant-supported bridge', 'teeth in a day'],
    schemaType: 'SurgicalProcedure',
    bodyLocation: 'Jaw bone',
    costTable: {
      caption: 'Indicative All-on-4 and full-arch implant prices at private clinics in Dubai',
      rows: [
        { item: 'Full arch on four to six implants, temporary and final bridge', from: 25000, to: 65000, unit: 'per arch' },
        { item: 'Implant-retained overdenture (removable, clips on)', from: 15000, to: 35000, unit: 'per arch, including implants' },
        { item: 'CBCT (3D) scan', from: 300, to: 1000, unit: 'per scan' },
        { item: 'IV sedation', from: 1000, to: 3000, unit: 'per session' },
      ],
      note: 'Some quotes cover the temporary bridge only. Ask for the final bridge material (acrylic or zirconia) and any extractions to be listed.',
    },
    sources: [MH('implants', 'Dental implants'), { label: 'International Team for Implantology (ITI)', url: 'https://www.iti.org/' }, DHA],
  },
  'gum-treatment': {
    headingName: 'Gum Disease Treatment',
    h1: 'Gum disease treatment in Dubai: deep cleaning, periodontists and cost',
    phrase: 'gum disease treatment',
    costQuestion: 'How much does gum disease treatment cost in Dubai?',
    alternateName: ['periodontal treatment', 'deep cleaning', 'scaling and root planing'],
    schemaType: 'TherapeuticProcedure',
    bodyLocation: 'Gums and supporting bone',
    costTable: {
      caption: 'Indicative gum disease treatment prices at private clinics in Dubai',
      rows: [
        { item: 'Full-mouth deep clean (scaling and root planing)', from: 600, to: 3000, unit: 'per course' },
        { item: 'Deep cleaning charged by section', from: 200, to: 750, unit: 'per quarter of the mouth' },
        { item: 'Periodontal review and re-measurement', from: 200, to: 600, unit: 'per visit' },
        { item: 'Gum surgery or grafting by a periodontist', from: 2000, to: 8000, unit: 'per area', note: 'Only for advanced cases' },
      ],
      note: 'Ask for your pocket measurements and a written plan before agreeing to treatment.',
    },
    sources: [
      { label: 'NHS: Gum disease', url: 'https://www.nhs.uk/conditions/gum-disease/' },
      { label: 'European Federation of Periodontology: What is periodontitis?', url: 'https://www.efp.org/for-patients/what-is-periodontitis/' },
      { label: 'American Academy of Periodontology: For patients', url: 'https://www.perio.org/for-patients/' },
      MH('gum-disease', 'Gum disease'),
    ],
  },
  'tooth-extraction': {
    headingName: 'Tooth Extraction',
    h1: 'Tooth extraction in Dubai: procedure, cost and aftercare',
    phrase: 'a tooth extraction',
    costQuestion: 'How much does a tooth extraction cost in Dubai?',
    alternateName: ['tooth removal', 'dental extraction', 'pulling a tooth'],
    schemaType: 'SurgicalProcedure',
    bodyLocation: 'Teeth and jaw',
    costTable: {
      caption: 'Indicative tooth extraction prices at private clinics in Dubai',
      rows: [
        { item: 'Simple extraction', from: 300, to: 1000, unit: 'per tooth' },
        { item: 'Surgical extraction (broken or buried root)', from: 1000, to: 2500, unit: 'per tooth' },
        { item: 'Bone graft to preserve the socket', from: 1500, to: 5000, unit: 'per site', note: 'If an implant is planned' },
        { item: 'IV sedation', from: 1000, to: 3000, unit: 'per session' },
      ],
      note: 'Wisdom teeth are priced in their own guide. Ask what replacement the dentist suggests and its cost before the tooth comes out.',
    },
    sources: [MH('extractions', 'Extractions'), { label: 'NHS: Dental abscess', url: 'https://www.nhs.uk/conditions/dental-abscess/' }],
  },
  'dental-fillings': {
    headingName: 'Dental Fillings',
    h1: 'Dental fillings in Dubai: types, cost and what to expect',
    phrase: 'dental fillings',
    costQuestion: 'How much does a dental filling cost in Dubai?',
    alternateName: ['tooth filling', 'white filling', 'composite filling'],
    schemaType: 'TherapeuticProcedure',
    bodyLocation: 'Teeth',
    costTable: {
      caption: 'Indicative dental filling prices at private clinics in Dubai',
      rows: [
        { item: 'Glass ionomer filling', from: 250, to: 500, unit: 'per tooth' },
        { item: 'Small composite (white) filling', from: 300, to: 600, unit: 'per tooth' },
        { item: 'Large composite filling on a back tooth', from: 500, to: 900, unit: 'per tooth' },
        { item: 'Inlay or onlay (lab-made)', from: 1500, to: 3500, unit: 'per tooth', note: 'For larger cavities' },
      ],
      note: 'X-rays are sometimes charged separately. Plans with a dental benefit usually cover fillings with a co-payment.',
    },
    sources: [
      { label: 'NHS: Tooth decay', url: 'https://www.nhs.uk/conditions/tooth-decay/' },
      MH('cavities', 'Cavities'),
    ],
  },
  dentures: {
    headingName: 'Dentures',
    h1: 'Dentures in Dubai: types, cost and implant options',
    phrase: 'dentures',
    costQuestion: 'How much do dentures cost in Dubai?',
    alternateName: ['false teeth', 'partial denture', 'full denture', 'overdenture'],
    schemaType: 'TherapeuticProcedure',
    bodyLocation: 'Jaw and gums',
    costTable: {
      caption: 'Indicative denture prices at private clinics in Dubai',
      rows: [
        { item: 'Acrylic partial denture', from: 1500, to: 3500, unit: 'per arch' },
        { item: 'Cast-metal (chrome) partial denture', from: 3000, to: 6000, unit: 'per arch' },
        { item: 'Full denture', from: 2500, to: 8000, unit: 'per arch' },
        { item: 'Implant-retained overdenture', from: 15000, to: 35000, unit: 'per arch, including implants' },
        { item: 'Reline or repair', from: 300, to: 1200, unit: 'per denture' },
      ],
      note: 'Premium materials and extra try-in visits sit at the upper end. Ask whether adjustments in the first months are included.',
    },
    sources: [
      { label: 'NHS: Dentures', url: 'https://www.nhs.uk/tests-and-treatments/dentures/' },
      MH('dentures', 'Dentures'),
    ],
  },
  'dental-bridges': {
    headingName: 'Dental Bridges',
    h1: 'Dental bridges in Dubai: types, cost and alternatives',
    phrase: 'dental bridges',
    costQuestion: 'How much does a dental bridge cost in Dubai?',
    alternateName: ['tooth bridge', 'fixed bridge', 'Maryland bridge'],
    schemaType: 'TherapeuticProcedure',
    bodyLocation: 'Teeth',
    costTable: {
      caption: 'Indicative dental bridge prices at private clinics in Dubai',
      rows: [
        { item: 'Bridge unit, porcelain fused to metal', from: 1200, to: 2500, unit: 'per unit' },
        { item: 'Bridge unit, zirconia or E.max', from: 1500, to: 4000, unit: 'per unit' },
        { item: 'Three-unit bridge replacing one tooth', from: 3600, to: 12000, unit: 'per bridge' },
        { item: 'Resin-bonded (Maryland) bridge', from: 1500, to: 4000, unit: 'per bridge' },
      ],
      note: 'Implant bridges also include implant fees. Ask how many units the quote covers.',
    },
    sources: [MH('bridges', 'Bridges'), MH('crowns', 'Crowns')],
  },
  'dental-bonding': {
    headingName: 'Dental Bonding',
    h1: 'Composite bonding in Dubai: cost, results and lifespan',
    phrase: 'dental bonding',
    costQuestion: 'How much does dental bonding cost in Dubai?',
    alternateName: ['composite bonding', 'tooth bonding', 'edge bonding'],
    schemaType: 'MedicalProcedure',
    procedureType: 'NoninvasiveProcedure',
    bodyLocation: 'Front teeth',
    costTable: {
      caption: 'Indicative dental bonding prices at private clinics in Dubai',
      rows: [
        { item: 'Small chip repair', from: 400, to: 800, unit: 'per tooth' },
        { item: 'Gap closing or edge reshaping', from: 600, to: 1200, unit: 'per tooth' },
        { item: 'Full-coverage composite (composite veneer)', from: 800, to: 1500, unit: 'per tooth', note: 'See the veneers guide for lab-made options' },
      ],
      note: 'Bonding usually needs polishing or repair after a few years. Ask whether a review and polish visit is included.',
    },
    sources: [MH('veneers', 'Veneers'), { label: 'NHS: Chipped, broken or cracked tooth', url: 'https://www.nhs.uk/conditions/chipped-broken-or-cracked-tooth/' }],
  },
  'sedation-dentistry': {
    headingName: 'Sedation Dentistry',
    h1: 'Sedation dentistry in Dubai: options, cost and safety',
    phrase: 'sedation dentistry',
    costQuestion: 'How much does dental sedation cost in Dubai?',
    alternateName: ['sleep dentistry', 'IV sedation', 'laughing gas', 'conscious sedation'],
    schemaType: 'MedicalProcedure',
    costTable: {
      caption: 'Indicative dental sedation prices at private clinics in Dubai (on top of treatment)',
      rows: [
        { item: 'Laughing gas (nitrous oxide)', from: 300, to: 800, unit: 'per session' },
        { item: 'Oral sedation (tablet)', from: 300, to: 1000, unit: 'per session' },
        { item: 'IV sedation', from: 1000, to: 3000, unit: 'per session' },
        { item: 'General anaesthetic in a hospital or day-surgery unit', from: 4000, to: 15000, unit: 'per session, including facility fees', note: 'For extensive work or special needs' },
      ],
      note: 'Sedation is priced separately from the dental treatment. Ask who gives and monitors the sedation and what fees the hospital adds.',
    },
    sources: [
      MH('anesthesia-and-sedation', 'Anesthesia and sedation'),
      { label: 'NHS: General anaesthesia', url: 'https://www.nhs.uk/tests-and-treatments/general-anaesthesia/' },
      DHA,
    ],
  },
};

export const services: ServiceContent[] = [
  ...coreServices,
  // The extra guide's own fields win; enrichment only fills fields it leaves unset.
  ...extraServices.map((s) => ({ ...extraEnrichment[s.slug], ...s })),
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** Name for titles and headings. Never use shortName (a chip label) here. */
export const headingOf = (s: ServiceContent) => s.headingName ?? s.name;
/** Mid-sentence form, e.g. "dental implants", "Invisalign", "a Hollywood smile". */
export const phraseOf = (s: ServiceContent) => s.phrase ?? s.name.toLowerCase();
/** The quotable answer under the H1 (falls back to the summary). */
export const answerOf = (s: ServiceContent) => s.answer ?? s.summary;
export const costQuestionOf = (s: ServiceContent) => s.costQuestion ?? `How much does ${phraseOf(s)} cost in Dubai?`;
/** Cost table, or a one-row table built from the overall range. */
export const costTableOf = (s: ServiceContent): CostTable =>
  s.costTable ?? {
    caption: `Indicative ${phraseOf(s)} prices at private clinics in Dubai`,
    rows: [{ item: headingOf(s), from: s.price.from, to: s.price.to, unit: s.price.unit }],
    note: s.price.note,
  };

/** Services that have hand-written service + emirate guides */
export const LOCAL_GUIDE_SERVICES = [
  'dental-implants',
  'invisalign',
  'braces',
  'veneers',
  'hollywood-smile',
  'teeth-whitening',
  'root-canal',
  'teeth-cleaning',
  'emergency-dentist',
  'pediatric-dentistry',
  'wisdom-tooth-removal',
  'dental-crowns',
];

