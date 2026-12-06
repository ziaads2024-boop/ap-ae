import type { AreaServiceNote } from './types';

// Area + treatment notes for Karama, Oud Metha, Bur Dubai, Dubai Healthcare
// City and Dubai Silicon Oasis. Prices follow the ranges in
// src/content/services.ts and are indicative, not quotes.

export const notesD: AreaServiceNote[] = [
  // ---------------------------------------------------------------- Karama
  {
    area: 'karama',
    service: 'veneers',
    metaTitle: 'Veneers in Karama, Dubai: Prices & Clinics',
    metaDescription:
      'Composite and porcelain veneers in Karama: indicative AED prices per tooth, how local clinics quote, metro access and what to confirm before you agree.',
    answer:
      'Veneers in Karama are offered by general and cosmetic dentists in the neighbourhood\'s many small clinics. Typical Dubai prices are AED 800 to 2,000 per tooth for composite and AED 2,000 to 5,000 for porcelain or E.max. Karama quotes often sit towards the lower end, so check which material and lab the price covers before comparing clinics.',
    local: [
      'Most Karama dental clinics occupy a floor or two in the low-rise blocks around Karama Centre and the old market streets, often inside a polyclinic that also runs GP and dermatology rooms. Many are long-established, and the dentist who places your veneers is frequently also the one doing everyone\'s fillings and cleanings. That is fine for composite work, which is built up by hand in one sitting. For porcelain or E.max, ask whether the clinic has a dentist with a cosmetic or prosthodontic background and which dental lab makes the shells.',
      'Veneer quotes in Karama tend to be competitive, partly because of how many clinics sit within a few streets of each other. A low figure can mean composite rather than porcelain, fewer teeth than you expected, or a mock-up charged separately. Ask for the price per tooth, the material and the number of teeth in writing.',
      'Porcelain veneers need at least two visits: preparation and impressions or a scan, then fitting one to three weeks later. ADCB station on the Red Line and Oud Metha on the Green Line put most clinics within a short walk, which helps when you are coming back several times. Evening street parking is hard to find, so the metro is often the calmer option.',
      'Staff in Karama clinics commonly speak Hindi, Malayalam, Tamil, Urdu, Tagalog and Arabic as well as English. If you want to discuss shade, shape and how much enamel will be removed in your own language, ask when you book. Check the dentist\'s DHA licence on Sheryan before you start.',
    ],
    tips: [
      'Ask for a printed or digital mock-up before any enamel is removed.',
      'Get the material (composite, porcelain or E.max) and the lab named on the quote.',
      'Take the metro to ADCB or Oud Metha station for the fitting visit rather than hunting for evening parking.',
      'Cosmetic veneers are rarely covered by insurance, so ask about payment plans up front.',
    ],
    faqs: [
      { q: 'How much do veneers cost in Karama?', a: 'Indicative Dubai prices are AED 800 to 2,000 per tooth for composite and AED 2,000 to 5,000 for porcelain or E.max. Karama clinics often quote towards the lower end, but confirm the material and number of teeth.' },
      { q: 'Can I get veneers in one day in Karama?', a: 'Composite veneers are usually done in a single visit. Porcelain or E.max veneers need a second appointment once the lab has made them, usually one to three weeks later.' },
      { q: 'Which metro station is closest to Karama dental clinics?', a: 'ADCB station on the Red Line and Oud Metha station on the Green Line serve most of Karama. BurJuman interchange is also within walking distance of the western side.' },
    ],
  },
  {
    area: 'karama',
    service: 'invisalign',
    metaTitle: 'Invisalign in Karama: Cost & Clinics Nearby',
    metaDescription:
      'Invisalign and clear aligners in Karama, Dubai: indicative AED prices by case, what a lower quote may leave out, review visits and getting there by metro.',
    answer:
      'Several Karama clinics offer Invisalign and other clear aligners, usually through a general dentist or a visiting orthodontist. In Dubai, a short Invisalign course typically costs AED 6,000 to 12,000 and a comprehensive case AED 14,000 to 25,000. Other aligner brands can start lower. Ask who plans your case and whether refinements and retainers are included.',
    local: [
      'Clear aligner treatment in Karama is often run by a general dentist who is certified to prescribe Invisalign, with an orthodontist visiting on set days in some practices. Both routes are legitimate, but they suit different cases. Mild crowding or a small gap can be handled well by an experienced general dentist; a deep bite, crossbite or jaw-related problem is better planned by an orthodontist. Ask which one will sign off your ClinCheck plan, the digital simulation of how your teeth will move.',
      'Karama is known for good-value care, and aligner prices here tend to follow that pattern. Lower quotes are sometimes for a non-Invisalign brand, a single arch, or a capped number of trays. None of that is wrong, but you should know which you are paying for. Retainers after treatment cost AED 800 to 2,500 a set when they are not bundled.',
      'You will be back every six to ten weeks for checks and new trays. For people who work in Bur Dubai, Deira or along Sheikh Zayed Road, a clinic near ADCB station on the Red Line or Oud Metha on the Green Line can fit into a lunch break. Saturday mornings fill quickly.',
    ],
    tips: [
      'Ask whether the quote is for Invisalign or another aligner brand.',
      'Confirm how many refinement trays are included before you sign.',
      'Book review visits close to your metro route so you do not skip them.',
      'Ask the clinic to check whether your insurance covers orthodontics at all; many Dubai plans do not for adults.',
    ],
    faqs: [
      { q: 'What does Invisalign cost in Karama?', a: 'Typical Dubai prices are AED 6,000 to 12,000 for a short course and AED 14,000 to 25,000 for a comprehensive case. Karama clinics are often competitive, so compare what each quote includes.' },
      { q: 'Do Karama clinics have orthodontists for Invisalign?', a: 'Some do, and others use a certified general dentist or a visiting orthodontist. Ask who designs and supervises your plan, and check their DHA licence and title on Sheryan.' },
      { q: 'How often will I need to visit during aligner treatment?', a: 'Usually every six to ten weeks for a check and new trays, plus a final visit for retainers.' },
    ],
  },
  {
    area: 'karama',
    service: 'dental-implants',
    metaTitle: 'Dental Implants in Karama: Cost & What to Ask',
    metaDescription:
      'Dental implants in Karama, Dubai: indicative AED prices per tooth, CBCT scans and grafts, who places implants in local clinics, and checks before surgery.',
    answer:
      'A single dental implant with abutment and crown typically costs AED 5,000 to 12,000 in Dubai, and Karama quotes often land in the lower half. Treatment takes three to nine months over four to six visits. In Karama, confirm who places the implant, which implant brand is used, and whether the CBCT scan and crown are in the price.',
    local: [
      'Karama has plenty of clinics advertising implants, and the headline prices can look very different from one street to the next. The gap usually comes down to the implant system, whether the crown is zirconia or porcelain fused to metal, and whether the scan, abutment and temporary tooth are included. Ask for a line-by-line quote. A bone graft adds AED 1,500 to 5,000 per site if your jaw needs building up.',
      'Implant surgery should be done by a dentist trained in implantology, often an oral surgeon, periodontist or prosthodontist. In a small Karama practice that may be a visiting specialist who comes in on certain days, so your surgery date can depend on their schedule. That is normal, but check their name and title on Sheryan, the DHA licensing portal, before the day.',
      'You need a 3D CBCT scan before placement. Some Karama clinics have their own scanner; others send you to a radiology centre nearby, which adds a short trip and a separate bill of AED 300 to 1,000. After surgery, plan to rest that evening rather than taking the metro back to the office. ADCB and Oud Metha stations are fine for the later, shorter visits.',
    ],
    tips: [
      'Ask which implant brand is used and whether its parts are easy to source later.',
      'Get the scan, abutment, crown and review visits listed on one quote.',
      'Find out whether the surgeon is in the clinic every day or visits on set days.',
      'Ask your insurer early; many Dubai plans exclude implants or need pre-approval.',
    ],
    faqs: [
      { q: 'How much is a dental implant in Karama?', a: 'Indicative Dubai prices are AED 5,000 to 12,000 per tooth including abutment and crown. Karama clinics often quote at the lower end, so compare brands and what is included.' },
      { q: 'Is a cheaper implant in Karama lower quality?', a: 'Not necessarily. Price differences often reflect the implant system and what the quote covers. Ask for the brand, the surgeon\'s qualifications and a full itemised quote.' },
      { q: 'How long does implant treatment take?', a: 'Usually three to nine months from placement to final crown, longer if a bone graft is needed first.' },
    ],
  },
  {
    area: 'karama',
    service: 'pediatric-dentistry',
    metaTitle: 'Kids\' Dentist in Karama: Visits & Prices',
    metaDescription:
      'Children\'s dentistry in Karama, Dubai: check-up and sealant prices, family clinics with multilingual staff, timing and choosing a pediatric dentist.',
    answer:
      'Many Karama clinics see children alongside adults, and a few have a dedicated pediatric dentist. In Dubai, a child\'s check-up typically costs AED 200 to 500 and a fissure sealant AED 150 to 400 per tooth. Karama works well for families who want a dentist who speaks their home language; ask whether a pediatric specialist or a general dentist will see your child.',
    local: [
      'Karama is a family neighbourhood as much as a shopping district, and its clinics reflect that. A typical set-up is a family dental practice where the same team sees parents and children, sometimes with a pediatric dentist working certain days of the week. For routine check-ups, fluoride varnish and small fillings, a gentle general dentist is often enough. For a very anxious child, extensive decay or treatment that may need sedation, ask specifically for a pediatric specialist.',
      'Language matters more with children than with adults. Karama clinics often have staff who speak Malayalam, Tamil, Hindi, Urdu, Tagalog or Arabic, which can make a first visit much easier for a young child. Mention it when you book so the right person is on shift.',
      'After-school slots between four and seven are the first to go, and Saturday mornings are similar. If your child is small, a morning visit before nursery tends to go better than a tired evening one. Clinics around Karama Centre are a short walk from ADCB metro station; with a pushchair, check whether the building has a lift, since some older blocks have narrow stairs.',
    ],
    tips: [
      'Ask whether a pediatric specialist or a general dentist will see your child.',
      'Request a staff member who speaks your child\'s first language.',
      'Check for a lift if you are bringing a pushchair to an older building.',
      'Bring your insurance card; many family plans cover children\'s check-ups.',
    ],
    faqs: [
      { q: 'How much is a children\'s dental check-up in Karama?', a: 'Typical Dubai prices are AED 200 to 500 per check-up. Fillings, sealants and fluoride are priced separately.' },
      { q: 'Are there pediatric dentists in Karama?', a: 'Some clinics have a pediatric dentist, sometimes on set days. Others are general family practices. Ask when you book and check the dentist\'s title on Sheryan.' },
      { q: 'When should my child first see a dentist?', a: 'When the first tooth appears or by the first birthday, then usually every six months.' },
    ],
  },
  {
    area: 'karama',
    service: 'braces',
    metaTitle: 'Braces in Karama: Metal & Ceramic Costs',
    metaDescription:
      'Braces in Karama, Dubai: indicative AED prices for metal, ceramic and lingual braces, monthly adjustment visits near ADCB metro and what quotes include.',
    answer:
      'Metal braces typically cost AED 6,000 to 12,000 in Dubai and ceramic braces AED 9,000 to 16,000 for a full course. Karama is one of the areas people look for lower orthodontic quotes, and many clinics there offer monthly adjustment slots in the evening. Ask who the orthodontist is and whether adjustments, breakages and retainers are covered.',
    local: [
      'Fixed braces mean regular visits, usually every four to eight weeks for 12 to 24 months. That makes location almost as important as price. Karama suits people who live or work in Bur Dubai, Oud Metha or Al Mankhool, or who are already on the Red or Green metro lines. ADCB and Oud Metha stations are both close to the main clinic streets.',
      'Orthodontics in Karama is often provided by a specialist orthodontist who works across two or three clinics in the week. Some general dentists also fit braces. For a teenager with a developing bite, or an adult with a complicated case, an orthodontist is the safer choice. Look up the practitioner\'s title on Sheryan; "orthodontist" is a registered specialist title in Dubai.',
      'Braces quotes in Karama tend to be competitive, especially for metal brackets. Check how the price is structured. Some clinics charge one package; others take a fitting fee and then a monthly adjustment fee, which can add up if treatment runs long. Lost or broken brackets are sometimes extra, and retainers at the end cost AED 800 to 2,500 when not included.',
    ],
    tips: [
      'Ask whether the price is a single package or a fitting fee plus monthly charges.',
      'Find out which days the orthodontist is in, so adjustments fit your week.',
      'Ask what happens and what it costs if a bracket breaks.',
      'Get retainers included in the quote where possible.',
    ],
    faqs: [
      { q: 'What do braces cost in Karama?', a: 'Indicative Dubai prices are AED 6,000 to 12,000 for metal braces and AED 9,000 to 16,000 for ceramic, for a full course. Lingual braces cost more, around AED 18,000 to 35,000.' },
      { q: 'Does insurance cover braces in Dubai?', a: 'Often only for children, and many plans exclude orthodontics altogether. Ask the clinic to check your policy and get pre-approval before starting.' },
      { q: 'How often are braces adjusted?', a: 'Usually every four to eight weeks, depending on the type of brace and the stage of treatment.' },
    ],
  },
  {
    area: 'karama',
    service: 'root-canal',
    metaTitle: 'Root Canal Treatment in Karama, Dubai',
    metaDescription:
      'Root canal treatment in Karama: indicative AED cost for front teeth and molars, the crown on top, endodontist referrals and same-week appointments.',
    answer:
      'Root canal treatment in Dubai typically costs AED 1,000 to 2,500 for a front tooth and AED 1,800 to 4,500 for a molar, with the crown charged separately. Karama clinics often quote at the lower end and can usually see a painful tooth within a day or two. Ask for the root canal and crown to be priced together.',
    local: [
      'Karama clinics handle a lot of root canal work, much of it done by experienced general dentists. A straightforward front tooth or premolar is routine for them. Curved molar roots, a previous root canal that has failed, or a tooth with a crack may be referred to an endodontist, a root canal specialist. Some Karama practices have one on certain days; others refer to clinics in Oud Metha or Dubai Healthcare City nearby.',
      'People often come to Karama with a toothache and a price in mind. The figure you hear on the phone is usually for the root canal alone. A molar almost always needs a crown afterwards, which adds AED 1,500 to 4,500, and X-rays or a temporary filling may be billed on top. Ask for everything on one quote. If you have insurance, the clinic will usually request pre-approval before starting, which can take a day or so.',
      'Treatment normally takes one or two visits of 60 to 90 minutes. The tooth may be tender for a few days, so avoid booking the second visit right before a long shift. Most clinics are a few minutes on foot from either ADCB or Oud Metha metro, so you can skip the evening hunt for parking.',
    ],
    tips: [
      'Ask for the root canal, X-rays and crown on one written quote.',
      'Let the clinic start insurance pre-approval as soon as the diagnosis is made.',
      'Ask whether a molar or retreatment will be done by an endodontist.',
      'If swelling spreads towards your eye or neck, go to a hospital emergency department instead.',
    ],
    faqs: [
      { q: 'How much is root canal treatment in Karama?', a: 'Indicative Dubai prices are AED 1,000 to 2,500 for a front tooth, AED 1,300 to 3,000 for a premolar and AED 1,800 to 4,500 for a molar. The crown is extra.' },
      { q: 'Can I get a root canal the same day in Karama?', a: 'Many clinics can start treatment or relieve pain the same day if the dentist has a slot. Phone first. Insurance pre-approval may delay the full treatment.' },
      { q: 'Do I need a crown after a root canal?', a: 'Back teeth usually do, because they weaken after treatment. Front teeth sometimes only need a filling.' },
    ],
  },
  {
    area: 'karama',
    service: 'teeth-whitening',
    metaTitle: 'Teeth Whitening in Karama: Prices & Options',
    metaDescription:
      'Teeth whitening in Karama, Dubai: in-clinic and take-home prices in AED, why a scale and polish comes first, offers to read carefully and metro access.',
    answer:
      'Professional teeth whitening in Dubai typically costs AED 700 to 1,800 for take-home trays and AED 1,200 to 3,000 for an in-clinic session. Karama clinics frequently run whitening offers, often near the lower end of those ranges. Ask what concentration of gel is used, whether a cleaning is included, and how sensitivity will be handled.',
    local: [
      'Whitening is one of the treatments Karama clinics promote most, and offers often bundle it with a scale and polish. That pairing makes sense: removing tartar and surface stain first lets the gel work evenly, and sometimes the cleaning alone brightens teeth enough. Read the offer closely. Check whether it is an in-clinic session, take-home trays or both, and whether the trays are custom-made or one-size.',
      'In-clinic whitening takes 60 to 90 minutes in the chair, so a weekday morning slot is easier to get than an evening. Take-home trays need one appointment for impressions or a scan and a short follow-up. If you work nearby, the trays route fits a lunch break; ADCB station on the Red Line is a few minutes\' walk from most clinics, and Oud Metha station serves the eastern side.',
      'Be wary of anyone in a salon or market stall offering whitening; in Dubai, professional-strength bleaching should be done or prescribed by a licensed dentist. Old crowns, veneers and white fillings will not change colour, so if you have them on front teeth, ask the dentist how the result will match. Whitening is cosmetic and insurers generally will not pay for it.',
    ],
    tips: [
      'Book a scale and polish first, or make sure it is in the package.',
      'Ask for custom trays rather than generic ones for home whitening.',
      'Tell the dentist about any sensitivity or front-tooth fillings before you start.',
      'Avoid coffee, tea and shisha for 48 hours after an in-clinic session.',
    ],
    faqs: [
      { q: 'How much is teeth whitening in Karama?', a: 'Typical Dubai prices are AED 700 to 1,800 for take-home trays and AED 1,200 to 3,000 for an in-clinic session. Karama offers often sit near the lower end.' },
      { q: 'Is laser whitening better?', a: '"Laser" or light-activated whitening uses a light with the gel; the peroxide does the whitening. Results are similar to other in-clinic systems.' },
      { q: 'Does insurance cover whitening?', a: 'Generally no. It is treated as cosmetic.' },
    ],
  },
  {
    area: 'karama',
    service: 'hollywood-smile',
    metaTitle: 'Hollywood Smile in Karama: Cost & Checks',
    metaDescription:
      'Hollywood smile in Karama, Dubai: indicative AED prices for composite and porcelain, how many teeth are treated, and what to check about dentist and lab.',
    answer:
      'A Hollywood smile in Dubai typically costs AED 12,000 to 40,000 with composite on 16 to 20 teeth, or AED 32,000 to 100,000 in porcelain or E.max. Karama clinics often quote towards the lower end. Before agreeing, ask how many teeth will be prepared, how much enamel comes off and who designs the smile.',
    local: [
      'Karama is where a lot of people first ask about a Hollywood smile, usually after seeing a low price in an advert. Those figures are often for composite veneers, which are built directly on the teeth in one or two long sessions. Composite costs less and removes little or no enamel, but it stains and chips more readily and usually needs polishing or repairs within a few years. Porcelain or E.max lasts longer and costs considerably more.',
      'The bigger question is how much tooth is removed. Full crowns on healthy teeth remove far more structure than veneers, and that cannot be undone. A careful dentist will suggest the fewest teeth that achieve the look, often the eight to ten that show when you smile, and may recommend whitening or aligners first. Ask to see a mock-up on your own teeth before any drilling.',
      'For porcelain work, ask which lab makes the veneers and whether the clinic has a prosthodontist or cosmetic dentist on the team. Karama clinics vary a lot here. Expect at least three visits across two to four weeks; the metro to ADCB or Oud Metha keeps those trips simple. Check the dentist\'s licence and specialist title on Sheryan.',
    ],
    tips: [
      'Ask for a temporary mock-up on your teeth before any preparation.',
      'Get a per-tooth price and the total number of teeth in writing.',
      'Ask whether veneers or crowns are planned, and why.',
      'Check how repairs are handled and charged in the first year.',
    ],
    faqs: [
      { q: 'How much is a Hollywood smile in Karama?', a: 'Across Dubai it runs from about AED 12,000 for composite on 16 to 20 teeth to AED 32,000 to 100,000 for porcelain or E.max. Quotes in this neighbourhood tend to land nearer the bottom of each band.' },
      { q: 'Composite or porcelain for a Hollywood smile?', a: 'Composite is cheaper and less invasive but needs more maintenance. Porcelain or E.max costs more and lasts longer. Discuss both with the dentist.' },
      { q: 'How long does a Hollywood smile take?', a: 'Usually two to four weeks after planning, over at least three visits for porcelain.' },
    ],
  },
  {
    area: 'karama',
    service: 'teeth-cleaning',
    metaTitle: 'Teeth Cleaning in Karama: Scale & Polish Cost',
    metaDescription:
      'Scale and polish in Karama, Dubai: indicative AED prices, check-up packages, insurance cover for cleanings and quick appointments near ADCB metro.',
    answer:
      'A scale and polish in Dubai typically costs AED 250 to 800, or AED 350 to 1,000 with a check-up and X-rays. Karama is one of the areas where cleaning packages are commonly priced at the lower end. Most visits take 30 to 60 minutes. Ask whether a hygienist or dentist does the cleaning and whether X-rays are included.',
    local: [
      'Routine cleaning is bread-and-butter work for Karama clinics, and many sell it as a check-up package with X-rays and a short consultation. These packages are often good value. Check what you actually get: some include a full set of bitewing X-rays, others only an examination. If you have gum disease, the clinic may recommend deep cleaning per quarter of the mouth, which is a separate treatment at AED 200 to 750 per quarter.',
      'In some Karama practices a dental hygienist does the scale and polish; in others the dentist does it. Either is fine. What matters is that someone checks your gums with a probe and tells you if there is bleeding or pocketing, not just that your teeth look shinier.',
      'A cleaning is short enough to fit into a lunch hour. If you work in Bur Dubai, Oud Metha or along the metro, ADCB station puts you within a few minutes\' walk of most clinics. Weekday mornings are quiet; evenings and Saturdays book up. Bring your insurance card, since many plans with a dental benefit cover one or two cleanings a year.',
    ],
    tips: [
      'Ask whether X-rays are part of the cleaning package.',
      'Ask the clinic to check how many cleanings your plan covers each year.',
      'Go at lunchtime on a weekday for the shortest wait.',
      'If your gums bleed, ask for a gum assessment, not just a polish.',
    ],
    faqs: [
      { q: 'How much is teeth cleaning in Karama?', a: 'Typical Dubai prices are AED 250 to 800 for a scale and polish, or AED 350 to 1,000 with a check-up and X-rays.' },
      { q: 'How often should I get my teeth cleaned?', a: 'Most adults every six to twelve months. People with gum disease may need it more often.' },
      { q: 'Is AirFlow cleaning available in Karama?', a: 'Some clinics offer AirFlow or guided biofilm therapy, usually at AED 400 to 1,000. Ask when you book.' },
    ],
  },
  {
    area: 'karama',
    service: 'emergency-dentist',
    metaTitle: 'Emergency Dentist in Karama: Same-Day Help',
    metaDescription:
      'Emergency dentist in Karama, Dubai: what to do first, typical AED cost of an urgent visit, late-opening clinics, and when to go to hospital instead.',
    answer:
      'For severe toothache, a broken tooth or swelling in Karama, phone nearby clinics first; many keep late hours and fit urgent cases in. An emergency consultation with an X-ray typically costs AED 200 to 800 in Dubai, with treatment extra. If swelling spreads to your eye or neck, or you struggle to breathe or swallow, call 998 or go to a hospital.',
    local: [
      'Karama has a high density of clinics, and many open late into the evening, which helps when pain starts after work. Do not walk in hoping to be seen. Phone two or three clinics, describe the problem, and ask whether a dentist can see you that day and what the consultation and X-ray will cost. Some add an out-of-hours fee of AED 100 to 500 later in the evening.',
      'The first visit is about stopping pain and controlling infection: opening the tooth, draining an abscess, a temporary filling, or taking out a tooth that cannot be saved. A root canal or crown is usually quoted afterwards. Ask for that quote in writing before agreeing to the full treatment, especially if insurance pre-approval is needed.',
      'Some situations are not for a dental clinic. Rashid Hospital, close by in Oud Metha, runs a major trauma and emergency department; go there or to another hospital emergency department if there was a serious blow to the face, swelling is spreading, or breathing or swallowing is difficult. For a knocked-out adult tooth, hold it by the crown, keep it in milk, and get to a dentist within the hour.',
    ],
    tips: [
      'Phone ahead; do not assume a walk-in will be seen.',
      'Ask about out-of-hours fees before you travel.',
      'Keep a knocked-out tooth in milk and do not scrub the root.',
      'Call 998 for spreading swelling or trouble breathing or swallowing.',
    ],
    faqs: [
      { q: 'How much does an emergency dentist cost in Karama?', a: 'An emergency consultation with an X-ray typically costs AED 200 to 800 in Dubai. Draining an abscess, a temporary filling or an extraction is charged on top.' },
      { q: 'Are there late-night dentists in Karama?', a: 'Several clinics open into the evening. Hours change, so phone to confirm a dentist is on duty before you go.' },
      { q: 'When should I go to hospital instead?', a: 'If swelling spreads towards the eye or neck, you have trouble breathing or swallowing, or there was a serious injury to the face or head.' },
    ],
  },

  // ------------------------------------------------------------- Oud Metha
  {
    area: 'oud-metha',
    service: 'veneers',
    metaTitle: 'Veneers in Oud Metha: Cost per Tooth',
    metaDescription:
      'Veneers in Oud Metha, Dubai: composite vs porcelain prices in AED, DHA clinics compared with Healthcare City next door, and what to ask before preparation.',
    answer:
      'Oud Metha has DHA-licensed medical centres and dental clinics that offer composite and porcelain veneers, with Dubai Healthcare City\'s specialist practices just across the road. Porcelain or E.max veneers are usually priced between AED 2,000 and 5,000 a tooth in Dubai, and composite between AED 800 and 2,000. Compare the dentist\'s training and the lab, not only the per-tooth figure.',
    local: [
      'Patients looking for veneers in Oud Metha usually end up comparing two kinds of clinic within a few hundred metres of each other. On the Oud Metha side are medical centres and dental clinics licensed by the Dubai Health Authority, many of them in buildings along Oud Metha Road and around Lamcy Plaza. Across the road is Dubai Healthcare City, a free zone with its own regulator and a cluster of specialist practices. Prices on the DHA side tend to be a little lower, though that is a tendency rather than a rule.',
      'For a few composite veneers to close a gap or mask a chip, a skilled general dentist in Oud Metha is often all you need. For six or more porcelain veneers, ask whether a prosthodontist or a dentist with recognised cosmetic training will plan the case, and whether they use a digital smile design or a wax-up first.',
      'Oud Metha station on the Green Line sits in the middle of the district, so you can get to fitting appointments without driving. Mall car parks at Lamcy Plaza and Wafi are an option if you do drive. Porcelain veneers take two or three visits over one to three weeks, and the try-in is the moment to ask for changes to shape or shade. Check the dentist\'s licence on Sheryan.',
    ],
    tips: [
      'Compare one DHA-licensed clinic in Oud Metha with one Healthcare City practice before deciding.',
      'Ask to approve shade and shape at the try-in before final bonding.',
      'Use Oud Metha station on the Green Line for follow-up visits.',
      'Ask how many teeth the quote covers and whether the mock-up is extra.',
    ],
    faqs: [
      { q: 'How much are veneers in Oud Metha?', a: 'Expect something between AED 800 and 2,000 a tooth for composite, and between AED 2,000 and 5,000 for porcelain or E.max. A set of six porcelain veneers usually comes to AED 12,000 to 30,000.' },
      { q: 'Is Oud Metha regulated by DHA or DHCC?', a: 'Clinics in Oud Metha are licensed by the Dubai Health Authority. Clinics inside Dubai Healthcare City, next door, are licensed by the Dubai Healthcare City Authority.' },
      { q: 'How long do porcelain veneers last?', a: 'With good care, often ten years or more. Composite veneers usually need repair or replacement sooner, around five to seven years.' },
    ],
  },
  {
    area: 'oud-metha',
    service: 'invisalign',
    metaTitle: 'Invisalign in Oud Metha, Dubai: Prices',
    metaDescription:
      'Invisalign in Oud Metha: indicative AED cost for short and full courses, orthodontist vs general dentist, insurance and visits from Oud Metha station.',
    answer:
      'In Oud Metha, Invisalign is offered by DHA-licensed clinics and by orthodontists in Dubai Healthcare City next door. Dubai clinics usually price a short course between AED 6,000 and 12,000, and full treatment of both arches between AED 14,000 and 25,000. Most adults finish in 6 to 18 months. Ask who plans your case and how many refinements are included.',
    local: [
      'Oud Metha is a practical base for aligner treatment because it is central and on the Green Line. People commuting from Deira, Al Qusais or Bur Dubai can stop at Oud Metha station on the way to or from work, which makes the six-to-ten-week review visits easy to keep. Missed reviews are one of the main reasons aligner treatment drags on.',
      'The choice here is mostly between a general dentist certified to provide Invisalign in an Oud Metha clinic and a specialist orthodontist, several of whom practise in Dubai Healthcare City a short walk away. For mild crowding, either can work well. For bite problems, crossbites or teeth that need to rotate a lot, an orthodontist will usually plan a more predictable result. Ask to see your ClinCheck simulation and have it explained before you pay.',
      'Price differences often come from what is bundled. Some clinics include unlimited refinements within a time limit and the first set of retainers; others charge separately. Retainers alone run AED 800 to 2,500 a set. Ask your insurer before you start, since many Dubai plans exclude adult orthodontics.',
      'Oud Metha has several schools nearby, so after-school slots at local clinics fill quickly with teenagers having orthodontic checks. Adults often find mid-morning easier.',
    ],
    tips: [
      'Ask whether refinements and the first retainers are included in the fee.',
      'Ask to see and keep a copy of your ClinCheck plan.',
      'Book reviews mid-morning to avoid the after-school rush.',
      'If your bite is complex, get an orthodontist\'s opinion as well.',
    ],
    faqs: [
      { q: 'What is the price of Invisalign in Oud Metha?', a: 'Private clinics in Dubai generally charge between AED 6,000 and 12,000 for minor corrections, AED 10,000 to 16,000 for a moderate case, and up to AED 25,000 for complex treatment with bite correction.' },
      { q: 'How long does Invisalign take?', a: 'Most adult cases take 6 to 18 months, wearing trays 20 to 22 hours a day.' },
      { q: 'Can I see an orthodontist near Oud Metha?', a: 'Yes. Specialist orthodontists practise in Oud Metha clinics and in Dubai Healthcare City next door. Check their title on Sheryan or with the Dubai Healthcare City Authority.' },
    ],
  },
  {
    area: 'oud-metha',
    service: 'dental-implants',
    metaTitle: 'Dental Implants in Oud Metha: Costs & Steps',
    metaDescription:
      'Dental implants in Oud Metha, Dubai: AED cost per tooth, CBCT scans, bone grafts, specialist surgeons nearby and what a quote should include.',
    answer:
      'Oud Metha patients can choose between DHA-licensed clinics in the district and specialist implant practices in Dubai Healthcare City next door. Across Dubai, one implant including the abutment and crown is usually priced between AED 5,000 and 12,000. Expect a CBCT scan first and three to nine months to the final crown. Ask who places the implant and which brand is used.',
    local: [
      'Implant work in Oud Metha is often shared between two people: a surgeon who places the post and a restorative dentist who fits the crown months later. Sometimes both work in the same clinic; sometimes the surgery happens at a specialist practice in Healthcare City and the crown is fitted back in Oud Metha. Either way, ask who is responsible if something goes wrong, and get both stages in one written quote.',
      'Because Oud Metha is so close to hospitals and specialist centres, more complex cases such as sinus lifts, larger bone grafts or full-arch work are easier to arrange here than in many residential areas. A sinus lift adds AED 3,000 to 8,000 per side; a bone graft AED 1,500 to 5,000 per site. Ask whether the CBCT scan, at AED 300 to 1,000, is included in your consultation.',
      'Prices on the Oud Metha side tend to sit slightly below specialist centres in Healthcare City, but compare like with like: the implant system, the crown material, the number of review visits. Check the surgeon\'s licence and specialist title on Sheryan, or with the Dubai Healthcare City Authority if they practise inside the free zone.',
      'After surgery, arrange a lift home or a taxi rather than the metro.',
    ],
    tips: [
      'Ask whether the surgery and the crown happen at the same clinic.',
      'Get one quote covering scan, implant, abutment, crown and reviews.',
      'Check the regulator: DHA for Oud Metha, the Dubai Healthcare City Authority inside the free zone.',
      'Ask your insurer about implant cover and pre-approval before booking surgery.',
    ],
    faqs: [
      { q: 'How much is a dental implant in Oud Metha?', a: 'Most Dubai clinics quote AED 5,000 to 12,000 for one implant with its abutment and crown. Bone grafts and sinus lifts are priced on top.' },
      { q: 'Are implants covered by insurance in Dubai?', a: 'Many plans exclude implants or cover only part of the cost. The clinic can ask your insurer for pre-approval.' },
      { q: 'Should I go to Healthcare City for implants instead?', a: 'Not necessarily. It has many specialist practices, but experienced implant surgeons also work in DHA-licensed clinics in Oud Metha. Compare qualifications and itemised quotes.' },
    ],
  },
  {
    area: 'oud-metha',
    service: 'pediatric-dentistry',
    metaTitle: 'Pediatric Dentist in Oud Metha, Dubai',
    metaDescription:
      'Pediatric dentists in Oud Metha: children\'s check-up and sealant prices in AED, school-run timing, sedation options and specialist care nearby.',
    answer:
      'Families in Oud Metha can use local DHA-licensed clinics for children\'s check-ups and turn to specialist pediatric dentists in Dubai Healthcare City next door for more complex care. Dubai clinics usually charge between AED 200 and 500 for a child\'s check-up, with fluoride varnish at AED 100 to 300 and sealants from AED 150 a tooth. Ask whether the dentist is a pediatric specialist.',
    local: [
      'Oud Metha is home to several long-established schools, and many families in the area plan dental visits around the school run. Clinics close to the schools tend to fill their three-to-six o\'clock slots weeks ahead in term time. If you can, book check-ups for school holidays or the first slot of a Saturday.',
      'A pediatric dentist has extra specialist training in treating children, including those who are very anxious or have additional needs. Some Oud Metha clinics have one; many rely on general dentists who see children. If your child needs several fillings, has had a bad experience before, or may need sedation, ask for a pediatric specialist. Treatment under general anaesthetic, which costs AED 4,000 to 15,000 including facility fees, is done in a hospital setting, and Oud Metha\'s proximity to hospitals and Healthcare City makes that easier to arrange.',
      'Oud Metha station on the Green Line and the car parks at Lamcy Plaza and Wafi are handy if you are coming from further away. Many family insurance plans cover children\'s check-ups; ask the clinic to confirm before your visit so you know whether to bring a co-payment.',
    ],
    tips: [
      'Book during school holidays or early Saturday to avoid the after-school rush.',
      'Ask for a pediatric specialist if your child is anxious or needs several fillings.',
      'Confirm your family plan covers check-ups and sealants.',
      'Ask where sedation or general anaesthetic would take place if it is suggested.',
    ],
    faqs: [
      { q: 'How much is a kids\' dental check-up in Oud Metha?', a: 'Usually between AED 200 and 500 at a Dubai private clinic. A filling on a baby tooth adds roughly AED 300 to 900.' },
      { q: 'Do children\'s fissure sealants work?', a: 'Sealants protect the grooves of back teeth from decay and are commonly advised once the permanent molars come through, around age six and again around twelve.' },
      { q: 'Is general anaesthetic used for children\'s dental treatment?', a: 'Only when genuinely needed, for example extensive decay in a very young or very anxious child. It takes place in a hospital or day-surgery setting.' },
    ],
  },
  {
    area: 'oud-metha',
    service: 'braces',
    metaTitle: 'Braces in Oud Metha: Orthodontist Prices',
    metaDescription:
      'Braces in Oud Metha, Dubai: metal, ceramic and lingual prices in AED, specialist orthodontists nearby, school-age timing and adjustments by metro.',
    answer:
      'Oud Metha is central, on the Green Line, and next to Healthcare City\'s orthodontic practices, which makes monthly adjustments easier for teenagers and commuters. A full course of metal braces is usually priced between AED 6,000 and 12,000 in Dubai, ceramic between AED 9,000 and 16,000, and lingual from AED 18,000. Confirm the orthodontist\'s specialist title before starting.',
    local: [
      'Braces need adjustments roughly every four to eight weeks for a year or two, so a clinic you can reach without fuss matters. Oud Metha works for families around the area\'s schools and for anyone on the Green Line; teenagers can often get to an appointment by metro from Oud Metha or Dubai Healthcare City station.',
      'You will find orthodontists both in DHA-licensed clinics in Oud Metha and in specialist practices in Dubai Healthcare City. Specialist orthodontist is a protected title, so check it: on Sheryan for clinics in Oud Metha, or with the Dubai Healthcare City Authority for practitioners in the free zone. For a growing child with a jaw or bite problem, an orthodontist\'s assessment around age seven to nine can catch issues early.',
      'Quotes are structured in different ways. Some clinics charge a single fee covering fitting, adjustments and retainers. Others separate a bonding fee from monthly adjustment charges and add retainers at AED 800 to 2,500 a set. Ceramic and self-ligating options cost more than metal. If you have family insurance, ask whether orthodontics is covered for children and whether there is an age limit.',
    ],
    tips: [
      'Ask whether the orthodontist is DHA- or Dubai Healthcare City Authority-licensed and check the title.',
      'Get a single fee in writing that states what is excluded.',
      'Choose a clinic your teenager can reach by metro on their own.',
      'Ask about an early assessment for children around seven to nine.',
    ],
    faqs: [
      { q: 'How much do braces cost in Oud Metha?', a: 'A full course is usually AED 6,000 to 12,000 with metal brackets, AED 9,000 to 16,000 with ceramic or self-ligating ones, and AED 18,000 or more for lingual braces fitted behind the teeth.' },
      { q: 'At what age should a child see an orthodontist?', a: 'An assessment around age seven to nine is commonly advised. Treatment, if needed, usually starts later.' },
      { q: 'Braces or Invisalign for a teenager?', a: 'Braces suit complex movements and do not depend on wear time. Aligners can work for teens who will wear them consistently. An orthodontist can advise on the specific case.' },
    ],
  },
  {
    area: 'oud-metha',
    service: 'root-canal',
    metaTitle: 'Root Canal in Oud Metha: Cost & Endodontists',
    metaDescription:
      'Root canal treatment in Oud Metha, Dubai: front tooth and molar prices in AED, endodontists nearby in Healthcare City, retreatment and insurance.',
    answer:
      'In Oud Metha you can see a general dentist locally or an endodontist in Dubai Healthcare City a few minutes away. Dubai clinics usually price a front-tooth root canal between AED 1,000 and 2,500, a molar between AED 1,800 and 4,500, and redoing an old root canal at up to AED 6,000, with the crown extra. Ask which route suits your tooth.',
    local: [
      'Most root canals are done by general dentists, and Oud Metha clinics handle routine cases every day. The advantage of this area is how close you are to endodontists, the specialists who deal with the trickier teeth: molars with curved or extra canals, teeth that have had a root canal before, or cases where a crack is suspected. Several practise in Dubai Healthcare City across the road, and some Oud Metha clinics refer to them directly.',
      'Endodontists often use a dental microscope and may charge more per tooth, but for a difficult molar or a retreatment that can make the difference between keeping and losing the tooth. If your general dentist suggests extraction, it is reasonable to ask for an endodontist\'s view first.',
      'Insurance pre-approval is common for root canals in Dubai and can take a day or two. The dentist may relieve the pain and place a temporary dressing while approval comes through. Ask for the root canal, X-rays and the crown to be quoted together, since a molar crown adds AED 1,500 to 4,500. Oud Metha station on the Green Line is a short walk from the main clinic streets.',
    ],
    tips: [
      'Ask whether an endodontist should see a molar or a previously treated tooth.',
      'Get a second opinion before agreeing to extract a tooth that might be saved.',
      'Ask for pain relief while insurance pre-approval is pending.',
      'Have the crown priced at the same time as the canal work.',
    ],
    faqs: [
      { q: 'How much does a root canal cost in Oud Metha?', a: 'Usually between AED 1,000 and 2,500 for an incisor or canine and up to AED 4,500 for a molar, with premolars in between. The crown is billed separately.' },
      { q: 'What is an endodontist?', a: 'A dentist with specialist training in root canal treatment. They handle complex molars, retreatments and teeth with unusual anatomy.' },
      { q: 'Is a root canal painful?', a: 'It is done under local anaesthetic and usually feels much like having a filling. Expect some soreness when biting for a short while afterwards.' },
    ],
  },
  {
    area: 'oud-metha',
    service: 'teeth-whitening',
    metaTitle: 'Teeth Whitening in Oud Metha: AED Prices',
    metaDescription:
      'Teeth whitening in Oud Metha, Dubai: in-clinic and home tray prices in AED, sensitivity, what whitening cannot change, and clinics near Oud Metha station.',
    answer:
      'Oud Metha clinics offer take-home, in-clinic and combined whitening, and Healthcare City\'s cosmetic practices are next door. In Dubai, custom home trays are usually priced between AED 700 and 1,800, a chairside session between AED 1,200 and 3,000, and both together up to AED 4,000. Have a check-up first so decay or gum problems are treated before bleaching.',
    local: [
      'Whitening is simple for the dentist but easy to get wrong for the patient. Teeth with untreated decay, exposed roots or leaking fillings can become very sensitive under peroxide gel. An Oud Metha clinic that insists on a quick examination and often a scale and polish before whitening is doing its job, not upselling.',
      'You will see a range of prices in the area. DHA-licensed clinics in Oud Metha tend to price whitening a little below the cosmetic practices in Dubai Healthcare City, but the gel systems are often the same. What changes the result is whether you get custom trays to keep the shade up at home and whether the dentist manages sensitivity well.',
      'An in-clinic session takes 60 to 90 minutes. Many people book it before a wedding or event; leave at least two weeks so any sensitivity settles and you can top up with trays if needed. Crowns, veneers and white fillings will not change colour, so if you plan to replace front fillings, whiten first and match them afterwards. Oud Metha station on the Green Line, Lamcy Plaza and Wafi car parks are all within easy reach of local clinics.',
    ],
    tips: [
      'Have a check-up before whitening so sensitive spots are treated first.',
      'Plan whitening at least two weeks before an event.',
      'Whiten before replacing front fillings so they match the new shade.',
      'Ask for a desensitising gel if your teeth are already sensitive.',
    ],
    faqs: [
      { q: 'What does teeth whitening cost in Oud Metha?', a: 'Expect home trays at between AED 700 and 1,800, a chairside session at between AED 1,200 and 3,000, and the two combined at up to AED 4,000.' },
      { q: 'How long does whitening last?', a: 'Often one to three years, depending on coffee, tea, smoking and occasional top-ups with your trays.' },
      { q: 'Will whitening whiten my crowns?', a: 'No. Crowns, veneers and fillings keep their colour, so they may need replacing to match.' },
    ],
  },
  {
    area: 'oud-metha',
    service: 'hollywood-smile',
    metaTitle: 'Hollywood Smile in Oud Metha: Price Guide',
    metaDescription:
      'Hollywood smile in Oud Metha, Dubai: composite, porcelain and zirconia price ranges in AED, prosthodontists nearby and how to avoid over-preparation.',
    answer:
      'From Oud Metha you can compare local DHA-licensed clinics with prosthodontists and cosmetic dentists in Dubai Healthcare City next door. A Hollywood smile on 16 to 20 teeth is usually priced between AED 32,000 and 100,000 in porcelain or E.max, or between AED 12,000 and 40,000 in composite. Ask how many teeth really need treating and see a mock-up first.',
    local: [
      'A full smile makeover is one of the more irreversible things a dentist can do, so the planning matters more than the price. In Oud Metha, a sensible approach is to get two opinions: one from a local clinic and one from a prosthodontist, the specialist in crowns, veneers and complex restorations. Several work in Dubai Healthcare City within walking distance of Oud Metha station.',
      'Watch the word crowns. Zirconia crowns on 16 to 20 teeth cost AED 24,000 to 90,000 and remove much more tooth than veneers. They make sense on teeth that are already heavily filled or broken, not on healthy teeth that only need a colour or shape change. A careful plan might whiten first, use aligners to straighten, and then veneer only the teeth that show.',
      'Ask to see the mock-up in your mouth, take photos, and come back a few days later before agreeing. Porcelain work needs at least three visits over two to four weeks. Cosmetic treatment is not covered by insurance, so ask about staged payments. Check the dentist\'s licence on Sheryan, or with the Dubai Healthcare City Authority for practitioners inside the free zone.',
    ],
    tips: [
      'Get a second opinion from a prosthodontist before committing.',
      'Ask whether veneers or crowns are planned and why for each tooth.',
      'Take mock-up photos home and decide a few days later.',
      'Ask what a repair costs if a veneer chips in the first year.',
    ],
    faqs: [
      { q: 'What is the price of a Hollywood smile in Oud Metha?', a: 'For 16 to 20 teeth, composite usually falls between AED 12,000 and 40,000, and porcelain or E.max between AED 32,000 and 100,000. Treating only the upper ten teeth in porcelain costs about AED 20,000 to 50,000.' },
      { q: 'What is a prosthodontist?', a: 'A dentist with specialist training in replacing and restoring teeth, including veneers, crowns, bridges and dentures.' },
      { q: 'Can a Hollywood smile be reversed?', a: 'Porcelain veneers and crowns cannot be reversed because enamel is removed. Composite can sometimes be polished off, which is why some people start there.' },
    ],
  },
  {
    area: 'oud-metha',
    service: 'teeth-cleaning',
    metaTitle: 'Scale & Polish in Oud Metha: Cleaning Prices',
    metaDescription:
      'Teeth cleaning in Oud Metha, Dubai: scale and polish and AirFlow prices in AED, hygienist visits, gum checks and insurance cover for routine cleaning.',
    answer:
      'Oud Metha clinics offer routine scale and polish and often AirFlow. In Dubai a standard cleaning is usually priced between AED 250 and 800, AirFlow between AED 400 and 1,000, and a cleaning with check-up and X-rays up to AED 1,000. A visit takes 30 to 60 minutes. If your gums bleed, ask for a gum assessment, and see a periodontist nearby if pockets are found.',
    local: [
      'Oud Metha\'s clinics see a mix of local residents, office workers on the Green Line and families from the surrounding schools, so cleaning appointments run throughout the day. Many medical centres here combine dental, GP and pharmacy services in one building, which can be convenient if you are already visiting for something else.',
      'A good cleaning visit is more than a polish. The dentist or hygienist should measure your gums, note any bleeding and tell you whether you need deep cleaning for gum disease. Dubai clinics usually bill that by quadrant, roughly AED 200 to 750 each, and if it is needed, a periodontist (a gum specialist) may be involved. Several periodontists practise in Dubai Healthcare City, a few minutes\' walk away.',
      'Ask whether your plan covers cleaning. Many Dubai plans with a dental benefit include one or two cleanings a year, sometimes with a co-payment, but basic plans may not cover dental at all. The clinic can usually check eligibility when you book. Oud Metha station is central to the district, and mall parking at Lamcy Plaza and Wafi is an alternative to street bays.',
    ],
    tips: [
      'Ask for your gum measurements to be recorded at each cleaning.',
      'Check your plan\'s cleaning allowance before booking.',
      'Combine the visit with a check-up and X-rays if due.',
      'Mention any bleeding gums when you book so enough time is allowed.',
    ],
    faqs: [
      { q: 'How much is a scale and polish in Oud Metha?', a: 'Usually between AED 250 and 800 on its own, or up to AED 1,000 when combined with an examination and X-rays. AirFlow typically costs AED 400 to 1,000.' },
      { q: 'What is the difference between a cleaning and deep cleaning?', a: 'A scale and polish removes tartar above and just below the gumline. Deep cleaning treats gum disease by cleaning the root surfaces in deeper pockets, usually under local anaesthetic.' },
      { q: 'Does insurance cover teeth cleaning in Dubai?', a: 'Plans with a dental benefit often cover one or two cleanings a year. Basic plans may not. Ask the clinic to check.' },
    ],
  },
  {
    area: 'oud-metha',
    service: 'emergency-dentist',
    metaTitle: 'Emergency Dentist in Oud Metha: What to Do',
    metaDescription:
      'Emergency dentist in Oud Metha, Dubai: urgent visit cost in AED, clinics vs Rashid Hospital, knocked-out tooth first aid and when to call 998.',
    answer:
      'For dental pain or a broken tooth in Oud Metha, phone a nearby clinic; many can fit in an urgent case the same day. The first emergency visit, with an X-ray, is usually priced between AED 200 and 800 in Dubai, and any treatment is added. Facial injuries, spreading swelling, or trouble breathing or swallowing need a hospital: Rashid Hospital\'s emergency department is in Oud Metha, or call 998.',
    local: [
      'Oud Metha is one of the better-served parts of Dubai for urgent care. Dental clinics and medical centres line the main roads, Dubai Healthcare City is next door, and Rashid Hospital, the government trauma centre, sits on the district\'s edge. That gives you a clear choice. A toothache, a lost filling, a cracked tooth or a painful wisdom tooth belongs in a dental clinic. A jaw injury after a fall or road accident, or swelling that is closing an eye or reaching the neck, belongs in a hospital emergency department.',
      'When you phone a clinic, say what happened and when, whether there is swelling or fever, and whether you have insurance. Ask whether a dentist is available now and what the consultation and X-ray cost. Some clinics charge an out-of-hours surcharge of AED 100 to 500 in the late evening. Draining an abscess costs around AED 300 to 1,500 and a simple extraction AED 400 to 1,200.',
      'If a permanent tooth is knocked out, pick it up by the crown, rinse it briefly in milk if dirty, and try to put it back in its socket or keep it in milk. Get to a dentist within an hour. Oud Metha station on the Green Line and taxis on Oud Metha Road are the quickest ways in without parking hassle.',
    ],
    tips: [
      'Facial trauma or spreading swelling means hospital or 998, not a clinic.',
      'Phone the clinic before travelling and ask what the first visit costs.',
      'Keep a knocked-out tooth in milk and see a dentist within the hour.',
      'Do not put aspirin directly on the gum; it burns the tissue.',
    ],
    faqs: [
      { q: 'Is there an emergency dentist in Oud Metha?', a: 'Several clinics in Oud Metha and Dubai Healthcare City see urgent cases. Hours vary, so phone first to confirm a dentist is on duty.' },
      { q: 'What does an emergency dental visit cost?', a: 'Typically AED 200 to 800 for the consultation and X-ray in Dubai, plus any treatment such as draining an abscess or an extraction.' },
      { q: 'Should I go to Rashid Hospital for toothache?', a: 'Usually not. A dental clinic is the right place for toothache. Hospital emergency departments are for facial injuries, spreading swelling, or difficulty breathing or swallowing.' },
    ],
  },

  // ------------------------------------------------------------- Bur Dubai
  {
    area: 'bur-dubai',
    service: 'veneers',
    metaTitle: 'Veneers in Bur Dubai: Composite & Porcelain',
    metaDescription:
      'Veneers in Bur Dubai: indicative AED prices per tooth, clinics near BurJuman and Al Fahidi metro, multilingual dentists and how to compare veneer quotes.',
    answer:
      'Bur Dubai\'s long-established clinics offer composite veneers from about AED 800 up to 2,000 a tooth, and porcelain or E.max from roughly AED 2,000 up to 5,000, in line with wider Dubai pricing. Quotes here are often competitive and dentists speak many languages. Before booking, confirm the material, the number of teeth, the lab used and the dentist\'s DHA licence on Sheryan.',
    local: [
      'Many Bur Dubai dental practices have been in the same building for decades, often on an upper floor above shops on Khalid Bin Al Waleed Road (Bank Street), in Al Mankhool, or in the lanes around Meena Bazaar. Some started as family practices and added cosmetic dentistry later. That history is useful when you are choosing someone for veneers: ask how long the dentist has been doing porcelain work specifically, and ask to see before-and-after photos of their own cases rather than stock images.',
      'Language is a genuine strength of the area. Clinics often have dentists or staff who speak Hindi, Urdu, Malayalam, Tagalog, Arabic and other languages, which helps when you are describing exactly how you want your teeth to look.',
      'BurJuman station, where the Red and Green lines meet, and Sharaf DG station on the Red Line are the easiest stops for clinics on the Mankhool side; Al Fahidi and Al Ghubaiba on the Green Line serve the older streets near the Creek. Street parking around the souq is paid and scarce, so the metro or a taxi is less stressful for the two or three visits porcelain veneers need.',
    ],
    tips: [
      'Ask to see the dentist\'s own veneer cases, not brochure photos.',
      'Get the quote per tooth, with the material named.',
      'Use BurJuman or Sharaf DG station rather than looking for parking near the souq.',
      'Book the try-in at a time when you can study the result in daylight.',
    ],
    faqs: [
      { q: 'How much do veneers cost in Bur Dubai?', a: 'Composite runs from about AED 800 up to 2,000 a tooth and porcelain or E.max from roughly AED 2,000 up to 5,000. Bur Dubai clinics are often towards the competitive end.' },
      { q: 'How many visits do porcelain veneers need?', a: 'Usually two or three: preparation and impressions, an optional try-in, and fitting one to three weeks later.' },
      { q: 'Do veneers damage your teeth?', a: 'Porcelain veneers need some enamel removed, which is permanent. Composite needs little or none. Ask the dentist how much will be removed.' },
    ],
  },
  {
    area: 'bur-dubai',
    service: 'invisalign',
    metaTitle: 'Invisalign Bur Dubai: Clear Aligner Costs',
    metaDescription:
      'Invisalign in Bur Dubai: indicative AED prices for aligner courses, Invisalign versus other brands, who plans your case and review visits by metro.',
    answer:
      'Bur Dubai clinics offer Invisalign and other clear aligner brands, often at competitive prices. Across Dubai, Invisalign runs from about AED 6,000 for a short course up to AED 25,000 for complex cases on both arches, while other aligner brands run from roughly AED 5,000 up to 15,000. Ask which brand you are getting and who plans your case.',
    local: [
      'Clear aligners have become one of the more common treatments in Bur Dubai\'s general practices, and you will see several brands advertised side by side. Invisalign is the name most people recognise, but the clinic may also offer alternative aligner systems at a lower price. Both can work for suitable cases. The difference that matters to you is how much planning and supervision is included, how many refinement trays you get, and whether an orthodontist reviews the plan.',
      'Before you agree, ask to see the digital treatment simulation on screen and ask the dentist how confident they are about the final result. If your teeth are badly crowded or your bite is off, request an orthodontist\'s opinion as well; some Bur Dubai clinics have one visiting during the week.',
      'Aligners need check-ups roughly every six to ten weeks. Bur Dubai is easy to reach by metro, with BurJuman interchange, Sharaf DG, Al Fahidi and Al Ghubaiba stations all serving different parts of the district, and that helps if you commute from elsewhere. Wearing trays 20 to 22 hours a day is the part that decides whether treatment finishes on time.',
    ],
    tips: [
      'Ask whether the aligner brand is Invisalign or an alternative, and why.',
      'Ask for an orthodontist\'s review if your bite is complex.',
      'Check how many refinement trays are included.',
      'Choose a clinic near your metro route to keep review visits on track.',
    ],
    faqs: [
      { q: 'What does Invisalign cost in Bur Dubai?', a: 'Most Dubai quotes run from about AED 6,000 for minor crowding up to AED 25,000 for a full case with bite correction. Alternative aligner brands are often between AED 5,000 and 15,000.' },
      { q: 'Is Invisalign better than other clear aligners?', a: 'Not automatically. Planning, supervision and how well you wear the trays matter more than the brand for many cases.' },
      { q: 'Do I need retainers after aligners?', a: 'Yes. Retainers keep teeth from moving back and cost AED 800 to 2,500 a set if not included.' },
    ],
  },
  {
    area: 'bur-dubai',
    service: 'dental-implants',
    metaTitle: 'Bur Dubai Dental Implants: Price per Tooth',
    metaDescription:
      'Dental implants in Bur Dubai: indicative AED cost per tooth, CBCT scans, implant brands, visiting surgeons and checks before booking implant surgery.',
    answer:
      'Implant quotes in Dubai run from about AED 5,000 up to 12,000 per tooth with the abutment and crown, and many Bur Dubai clinics sit in the lower half of that spread. Treatment usually takes three to nine months. Ask for the implant brand, the surgeon\'s qualifications, and whether the CBCT scan, abutment and crown are part of the quoted price.',
    local: [
      'Bur Dubai has a large number of dental clinics in a compact area, and implant prices are one of the places where competition shows. A low advertised price can be genuine, reflecting lower overheads in an older building, or it can be for the implant post only, with the abutment, crown and scan charged later. Ask for an itemised quote and compare it line by line with another clinic.',
      'In many Bur Dubai practices the implant surgery is carried out by a visiting oral surgeon or periodontist who works across several clinics. Find out who that is, check their licence and title on Sheryan, and ask how follow-up is handled if you have a problem on a day they are not in. Ask too which implant system is used. Well-established brands are easier to service if you move clinics or leave Dubai.',
      'Clinics close to BurJuman, Sharaf DG and Al Fahidi metro stations are easy to reach for the shorter review visits. On surgery day, arrange a taxi home. Bur Dubai\'s busy streets and paid parking are not where you want to be with a numb face.',
    ],
    tips: [
      'Ask whether the quote covers the post, abutment, crown and CBCT scan.',
      'Note the implant brand and keep the details for your records.',
      'Find out who handles problems on days the surgeon is not in.',
      'Take a taxi home after surgery rather than driving.',
    ],
    faqs: [
      { q: 'How much are dental implants in Bur Dubai?', a: 'Most Dubai quotes run from about AED 5,000 up to 12,000 per tooth, abutment and crown included. Bur Dubai quotes often sit in the lower half; check what is included.' },
      { q: 'Do I need a bone graft?', a: 'Only if there is not enough bone to hold the implant. A graft adds about AED 1,500 to 5,000 per site and can lengthen treatment.' },
      { q: 'What if I leave Dubai before treatment ends?', a: 'Ask for your records and implant details. A widely used implant brand makes it easier for another dentist to complete or maintain the work.' },
    ],
  },
  {
    area: 'bur-dubai',
    service: 'pediatric-dentistry',
    metaTitle: 'Children\'s Dentist in Bur Dubai: Prices',
    metaDescription:
      'Pediatric dentistry in Bur Dubai: check-up, fluoride and filling prices in AED, family clinics, multilingual staff and preparing a child for a first visit.',
    answer:
      'Bur Dubai\'s family clinics see many children, and some have a pediatric dentist working with them. A child\'s check-up in Dubai runs from about AED 200 up to 500, and a filling on a baby tooth from about AED 300 up to 900. When booking, check who will treat your child, a specialist or a family dentist, and whether someone on staff speaks your home language.',
    local: [
      'Bur Dubai has some of the oldest family practices in the city, and many treat several generations of the same family. For children, that familiarity helps: the dentist already knows the parents, and the child sees a familiar face. For routine care such as check-ups, fluoride varnish and fissure sealants, a gentle general dentist is usually fine.',
      'A specialist pediatric dentist is worth seeking out if your child has a lot of decay, is very frightened, has additional needs, or has been told they may need sedation. Fewer Bur Dubai clinics have one than in the newer family suburbs, so ask directly when booking and check the title on Sheryan.',
      'Small children cope better with short, positive first visits. Some clinics offer a quick "ride in the chair" appointment where nothing is done except a look and a count of teeth. Bring the child\'s favourite toy and avoid talking about pain or needles. If your child understands Malayalam, Hindi, Urdu, Tagalog or Arabic better than English, ask for a staff member who speaks it; many Bur Dubai clinics have one. BurJuman and Al Fahidi stations are handy if you are coming by metro.',
    ],
    tips: [
      'Book a short introductory visit for a first-timer.',
      'Ask for a specialist if your child needs several fillings or sedation.',
      'Request staff who speak your child\'s first language.',
      'Morning appointments usually go better with toddlers.',
    ],
    faqs: [
      { q: 'How much does a child\'s dental check-up cost in Bur Dubai?', a: 'From about AED 200 up to 500 per visit at Dubai private clinics. Fluoride varnish adds about AED 100 to 300, and a sealant is roughly AED 150 to 400 a tooth.' },
      { q: 'Are baby teeth worth filling?', a: 'Often yes. Baby teeth hold space for adult teeth, and decay in them can cause pain and infection. The dentist will advise depending on the tooth and the child\'s age.' },
      { q: 'How can I prepare my child for the dentist?', a: 'Keep it positive and simple, read a picture book about the dentist, and book a short first visit where nothing much happens.' },
    ],
  },
  {
    area: 'bur-dubai',
    service: 'braces',
    metaTitle: 'Braces Cost in Bur Dubai: Metal to Lingual',
    metaDescription:
      'Braces in Bur Dubai: indicative AED prices for metal, ceramic and lingual braces, payment plans, orthodontist days and reaching clinics by metro.',
    answer:
      'Bur Dubai\'s neighbourhood clinics often price orthodontics competitively and many offer monthly payment plans. Across Dubai, a full course of metal braces runs from about AED 6,000 up to 12,000, and ceramic from about AED 9,000 up to 16,000. Treatment usually lasts 12 to 24 months, so check which days the orthodontist is in and whether adjustments and retainers are included.',
    local: [
      'Orthodontics in Bur Dubai is often a monthly arrangement in more ways than one. Many clinics spread the cost over the treatment period, which suits people who prefer to pay as they go. Read the plan carefully: some charge per adjustment visit, so if treatment runs longer than planned, the total rises. Others fix the fee for the full course.',
      'Specialist orthodontists in older districts like this one often rotate through several clinics, coming in one or two days a week. That is normal, but it means a broken bracket may wait until their next day unless a general dentist on site can fix it. Ask how breakages are handled, and check the orthodontist\'s title on Sheryan.',
      'Metal braces are the most common choice here and sit at the lower end of the price range. Ceramic brackets are less visible but cost more and can stain if you drink a lot of tea or coffee. For adults working in customer-facing jobs around BurJuman or Al Mankhool, ceramic or aligners are often worth discussing. BurJuman interchange and Sharaf DG station keep monthly visits quick if you are on the Red Line.',
    ],
    tips: [
      'Check whether the payment plan is a fixed total or per visit.',
      'Ask how a broken bracket is handled between orthodontist days.',
      'Ask whether retainers are included at the end.',
      'Go easy on tea and coffee with ceramic brackets.',
    ],
    faqs: [
      { q: 'How much are braces in Bur Dubai?', a: 'Metal brackets run from about AED 6,000 up to 12,000 for a full course in Dubai, and tooth-coloured ceramic from about AED 9,000 up to 16,000.' },
      { q: 'Can I pay for braces monthly?', a: 'Many Bur Dubai clinics offer instalments. Ask whether the plan has a fixed total and what happens if treatment runs longer.' },
      { q: 'Are adults too old for braces?', a: 'No. Adults can have braces as long as the teeth and gums are healthy. Treatment may take a little longer than for teenagers.' },
    ],
  },
  {
    area: 'bur-dubai',
    service: 'root-canal',
    metaTitle: 'Root Canal in Bur Dubai: Treatment & Cost',
    metaDescription:
      'Root canal treatment in Bur Dubai: indicative AED prices by tooth, the crown afterwards, insurance pre-approval and clinics near BurJuman and Al Fahidi.',
    answer:
      'At Dubai private clinics, a root canal runs from about AED 1,000 for a front tooth up to AED 4,500 for a molar, and the crown afterwards adds roughly AED 1,500 to 4,500. Bur Dubai clinics are often competitive on price and can usually see a painful tooth quickly. Ask whether the dentist or an endodontist will treat your tooth.',
    local: [
      'A typical Bur Dubai patient with toothache wants two things: relief today and a fair price for the full treatment. Many clinics in the district can manage both. The first visit often removes the infected pulp and places a dressing, which takes the pain away. The canals are then cleaned, shaped and sealed at the same or a second visit, and a crown is placed once the tooth has settled.',
      'Ask what the quoted price includes. In some practices X-rays and the temporary filling are separate, and the crown is always an additional item. Insured patients normally wait a day or two while the insurer approves the work. Basic plans in Dubai often have limited dental cover, so ask the clinic to check before treatment starts.',
      'Bur Dubai\'s general dentists handle most front teeth and premolars. Retreatment of an old root canal, which costs AED 2,500 to 6,000, or a molar with difficult anatomy may be referred to an endodontist, sometimes in nearby Oud Metha or Dubai Healthcare City. That referral is good practice, not a sign of a weak clinic. BurJuman, Sharaf DG and Al Fahidi stations put most clinics within a short walk.',
    ],
    tips: [
      'Ask for X-rays, the root canal and the crown on one quote.',
      'Ask for pain relief on the first visit even if approval is pending.',
      'Do not delay the crown on a back tooth; it can crack.',
      'Accept a specialist referral for a retreatment or difficult molar.',
    ],
    faqs: [
      { q: 'What is the cost of root canal treatment in Bur Dubai?', a: 'From about AED 1,000 up to 2,500 when it is a front tooth, and from about AED 1,800 for a back molar. The crown is a separate charge.' },
      { q: 'How many visits does a root canal take?', a: 'Usually one or two, each about 60 to 90 minutes, plus a visit for the crown.' },
      { q: 'Is it better to pull the tooth?', a: 'Keeping a restorable tooth is usually better. Extraction leaves a gap that may need an implant or bridge, which costs more. Ask the dentist about both options.' },
    ],
  },
  {
    area: 'bur-dubai',
    service: 'teeth-whitening',
    metaTitle: 'Teeth Whitening Bur Dubai: Clinic Prices',
    metaDescription:
      'Teeth whitening in Bur Dubai: in-clinic and take-home prices in AED, why to use a licensed dentist, sensitivity and clinics near BurJuman metro.',
    answer:
      'Bur Dubai clinics often price whitening competitively and run packages with a cleaning. In Dubai, take-home trays run from about AED 700 up to 1,800 and a chairside session from about AED 1,200 up to 3,000. Whitening should be done or prescribed by a licensed dentist; ask for a check-up first and what shade change is realistic for your teeth.',
    local: [
      'In a busy shopping district like Bur Dubai you may see whitening sold in places that are not dental clinics. Professional-strength peroxide gel should be used under a licensed dentist\'s supervision, partly because it can burn gums if trays fit badly, and partly because a dentist will spot problems that whitening can make worse, such as cracked teeth or exposed roots.',
      'Most Bur Dubai dental clinics offer three options: custom trays for home use over one to two weeks, an in-clinic session of 60 to 90 minutes, or both together for AED 1,800 to 4,000. The combination gives the fastest result and a way to top up later. People with tea or coffee stains often get more from a scale and polish first than they expect.',
      'Clinics around BurJuman Centre and Al Mankhool are within a short walk of BurJuman and Sharaf DG stations, and those near the Creek are close to Al Fahidi and Al Ghubaiba. An in-clinic session is easiest on a weekday morning. Whitening is cosmetic, so plan on paying yourself rather than claiming on insurance. If you are whitening ahead of a wedding or Eid gathering, start two to three weeks before so any sensitivity has passed.',
    ],
    tips: [
      'Only use professional-strength gel through a licensed dentist.',
      'Ask whether custom trays are made from your own impressions.',
      'Book a scale and polish first if you drink a lot of tea or coffee.',
      'Keep your trays to top up the shade later.',
    ],
    faqs: [
      { q: 'How much is teeth whitening in Bur Dubai?', a: 'Trays for home use run from about AED 700 up to 1,800, a session in the chair from about AED 1,200 up to 3,000, and combined packages up to about AED 4,000.' },
      { q: 'Does whitening damage enamel?', a: 'Used correctly under a dentist\'s supervision, peroxide whitening does not damage enamel, though temporary sensitivity is common.' },
      { q: 'Can I whiten my teeth if I have fillings on the front?', a: 'Yes, but the fillings will not change colour and may need replacing afterwards to match.' },
    ],
  },
  {
    area: 'bur-dubai',
    service: 'hollywood-smile',
    metaTitle: 'Hollywood Smile Bur Dubai: Cost & Planning',
    metaDescription:
      'Hollywood smile in Bur Dubai: composite and porcelain price ranges in AED, how to judge a smile makeover offer and what to ask before teeth are prepared.',
    answer:
      'Bur Dubai\'s smile makeover quotes often lean towards the lower end of Dubai pricing, where a full composite makeover starts near AED 12,000 and a full porcelain or E.max one can reach AED 100,000. Ask for a per-tooth price, the number of teeth, whether veneers or crowns are planned, and a mock-up before any preparation.',
    local: [
      'Smile makeover offers are everywhere in Bur Dubai, and some headline prices are low enough to be worth questioning. A package priced well below the typical range is usually composite rather than porcelain, covers fewer teeth than you assumed, or uses crowns where veneers would be gentler. None of these is automatically wrong, but you should know which you are buying.',
      'The planning visit is where you learn the most. A careful dentist will photograph your smile, check your gums and bite, and often suggest a wax-up or digital design. They may also suggest whitening the lower teeth instead of veneering them, or straightening crowded teeth first. A clinic that wants to crown all 20 teeth on the first visit, without explaining why, deserves a second opinion.',
      'Bur Dubai dentists are often multilingual, which helps in a conversation that is mostly about appearance and preference. Expect three or more visits over two to four weeks for porcelain. With BurJuman, Sharaf DG and Al Fahidi stations close by, you can avoid the area\'s parking. Check the dentist\'s DHA licence on Sheryan.',
    ],
    tips: [
      'Question any quote far below the typical range and ask what it covers.',
      'Ask whether whitening or aligners could reduce the number of veneers.',
      'Get a second opinion if crowns on healthy teeth are suggested.',
      'Ask which lab makes porcelain veneers and the guarantee terms.',
    ],
    faqs: [
      { q: 'How much does a Hollywood smile cost in Bur Dubai?', a: 'From about AED 12,000 up to 40,000 in composite, and from about AED 32,000 up to 100,000 in porcelain or E.max, for 16 to 20 teeth. Treating fewer teeth costs less.' },
      { q: 'How many teeth are done in a Hollywood smile?', a: 'Often 16 to 20, but many people only need the 8 to 10 upper teeth that show when they smile.' },
      { q: 'Can a Hollywood smile be paid in instalments?', a: 'Some clinics offer payment plans. Insurance does not usually cover cosmetic treatment.' },
    ],
  },
  {
    area: 'bur-dubai',
    service: 'teeth-cleaning',
    metaTitle: 'Teeth Cleaning in Bur Dubai: Cost & Booking',
    metaDescription:
      'Scale and polish in Bur Dubai: indicative AED prices, check-up packages, insurance allowances, hygienist or dentist, and quick visits by metro.',
    answer:
      'Bur Dubai clinics commonly sell cleaning as part of a check-up package at competitive prices. In Dubai, a scale and polish runs from about AED 250 up to 800, or up to about AED 1,000 when an examination and X-rays are added. Most appointments are under an hour. Find out if radiographs are part of the price and whether your policy pays for routine cleaning.',
    local: [
      'Routine cleaning is the easiest treatment to fit around a working day in Bur Dubai. Clinics near BurJuman and along Khalid Bin Al Waleed Road are a few minutes from the metro, and many open in the evening. Many clinics in this part of town see a steady stream of office and retail workers on their lunch break.',
      'Package prices vary in what they include. A low "check-up and cleaning" price may cover only a visual examination and a quick polish. A more thorough visit includes bitewing X-rays to look for decay between teeth, gum measurements, and a scale above and below the gumline. Ask what you will get before comparing prices.',
      'If you smoke, chew paan, or drink a lot of tea, you will probably build up tartar and stain faster than average and may benefit from cleaning every six months. People with diabetes are also at higher risk of gum disease. If your gums bleed when you brush, tell the clinic; you may need deep cleaning, charged per quarter of the mouth at around AED 200 to 750, rather than a standard polish.',
    ],
    tips: [
      'Ask what the check-up package includes before comparing prices.',
      'Book every six months if you smoke, chew paan or drink a lot of tea.',
      'Mention diabetes or bleeding gums when you book.',
      'Use the lunch hour; many clinics are a short walk from BurJuman station.',
    ],
    faqs: [
      { q: 'How much does a scale and polish cost in Bur Dubai?', a: 'From about AED 250 up to 800 for the cleaning alone, and up to about AED 1,000 once an exam and radiographs are added.' },
      { q: 'Does teeth cleaning hurt?', a: 'Most people feel scraping and vibration rather than pain. If your gums are inflamed it may be sore, and the dentist can numb the area.' },
      { q: 'Will a cleaning make my teeth whiter?', a: 'It removes surface stain from tea, coffee and smoking, which often makes teeth look brighter. It does not change the natural colour of the tooth.' },
    ],
  },
  {
    area: 'bur-dubai',
    service: 'emergency-dentist',
    metaTitle: 'Emergency Dentist Bur Dubai: Urgent Care',
    metaDescription:
      'Emergency dentist in Bur Dubai: what to do in the first hour, typical AED cost of an urgent visit, late-opening clinics and when hospital is the right place.',
    answer:
      'If you have severe toothache, a broken tooth or a swollen face in Bur Dubai, phone local clinics first; many open late and see urgent cases the same day. An urgent visit with an X-ray runs from about AED 200 up to 800 in Dubai, before any treatment. Swelling near the eye or neck, or difficulty breathing or swallowing, needs 998 or a hospital.',
    local: [
      'Bur Dubai\'s clinic density works in your favour in an emergency. There are many practices within walking distance of BurJuman, Sharaf DG and Al Fahidi stations, and several open into the evening and at weekends. Still, phone before you go. Ask whether a dentist is free now, what the consultation and X-ray cost, and whether there is a late-evening surcharge.',
      'Common emergencies here are a cracked tooth after biting on something hard, a lost crown, an abscess that has built up over a few days, and wisdom tooth pain. The aim of the first visit is to stop the pain and deal with infection. Treatment on the day might be opening and dressing the tooth, a temporary filling at AED 200 to 600, or an extraction at AED 400 to 1,200. Antibiotics alone do not fix a dental abscess, though they may be prescribed alongside treatment.',
      'For a serious facial injury, uncontrolled bleeding, or swelling that is spreading quickly, do not go to a small clinic. Call 998 or go to a hospital emergency department; Rashid Hospital in nearby Oud Metha runs a major trauma centre. If a crown falls off, keep it and bring it with you, since it can often be re-cemented.',
    ],
    tips: [
      'Phone ahead and ask about evening surcharges.',
      'Bring a lost crown or broken piece of tooth with you.',
      'Call 998 for spreading swelling, heavy bleeding or facial injury.',
      'Ask for a written quote for follow-up treatment before agreeing to it.',
    ],
    faqs: [
      { q: 'How much does an emergency dentist cost in Bur Dubai?', a: 'From about AED 200 up to 800 for the urgent examination and X-ray, plus whatever treatment is done that day.' },
      { q: 'Can a lost crown be put back on?', a: 'Often yes, if the crown and the tooth underneath are intact. Keep it safe and bring it to the clinic.' },
      { q: 'Are there dentists open late in Bur Dubai?', a: 'Several clinics open into the evening and some at weekends. Phone first to confirm a dentist is available.' },
    ],
  },

  // ------------------------------------------------- Dubai Healthcare City
  {
    area: 'healthcare-city',
    service: 'veneers',
    metaTitle: 'Veneers in Dubai Healthcare City: Prices',
    metaDescription:
      'Veneers in Dubai Healthcare City: AED prices per tooth, prosthodontists and cosmetic specialists in the free zone, DHCA licensing and what to ask.',
    answer:
      'Dubai Healthcare City is a healthcare free zone with many specialist dental practices, including prosthodontists and cosmetic dentists who place porcelain and E.max veneers. The Dubai range for a lab-made porcelain or E.max veneer is AED 2,000 to 5,000 a tooth; composite costs less, from AED 800. Clinics here are licensed by the Dubai Healthcare City Authority, not the DHA.',
    local: [
      'Healthcare City is not a residential neighbourhood but a free zone built around hospitals, medical office buildings and a medical university. Its dental practices are mostly in multi-tenant clinic buildings such as Al Razi and Ibn Sina, and many are run by specialists. For veneers, that means you are more likely to find a prosthodontist, the specialist in crowns, veneers and complex restorations, than in a typical neighbourhood clinic.',
      'The regulator is different too. Practitioners inside the zone are licensed by the Dubai Healthcare City Authority, so you will not find them on Sheryan, the DHA\'s portal. Check the dentist\'s licence and specialist title with the Authority instead, and keep their name and licence number with your treatment records.',
      'Veneer prices in Healthcare City tend to sit towards the upper half of the Dubai range, reflecting specialist fees and in many cases premium labs. Ask what that buys you: a digital smile design, a try-in of temporary veneers, the lab\'s name, and how long the clinic will repair or replace a veneer that chips. The Green Line stops inside the zone, and the clinic buildings have paid car parks, so getting to two or three fitting visits is straightforward.',
    ],
    tips: [
      'Check the dentist\'s licence with the Dubai Healthcare City Authority, not Sheryan.',
      'Ask whether a prosthodontist will plan and fit the veneers.',
      'Ask for a try-in of temporary veneers before final bonding.',
      'Use the paid car park in your clinic\'s building or the Green Line station.',
    ],
    faqs: [
      { q: 'How much do veneers cost in Dubai Healthcare City?', a: 'Lab-made ceramic veneers usually cost AED 2,000 to 5,000 each in Dubai, and composite ones from AED 800 up to 2,000. Specialist practices here often quote in the upper half.' },
      { q: 'Who regulates dentists in Dubai Healthcare City?', a: 'The Dubai Healthcare City Authority, not the Dubai Health Authority. Check licences with the Authority.' },
      { q: 'Are E.max veneers better than porcelain?', a: 'E.max is a type of strong glass ceramic. Both can look natural; the dentist will suggest one based on your bite and the look you want.' },
    ],
  },
  {
    area: 'healthcare-city',
    service: 'invisalign',
    metaTitle: 'Invisalign in Healthcare City: Orthodontists',
    metaDescription:
      'Invisalign in Dubai Healthcare City: AED cost by case type, specialist orthodontists in the free zone, DHCA licence checks and getting there by metro.',
    answer:
      'Specialist orthodontists in Dubai Healthcare City provide Invisalign alongside braces and complex bite treatment. The Dubai range for Invisalign is AED 6,000 to 12,000 for a minor case and up to AED 25,000 for a full case with bite correction. Their licences come from the free zone\'s own regulator rather than the DHA. Ask whether the orthodontist personally plans and reviews your case.',
    local: [
      'If your case is more than a little crowding, an orthodontist is the person you want planning it, and Healthcare City has a concentration of them in one place. An orthodontist can judge whether aligners alone will achieve the bite you need or whether attachments, elastics or a period of fixed braces will be required. They can also spot jaw-growth issues in teenagers that a general dentist might not.',
      'Licensing works differently inside the free zone. The Authority that runs the zone also licenses its dentists, so check the orthodontist\'s specialist title with the Authority. Ask too whether the person you see at the consultation will run your reviews, or whether a different dentist will.',
      'Fees here tend to be towards the upper part of the Dubai range, though not always. Compare what is included: refinements, emergency visits for a lost tray, and the first set of retainers, which otherwise cost AED 800 to 2,500. Your insurer can tell you whether the practice is a network provider.',
      'The Green Line has its own stop inside the zone, and Oud Metha station is a short walk from the western buildings. Visits every six to ten weeks are easy to fit around work in Deira, Bur Dubai or Al Jaddaf.',
    ],
    tips: [
      'Ask whether the orthodontist personally reviews each stage.',
      'Verify the orthodontist\'s registration with the free zone\'s regulator.',
      'Check what happens and what it costs if you lose a tray.',
      'Ask whether the practice is in your insurance network.',
    ],
    faqs: [
      { q: 'How much is Invisalign in Dubai Healthcare City?', a: 'Clinics across Dubai charge from about AED 6,000 for a minor case to as much as AED 25,000 for complex treatment. Specialist fees here often sit in the upper part of the range.' },
      { q: 'Should an orthodontist do my Invisalign?', a: 'For complex crowding or bite problems, yes. For minor corrections, a certified general dentist may be enough.' },
      { q: 'Which metro station serves Dubai Healthcare City?', a: 'The Green Line stop named after the zone sits inside it. Oud Metha station is close to its western side.' },
    ],
  },
  {
    area: 'healthcare-city',
    service: 'dental-implants',
    metaTitle: 'Implants in Dubai Healthcare City: Costs',
    metaDescription:
      'Dental implants in Dubai Healthcare City: indicative AED cost per tooth, grafts and sinus lifts, oral surgeons and periodontists, and DHCA licensing.',
    answer:
      'Dubai Healthcare City is a common choice for implants, especially complex ones, because many oral surgeons, periodontists and prosthodontists practise in this free zone. The Dubai range for a single implant, abutment and crown together, is AED 5,000 to 12,000. Surgeons in the zone hold licences from the Dubai Healthcare City Authority. Ask who places the implant and who makes the crown.',
    local: [
      'Implants that need extra work, such as a sinus lift, a large bone graft or full-arch replacement, are often referred to Healthcare City. The zone has specialist dental practices next to hospitals, so a case that needs sedation or a hospital setting can be arranged without leaving the area. A sinus lift typically adds AED 3,000 to 8,000 per side and full-arch fixed teeth cost AED 25,000 to 65,000 per arch.',
      'For a single implant in good bone, you do not necessarily need a free-zone specialist; an experienced general dentist elsewhere can do it well. The case for Healthcare City is strongest when the planning is complicated, when you have had a failed implant before, or when you have medical conditions that make surgery more involved.',
      'Specialist fees here tend to sit in the upper half of the range. Ask for an itemised quote that names the implant system and covers the CBCT scan, surgery, abutment, crown and reviews. Licences are issued by the Dubai Healthcare City Authority, not the DHA, so check the surgeon\'s title there. Find out if your insurer recognises the practice, since many Dubai plans exclude implants or need pre-approval. The metro reaches the zone, but take a taxi home after surgery.',
    ],
    tips: [
      'Consider Healthcare City mainly for complex or previously failed cases.',
      'Ask for a quote naming the implant system and every stage.',
      'Check the surgeon\'s licence with the Dubai Healthcare City Authority.',
      'Arrange a lift home on surgery day.',
    ],
    faqs: [
      { q: 'How much does a dental implant cost in Dubai Healthcare City?', a: 'Dubai clinics generally ask AED 5,000 to 12,000 for one tooth, abutment and crown included. Specialist practices here often quote in the upper half, and grafts are extra.' },
      { q: 'What is a sinus lift?', a: 'A procedure that adds bone under the sinus floor so an implant can be placed in the upper back jaw. It adds cost and healing time.' },
      { q: 'Can I have implants under sedation?', a: 'Yes, many specialists offer sedation. Ask who gives and monitors it and what it costs on top.' },
    ],
  },
  {
    area: 'healthcare-city',
    service: 'pediatric-dentistry',
    metaTitle: 'Pediatric Dentists in Dubai Healthcare City',
    metaDescription:
      'Children\'s dentistry in Dubai Healthcare City: specialist pediatric dentists, sedation and general anaesthetic options, AED prices and DHCA licensing.',
    answer:
      'Dubai Healthcare City has specialist pediatric dentists and hospital facilities for children who need sedation or treatment under general anaesthetic. The Dubai range for a child\'s check-up is AED 200 to 500, while a session under general anaesthetic costs AED 4,000 to 15,000 including facility fees. Dentists in the free zone answer to the Dubai Healthcare City Authority. It suits complex or anxious cases.',
    local: [
      'Most families do not need to travel to Healthcare City for routine check-ups; a family dentist closer to home is fine for that. Families come here when a child has extensive decay, is too anxious to cope in a normal chair, has a medical condition or additional needs, or has been told that treatment should be done under general anaesthetic. The zone\'s pediatric specialists work close to hospitals where that can be arranged.',
      'If general anaesthetic is suggested, ask why, what will be done in the session, and what the total will be. The quote should include the dentist, the anaesthetist and the hospital facility. Ask whether your insurer needs pre-approval; some plans cover it when it is medically necessary. A good pediatric dentist will also explain what will be done to prevent the problem returning.',
      'Because the zone has its own regulator, check the dentist\'s pediatric specialist title there rather than on Sheryan. Specialist fees tend to be higher than at a family clinic, which is another reason to use Healthcare City for the cases that need it. The Green Line stops inside the zone, and clinic buildings have paid car parks, useful with a child who may be drowsy afterwards.',
    ],
    tips: [
      'Use Healthcare City for complex, anxious or medically complex cases.',
      'Get an all-in quote for general anaesthetic: dentist, anaesthetist and facility.',
      'Ask your insurer about pre-approval before booking.',
      'Drive or take a taxi if your child will be sedated.',
    ],
    faqs: [
      { q: 'How much is a pediatric dentist in Dubai Healthcare City?', a: 'The Dubai range for a check-up is AED 200 to 500, and specialist practices here often charge towards the upper end.' },
      { q: 'When is general anaesthetic used for children\'s teeth?', a: 'For extensive treatment in very young or very anxious children, or children with certain medical needs, when it cannot be done safely in the chair.' },
      { q: 'Do I need a referral to see a pediatric dentist?', a: 'Usually not, but your insurer may require one for cover. Check your policy.' },
    ],
  },
  {
    area: 'healthcare-city',
    service: 'braces',
    metaTitle: 'Braces in Healthcare City: Specialist Fees',
    metaDescription:
      'Braces in Dubai Healthcare City: metal, ceramic and lingual costs in AED, orthodontists for complex bites, jaw surgery cases and licence checks.',
    answer:
      'Orthodontists in Dubai Healthcare City fit metal, ceramic and lingual braces and manage complex bites, including cases planned with jaw surgery. The Dubai range is AED 6,000 to 12,000 for metal brackets, AED 9,000 to 16,000 for ceramic, and AED 18,000 to 35,000 for lingual. As everywhere in the zone, the regulator is the Dubai Healthcare City Authority, not the DHA.',
    local: [
      'Healthcare City is where many of Dubai\'s more involved orthodontic cases are treated. If your bite problem comes from the jaw rather than the teeth, treatment may combine braces with jaw surgery, planned between an orthodontist and an oral and maxillofacial surgeon. Having both specialists and hospitals in the same free zone makes that coordination easier.',
      'Lingual braces, fitted behind the teeth so they are not visible, need specific training and lab support, and they are more widely available in specialist practices than in general clinics. They sit at the top of the price range. Ceramic and self-ligating braces are a middle option.',
      'Fees here tend to run higher than in neighbourhood clinics in Karama or Bur Dubai, partly because you are paying for a specialist throughout. Ask for one total fee that states whether adjustments, breakages and retainers are included. The Dubai Healthcare City Authority can confirm whether your orthodontist holds a specialist licence.',
      'Getting there is simple by metro, since the Green Line stops inside the zone. Teenagers can make adjustment visits on their own if the clinic is a short walk from the station.',
    ],
    tips: [
      'Ask whether your bite problem is dental or skeletal.',
      'For lingual braces, ask how many cases the orthodontist has treated.',
      'Get one fee that lists what is excluded.',
      'Check the specialist title with the Dubai Healthcare City Authority.',
    ],
    faqs: [
      { q: 'How much do braces cost in Dubai Healthcare City?', a: 'Dubai clinics usually charge AED 6,000 to 12,000 for metal brackets, AED 9,000 to 16,000 for ceramic, and AED 18,000 to 35,000 for lingual. Specialist fees here are often in the upper part of each band.' },
      { q: 'What are lingual braces?', a: 'Braces bonded to the back of the teeth so they cannot be seen. They cost more and take some getting used to.' },
      { q: 'Do I need jaw surgery with braces?', a: 'Only for some skeletal bite problems. An orthodontist will assess this and refer you to a surgeon if needed.' },
    ],
  },
  {
    area: 'healthcare-city',
    service: 'root-canal',
    metaTitle: 'Root Canal Specialists in Healthcare City',
    metaDescription:
      'Root canal treatment in Dubai Healthcare City: endodontists, microscope-assisted treatment, retreatment costs in AED and DHCA licence checks.',
    answer:
      'Dubai Healthcare City is where many endodontists, the root canal specialists, practise in Dubai. The Dubai range is AED 1,000 to 2,500 for an incisor, AED 1,800 to 4,500 for a molar, and AED 2,500 to 6,000 to retreat an old root canal; the crown is separate. Licensing sits with the Dubai Healthcare City Authority. It suits difficult or previously treated teeth.',
    local: [
      'General dentists refer patients to Healthcare City for root canals they would rather not attempt: molars with curved or calcified canals, teeth with a failed previous root canal, teeth with a broken instrument inside, or cases where the diagnosis is unclear. Endodontists usually work with a dental microscope and often a CBCT scan, which helps them find and treat canals that are easy to miss.',
      'If you are referred, the endodontist normally does the root canal and sends you back to your own dentist for the crown. Ask both clinics for their part of the cost so you know the total. A crown on a molar adds AED 1,500 to 4,500. If you came straight to a Healthcare City practice, ask whether they will fit the crown too.',
      'Specialist fees tend to be in the upper part of the range, but saving a tooth is usually cheaper than an extraction followed by an implant at AED 5,000 to 12,000. Look up the endodontist\'s specialist registration with the free zone\'s regulator. Insurance pre-approval is common, and some plans need a referral letter. The Green Line station inside the zone keeps follow-up visits easy.',
    ],
    tips: [
      'Ask your dentist for a referral letter and recent X-rays.',
      'Get the root canal and crown costs from both clinics if they are separate.',
      'Ask whether a microscope and CBCT scan will be used.',
      'Check whether your insurer needs a referral for specialist cover.',
    ],
    faqs: [
      { q: 'How much is root canal retreatment in Dubai Healthcare City?', a: 'Retreatment of an old root canal typically costs AED 2,500 to 6,000 in Dubai, often done by an endodontist. Add the crown on top of that.' },
      { q: 'Why would I see an endodontist instead of my dentist?', a: 'For complex anatomy, failed previous treatment or an unclear diagnosis. Endodontists focus only on root canals and related problems.' },
      { q: 'Is a specialist root canal worth the extra cost?', a: 'For a difficult tooth it can mean keeping it rather than losing it, which avoids the higher cost of an implant.' },
    ],
  },
  {
    area: 'healthcare-city',
    service: 'teeth-whitening',
    metaTitle: 'Teeth Whitening in Dubai Healthcare City',
    metaDescription:
      'Teeth whitening in Dubai Healthcare City: in-clinic and take-home prices in AED, cosmetic practices in the free zone, and whitening before veneers.',
    answer:
      'Cosmetic dental practices in Dubai Healthcare City offer in-clinic and take-home whitening, often as part of wider smile planning. The Dubai range is AED 1,200 to 3,000 for a chairside session and AED 700 to 1,800 for custom trays used at home. The free zone\'s own authority, not the DHA, licenses these clinics. Ask for a check-up first and a realistic shade goal.',
    local: [
      'Whitening on its own does not need a specialist, and you can have it done well at most general clinics in Dubai. Healthcare City makes more sense if whitening is the first step in a bigger plan, for example before veneers, crowns or bonding on the front teeth. The shade of any new restoration is matched to your teeth after whitening, so doing it in the right order avoids replacing work later.',
      'Practices in the free zone tend to price whitening towards the upper end of the Dubai range, often bundling it with photographs, shade records and custom trays for top-ups. Ask which system is used, what concentration of gel, and how sensitivity is managed. A light or "laser" does not do the whitening; the peroxide does.',
      'If your teeth are already sensitive, or you have gum recession, tell the dentist before treatment. Take-home trays used over one to two weeks are usually gentler than a single in-clinic session. Expect a follow-up visit a week or two later to check the shade and record it, which matters if veneers or crowns are planned next. The metro stops inside the zone, and building car parks are paid.',
    ],
    tips: [
      'Whiten before any new veneers, crowns or bonding so shades match.',
      'Ask for before-and-after shade records.',
      'Choose take-home trays if your teeth are sensitive.',
      'Do not expect insurance to cover whitening.',
    ],
    faqs: [
      { q: 'How much is teeth whitening in Dubai Healthcare City?', a: 'Chairside sessions in Dubai usually cost AED 1,200 to 3,000, and home trays AED 700 to 1,800. Practices here often price in the upper half.' },
      { q: 'Should I whiten before getting veneers?', a: 'Usually yes, if you want the surrounding natural teeth lighter. The veneers are then matched to the new shade.' },
      { q: 'How white will my teeth get?', a: 'It depends on your natural shade and the type of stain. Yellow stains respond better than grey ones. The dentist can give a realistic goal.' },
    ],
  },
  {
    area: 'healthcare-city',
    service: 'hollywood-smile',
    metaTitle: 'Hollywood Smile Dubai Healthcare City Costs',
    metaDescription:
      'Hollywood smile in Dubai Healthcare City: prosthodontist-led smile makeovers, AED price ranges for composite, porcelain and zirconia, and DHCA checks.',
    answer:
      'In Dubai Healthcare City, Hollywood smile treatment is often planned by prosthodontists and cosmetic dentists in specialist practices. The Dubai range for 16 to 20 teeth is AED 32,000 to 100,000 in porcelain or E.max, and AED 12,000 to 40,000 in composite. Check licences with the Dubai Healthcare City Authority. Ask for a digital design and mock-up first.',
    local: [
      'A full smile makeover touches your bite, gums and jaw joints as well as how your teeth look. That is why some people choose a prosthodontist in Healthcare City to plan it. The planning stage usually involves photographs, scans, a digital smile design and a temporary mock-up you can wear for a short time. If gum contouring, aligners or a bite adjustment are needed first, a specialist practice can often coordinate them.',
      'Expect specialist fees towards the upper part of the range. What you should get for that is a clear explanation of why each tooth needs a veneer or a crown, how much enamel will be removed, which lab will make the restorations, and what the practice does if one chips or debonds. If full zirconia crowns are suggested instead, which take off more enamel and cost AED 24,000 to 90,000 for a full set, ask for the reason.',
      'Confirm the prosthodontist\'s specialist registration with the zone\'s regulator; Sheryan will not list them. The work takes two to four weeks after planning. The Green Line and the paid car parks in each clinic building make the several visits easy.',
    ],
    tips: [
      'Ask for a digital smile design and a mock-up you can wear.',
      'Ask the dentist to explain the plan tooth by tooth.',
      'Check the prosthodontist\'s title with the Dubai Healthcare City Authority.',
      'Ask what maintenance and repairs cost after the first year.',
    ],
    faqs: [
      { q: 'How much does a Hollywood smile cost in Dubai Healthcare City?', a: 'For 16 to 20 teeth, Dubai clinics usually charge AED 32,000 to 100,000 in porcelain or E.max and AED 12,000 to 40,000 in composite. Specialist practices often quote in the upper part of the range.' },
      { q: 'Veneers or crowns for a Hollywood smile?', a: 'Veneers keep more natural tooth. Crowns suit teeth that are already heavily filled or broken. Ask why each is proposed.' },
      { q: 'How long does a Hollywood smile last?', a: 'Porcelain can last ten years or more with care. Composite usually needs polishing or repair within five to seven years.' },
    ],
  },
  {
    area: 'healthcare-city',
    service: 'teeth-cleaning',
    metaTitle: 'Teeth Cleaning in Healthcare City, Dubai',
    metaDescription:
      'Scale and polish in Dubai Healthcare City: indicative AED prices, periodontists for gum disease, AirFlow cleaning and checking DHCA-licensed hygienists.',
    answer:
      'In Dubai Healthcare City, cleaning is often done by hygienists working alongside periodontists, the gum specialists, which helps if you have bleeding gums or gum disease. The Dubai range for a scale and polish is AED 250 to 800, rising to AED 1,000 with an examination and X-rays. Hygienists and dentists here are registered with the Dubai Healthcare City Authority.',
    local: [
      'For a straightforward six-monthly cleaning, a local clinic near your home or office is usually the easiest choice. Healthcare City becomes useful when your gums need more attention: bleeding when you brush, gum recession, loose teeth, or a dentist mentioning pockets. Periodontists here can measure and chart your gums, carry out deep cleaning under local anaesthetic, and set a maintenance plan, sometimes every three to four months.',
      'Several practices offer AirFlow or guided biofilm therapy, which uses a fine powder and water spray, at around AED 400 to 1,000 a visit. Deep cleaning for gum disease is priced per quarter of the mouth, typically AED 200 to 750 per quarter, and a periodontist may charge more. Ask for a written plan with the number of sessions.',
      'Many people working in or near the zone, in Al Jaddaf, Oud Metha or Umm Hurair, book a cleaning during the working day. The Green Line station inside Healthcare City and the paid car parks in clinic buildings help. Before booking, ask your insurer whether the practice is on its provider list.',
    ],
    tips: [
      'Choose a periodontist-led practice if you have bleeding gums or recession.',
      'Ask for a written gum chart and treatment plan.',
      'Check the practice is in your insurance network.',
      'Ask how often you need maintenance visits after deep cleaning.',
    ],
    faqs: [
      { q: 'How much does teeth cleaning cost in Dubai Healthcare City?', a: 'Dubai clinics usually charge AED 250 to 800 for a standard cleaning and AED 400 to 1,000 for AirFlow. Deep cleaning is charged per quarter of the mouth, at AED 200 to 750 each.' },
      { q: 'What does a periodontist do?', a: 'A periodontist specialises in gums and the bone supporting the teeth, treating gum disease and placing some implants.' },
      { q: 'How do I know if I need deep cleaning?', a: 'Bleeding gums, bad breath that does not go away, receding gums or loose teeth are signs. A dentist measures the gum pockets to decide.' },
    ],
  },
  {
    area: 'healthcare-city',
    service: 'emergency-dentist',
    metaTitle: 'Emergency Dentist in Dubai Healthcare City',
    metaDescription:
      'Urgent dental care in Dubai Healthcare City: clinic hours, hospital emergency for facial injuries, typical AED cost of a visit and what to bring.',
    answer:
      'Dubai Healthcare City has dental practices that see urgent cases during working hours, and hospitals with emergency departments for facial injuries or severe swelling. The Dubai range for an urgent dental examination and X-ray is AED 200 to 800, with treatment on top. Phone the clinic first. For spreading swelling or trouble breathing or swallowing, call 998 or go to hospital.',
    local: [
      'Healthcare City offers two kinds of urgent care side by side. Specialist dental practices can deal with a broken tooth, an abscess or a knocked-out tooth, and an endodontist or oral surgeon may be in the same building. For serious injuries to the face or jaw, or swelling that is spreading towards the eye or neck, Mediclinic City Hospital inside the zone has an emergency department.',
      'Most dental practices in the zone keep office hours and are not walk-in clinics, so call before you travel. Explain the problem, ask whether a dentist can see you today, and ask about the consultation fee. Specialist practices may charge more than a general clinic, but you may be seen by the person who can do the definitive treatment, which can save a second visit.',
      'If an adult tooth has been knocked out, avoid touching the root, store it in milk or inside your cheek, and aim to reach a dentist in under an hour. Bring any broken fragments. Dentists in the zone are licensed by its own authority rather than the DHA. A taxi is faster than the metro if you are in pain.',
    ],
    tips: [
      'Phone first; most dental practices here are not walk-in.',
      'For facial injury or spreading swelling, go to a hospital emergency department or call 998.',
      'Bring any broken tooth fragments or a lost crown.',
      'Ask whether a specialist can complete treatment on the same visit.',
    ],
    faqs: [
      { q: 'Is there an emergency dentist in Dubai Healthcare City?', a: 'Several dental practices see urgent cases during their opening hours. Phone ahead. Hospitals in the zone handle serious facial injuries.' },
      { q: 'How much does an emergency dental visit cost?', a: 'An urgent examination and X-ray usually costs AED 200 to 800 in Dubai; treatment such as draining an abscess is added.' },
      { q: 'What should I do with a knocked-out tooth?', a: 'Pick it up by the white crown, leave the root unscrubbed, put it in milk and get to a dentist quickly.' },
    ],
  },

  // --------------------------------------------------- Dubai Silicon Oasis
  {
    area: 'dubai-silicon-oasis',
    service: 'veneers',
    metaTitle: 'Veneers in Dubai Silicon Oasis: Cost Guide',
    metaDescription:
      'Veneers in Dubai Silicon Oasis: composite and porcelain prices in AED, how community clinics handle cosmetic work, parking and what to ask first.',
    answer:
      'Clinics in Dubai Silicon Oasis offer composite veneers and many also provide porcelain or E.max through an external lab. Expect around AED 800 to 2,000 for each composite veneer and, for each lab-made ceramic one, about AED 2,000 to 5,000. For a larger cosmetic case, ask who designs the smile and which lab is used, and check the dentist on Sheryan.',
    local: [
      'Dental clinics in Silicon Oasis mostly serve the community itself: families in the villas and apartment towers, and people working in the technology park. Many are general family practices, set up for check-ups, children and orthodontics, with cosmetic work as part of the mix rather than the focus. That suits small jobs well, such as composite bonding on a chipped front tooth or two veneers to match a gap.',
      'If you want a full set of ceramic veneers, check whether the clinic has a dentist with cosmetic or prosthodontic training on the team, or whether it works with a visiting specialist. Ask to see the dentist\'s own cases. Some residents get their main planning done at a specialist practice elsewhere and use the local clinic for check-ups afterwards, which is a sensible split.',
      'One real advantage here is access. Silicon Oasis sits off the Dubai–Al Ain Road between Sheikh Mohammed Bin Zayed Road and Emirates Road, and most clinics have parking in the building or nearby, which is not true of the older districts. There is no metro, so you will need a car, taxi or bus. Ceramic work means a few appointments spread over a couple of weeks; evening slots go first, so book early.',
    ],
    tips: [
      'Ask to see the dentist\'s own veneer cases.',
      'For a big cosmetic case, ask about specialist involvement or a second opinion.',
      'Check parking arrangements when you book; most buildings have some.',
      'Book porcelain fittings early in the week, before evening slots fill up.',
    ],
    faqs: [
      { q: 'How much are veneers in Dubai Silicon Oasis?', a: 'Each composite veneer is usually around AED 800 to 2,000; each porcelain or E.max one is about AED 2,000 to 5,000.' },
      { q: 'Can I get composite veneers in one visit in DSO?', a: 'Usually yes. Composite is built up directly on the tooth in one appointment, depending on how many teeth are treated.' },
      { q: 'Is there a metro to Dubai Silicon Oasis?', a: 'No. Most people drive or take a taxi; RTA buses also serve the community.' },
    ],
  },
  {
    area: 'dubai-silicon-oasis',
    service: 'invisalign',
    metaTitle: 'Invisalign in Silicon Oasis: Cost & Clinics',
    metaDescription:
      'Invisalign in Dubai Silicon Oasis: AED prices for teen and adult aligner courses, family clinics with orthodontists, review visits and parking.',
    answer:
      'Family clinics in Dubai Silicon Oasis commonly offer Invisalign for teenagers and adults, some with an orthodontist on the team. Budget roughly AED 6,000 to 12,000 for a minor correction and AED 14,000 to 25,000 for a full two-arch case, in line with Dubai pricing. Ask who plans the case, whether refinements and retainers are included, and whether teen packages cover lost trays.',
    local: [
      'Silicon Oasis has a lot of school-age children, and aligners for teenagers are a big part of what local clinics do. Invisalign has teen-specific options with features to help track wear, and clinics here often discuss them alongside braces. The deciding factor is whether the teenager will actually wear the trays 20 to 22 hours a day. If not, fixed braces may finish sooner.',
      'For adults, aligners are popular with people working in the technology park who want something discreet. Check-ins every couple of months are easy to fit in when the clinic is inside the community, and most have parking on site or in the building. That convenience is one reason residents tend to choose a local clinic for orthodontics rather than travelling into the city.',
      'Ask who signs off your treatment plan: a specialist orthodontist or a general dentist certified to provide Invisalign. Check their licence and title on Sheryan. Ask what happens if a tray is lost, especially for teenagers, and whether the first retainers are included; a set otherwise adds AED 800 to 2,500. Family insurance plans sometimes cover part of orthodontic treatment for children; ask the clinic to check.',
    ],
    tips: [
      'Be honest about whether your teenager will wear trays full-time.',
      'Ask whether lost trays are replaced free in teen packages.',
      'Check whether the plan is signed off by an orthodontist.',
      'Ask the clinic to check orthodontic cover on your family plan.',
    ],
    faqs: [
      { q: 'How much is Invisalign in Dubai Silicon Oasis?', a: 'Plan on roughly AED 6,000 to 12,000 when only small corrections are needed, and AED 14,000 to 25,000 for a full two-arch case.' },
      { q: 'Is Invisalign suitable for teenagers?', a: 'Yes, if they wear the trays consistently. There are teen options; an orthodontist can advise whether aligners or braces suit the case.' },
      { q: 'How often are Invisalign check-ups?', a: 'Usually every six to ten weeks.' },
    ],
  },
  {
    area: 'dubai-silicon-oasis',
    service: 'dental-implants',
    metaTitle: 'Dental Implants in DSO, Dubai: Prices',
    metaDescription:
      'Dental implants in Dubai Silicon Oasis: AED cost per tooth, CBCT scans, visiting implant surgeons and when to consider a specialist elsewhere.',
    answer:
      'Some clinics in Dubai Silicon Oasis place implants, often with a visiting oral surgeon or periodontist. Budget roughly AED 5,000 to 12,000 per replaced tooth, covering the post, abutment and crown. From surgery to the finished tooth usually takes a few months, longer if the bone needs time to heal. Ask who does the surgery, whether a CBCT scan is done on site, and what the quote includes.',
    local: [
      'Implants in Silicon Oasis are usually handled one of two ways. Either a dentist at the clinic places and restores them, or a visiting specialist comes in for the surgery and the clinic\'s own dentist fits the crown later. Both work. Ask who is responsible for the result and who you call if something goes wrong between visits.',
      'Not every clinic in the community has a CBCT scanner. If yours does not, you may be sent to a radiology centre elsewhere for the 3D scan, which costs AED 300 to 1,000. For straightforward single implants, the local route is convenient. For complex cases, such as bone grafts, sinus lifts or full-arch work, many residents take a referral to a specialist practice, for example in Dubai Healthcare City, and return to the local clinic for check-ups.',
      'Having the clinic close to home helps during healing, when you may need a short review visit at short notice. Silicon Oasis is easy to drive around, and parking is generally simpler than in older districts. Plan a quiet day at home after surgery. Ask for an itemised quote naming the implant brand, and check the surgeon\'s licence and title on Sheryan. Many Dubai plans exclude implants, so ask the clinic to check your cover.',
    ],
    tips: [
      'Ask whether the surgeon is on staff or visiting.',
      'Find out where the CBCT scan will be done and whether it is in the price.',
      'Consider a specialist referral for grafts or full-arch cases.',
      'Keep the implant brand and part details with your records.',
    ],
    faqs: [
      { q: 'How much is a dental implant in Dubai Silicon Oasis?', a: 'Plan on roughly AED 5,000 to 12,000 for each replaced tooth, covering post, abutment and crown. Grafts and scans may be extra.' },
      { q: 'How long do implants take?', a: 'Often between three and nine months, depending on healing and whether grafting is needed.' },
      { q: 'Will insurance pay for an implant?', a: 'Many Dubai plans exclude implants or cover only part. Ask the clinic to check and request pre-approval if needed.' },
    ],
  },
  {
    area: 'dubai-silicon-oasis',
    service: 'pediatric-dentistry',
    metaTitle: 'Kids\' Dentist in Silicon Oasis: Visits & Cost',
    metaDescription:
      'Pediatric dentistry in Dubai Silicon Oasis: children\'s check-up and sealant prices in AED, family clinics, after-school slots and finding a specialist.',
    answer:
      'Dubai Silicon Oasis is a family community, and many of its clinics see children every day, some with a pediatric dentist on staff. Budget roughly AED 200 to 500 for a child\'s check-up and AED 150 to 400 for each fissure sealant, which matches what clinics across the city charge. Check if a pediatric specialist is available and book after-school slots well ahead.',
    local: [
      'With schools and family housing inside the community, children\'s dentistry is a core service for Silicon Oasis clinics, not an add-on. Many practices have child-friendly rooms and staff used to nervous young patients. The main question for parents is whether the dentist is a specialist pediatric dentist or a general dentist who sees children. For routine check-ups, fluoride and sealants, either can be fine. For extensive decay, a very anxious child or additional needs, ask for the specialist.',
      'The after-school window from about three thirty to six is the busiest time, and term-time Saturdays fill quickly. If you can, book the next check-up before you leave each visit. School holidays are a good time for any longer treatment.',
      'Silicon Oasis is car-friendly: most clinics have parking close by, which is easier with small children than metro-and-walk districts. Family policies frequently include children\'s check-ups, and the front desk can confirm cover when you book. If sedation or treatment under general anaesthetic is ever suggested, it is usually done in a hospital setting outside the community, and the total, with facility fees, can reach AED 4,000 to 15,000. Check the dentist\'s licence and title on Sheryan.',
    ],
    tips: [
      'Book the next check-up before leaving, to secure an after-school slot.',
      'Ask for a pediatric specialist for extensive treatment or anxiety.',
      'Use school holidays for longer appointments.',
      'Ask reception whether sealants are covered as well as check-ups.',
    ],
    faqs: [
      { q: 'How much is a pediatric dentist in Dubai Silicon Oasis?', a: 'Plan on roughly AED 200 to 500 for a check-up, with fluoride varnish around AED 100 to 300 and each sealant around AED 150 to 400.' },
      { q: 'When should my child have sealants?', a: 'Commonly soon after the permanent back molars come through, around six and again around twelve.' },
      { q: 'Are there pediatric specialists in DSO?', a: 'Some clinics have one, sometimes on set days. Ask when booking and check the title on Sheryan.' },
    ],
  },
  {
    area: 'dubai-silicon-oasis',
    service: 'braces',
    metaTitle: 'Braces in Dubai Silicon Oasis: Costs & Tips',
    metaDescription:
      'Braces in Dubai Silicon Oasis: metal, ceramic and lingual prices in AED, orthodontics for children and teens, early checks and family scheduling.',
    answer:
      'Orthodontics is one of the most requested treatments in Dubai Silicon Oasis because of its many school-age children. Across Dubai a full course costs around AED 6,000 to 12,000 with metal brackets, or AED 9,000 to 16,000 with ceramic. Ask whether a specialist orthodontist supervises treatment and whether adjustments, breakages and retainers are in the fee.',
    local: [
      'Many Silicon Oasis families end up with more than one child in braces at the same time, so clinics here are used to scheduling siblings back to back and to questions about family pricing. It is fair to ask whether there is a discount for a second child, and how the payment plan works.',
      'Orthodontists generally like to see children for a first look by about age eight. Most children will not need treatment then, but an orthodontist can spot problems such as a crossbite or a narrow upper jaw that are easier to correct while the child is growing. Ask the clinic whether the orthodontist is on site every day or visits on set days, and check their specialist title on Sheryan.',
      'Most courses last one to two years, with a tightening visit roughly monthly. Having the clinic inside the community means a child can be seen straight after school without crossing the city. Parking is generally easy. Ask how broken brackets are handled, since sport and crunchy snacks break them, and whether repairs are in the price. If retainers are not bundled, budget for them separately. Some family policies pay towards a child\'s orthodontics; get approval in writing first.',
    ],
    tips: [
      'Ask about family pricing if more than one child needs braces.',
      'Book an orthodontic assessment around age seven to nine.',
      'Ask whether bracket repairs and retainers are in the fee.',
      'Request insurance pre-approval before treatment starts.',
    ],
    faqs: [
      { q: 'What do braces cost in Dubai Silicon Oasis?', a: 'Expect about AED 6,000 to 12,000 with metal brackets and AED 9,000 to 16,000 with ceramic ones; lingual braces start around AED 18,000.' },
      { q: 'At what age should children get braces?', a: 'Treatment often starts between about 10 and 14, but an assessment from around age seven helps catch problems early.' },
      { q: 'Does insurance cover braces for children?', a: 'Some family plans do, often with limits. Ask the clinic to check and request pre-approval.' },
    ],
  },
  {
    area: 'dubai-silicon-oasis',
    service: 'root-canal',
    metaTitle: 'Root Canal in Silicon Oasis: Cost & Recovery',
    metaDescription:
      'Root canal treatment in Dubai Silicon Oasis: front tooth and molar prices in AED, the crown afterwards, insurance approval and specialist referrals.',
    answer:
      'General dentists in Dubai Silicon Oasis carry out most routine root canals, with harder cases referred to an endodontist. Across Dubai an incisor usually costs around AED 1,000 to 2,500 and a back molar around AED 1,800 to 4,500, crown not included. Ask for the full cost including X-rays and crown before starting.',
    local: [
      'For people living or working in Silicon Oasis, the practical benefit of a local clinic for a root canal is not having to drive across Dubai with a throbbing tooth. Most community clinics will fit in a sore tooth quickly, settle the pain and begin the work, then finish it at a second appointment.',
      'Front teeth and premolars are usually straightforward for an experienced general dentist. Multi-rooted molars, previously treated teeth and suspected cracks may be referred to an endodontist, often in a specialist area such as Dubai Healthcare City. Ask your dentist early whether a referral is likely, so you can plan the trip.',
      'Molars nearly always need a crown afterwards to stop them cracking, adding AED 1,500 to 4,500. Ask for the root canal and crown quoted together. Insurers normally want to approve the treatment first, and the dentist can ease the pain while you wait. Sheryan, the DHA portal, shows whether the dentist is licensed. If swelling spreads to your eye or neck, or you have trouble swallowing, call 998 rather than waiting for a clinic appointment.',
    ],
    tips: [
      'Ask early whether your tooth may need a specialist referral.',
      'Get the root canal and crown quoted together.',
      'Ask for pain relief while insurance approval is pending.',
      'Call 998 for swelling near the eye or neck.',
    ],
    faqs: [
      { q: 'How much is a root canal in Dubai Silicon Oasis?', a: 'Plan on roughly AED 1,000 to 2,500 if it is a front tooth and AED 1,800 to 4,500 if it is a molar, then add the crown.' },
      { q: 'How long does recovery take?', a: 'Most people go back to work the same or next day. Some soreness when chewing is normal for a short while.' },
      { q: 'Can a root canal fail?', a: 'Sometimes, for example if a canal was missed or the tooth cracks. Retreatment by an endodontist can often save it.' },
    ],
  },
  {
    area: 'dubai-silicon-oasis',
    service: 'teeth-whitening',
    metaTitle: 'Teeth Whitening in DSO: In-Clinic & Home',
    metaDescription:
      'Teeth whitening in Dubai Silicon Oasis: AED prices for in-clinic and take-home whitening, timing around work and family, and sensitivity tips.',
    answer:
      'Most clinics in Dubai Silicon Oasis offer in-clinic and take-home whitening. Home kits with trays made for your mouth generally cost AED 700 to 1,800, while one chairside appointment is about AED 1,200 to 3,000. Take-home trays suit busy residents who would rather whiten in the evenings. A quick examination beforehand catches cavities or gum issues the gel would irritate.',
    local: [
      'Whitening is one of the easier treatments to fit into life in Silicon Oasis. Take-home trays need just two short visits: one for impressions or a scan and one to collect the trays and learn how to use them. After that you whiten at home for one to two weeks, which works well for parents and for people with long working days in the technology park.',
      'In-clinic whitening takes 60 to 90 minutes and gives a faster change. It is often combined with trays, at AED 1,800 to 4,000 in total, so you can top up later. With parking close to most clinics, a weekend morning appointment is easy to arrange if you book ahead.',
      'Whitening can make teeth sensitive for a day or two, especially if you have gum recession. Tell the dentist, and ask for a lower-strength gel or a desensitising product. Existing crowns, veneers and fillings will not change colour. Buy whitening only through a licensed dentist rather than online, and check the dentist on Sheryan. Insurance does not cover whitening. Smokers and heavy tea drinkers will see the shade slip faster and may want a short top-up course every few months.',
    ],
    tips: [
      'Choose take-home trays if your schedule is tight.',
      'Ask for a lower-strength gel if your teeth are sensitive.',
      'Do not buy strong whitening gel online.',
      'Keep your trays for occasional top-ups.',
    ],
    faqs: [
      { q: 'How much is teeth whitening in Dubai Silicon Oasis?', a: 'Roughly AED 700 to 1,800 if you whiten at home, about AED 1,200 to 3,000 for one appointment in the chair, and AED 1,800 to 4,000 for both.' },
      { q: 'How long does home whitening take?', a: 'Usually one to two weeks of daily use with custom trays.' },
      { q: 'Is whitening safe?', a: 'Yes, when done or prescribed by a licensed dentist. Temporary sensitivity is common.' },
    ],
  },
  {
    area: 'dubai-silicon-oasis',
    service: 'hollywood-smile',
    metaTitle: 'Hollywood Smile in Silicon Oasis: AED Prices',
    metaDescription:
      'Hollywood smile in Dubai Silicon Oasis: composite and porcelain price ranges in AED, planning with a local or specialist dentist and what to ask first.',
    answer:
      'Some Dubai Silicon Oasis clinics offer smile makeovers, often with a visiting cosmetic dentist or prosthodontist. Treating 16 to 20 teeth usually costs about AED 12,000 to 40,000 with composite; porcelain or E.max pushes that to AED 32,000 to 100,000. Ask how many teeth will be treated, see a mock-up first, and check the dentist on Sheryan.',
    local: [
      'Silicon Oasis clinics are mainly family practices, and a full smile makeover is a bigger undertaking than most of their daily work. Some have a cosmetic dentist or prosthodontist who visits, and others will plan the case themselves. Ask who will design the smile, how many similar cases they have done, and whether you can see their own photographs.',
      'Before agreeing to veneers or crowns on 16 to 20 teeth, ask whether fewer would do. Many people only show their upper eight to ten teeth when they smile, and porcelain on the upper ten costs around AED 20,000 to 50,000 rather than the full figure. Whitening or aligners first can reduce the number of teeth that need covering and the amount of enamel removed.',
      'A local clinic is convenient for the several visits over two to four weeks, and parking is generally easy. If you want a second opinion, specialist practices in Dubai Healthcare City are reachable via Sheikh Mohammed Bin Zayed Road or the Ras Al Khor area. Insurers treat a makeover as cosmetic, so it is self-funded; many clinics will spread the fee over several months.',
    ],
    tips: [
      'Ask whether treating only the upper teeth would give the look you want.',
      'See your own mock-up before any enamel is removed.',
      'Get a second opinion for full-mouth crowns.',
      'Ask about payment plans and repair costs.',
    ],
    faqs: [
      { q: 'What is the price of a Hollywood smile in Dubai Silicon Oasis?', a: 'If 16 to 20 teeth are treated, expect around AED 12,000 to 40,000 with composite, or between AED 32,000 and 100,000 with porcelain or E.max.' },
      { q: 'Do I need to treat all my teeth?', a: 'Not always. Many people only need the upper eight to ten teeth that show when they smile.' },
      { q: 'What can go wrong with a Hollywood smile?', a: 'Over-preparation of healthy teeth, sensitivity, chipping and a result that looks too bulky. Careful planning and a mock-up reduce these risks.' },
    ],
  },
  {
    area: 'dubai-silicon-oasis',
    service: 'teeth-cleaning',
    metaTitle: 'Teeth Cleaning in Silicon Oasis: Prices',
    metaDescription:
      'Scale and polish in Dubai Silicon Oasis: AED prices, family check-up routines, insurance allowances and booking cleaning visits around work and school.',
    answer:
      'Clinics in Dubai Silicon Oasis often book whole families for check-ups and cleanings together. A scale and polish generally costs between AED 250 and 800 across Dubai, and an all-in visit with examination and X-rays up to about AED 1,000. Allow up to an hour. Check whether the price covers X-rays and how many cleanings your policy pays for annually.',
    local: [
      'Routine cleaning is the treatment most Silicon Oasis residents use their local clinic for. The community is self-contained, and fitting a six-monthly check-up and cleaning into a school or work day is easier when the clinic is a few minutes\' drive away with parking nearby. Some families book back-to-back slots so everyone is seen in one visit.',
      'A thorough cleaning appointment includes checking the gums for bleeding and pocketing, not just removing tartar and polishing. If the dentist finds gum disease, you may be offered deep cleaning, billed for each section of the mouth treated. For more advanced gum problems, a periodontist may be recommended; some visit local clinics, others are based in specialist areas elsewhere in Dubai.',
      'Many employer plans in the technology park and family plans include one or two cleanings a year. Ask the clinic to check your eligibility when you book, so you know about any co-payment. AirFlow cleaning, at AED 400 to 1,000, is available at some clinics if you prefer it to traditional scaling. Check the clinic\'s dentists on Sheryan if you are new to the area.',
    ],
    tips: [
      'Book family members back to back to save trips.',
      'Ask the clinic to confirm your cleaning allowance before the visit.',
      'Ask for gum measurements to be recorded.',
      'Book the next cleaning before you leave.',
    ],
    faqs: [
      { q: 'How much is teeth cleaning in Dubai Silicon Oasis?', a: 'Plan on roughly AED 250 to 800 for the cleaning, or AED 350 to 1,000 if an examination and X-rays are added.' },
      { q: 'How often should children have a cleaning?', a: 'Usually at each six-monthly check-up, depending on how much tartar builds up.' },
      { q: 'Is AirFlow better than a normal cleaning?', a: 'It is gentler on some surfaces and good at removing stain. Both are effective when done well.' },
    ],
  },
  {
    area: 'dubai-silicon-oasis',
    service: 'emergency-dentist',
    metaTitle: 'Emergency Dentist in Silicon Oasis, Dubai',
    metaDescription:
      'Emergency dentist in Dubai Silicon Oasis: what to do for toothache, broken or knocked-out teeth, typical AED cost and when to call 998.',
    answer:
      'For toothache, a broken tooth or a child\'s dental injury in Dubai Silicon Oasis, phone local clinics first; many can see urgent cases the same day. Budget roughly AED 200 to 800 for the urgent examination and X-ray, with any treatment added. For spreading swelling, trouble breathing or swallowing, or a serious facial injury, call 998.',
    local: [
      'In a family community like Silicon Oasis, many dental emergencies involve children: a front tooth chipped in the playground, a knocked-out tooth during sport, or a baby tooth that has become infected. If a permanent tooth comes out whole, hold the biting end, drop it into a cup of milk and head to a dentist straight away. Do not try to put a baby tooth back in.',
      'Local clinics are close and most have parking, which matters when you are dealing with a distressed child. Call before you set off, describe the injury, and check that someone is free to see you and what the fee will be. Late in the evening or on a public holiday you may need to try a few clinics, and an after-hours charge is common.',
      'Silicon Oasis is off the Dubai–Al Ain Road, and the nearest hospital emergency departments are outside the community, so do not wait for a dental clinic if there is a head injury, spreading swelling, or difficulty breathing or swallowing. Call 998. For adults, the most common urgent visits are abscesses and broken teeth. The first appointment aims to relieve pain; root canals or crowns are quoted separately.',
    ],
    tips: [
      'Put a knocked-out adult tooth in milk and go straight to a dentist.',
      'Do not replant a knocked-out baby tooth.',
      'Phone clinics before driving over, especially late in the evening.',
      'Call 998 for head injury, spreading swelling or breathing problems.',
    ],
    faqs: [
      { q: 'Is there an emergency dentist in Dubai Silicon Oasis?', a: 'A number of community clinics take urgent cases, though opening hours differ; ring ahead.' },
      { q: 'How much is an emergency dental visit in DSO?', a: 'Typically AED 200 to 800 in Dubai for the consultation and X-ray, with any treatment extra.' },
      { q: 'What if my child knocks out a baby tooth?', a: 'Do not put it back. See a dentist to check for damage to the gum and the adult tooth underneath.' },
    ],
  },
];
