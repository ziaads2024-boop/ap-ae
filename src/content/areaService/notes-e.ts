import type { AreaServiceNote } from './types';

// Area + treatment notes for pages that already had search demand without a
// note: Motor City (extraction, sedation, crowns), Al Warqa (fillings, wisdom
// teeth), Mirdif (wisdom teeth) and DIFC (teeth whitening). Treatment confirmations from clinics were
// not available when these were written, so each note tells the reader to ask
// the clinic whether it does the treatment in house.
export const notesE: AreaServiceNote[] = [
  // ---------------------------------------------------------------- Motor City
  {
    area: 'motor-city',
    service: 'tooth-extraction',
    metaTitle: 'Tooth Extraction in Motor City: Clinics & Cost',
    metaDescription: 'Tooth extraction in Motor City, Dubai: simple and surgical prices, planning the gap before the tooth comes out, braces extractions and aftercare.',
    answer: "A tooth extraction removes a tooth that is too broken, infected or loose to save, or one taken out to make room for braces. At Dubai private clinics a simple extraction usually costs AED 300 to 1,000 and a surgical one AED 1,000 to 2,500 per tooth. In Motor City, call ahead to ask whether the dentist does surgical extractions on site or refers them.",
    local: [
      "Most extractions in Motor City are routine: a back tooth that has cracked under an old filling, a tooth with an abscess that has gone too far for a root canal, or a baby tooth that will not come out on its own. A general dentist at a community clinic around First Avenue or Uptown Motor City can usually take out a tooth that is fully above the gum in one short visit under local anaesthetic.",
      "A tooth broken off at the gumline, or one with curved roots, needs a surgical extraction: a small cut in the gum, sometimes a little bone removed, then stitches. Some family practices do this themselves; others refer to an oral surgeon. Ask which applies before you book, so you are not sent across Al Khail Road for a second appointment on the day.",
      "Decide what goes in the gap before the tooth comes out. If you might want an implant later, ask whether a socket graft (AED 1,500 to 5,000) at the time of extraction would make that easier. A bridge or a partial denture are the other options. Leaving a back tooth missing for years lets the neighbours tip into the space.",
      "Families with teenagers in braces sometimes need premolars removed to make room. The orthodontist decides which teeth; the extracting dentist should have that written request in hand. Driving is the practical issue here: with no metro nearby, arrange a lift if you are having sedation, and have soups and yoghurt in the fridge for the first day or two.",
    ],
    tips: [
      "Ask whether the clinic does surgical extractions or refers them, and where.",
      "Talk about implant, bridge or denture before the tooth is removed.",
      "Bring the orthodontist's written list if teeth are coming out for braces.",
      "Do not drink through a straw or smoke for the first few days.",
    ],
    faqs: [
      { q: 'Will I have to leave Motor City for a surgical extraction?', a: 'Only if the clinic refers surgical cases out. Ask before you book whether a broken-down or buried tooth is removed on site, and if not, where the oral surgeon works and whether the quote covers that visit.' },
      { q: 'Can I have a tooth pulled the same day?', a: 'Often, if the tooth is straightforward and the clinic has a slot. Call in the morning and say you are in pain. Surgical cases may need a separate booking.' },
      { q: 'How long until I can eat normally after an extraction?', a: 'Soft, cool food for the first day or two, then most people eat normally within a week. Chew on the other side until the socket settles.' },
      { q: 'Does insurance cover tooth extraction in Dubai?', a: 'If your policy includes dental cover, a clinically needed extraction is normally included, sometimes after pre-approval for surgical cases. Ask the clinic to check before the appointment.' },
    ],
  },
  {
    area: 'motor-city',
    service: 'sedation-dentistry',
    metaTitle: 'Sedation Dentistry in Motor City: Options & Cost',
    metaDescription: 'Sedation dentistry in Motor City, Dubai: laughing gas, oral and IV sedation prices, who gives it, getting home without driving, and options for children.',
    answer: "Sedation dentistry uses laughing gas, a tablet or an intravenous drip to calm you during treatment while a local anaesthetic numbs the tooth. In Dubai it is charged on top of the treatment: about AED 300 to 800 for laughing gas, AED 300 to 1,000 for oral sedation and AED 1,000 to 3,000 for IV. Ask any Motor City clinic which type it offers on site.",
    local: [
      "People search for sedation in Motor City for two quite different reasons. Some are adults who have put off treatment for years because of fear, and now need several fillings, a root canal or an extraction. Others are parents of a young child who cannot sit still long enough for treatment. The right answer is different for each, so say which you are when you phone.",
      "Laughing gas (nitrous oxide) is the lightest option. You breathe it through a small nose mask, stay awake and it wears off within minutes. Oral sedation is a tablet taken before the visit. IV sedation goes through a vein in the hand or arm and leaves most people with little memory of the appointment. Not every family clinic is set up for IV sedation; ask who gives and monitors it, whether a dentist trained in sedation or an anaesthetist, and whether the clinic is licensed for that level.",
      "Motor City is a driving community, and that matters on the day. After oral or IV sedation you must not drive, and you will need an adult to take you home and stay for a few hours. A taxi alone is not enough. The clinic will give fasting instructions for IV sedation; follow them exactly.",
      "For children, most dentists start with gentle behaviour techniques and laughing gas. Extensive treatment for a very young child is usually done under general anaesthetic in a hospital or day-surgery unit, at AED 4,000 to 15,000 including facility fees. Insurers rarely pay for sedation used only for anxiety, so ask for a written estimate.",
    ],
    tips: [
      "Tell the clinic whether the sedation is for you or for a child.",
      "Ask who gives and monitors the sedation.",
      "Book an adult to drive you home after oral or IV sedation.",
      "Group treatments into fewer sedated visits where the dentist agrees.",
    ],
    faqs: [
      { q: 'Is IV sedation available in Motor City?', a: 'It depends on the clinic. Ask when booking whether IV sedation is given on site and by whom, or whether you would be referred elsewhere, and how far that is from Motor City.' },
      { q: 'Can I drive after laughing gas?', a: 'Laughing gas wears off quickly, and many people can drive once the dentist is happy they have recovered. Ask the clinic first. After a tablet or IV sedation, you cannot drive that day.' },
      { q: 'What does dental sedation cost in Dubai?', a: 'Roughly AED 300 to 800 for laughing gas, AED 300 to 1,000 for oral sedation and AED 1,000 to 3,000 for IV, on top of the treatment. General anaesthetic in a hospital costs AED 4,000 to 15,000.' },
    ],
  },
  {
    area: 'motor-city',
    service: 'dental-crowns',
    metaTitle: 'Porcelain Crowns & Bridges in Motor City: Cost',
    metaDescription: 'Full porcelain crowns and bridges in Motor City, Dubai: zirconia, E.max and PFM prices per crown and per bridge unit, visits, and what to ask the clinic.',
    answer: "A crown is a cap that covers a cracked, heavily filled or root-treated tooth; a bridge joins crowns to replace a missing tooth. In Dubai a crown usually costs AED 1,200 to 2,500 in porcelain fused to metal, AED 1,500 to 3,500 in zirconia and AED 1,800 to 4,500 in E.max. Motor City clinics can tell you which materials they offer and whether a lab is involved.",
    local: [
      "When people in Motor City ask for full porcelain crowns, they usually mean all-ceramic: no metal underneath, so no dark line at the gum later. In practice that means zirconia, which is very strong and suits back teeth and people who grind, or E.max, which lets light through and is often chosen for front teeth. Porcelain fused to metal (PFM) is still a sound, lower-cost choice for a back tooth that does not show.",
      "A bridge replaces a missing tooth by crowning the teeth on either side and joining a false tooth between them. Each unit is priced like a crown, roughly AED 1,200 to 4,000, so a three-unit bridge for one gap comes to about AED 3,600 to 12,000. Before agreeing, ask whether an implant would avoid cutting down two healthy neighbours.",
      "Most crowns take two visits about one to two weeks apart, with a temporary crown in between. A few Dubai clinics scan and mill a crown on site in one longer visit (AED 1,800 to 4,000); ask whether your Motor City clinic has a mill or sends work to an outside lab, and how long a remake takes if the shade is wrong.",
      "Ask for one written quote that lists the crown material, any core build-up or post (AED 300 to 1,200) and the review visit. Plans with a dental benefit sometimes contribute to a crown that is clinically needed, after pre-approval; crowns for looks alone are usually excluded. Parking near the clinics around First Avenue makes the fitting visit easy.",
    ],
    tips: [
      "Ask whether 'porcelain' in the quote means zirconia, E.max or PFM.",
      "Compare a bridge with an implant before cutting down healthy teeth.",
      "Check whether the crown is made on site or by an outside lab.",
      "Wear a night guard over new crowns if you grind.",
    ],
    faqs: [
      { q: 'How much is a full porcelain crown in Motor City?', a: 'All-ceramic crowns usually cost AED 1,500 to 3,500 in zirconia and AED 1,800 to 4,500 in E.max at Dubai private clinics. A core build-up, if needed, is extra.' },
      { q: 'What does a dental bridge cost?', a: 'About AED 1,200 to 4,000 per unit, so a three-unit bridge replacing one tooth is roughly AED 3,600 to 12,000, depending on the material.' },
      { q: 'Zirconia or E.max: which should I choose?', a: 'Zirconia is stronger and suits molars and grinders. E.max looks more natural on front teeth. Your dentist will suggest one based on the tooth and your bite.' },
      { q: 'How long do crowns last?', a: 'Many last ten years or more with good cleaning and check-ups. Grinding, decay at the edge and gum recession shorten their life.' },
    ],
  },
  // ---------------------------------------------------------------- Al Warqa
  {
    area: 'al-warqa',
    service: 'dental-fillings',
    metaTitle: 'Tooth Filling in Al Warqa: White Fillings & Cost',
    metaDescription: 'Tooth fillings in Al Warqa, Dubai: white composite and glass ionomer prices, comparing low quotes fairly, children\'s fillings, and pain after a filling.',
    answer: "A filling repairs a tooth after decay or a small break by cleaning out the damaged part and sealing it with a tooth-coloured material. At Dubai private clinics a small white composite filling usually costs AED 300 to 600, a large one on a back tooth AED 500 to 900, and a glass ionomer filling AED 250 to 500. In Al Warqa, ask what each quote covers.",
    local: [
      "Price is often the first thing Al Warqa residents ask about, and two quotes for the same filling can describe different work. A low price is fine if the work is right, but check what it covers. Is the X-ray included? Is the price per tooth or per surface? Is it composite, or glass ionomer, which is cheaper and useful near the gum or in children but wears faster on a biting surface?",
      "For a large cavity on a back tooth, the dentist may suggest a lab-made inlay or onlay (AED 1,500 to 3,500) instead of a big filling, or a crown if the walls are thin. Ask why, and what the cheaper option would risk. Sometimes a large composite is perfectly reasonable for a few years.",
      "Children make up a big share of fillings in a family area like this one. A filling on a baby tooth costs AED 300 to 900, and it is worth doing because an untreated cavity can lead to pain and infection before the adult tooth is ready. Fissure sealants on the first adult molars, around age six, help prevent the next one.",
      "Expect the tooth to feel sensitive to cold for a few days. If it hurts when you bite, the filling may be slightly high; a short return visit to adjust it is normally free. Plans with a dental benefit usually cover fillings with a co-payment. Al Warqa's small clinics have few chairs, so weekday mornings are easier to book than weekends.",
    ],
    tips: [
      "Ask whether the quote is per tooth or per surface, and if X-rays are included.",
      "Ask which material is being used and why.",
      "Go back if your bite feels high after a filling.",
      "Ask about sealants for children's new adult molars.",
    ],
    faqs: [
      { q: 'Why is one Al Warqa filling quote much lower than another?', a: 'Check whether it is per tooth or per surface, composite or glass ionomer, and whether the X-ray is included. Once the quotes describe the same work, the gap is usually smaller.' },
      { q: 'Is it normal for a filled tooth to hurt?', a: 'Mild cold sensitivity for a few days is common. Pain on biting, or throbbing that keeps you awake, needs a check with the dentist.' },
      { q: 'Are white fillings as strong as silver ones?', a: 'Modern composites work well for most cavities. Very large fillings on back teeth may be better as an onlay or crown. Ask your dentist about your tooth.' },
    ],
  },
  {
    area: 'al-warqa',
    service: 'wisdom-tooth-removal',
    metaTitle: 'Wisdom Tooth Extraction in Al Warqa: Cost',
    metaDescription: 'Wisdom tooth extraction in Al Warqa, Dubai: simple and surgical prices, when a referral to an oral surgeon is likely, fasting and recovery planning.',
    answer: "Wisdom tooth extraction removes a third molar that keeps getting infected, has decayed or is damaging the tooth in front. In Dubai a fully erupted wisdom tooth usually costs AED 500 to 1,500 to remove, and a surgical removal AED 1,200 to 4,500 per tooth. An Al Warqa dentist can examine and X-ray the tooth first, then tell you whether it can come out locally.",
    local: [
      "The usual story starts with a sore, swollen gum at the back of the mouth that comes and goes. That is often pericoronitis, an infection under a flap of gum over a partly erupted wisdom tooth. A local Al Warqa clinic can clean it and advise on rinses or antibiotics, and take an X-ray to see where the tooth sits. Healthy wisdom teeth that cause no problems do not need removing.",
      "If the tooth is fully through the gum and straight, a general dentist can often remove it in a short visit. If it lies sideways in the bone or its roots are close to the nerve in the lower jaw, a CBCT scan (AED 300 to 1,000) and an oral surgeon are more likely. Ask whether the clinic does surgical wisdom teeth itself; if not, find out where you would go and whether the quote covers the scan, the surgery and the review.",
      "Plan the timing. Swelling usually peaks two to three days after surgery and most people take one to three days off work. If you fast during Ramadan, talk to the dentist about doing it outside the month, since you will need painkillers and sometimes antibiotics at set times and soft food in the first days.",
      "With no metro in Al Warqa, arrange a lift home, especially after IV sedation (AED 1,000 to 3,000). Insurance often covers wisdom tooth removal when there is a clinical reason, after pre-approval. The clinic should attach the X-ray to the request.",
    ],
    tips: [
      "Ask for an X-ray before agreeing to remove a tooth that has stopped hurting.",
      "Ask where the surgery happens if the clinic refers out.",
      "Avoid Ramadan for surgical removal if you fast.",
      "Arrange a lift home after sedation.",
    ],
    faqs: [
      { q: 'How much is wisdom tooth extraction in Al Warqa?', a: 'Dubai private clinics typically charge AED 500 to 1,500 for a fully erupted tooth, AED 1,200 to 3,000 for a partly erupted one and AED 2,000 to 4,500 for a tooth impacted in bone. Sedation is extra.' },
      { q: 'Should I remove a wisdom tooth that does not hurt?', a: 'Not always. Teeth that are healthy and easy to clean are often left alone. The dentist will advise after looking at the X-ray.' },
      { q: 'What is dry socket?', a: 'A painful socket a few days after extraction when the blood clot is lost. Not smoking and avoiding straws lowers the risk; the dentist can dress the socket if it happens.' },
    ],
  },
  // ---------------------------------------------------------------- Mirdif
  {
    area: 'mirdif',
    service: 'wisdom-tooth-removal',
    metaTitle: 'Wisdom Tooth Extraction Mirdif: Surgeons & Cost',
    metaDescription: 'Wisdom tooth extraction in Mirdif, Dubai: costs by difficulty, oral surgeon or general dentist, CBCT scans, wisdom teeth after braces, and recovery.',
    answer: "Wisdom tooth extraction takes out a third molar that is impacted, repeatedly infected or harming the tooth next to it. In Dubai, a simple removal usually costs AED 500 to 1,500 and a surgical one AED 1,200 to 4,500 per tooth, with sedation extra. In Mirdif, ask whether an oral surgeon does the surgery on site and on which days.",
    local: [
      "In Mirdif the question often comes up in late teens and early twenties, when an X-ray at a routine check-up shows wisdom teeth coming in at an angle. Parents of teenagers who have just finished braces sometimes ask whether the wisdom teeth should come out to protect the result. The evidence that wisdom teeth push other teeth crooked is weak; wearing the retainer is what keeps teeth straight. Removal should be for a clinical reason, such as repeated infection or decay.",
      "Who does the surgery matters more than the clinic's location. For a lower tooth impacted deep in bone, an oral and maxillofacial surgeon is the specialist; their title appears against their DHA licence. A general dentist with plenty of surgical experience can handle many partly erupted teeth. Ask how many they remove in a typical month and whether a CBCT scan (AED 300 to 1,000) is needed to check the nerve.",
      "Taking out all four at once under IV sedation (AED 1,000 to 3,000) means one recovery instead of several, and the cost per tooth usually drops. General anaesthetic is done in a hospital or day-surgery unit and adds facility fees.",
      "Recovery is easier with a quiet few days at home. Parking outside the villa clinics helps when you leave with a numb face and gauze; you will still need someone else to drive after sedation. If you rely on the metro, Centrepoint is the nearest station. Keep soft food and ice packs ready.",
    ],
    tips: [
      "Ask whether an oral surgeon is in the clinic and on which days.",
      "Ask whether a CBCT scan is needed for lower wisdom teeth.",
      "Ask for a per-tooth and an all-four price.",
      "Keep wearing the retainer after braces; it, not extraction, holds the teeth.",
    ],
    faqs: [
      { q: 'What does wisdom tooth extraction cost in Mirdif?', a: 'Expect around AED 500 to 1,500 when the tooth is fully through, AED 1,200 to 3,000 if it is partly erupted or under the gum, and AED 2,000 to 4,500 when it sits in bone, plus sedation if used.' },
      { q: 'Do wisdom teeth make teeth crooked after braces?', a: 'There is little good evidence for that. Teeth can drift after braces at any age, which is why retainers matter. Remove wisdom teeth only when there is a clinical reason.' },
      { q: 'How many days off will I need?', a: 'Usually one to three days after surgical removal. Swelling peaks around day two or three, then settles over a week.' },
      { q: 'Is there an oral surgeon in Mirdif?', a: 'Ask the clinic when you book. Some practices have an oral surgeon on set days and others refer out, so check who does the surgery and where.' },
    ],
  },
  // ---------------------------------------------------------------- DIFC
  {
    area: 'difc',
    service: 'teeth-whitening',
    metaTitle: 'Teeth Whitening in DIFC, Dubai: Cost & Timing',
    metaDescription: 'Teeth whitening near DIFC and Gate Village: in-clinic and take-home costs in AED, fitting a session around office hours, and what to check first.',
    answer: 'Teeth whitening in DIFC is offered by clinics in and around Gate Village and the office towers, mostly to people who work in the district. Across Dubai, custom take-home trays usually cost AED 700 to 1,800 and an in-clinic session AED 1,200 to 3,000. Book a check-up and clean first, and ask how many shades of change are realistic for your teeth.',
    local: [
      'DIFC is a weekday business district, and its dental clinics are built around the working day. That shapes how whitening works here. An in-clinic session takes about an hour to an hour and a half, including the gum protection and the gel cycles, so it rarely fits into a lunch break. People who work in the district usually book it as the first slot of the morning, the last of the day, or on a Saturday if the clinic opens.',
      'The two routes suit office life differently. A chairside session, often with a light-activated system such as Philips Zoom, gives a visible change in one visit, which is why people book one a week or two before a wedding or a big presentation. Take-home trays take two to three weeks of wear, usually in the evening or overnight, but need only a short visit for the impressions or scan and another to collect the trays. The trays can be kept for top-ups later, with top-up gel at about AED 150 to 400 a pack.',
      'Whitening only works on natural enamel. Crowns, veneers and fillings stay the colour they are, so a front crown can look darker once the teeth around it are lighter. If you have one, ask before you start what it would take to match it. Sensitivity for a day or two is common after a session; a dentist can lower the gel strength or space out the tray wear if it bothers you.',
      'Most people here have employer insurance, but plans treat whitening as cosmetic and do not pay for it. A scale and polish beforehand, which costs AED 250 to 800 on its own, may be covered if your plan has a dental benefit, so ask the clinic to bill that part separately. For a second quote, Business Bay and Downtown are a few minutes away, and Karama is a short ride north on the Red Line.',
    ],
    tips: [
      'Book an in-clinic session as the first or last appointment of the day, not a lunch break.',
      'Ask for the clean before whitening to be itemised, so your insurer can consider it.',
      'Avoid coffee, tea and red wine for a day or two after a session; client dinners can wait.',
      'If you use the metro, Financial Centre and Emirates Towers stations both link to the district by footbridge.',
    ],
    faqs: [
      { q: 'Can I get my teeth whitened in DIFC during a lunch break?', a: 'A consultation or a tray fitting can fit into a lunch hour, but an in-clinic whitening session usually takes 60 to 90 minutes. Most people who work in DIFC book it first thing in the morning, at the end of the day, or on a Saturday if the clinic opens.' },
      { q: 'Is Zoom whitening different from laser whitening?', a: 'Both are in-clinic systems where a light is used alongside a peroxide gel; the peroxide does the bleaching. Results are broadly similar between chairside systems, so compare the total price, the number of gel cycles and whether take-home trays are included.' },
      { q: 'Will whitening change the colour of my crown or veneers?', a: 'No. Whitening only lightens natural enamel. If you have a crown or veneer on a front tooth, ask the dentist before you start whether it would need replacing to match the new shade, and what that would cost.' },
    ],
  },
];
