import type { Faq, Tone } from './types';

// Dubai is AppointPanda's primary market. Area slugs match the live
// /dubai/[area]/ URLs (taken from Search Console), so these notes attach to
// pages that already have search visibility. Notes are practical guidance
// about getting to and choosing a clinic in each area, not claims about
// individual clinics.

export interface DubaiArea {
  slug: string;
  name: string;
  /** Other slugs that refer to the same area (duplicates in the database) */
  aliases?: string[];
  group: 'Marina & JBR' | 'Downtown & central' | 'Jumeirah coast' | 'Old Dubai' | 'Inland communities' | 'East & Deira';
  summary: string;
  notes: string[];
  gettingThere: string;
  nearby: string[];
  tone: Tone;
  /** Short form people search for, used in titles (JLT, JBR, JVC, DSO, DHCC) */
  shortName?: string;
  /** Name used in the H1 when it differs from `name`, e.g. "Dubai Healthcare City (DHCC)" */
  h1Name?: string;
  /** Area-specific sentence added to the "how much does a dentist cost" answer */
  costNote?: string;
  /** Area-specific sentence added to the children's dentist answer */
  kidsNote?: string;
  /** Hospital emergency departments in or next to the area (only ones we are sure of) */
  emergencyNote?: string;
  /** Questions only this area raises, such as disambiguation */
  faqs?: Faq[];
  /**
   * The database currently files clinics from other parts of Dubai under this
   * area, so live counts would misstate it. Pages hide area figures until the
   * clinics are reassigned from their coordinates.
   */
  mixedAssignments?: boolean;
}

export const dubaiAreas: DubaiArea[] = [
  {
    slug: 'dubai-marina', name: 'Dubai Marina', group: 'Marina & JBR', tone: 'sky',
    summary: 'A high-rise waterfront district built around a man-made canal, where dental clinics sit in tower podiums, along Al Marsa Street and near Dubai Marina Mall.',
    notes: [
      'Most people who search for a dentist in Dubai Marina live in one of the towers and want a clinic they can walk to. Practices are spread through the podium levels of residential buildings, along Al Marsa Street and around Dubai Marina Mall, so the nearest one is often a building or two away. The Marina is long and narrow, though. A clinic at the JBR end and one at the Media City end can be a 20-minute walk apart, so check the tower name before you book.',
      'The people living here are mostly working adults, many of them fairly new to Dubai. Alongside the toothaches and lost fillings every area sees, Marina clinics get a lot of requests for hygiene visits, whitening, clear aligner consultations and veneers. Veneers are searched often enough in the Marina that we keep a separate page for them. If you have just arrived, find out which insurance network your employer plan uses before you book; plenty of tower clinics bill the large insurers directly, but plenty of plans have no dental benefit at all.',
      'Evening and Saturday appointments fill first, because most patients work office hours. A week\'s notice is usually enough for a check-up or filling. For pain, ring in the morning and ask for the first gap that day. Parking is the usual headache: ask whether the building has visitor bays, or whether the clinic validates the mall car park.',
    ],
    gettingThere: 'The Red Line stops at DMCC and Sobha Realty stations on Sheikh Zayed Road, and the Dubai Tram runs through the Marina with stops near Dubai Marina Mall. From JBR or the Palm the tram is often quicker than a taxi at rush hour.',
    costNote: 'Marina clinics set their own prices. For cosmetic work such as whitening or veneers, ask two clinics for written quotes that name the material, the number of teeth and the number of visits.',
    kidsNote: 'Some tower clinics are set up mainly for adults, so ask whether the dentist sees young children regularly before you book a first visit.',
    nearby: ['jumeirah-beach-residence', 'jlt', 'palm-jumeirah'],
  },
  {
    slug: 'jumeirah-beach-residence', name: 'JBR (Jumeirah Beach Residence)', shortName: 'JBR', aliases: ['jbr'], group: 'Marina & JBR', tone: 'lemon',
    summary: 'The beachfront strip of towers between Dubai Marina and the sea, with clinics on and behind The Walk and a mix of residents and holiday visitors as patients.',
    notes: [
      'JBR is a run of residential towers, grouped as Shams, Amwaj, Rimal, Bahar, Sadaf and Murjan, with The Walk at street level and The Beach mall facing the sand. Dental clinics here sit in the tower podiums and the streets just behind The Walk. Because the area is compact, most residents can reach a clinic on foot, and patients from Bluewaters and the western end of the Marina often use JBR clinics too.',
      'What makes JBR different from the Marina next door is the number of visitors. Hotel guests and short-stay renters turn up with a cracked tooth or a lost crown and no UAE insurance, so many clinics here are used to quoting self-pay prices on the spot. If you are visiting, ask for the full cost of the visit, including the X-ray, before treatment starts, and ask for a written report you can show your dentist at home.',
      'Many people look for veneers around JBR, including clinics close to The Walk. Cosmetic work is not something to rush on a short stay. Veneers need at least two visits a week or more apart, plus a check afterwards, so plan the dates before agreeing to anything. A mock-up of the final shape is a reasonable thing to ask for.',
    ],
    gettingThere: 'The Dubai Tram has two JBR stops behind the towers, and DMCC and Sobha Realty Red Line stations are a short tram ride or a long walk away. Parking near The Walk and The Beach is paid and fills up in the evening and at weekends.',
    costNote: 'If you have no UAE insurance, ask for the self-pay price in writing; for veneers, the quote should list each tooth and whether it is porcelain, E.max or composite.',
    kidsNote: 'Families staying in JBR for a holiday can usually get a child seen for pain or a knock to a tooth; ask the clinic whether a children\'s dentist is on that day.',
    nearby: ['dubai-marina', 'palm-jumeirah', 'jlt'],
  },
  {
    slug: 'jlt', name: 'Jumeirah Lake Towers (JLT)', shortName: 'JLT', group: 'Marina & JBR', tone: 'lime',
    summary: 'Clusters of office and residential towers around artificial lakes, inside the DMCC free zone, with dental clinics in the cluster podiums that suit people who live and work there.',
    notes: [
      'JLT is laid out as lettered clusters, from A to Z, each with three towers sharing a podium of shops, cafes and small clinics. The area sits inside the DMCC free zone and has Almas Tower near its middle. In practice, a dentist in JLT usually means a clinic on the ground or first floor of a cluster, and the quickest choice is often the one in your own cluster or the one next to it.',
      'Patients here are a mix of residents and people who work in JLT offices, and that shows in the timing. Early-morning and lunchtime slots are popular for cleanings, check-ups and short fillings, and some clinics open before 9 am for that reason. Longer work, such as a root canal or an implant stage, is easier at the end of the day when you do not have to go back to a meeting with a numb lip. Many JLT clinics are also general medical centres with one or two dentists, so ask who you will see and whether they are a general dentist or a specialist.',
      'The roads around the lakes run in one-way loops and parking is paid. If you are coming from outside JLT, park once and walk between clusters on the lakeside paths rather than driving round.',
    ],
    gettingThere: 'Two Red Line stations, DMCC and DAMAC Properties, sit on Sheikh Zayed Road along the edge of JLT, with footbridges across to the clusters. Dubai Marina and JBR are on the other side of the road.',
    costNote: 'JLT clinics that mainly serve office workers often have insurance billing set up for the big employer plans; check your plan\'s dental limit and co-payment before you agree a treatment plan.',
    kidsNote: 'Not every cluster clinic sees small children. Families in JLT often use a family or children\'s dentist in the Marina or Al Barsha instead.',
    nearby: ['dubai-marina', 'jumeirah-beach-residence', 'al-barsha'],
  },
  {
    slug: 'palm-jumeirah', name: 'Palm Jumeirah', group: 'Jumeirah coast', tone: 'blush',
    summary: 'The palm-shaped island off the coast, with a small number of dental clinics in Nakheel Mall, Golden Mile Galleria and the shops along the trunk, serving residents and hotel guests.',
    notes: [
      'Palm Jumeirah is not the same place as Jumeirah, the older villa district along the coast to the east. Search results often mix the two up. This page covers the island itself: the trunk with its apartment buildings, the villa fronds and the hotels on the crescent.',
      'There are far fewer dental clinics on the Palm than in Dubai Marina, just across the water, and most of them are on the trunk. Nakheel Mall, Golden Mile Galleria and the retail floors of the Shoreline apartments are where residents usually find one. Frond and crescent residents often weigh a clinic on the island against one in the Marina or Al Sufouh, because the drive along the trunk and off the island is slow at peak times.',
      'Palm residents often look for cosmetic and restorative treatment, such as veneers, Invisalign, implants and root canal specialists. For work like that, the specialist matters more than the postcode. Ask who will place the implant or do the root canal and what their specialty is, then decide whether a short drive to the mainland is worth it.',
      'Hotel guests with a dental problem should call before travelling. If the problem is swelling or a knock to the face, a hospital emergency department is the right place, not a cosmetic practice.',
    ],
    gettingThere: 'The Palm Monorail runs from the Gateway station, which links to the Palm Jumeirah tram stop, along the trunk to Atlantis, with a stop at Nakheel Mall. Most residents drive; leaving the island at rush hour can take a while.',
    costNote: 'With only a few clinics on the island, compare a Palm clinic\'s written quote with one from the Marina before agreeing to cosmetic work.',
    kidsNote: 'If no clinic on the trunk suits a young child, families on the Palm often use children\'s dentists in the Marina, Al Barsha or Umm Suqeim.',
    faqs: [
      { q: 'Is Palm Jumeirah the same as Jumeirah?', a: 'No. Palm Jumeirah is the man-made island; Jumeirah is the older coastal district of villas further east, around Jumeirah Beach Road and Al Wasl Road. They have separate pages: this one for the island and another for Jumeirah.' },
    ],
    nearby: ['dubai-marina', 'jumeirah-beach-residence', 'umm-suqeim'],
  },
  {
    slug: 'downtown-dubai', name: 'Downtown Dubai', group: 'Downtown & central', tone: 'lemon',
    summary: 'The district around the Burj Khalifa and Dubai Mall, with a handful of clinics in the mall, on the Boulevard and in the residential towers.',
    notes: [
      'Downtown is small for the number of people who live and work in it, and it has fewer dental clinics than you might expect. The ones that exist are mostly inside Dubai Mall, on or near Mohammed Bin Rashid Boulevard, and in the lower floors of the residential towers. Many Downtown residents end up at a clinic in Business Bay or DIFC, both a few minutes away.',
      'Tourist traffic is the thing to plan around. Roads around Dubai Mall are heavy in the evenings, at weekends and through the winter season, and getting into and out of the mall car parks can add twenty minutes. A tower clinic with its own parking, or one near the metro, is usually easier for a quick visit.',
      'Downtown clinics tend to offer cosmetic and implant work alongside general care. Packages for whitening or veneers are common, and they are put together very differently from one clinic to the next. Ask for an itemised quote so you can compare what is actually included.',
    ],
    gettingThere: 'The Burj Khalifa/Dubai Mall Red Line station connects to the mall by a long air-conditioned walkway. Business Bay station serves the southern side of the district.',
    costNote: 'Compare an itemised Downtown quote with one from Business Bay or DIFC; package names differ, so compare the line items.',
    kidsNote: 'Mall and tower clinics in Downtown are often set up mainly for adults. Ask how often the dentist treats children under six, or compare a family clinic in Business Bay or Al Safa.',
    faqs: [
      { q: 'Is there a dentist inside Dubai Mall?', a: 'Dental clinics in Downtown include practices inside Dubai Mall, and the clinic list on this page shows each one\'s address. For a quick visit, allow time for the mall car parks, which are slow in the evening, at weekends and in the winter season, or use the Burj Khalifa/Dubai Mall metro station and its walkway.' },
      { q: 'Is a Downtown dentist close to Business Bay and DIFC?', a: 'Yes. Business Bay is just south of Downtown, and DIFC is a few minutes north along Sheikh Zayed Road. Many Downtown residents compare clinics in all three; each area has its own page.' },
    ],
    nearby: ['business-bay', 'difc', 'al-quoz'],
  },
  {
    slug: 'business-bay', name: 'Business Bay', group: 'Downtown & central', tone: 'sky',
    summary: 'An office and residential district of towers along the Dubai Water Canal, next to Downtown, with dental clinics on upper floors and in the podiums of mixed-use buildings.',
    notes: [
      'People search for a "dental clinic in Business Bay" more often than for a "dentist in Business Bay", and that fits the place. Clinics here are usually small practices or medical centres inside office towers, sometimes on the 10th floor or higher, rather than street-front shops. Write down the tower and floor before you go. Business Bay has dozens of towers with similar names, and landmarks such as Bay Avenue, Bay Square, Marasi Drive and the Executive Towers help when you are describing where you are going to a taxi driver.',
      'Most patients work nearby. Check-ups and cleaning are common reasons to visit, along with veneers, braces and crowns, and clinics fit many of them into lunch hours. If you need longer treatment, ask for the last slot of the day, or a Saturday if the clinic opens. Office-hours clinics are less likely to see walk-ins, so call ahead even for a small problem.',
      'The district straddles the canal. A clinic on the Marasi Drive side and one near Al Khail Road are on opposite sides of the water, and crossing at peak time takes longer than the map suggests. Downtown and DIFC are close enough to be worth including if your own building has no dentist.',
    ],
    gettingThere: 'Business Bay station on the Red Line is on Sheikh Zayed Road at the western edge; much of the district is a 10 to 20-minute walk or a short taxi ride from it. Most towers have paid visitor parking.',
    costNote: 'Prices in Business Bay sit across the normal Dubai range. Ask whether the clinic bills your employer\'s insurer directly, since many patients here have corporate plans with a dental limit.',
    kidsNote: 'Office-tower clinics in Business Bay vary in how often they see children; families often choose a clinic with a children\'s dentist in Downtown, Al Safa or Jumeirah.',
    faqs: [
      { q: 'Is a dentist in Business Bay the same as one in Downtown Dubai?', a: 'They are neighbouring districts with separate pages. Business Bay runs along the Dubai Water Canal south of Downtown; Downtown is the area around the Burj Khalifa and Dubai Mall. Many people compare clinics in both.' },
    ],
    nearby: ['downtown-dubai', 'difc', 'al-quoz'],
  },
  {
    slug: 'difc', name: 'DIFC', group: 'Downtown & central', tone: 'sand',
    summary: 'Dubai International Financial Centre, a weekday business district on Sheikh Zayed Road where clinics serve people who work in the Gate Village towers and nearby offices.',
    notes: [
      'DIFC is a financial free zone with its own courts and business rules, but healthcare inside it is licensed like most of Dubai, so dentists here should appear on the DHA register. The clinics are mainly in Gate Village, Index Tower and the office buildings around them, and their hours are built around the working day.',
      'Expect the busiest slots to be before 9 am, at lunchtime and after 6 pm. If you work in the district, ask for an early appointment so you are back at your desk on time. Many people here have enhanced insurance through their employer; check whether the clinic bills your insurer directly or whether you pay first and claim back.',
      'For larger work, ask for an itemised quote and compare it with one from a clinic in Business Bay or Karama, so you know what you are paying for.',
    ],
    gettingThere: 'Financial Centre and Emirates Towers stations on the Red Line connect to DIFC by covered footbridges. Paid parking under Gate Village is the main option for drivers.',
    costNote: 'DIFC clinics work mostly with employer insurance. Ask whether the clinic bills your insurer directly, what your plan\'s co-payment is, and for an itemised quote you can compare with one from Business Bay or Karama.',
    kidsNote: 'DIFC is a weekday office district, and few of its clinics are set up around children. Families who live in Downtown or Business Bay usually find a children\'s dentist closer to home.',
    faqs: [
      { q: 'Are DIFC dental clinics licensed by the DHA or by DIFC?', a: 'DIFC has its own courts and commercial laws, but it does not license dentists. Dental clinics in DIFC hold Dubai Health Authority (DHA) licences like most of Dubai. Dubai Healthcare City is the free zone with its own health regulator, not DIFC.' },
      { q: 'Where do I park for a dental appointment in DIFC?', a: 'The car parks under Gate Village and the main office towers are paid, and some towers run valet parking at the entrance. Ask the clinic whether it validates parking. If you are coming by metro, Financial Centre and Emirates Towers stations link to the district by covered footbridges.' },
      { q: 'Can I see a dentist in DIFC before or after work?', a: 'Clinics here are built around office hours, so the first slot of the morning, lunchtime and the early evening go first. Book those a week or so ahead. For pain, phone as the clinic opens and ask for its earliest free slot.' },
    ],
    nearby: ['downtown-dubai', 'business-bay', 'healthcare-city'],
  },
  {
    slug: 'jumeirah', name: 'Jumeirah', group: 'Jumeirah coast', tone: 'lime',
    summary: 'The long coastal villa district from Jumeirah 1 to Jumeirah 3, where many dental clinics are in converted villas on Jumeirah Beach Road and Al Wasl Road, usually with their own parking.',
    notes: [
      'Jumeirah has one of the largest numbers of listed dental clinics in Dubai, and most of them are not in malls or towers. They are in villas that have been converted into clinics along Jumeirah Beach Road and Al Wasl Road, with a few in Mercato Mall, Town Centre Jumeirah and the small parades near La Mer and Box Park. A villa clinic usually means a car park at the door, which is a big part of why families from across Dubai come here.',
      'The area runs for several kilometres, from Jumeirah 1 near La Mer and the Jumeirah Mosque down to Jumeirah 3 at the Umm Suqeim border. A clinic "in Jumeirah" could be 15 minutes from another one with the same address line, so check which Jumeirah the clinic is in. The Dubai Water Canal crosses the area in Jumeirah 3, and the bridges there are a pinch point at school times.',
      'Patients here are mainly long-term residents and families, plus people who drive in from Al Safa, Al Wasl and Satwa. Clinics range from small family practices to large cosmetic and specialist centres, and Invisalign, whitening, root canals and children\'s dentistry are the treatments searched most often with "Jumeirah". With so much choice, it is worth narrowing by what matters to you: Friday or evening hours, a children\'s dentist, or a specialist who will do the work rather than refer you on.',
      'Jumeirah is a different place from Palm Jumeirah, JBR, JLT and JVC, which all borrow the name. If you live on the Palm or in JVC, use those pages instead.',
    ],
    gettingThere: 'Jumeirah is easiest by car, and most villa clinics have parking. The Red Line runs parallel along Sheikh Zayed Road, a taxi ride inland from the beach road. Buses run along Jumeirah Beach Road and Al Wasl Road.',
    costNote: 'Villa clinics and specialist centres in Jumeirah cover the whole Dubai price range, so for anything over a few thousand dirhams a second written quote is worth the extra visit.',
    kidsNote: 'Jumeirah has family practices as well as clinics run around children\'s dentistry. For a first visit, ask whether the clinic has a paediatric dentist or a general dentist who sees young children often.',
    faqs: [
      { q: 'Which part of Jumeirah is the dental clinic in?', a: 'Jumeirah 1, 2 and 3 run in that order from La Mer south-west towards Umm Suqeim. Addresses usually give the number. If you live at one end, a clinic at the other can be a 15 to 20-minute drive at busy times.' },
      { q: 'Is Jumeirah Park or Jumeirah Village part of Jumeirah?', a: 'No. Jumeirah Park is a villa community inland near JLT and Jumeirah Islands, and Jumeirah Village Circle and Triangle are further inland off Al Khail Road. This page covers the coastal district from Jumeirah 1 to Jumeirah 3. Residents of those communities usually find clinics in JLT, JVC or JVT closer.' },
      { q: 'Is Jumeirah Beach Road the same as Jumeirah Street?', a: 'Yes. The coast road was renamed Jumeirah Street, but most people and many clinic addresses still call it Jumeirah Beach Road. Al Wasl Road runs parallel to it, a few blocks inland.' },
    ],
    nearby: ['umm-suqeim', 'al-quoz', 'downtown-dubai'],
  },
  {
    slug: 'umm-suqeim', name: 'Umm Suqeim', group: 'Jumeirah coast', tone: 'blush',
    summary: 'A villa neighbourhood south of Jumeirah, around the Burj Al Arab and Kite Beach, split into Umm Suqeim 1, 2 and 3, with family dental clinics in villas along Al Wasl Road and Jumeirah Beach Road.',
    notes: [
      'Umm Suqeim is mostly low-rise family housing, and its dental clinics follow the same pattern as Jumeirah: converted villas and small medical centres along Al Wasl Road and Jumeirah Beach Road, with parking outside. Umm Suqeim 1 is near Kite Beach, Umm Suqeim 3 near Madinat Jumeirah and the Burj Al Arab, and Umm Suqeim 2 sits between them. Searches often name the number, especially "Umm Suqeim 2".',
      'Families make up most of the patients, so children\'s check-ups, orthodontics and routine cleaning take up a lot of clinic time. Veneers and laser whitening are also searched far more here than you might expect for a residential area. Some clinics in Umm Suqeim are long-established practices with a mix of general dentists and specialists under one roof, which can save being referred elsewhere for a crown or a root canal.',
      'School traffic on Al Wasl Road is heavy between about 7 and 8.30 am and again in the early afternoon. A mid-morning slot is easier to reach on time, and an after-school appointment for children needs booking well ahead. Umm Suqeim Street links the area to Al Barsha and the Mall of the Emirates, so residents on the inland side often compare clinics there too.',
    ],
    gettingThere: 'Most patients drive; Al Wasl Road and Jumeirah Beach Road run the length of the area and villa clinics usually have parking. The nearest Red Line stations are on Sheikh Zayed Road, a short taxi ride inland.',
    costNote: 'Ask Umm Suqeim clinics for itemised quotes for cosmetic work: laser whitening and veneers are the treatments where prices vary most between practices.',
    kidsNote: 'Umm Suqeim is one of the areas where families most often look for a children\'s dentist. Book after-school slots a few weeks ahead in term time.',
    faqs: [
      { q: 'Which Umm Suqeim is which?', a: 'Umm Suqeim 1 is the north-east end near Kite Beach and the Jumeirah 3 border, Umm Suqeim 3 is the south-west end near Madinat Jumeirah and the Burj Al Arab, and Umm Suqeim 2 is in between. Clinic addresses usually give the number, which tells you how far the drive along Al Wasl Road will be.' },
      { q: 'Do Umm Suqeim residents use clinics in Al Barsha?', a: 'Often. Umm Suqeim Street runs inland from the coast to the Mall of the Emirates and Al Barsha, which has one of the widest choices of clinics in Dubai. For a specialist or an evening appointment, residents on the inland side often compare both.' },
    ],
    nearby: ['jumeirah', 'al-barsha', 'palm-jumeirah'],
  },
  {
    slug: 'al-safa', name: 'Al Safa', group: 'Jumeirah coast', tone: 'sand',
    summary: 'A quiet residential area between Al Wasl Road and Sheikh Zayed Road, around Al Safa Park, with dental clinics in villas and small medical centres.',
    notes: [
      'Al Safa 1 and Al Safa 2 sit inland from Jumeirah, on either side of Al Safa Park, with the Dubai Water Canal cutting through. It is a villa area with a short commercial strip along Al Wasl Road, and that strip is where most of its clinics are. Like Jumeirah, the clinics here tend to be in converted villas, so parking at the door is normal.',
      'Residents rarely look only at Al Safa. Jumeirah, Al Wasl and Al Quoz are all a few minutes away, and the best choice often depends on which road you use every day. People who work along Sheikh Zayed Road sometimes prefer a clinic on the eastern side of Al Safa, close to the highway, so they can fit a visit around the commute.',
      'Veneers searches come up for Al Safa more than for most residential areas. As with any cosmetic plan, ask which teeth will be prepared, how much enamel will be removed and whether a mock-up comes first.',
    ],
    gettingThere: 'Reach Al Safa via Al Wasl Road or Sheikh Zayed Road; the Red Line runs along its eastern edge, though the villa streets are a long walk from the stations.',
    costNote: 'Al Safa villa clinics set their own prices. For veneers or other cosmetic work, ask for a written quote that names the material and the number of teeth, and compare it with one from Jumeirah or Al Wasl.',
    kidsNote: 'Al Safa is a family villa area with schools close by. After-school appointments are the first to go, so book a child\'s check-up a few weeks ahead in term time.',
    emergencyNote: 'Medcare Hospital, opposite Al Safa Park, has a hospital emergency department for a facial injury or swelling that is spreading.',
    faqs: [
      { q: 'Is Al Safa part of Jumeirah?', a: 'No. Al Safa 1 and 2 are inland, between Al Wasl Road and Sheikh Zayed Road, while Jumeirah runs along the coast. They are a few minutes apart, so many residents compare clinics in both. Al Safa has its own page and Jumeirah has another.' },
      { q: 'Is it easy to park at a dental clinic in Al Safa?', a: 'Usually. Most clinics here are in converted villas or small centres on the Al Wasl Road strip, with spaces at the door or on the side street. It is easier than in Downtown or Business Bay, a short drive away across Sheikh Zayed Road.' },
    ],
    nearby: ['jumeirah', 'al-quoz', 'downtown-dubai'],
  },
  {
    slug: 'al-barsha', name: 'Al Barsha', group: 'Inland communities', tone: 'sky',
    summary: 'A large mixed area around the Mall of the Emirates, from Al Barsha 1 to Al Barsha South, with dental clinics in medical centres, residential buildings and villa clinics.',
    notes: [
      'Al Barsha is really several neighbourhoods. Al Barsha 1 is the busy grid of apartment buildings and hotels behind the Mall of the Emirates, with Lulu Hypermarket and many of the area\'s medical centres. Al Barsha 2 and 3 are quieter villa areas, with Al Barsha Pond Park. Al Barsha South sits further inland towards Arjan. Barsha Heights, across Sheikh Zayed Road, is a separate cluster of towers that used to be called Tecom.',
      'Because it is so mixed, Al Barsha has one of the widest ranges of clinics in Dubai: small single-dentist practices, family clinics, and multi-specialty medical centres with a dental department next to a GP and a pharmacy. That makes it a good place to compare prices for the same treatment, and a practical choice if you want a family\'s medical and dental care in one building. Sedation is one treatment that Al Barsha searches mention more than most areas, so ask about it if you are nervous.',
      'Al Barsha 1 is congested in the evenings around the mall and on the roads behind it, and street parking is paid. The villa areas are easier. Check which Barsha the clinic is in before you go, because a clinic in Al Barsha South is a separate drive from one near the mall.',
    ],
    gettingThere: 'Mall of the Emirates station on the Red Line is the main metro stop for Al Barsha 1; other parts need a short taxi ride. Umm Suqeim Street and Hessa Street cross the area, and Al Khail Road runs along its eastern side.',
    costNote: 'Al Barsha has enough clinics to compare like for like. Ask two or three for written prices for the same treatment, and check whether the X-ray and follow-up visit are included.',
    kidsNote: 'In Al Barsha\'s multi-specialty medical centres, a children\'s dentist may work only on some days of the week; ask which days when you book.',
    emergencyNote: 'Saudi German Hospital in Al Barsha 3 and Mediclinic Parkview in Al Barsha South have hospital emergency departments for swelling or injuries to the face.',
    nearby: ['jlt', 'al-quoz', 'umm-suqeim'],
  },
  {
    slug: 'al-quoz', name: 'Al Quoz', group: 'Inland communities', tone: 'sand',
    summary: 'A mixed industrial and residential area between Sheikh Zayed Road and Al Khail Road, with clinics that serve workers, nearby residents and visitors to Alserkal Avenue.',
    notes: [
      'Al Quoz splits into the industrial areas, Al Quoz Industrial 1 to 4, and the residential parts of Al Quoz 1 to 4. Warehouses, workshops and galleries such as those at Alserkal Avenue sit close to staff accommodation and villa streets. Dental clinics here include small practices in the residential pockets and medical centres that look after people who work in the industrial zones.',
      'Medical centres that look after shift workers sometimes open early or stay open late, but hours vary a lot from one to the next. If you work odd hours, check the hours listed on this page and ask when you book. If you compare an Al Quoz quote with one from Jumeirah or Downtown, compare like with like: the same filling material, the same X-rays and the same follow-up.',
      'The residential side is easier to picture by its landmarks. Al Khail Gate, a large group of apartment buildings, sits in Al Quoz near Al Khail Road, and the villa streets of Al Quoz 1 and 3 run back from Sheikh Zayed Road towards Al Wasl and Al Safa. Times Square Center and the furniture showrooms line Sheikh Zayed Road on the Al Quoz side, and Alserkal Avenue is in Al Quoz Industrial 1. A clinic address that names one of these is a quicker way to judge the drive than "Al Quoz" alone, which covers a wide area.',
      'Residents of Al Safa, Al Barsha and Jumeirah sometimes use Al Quoz clinics because the roads in are quieter than on the coast, and parking outside a medical centre in the industrial zones is rarely a problem during the day.',
    ],
    gettingThere: 'Al Quoz is spread out and mostly reached by car or taxi via Al Khail Road, Sheikh Zayed Road and Umm Suqeim Street. Red Line stations along Sheikh Zayed Road serve its western edge.',
    costNote: 'Many Al Quoz patients pay for themselves or use a basic employer plan, which usually covers only emergency dental care. Get the cash price for the visit, X-ray included, on paper before treatment starts.',
    kidsNote: 'Families in the villa parts of Al Quoz often use children\'s dentists in Al Barsha, Al Safa or Jumeirah, a short drive away. Ask a local clinic whether the dentist regularly sees young children.',
    faqs: [
      { q: 'Is Al Quoz Industrial the same as Al Quoz?', a: 'They share a name and a district. Al Quoz Industrial 1 to 4 are the warehouse and workshop zones, including Alserkal Avenue; Al Quoz 1 to 4 are the residential parts nearer Sheikh Zayed Road and Al Wasl. Check which one a clinic is in before you drive.' },
      { q: 'My employer plan is basic. Will it cover a dentist in Al Quoz?', a: 'Basic plans issued for lower-income workers in Dubai generally cover emergency dental care, such as pain relief, and little else. Check your insurance card or ask your HR team, and ask the clinic for the self-pay price before routine work.' },
    ],
    nearby: ['al-barsha', 'jumeirah', 'business-bay'],
  },
  {
    slug: 'motor-city', name: 'Motor City', group: 'Inland communities', tone: 'lemon',
    summary: 'A residential community beside the Dubai Autodrome, with apartments around Uptown Motor City and villas, and dental clinics in its local retail areas and First Avenue Mall.',
    notes: [
      'Motor City is a self-contained mix of mid-rise apartments and townhouses, built around the Dubai Autodrome. Uptown Motor City is the local centre, and First Avenue Mall has shops and services for the community. Most clinics are in these retail areas or on the ground floors of the apartment blocks, within walking distance for residents.',
      'Residents usually choose between a clinic inside the community and one in Arabian Ranches or Dubai Sports City, both a few minutes\' drive away. The choice comes down to hours and who is on the team rather than distance. Motor City searches cover a broad set of treatments: extraction, hygiene cleaning, sedation, braces, crowns, implants and children\'s dentistry all show up. That suggests people here want to stay local for most of their care, so check whether the clinic has the specialist you need in-house or refers out.',
      'For treatment that needs several visits, such as an implant or braces, staying close to home is worth a lot. A clinic you can reach in five minutes is easier to keep going back to than one across town on Al Khail Road.',
    ],
    gettingThere: 'Motor City is car-dependent. Sheikh Mohammed Bin Zayed Road and Hessa Street are the main routes in, and parking at the community retail centres is usually easy. There is no metro station nearby.',
    costNote: 'With a handful of clinics in the community, compare a local quote with one from Arabian Ranches or Sports City for larger work such as implants or braces.',
    kidsNote: 'Searches for children\'s dentists in Motor City are common. Ask the clinic whether the dentist who sees children is in every day.',
    nearby: ['arabian-ranches', 'dubai-sports-city', 'jvc'],
  },
  {
    slug: 'arabian-ranches', name: 'Arabian Ranches', group: 'Inland communities', tone: 'lime',
    summary: 'A large gated villa community off Al Qudra Road, with clinics in its community centres that mainly serve families from the Ranches and nearby Motor City.',
    notes: [
      'Arabian Ranches, along with Arabian Ranches 2 and 3, is a family villa community built around a golf course and the Dubai Polo and Equestrian Club. Clinics are grouped in the community centres rather than spread through the streets, and parking there is rarely a problem.',
      'Clinics in the Ranches are mostly family practices. Children\'s check-ups, orthodontic assessments for school-age children and routine hygiene make up much of the work. For specialist treatment such as implants or complex root canals, some residents drive to Al Barsha, Jumeirah or Healthcare City.',
      'Motor City, Dubai Sports City and Arabian Ranches share many patients. If the clinic in your village centre has no evening slot, check Motor City first.',
      'Most households here juggle a school run, so mid-morning suits adults and the first slot after school suits children. Ask whether the clinic can see siblings one after the other; it saves a second trip. Community-centre clinics often close earlier than mall clinics, so for a problem in the evening, phone before you set off.',
    ],
    gettingThere: 'You need a car: the community is entered from Al Qudra Road and Sheikh Mohammed Bin Zayed Road, and no metro line comes near.',
    costNote: 'With few clinics inside the Ranches, it is easy to get one quote locally and a second from Motor City or Al Barsha. For braces or an implant, compare what each quote includes, not only the total.',
    kidsNote: 'The Ranches is a family community, and children\'s check-ups are a common reason to book. Ask whether the clinic can book siblings back to back after school, and whether a paediatric dentist works there or the children see a family dentist.',
    emergencyNote: 'Mediclinic Parkview Hospital in Al Barsha South and King\'s College Hospital in Dubai Hills both have hospital emergency departments, each a drive away from the Ranches.',
    faqs: [
      { q: 'Does this page cover Arabian Ranches 2 and 3?', a: 'Yes. Arabian Ranches, Arabian Ranches 2 and Arabian Ranches 3 are separate phases of the same villa community, and clinics in any of them are listed here. The drive out of the community differs by phase, so check it from your own gate.' },
      { q: 'Where do Arabian Ranches families go for a dentist in the evening?', a: 'Community-centre clinics tend to close earlier than mall clinics. If yours has no evening slot, Motor City and Dubai Sports City are the nearest alternatives, and Al Barsha South is a short drive up Umm Suqeim Street. Call before you set off.' },
    ],
    nearby: ['motor-city', 'dubai-sports-city', 'dubai-hills'],
  },
  {
    slug: 'dubai-hills', name: 'Dubai Hills', group: 'Inland communities', tone: 'sky',
    summary: 'Dubai Hills Estate, a newer community between Al Khail Road and Umm Suqeim Street, with clinics in Dubai Hills Mall and the community centres.',
    notes: [
      'Dubai Hills Estate is one of the newer large communities, a mix of villas and apartment buildings around the Dubai Hills golf course and park. Dubai Hills Mall is the main shopping centre, and most residents use it or a nearby community centre for everyday services.',
      'Clinics in new communities are often freshly fitted out. That says nothing about the dentist, so ask who will treat you and what their training is. Mall clinics tend to keep longer hours than community-centre ones, but check the listed hours before you rely on an evening slot.',
      'Few clinics are listed here so far, so residents often compare Al Barsha, Al Quoz and Arabian Ranches as well.',
      'The estate is large. Depending on which end you live at, a clinic on Umm Suqeim Street or in Al Barsha South can be closer than the mall. If you are new to the community and your insurer has a network list, check it before choosing, because mall clinics and community clinics are not always on the same networks.',
    ],
    gettingThere: 'Mostly reached by car via Al Khail Road and Umm Suqeim Street; Dubai Hills Mall has large car parks.',
    costNote: 'Dubai Hills clinics set their own prices. With few listed so far, a second written quote from Al Barsha or Al Quoz is an easy way to check a figure for larger work.',
    kidsNote: 'Dubai Hills has many young families and several schools nearby. Ask whether the clinic sees toddlers for a first visit, and book after-school slots well ahead.',
    emergencyNote: 'King\'s College Hospital in Dubai Hills runs a 24-hour emergency department for injuries to the face or a dental infection that is spreading.',
    faqs: [
      { q: 'Is Dubai Hills the same as Dubai Hills Estate?', a: 'Yes. People search for both names. Dubai Hills Estate is the full name of the community between Al Khail Road and Umm Suqeim Street, with Dubai Hills Mall, the golf course and the park at its centre.' },
      { q: 'Which nearby areas have more dental clinics than Dubai Hills?', a: 'Al Barsha, a short drive west along Umm Suqeim Street, has a much larger choice of clinics. Al Quoz is a short drive north along Al Khail Road, and Arabian Ranches and Motor City are further inland. Each has its own page with live clinic counts.' },
    ],
    nearby: ['al-barsha', 'arabian-ranches', 'al-quoz'],
  },
  {
    slug: 'jvc', name: 'Jumeirah Village Circle (JVC)', shortName: 'JVC', group: 'Inland communities', tone: 'blush',
    summary: 'A busy residential community of mid-rise apartment buildings and townhouses off Al Khail Road and Hessa Street, with neighbourhood dental clinics on building ground floors and around Circle Mall.',
    notes: [
      'JVC is laid out as rings of roads divided into numbered districts, with mid-rise apartment buildings on the outer rings and townhouses and villas towards the middle. Circle Mall is the main shopping centre, and much of everyday life happens in the shops on the ground floors of the apartment buildings. That is where most JVC dental clinics are.',
      'The community has grown fast, and many residents are young families and renters who are new to Dubai. If that is you, check which insurance network your plan uses before you book; clinics in JVC usually say which insurers they bill directly. JVC is also searched for a few specific clinic names, which we leave to the clinic pages. This page is for comparing what is around you.',
      'Traffic inside the circle is slow at school and office times, and the loop roads make short distances take longer. A clinic in your own district can save more time than you would expect. If none suits you, JVT, Al Barsha South and Motor City are close by.',
    ],
    gettingThere: 'JVC has no metro. Most people drive or take a taxi via Al Khail Road, Hessa Street or Sheikh Mohammed Bin Zayed Road. Parking outside ground-floor clinics is usually on the street.',
    costNote: 'Prices in JVC clinics are set by each practice; ask what is included in a check-up price, as some include a cleaning and X-rays and some do not.',
    kidsNote: 'JVC has many young families. Ask whether the clinic offers fluoride varnish and fissure sealants as part of a child\'s check-up.',
    faqs: [
      { q: 'Is JVC the same as JVT?', a: 'No. Jumeirah Village Circle (JVC) and Jumeirah Village Triangle (JVT) are neighbouring communities with separate pages. JVC is denser and has more clinics; many JVT residents use JVC clinics.' },
    ],
    nearby: ['motor-city', 'al-barsha', 'jlt'],
  },
  {
    slug: 'dubai-sports-city', name: 'Dubai Sports City', group: 'Inland communities', tone: 'sand',
    summary: 'A residential area next to Motor City, built around the cricket stadium and golf course, with a few clinics in shop units below its apartment blocks.',
    notes: [
      'Dubai Sports City is mostly apartment buildings, with the international cricket stadium and The Els Club golf course at its centre and Victory Heights villas alongside. Clinics are few and occupy street-level units in the towers.',
      'Residents of Sports City, Motor City and Arabian Ranches share the same small group of nearby clinics. For anything beyond a check-up, look across all three, and check opening hours in particular: a clinic that opens on Saturday or after work can matter more than the few minutes of driving between them.',
      'If you are new to Sports City and your insurer has a network list, compare it with the clinics in all three communities before choosing.',
      'Many residents rent on one or two-year leases. If you might move, keep that in mind before starting braces or aligners with a local clinic, and ask whether your records and X-rays can be sent on to another dentist.',
    ],
    gettingThere: 'Most residents drive, using Hessa Street; no metro station is close. Parking outside the towers is usually easier than in the Marina or JLT.',
    costNote: 'With only a few clinics in Sports City, compare a local quote with one from Motor City or JVC for braces, aligners or an implant, and ask whether follow-up visits are included.',
    kidsNote: 'Families in Victory Heights and the Sports City towers usually choose between the few local clinics and the larger choice in Motor City and Arabian Ranches. Ask whether the dentist is used to treating small children.',
    emergencyNote: 'Mediclinic Parkview Hospital in Al Barsha South, a short drive away, has a hospital emergency department.',
    faqs: [
      { q: 'Is Dubai Sports City the same as Motor City?', a: 'No. They are neighbouring communities with separate pages. Sports City is built around the cricket stadium and The Els Club; Motor City is built around the Dubai Autodrome. Residents of both often use the same clinics.' },
      { q: 'Does this page include Victory Heights?', a: 'Victory Heights, the villa community beside the golf course, is part of Dubai Sports City, so clinics there are listed on this page. Residents there often find Motor City and Arabian Ranches just as close.' },
    ],
    nearby: ['motor-city', 'arabian-ranches', 'jvc'],
  },
  {
    slug: 'jvt', name: 'Jumeirah Village Triangle (JVT)', shortName: 'JVT', group: 'Inland communities', tone: 'lemon',
    summary: 'A villa and townhouse community next to JVC, with a small number of local clinics; most residents also use clinics in JVC.',
    notes: [
      'JVT is quieter and lower-rise than its neighbour JVC, with more villas and fewer shops. That means fewer clinics. Residents who want a dentist close to home usually look at the few in JVT and the larger choice in JVC, a few minutes away by car.',
      'For families, the practical questions are hours and parking. Villa-area clinics tend to have easier parking than the ground-floor clinics in JVC\'s apartment blocks, but fewer evening slots.',
      'Do not mix up JVT with JVC when you book; the names are close, and some clinic listings use them loosely.',
      'Many JVT homes are townhouses with young children, and check-ups for children are a common reason to book. For braces or aligners, which mean a visit every few weeks, a clinic you can reach in a few minutes saves hours over the course of treatment. The roads out of the community queue at peak times, so mid-morning or early afternoon is the easiest time to go.',
    ],
    gettingThere: 'Drive in from Al Khail Road or Sheikh Mohammed Bin Zayed Road; the nearest metro station is a long taxi ride away.',
    costNote: 'JVT clinics set their own prices. Because JVC is so close, getting a second written quote there for braces, aligners or an implant takes little extra time.',
    kidsNote: 'Check-ups for young children are one of the main reasons JVT families book. Ask whether the clinic applies fluoride varnish at the check-up and whether it is in the price.',
    emergencyNote: 'Mediclinic Parkview Hospital, in Al Barsha South just north of JVT, takes a knock to the face or swelling that keeps growing in its emergency department.',
    faqs: [
      { q: 'Should JVT residents look at JVC clinics too?', a: 'Usually, yes. JVC is a few minutes away and has many more clinics, mostly on the ground floors of its apartment buildings. JVT villa-area clinics tend to be easier to park at. The JVC page lists its clinics with live counts.' },
    ],
    nearby: ['jvc', 'dubai-sports-city', 'motor-city'],
  },
  {
    slug: 'dubai-investment-park', name: 'Dubai Investment Park', group: 'Inland communities', tone: 'lime',
    summary: 'A large mixed industrial and residential district off Sheikh Mohammed Bin Zayed Road, near Expo City, with clinics serving residents, families and shift workers.',
    notes: [
      'Dubai Investment Park, often shortened to DIP, has two parts: DIP 1 and DIP 2. It mixes factories and warehouses with residential areas such as Green Community and apartment buildings. A clinic\'s address matters here, because driving from the residential side to the industrial side can take longer than you expect.',
      'Some clinics here look after shift workers as well as families, so it is worth asking about early or late appointments. The hours listed on this page show which clinics open on Friday and after 9 pm.',
      'Residents also use clinics in Discovery Gardens, Al Furjan and around Ibn Battuta Mall, all within a short drive.',
      'The residential side has many families with school-age children, so community clinics see a lot of routine check-ups. For an orthodontist or an oral surgeon, people often travel to Al Barsha or Healthcare City. Before you do, ask the local clinic whether a specialist is available there.',
    ],
    gettingThere: 'Most people drive. The Red Line\'s Route 2020 branch has a Dubai Investment Park station on the way to Expo City, but many addresses are a taxi ride from it.',
    costNote: 'Many DIP residents have employer plans, and many industrial-side workers have basic plans that cover only emergency dental care. Check your plan, and ask for a written self-pay price before routine treatment.',
    kidsNote: 'Families in Green Community and the DIP apartment buildings often book children\'s check-ups locally. Ask whether the clinic has a dentist who regularly treats young children.',
    emergencyNote: 'NMC Royal Hospital in DIP 1, opposite Green Community, has a round-the-clock emergency department if a face injury or a swollen jaw cannot wait.',
    faqs: [
      { q: 'Is DIP the same as Dubai Investments Park?', a: 'Yes. The official name is Dubai Investments Park, usually shortened to DIP, and the metro station is called Dubai Investment Park. It has two parts, DIP 1 and DIP 2, so give the part and the building when you call a clinic.' },
    ],
    nearby: ['discovery-gardens', 'jvc', 'motor-city'],
  },
  {
    slug: 'discovery-gardens', name: 'Discovery Gardens', group: 'Inland communities', tone: 'sky',
    summary: 'A residential community of low-rise themed clusters near Ibn Battuta Mall, with a few neighbourhood clinics.',
    notes: [
      'Discovery Gardens is made up of low-rise apartment clusters, each named after a garden theme such as Zen, Mogul or Mediterranean. It sits next to Ibn Battuta Mall and The Gardens, with Al Furjan just across the road.',
      'Few dental clinics are listed inside the community itself, so residents usually compare clinics in Ibn Battuta, Al Furjan and JLT. For a treatment with several visits, compare travel time as well as price: a slightly dearer clinic you can walk to is often the better choice.',
      'Check that the clinic you pick is open at the times you are free, as some smaller practices close on one weekend day.',
      'Price is a common question here. Ask for a written quote, and ask what happens if a filling or crown fails in the first few months. Al Furjan, next door, has newer clinics in its retail strips if the community itself has nothing that suits you.',
    ],
    gettingThere: 'Discovery Gardens and The Gardens stations on the Red Line\'s Route 2020 branch serve the community, and Ibn Battuta station is nearby on the main line. Sheikh Zayed Road is the main road in.',
    costNote: 'Ask Discovery Gardens clinics for a written quote that covers the X-ray and the review appointment, and compare it with one from Al Furjan or a clinic near Ibn Battuta Mall.',
    kidsNote: 'Few clinics are listed inside the community, so families often book children\'s check-ups in Al Furjan or near Ibn Battuta Mall. Check that the dentist treats young children routinely.',
    faqs: [
      { q: 'Is Discovery Gardens the same as Al Furjan or The Gardens?', a: 'No. Discovery Gardens is the community of themed low-rise clusters; Al Furjan is the newer villa and apartment area across the road; The Gardens is the older neighbouring community by Ibn Battuta Mall. Each has its own metro station on Route 2020.' },
      { q: 'Can I reach a dentist from Discovery Gardens by metro?', a: 'Yes. Discovery Gardens station on Route 2020 connects with the main Red Line at Jebel Ali, which runs on to Ibn Battuta, the JLT stations and Dubai Marina. That puts clinics in JLT and the Marina within a short ride.' },
    ],
    nearby: ['dubai-investment-park', 'jlt', 'dubai-marina'],
  },
  {
    slug: 'bur-dubai', name: 'Bur Dubai', group: 'Old Dubai', tone: 'lemon',
    summary: 'One of Dubai\'s oldest districts, on the western side of the Creek, around Al Fahidi, Meena Bazaar and Al Mankhool, with many long-established clinics and dentists who speak a wide range of languages.',
    notes: [
      'Bur Dubai covers the old town by the Creek, including the Al Fahidi historic neighbourhood, the textile souk and Meena Bazaar, and the dense apartment streets of Al Mankhool and Al Raffa behind them. Clinics here are often on the first floor above shops, or in older medical buildings on Khalid Bin Al Waleed Road, which locals still call Bank Street, and around BurJuman.',
      'Many clinics here have been open for years and serve the families who have lived in the area for a generation. Dentists who speak Hindi, Urdu, Malayalam, Tamil, Tagalog, Arabic and Persian are easy to find, so if you want to explain a problem in your own language, ask when you book.',
      'Patients in Bur Dubai often come for restorative work: veneers, crowns, root canals, gum treatment and braces. For anything structural, the dentist\'s training matters more than the price. Ask whether a specialist endodontist or prosthodontist will do the work, which lab makes the crown or veneer, and what happens if it chips in the first year.',
      'Streets in the old town are narrow and parking is scarce, especially in the evening. The metro is usually the better option.',
    ],
    gettingThere: 'Sharaf DG station (called Al Fahidi until 2020) and Al Ghubaiba station on the Green Line serve the old town, and BurJuman is an interchange for the Red and Green lines. Abras cross the Creek to Deira from the Bur Dubai abra station.',
    costNote: 'Clinics in Bur Dubai set their own prices. For crowns and veneers, ask the clinic to name the material and the lab in the written quote.',
    kidsNote: 'Bur Dubai family clinics often see children alongside their parents. If your child is very young or anxious, ask whether a paediatric dentist is available.',
    emergencyNote: 'For a facial injury or spreading swelling, Rashid Hospital\'s emergency department is a short drive from Bur Dubai.',
    faqs: [
      { q: 'Is BurJuman in Bur Dubai or Karama?', a: 'BurJuman mall stands on Khalid Bin Al Waleed Road (Bank Street) where Bur Dubai meets Karama, and its metro station is the interchange between the Red and Green lines. Clinics in the surrounding streets are listed on either the Bur Dubai or the Karama page, depending on which side they are on, so check both.' },
    ],
    nearby: ['karama', 'oud-metha', 'deira'],
  },
  {
    slug: 'karama', name: 'Karama', group: 'Old Dubai', tone: 'lime',
    summary: 'A busy residential and shopping district between Bur Dubai and Zabeel Park, around Karama Centre and the Karama market, known for good-value clinics.',
    notes: [
      'Karama is a grid of older low-rise apartment blocks, small shops and restaurants, with the Karama market, Karama Centre and Karama Park at its heart and BurJuman on its northern edge. Clinics are often on the first floor of residential buildings or inside small medical centres, and many have been there for years.',
      '"Best dentist in Karama" and "dental clinic in Karama" are both common searches, and the people making them are usually looking for good value. With many clinics a few streets apart, it is easy to compare quotes. A low headline price is only useful if you know what it covers. Ask whether the quoted price includes the examination, X-rays, any anaesthetic and the follow-up visit. For a root canal, ask whether the crown is included or extra.',
      'There is no single "best" dentist for everyone. For a family, it might be the clinic with Friday evening hours. For a nervous patient, it might be the dentist who explains each step. For an implant, it is the one with the most relevant training. Check the dentist\'s DHA licence before you book; it takes a minute.',
      'Parking in Karama is tight in the evenings and on weekends, and the streets are one-way in places. Walking from the metro is often quicker than driving.',
    ],
    gettingThere: 'ADCB station on the Red Line sits on the western side of Karama, and BurJuman station, on both the Red and Green lines, is on its northern edge. Oud Metha station on the Green Line is a short walk from the eastern side.',
    costNote: 'Many Karama patients compare on price. Ask for the total in writing, including X-rays and follow-up visits, before you agree to treatment.',
    kidsNote: 'Family clinics in Karama commonly see children for check-ups and fillings. Ask whether fluoride varnish is included in the child\'s check-up price.',
    emergencyNote: 'Rashid Hospital, a few minutes\' drive from Karama, runs one of Dubai\'s main trauma and emergency departments.',
    faqs: [
      { q: 'Which metro station is closest to a dentist in Karama?', a: 'It depends on the side of Karama. ADCB station on the Red Line serves the western side, BurJuman station on the Red and Green lines the northern edge, and Oud Metha station on the Green Line the eastern side. Walking from the metro is often quicker than finding parking in the evening.' },
    ],
    nearby: ['bur-dubai', 'oud-metha', 'healthcare-city'],
  },
  {
    slug: 'oud-metha', name: 'Oud Metha', group: 'Old Dubai', tone: 'sky',
    summary: 'A central district between Karama and Dubai Healthcare City, home to Lamcy Plaza, Wafi and several hospitals, with clinics licensed by the DHA.',
    notes: [
      'Oud Metha is a mix of schools, community clubs, hospitals and older apartment buildings, with Lamcy Plaza, Wafi and Al Nasr Leisureland among its landmarks. Its clinics are in medical centres, hospital outpatient departments and buildings close to the metro.',
      'The important thing to know is where Oud Metha ends and Dubai Healthcare City begins. They are next door and share a metro line, but they are licensed differently. Oud Metha clinics hold DHA licences, while clinics inside Healthcare City answer to their own regulator, the Dubai Healthcare City Authority. That changes where you check a dentist\'s licence, and sometimes how an insurer lists the clinic.',
      'Patients in Oud Metha often come from Karama, Bur Dubai and Umm Hurair. The area is also handy if you are already visiting one of the hospitals and want a dental appointment the same day. Ask whether a clinic is a hospital outpatient department or a standalone centre: hospital dental departments can refer you to oral surgery in the same building.',
    ],
    gettingThere: 'Oud Metha station on the Green Line serves the area, and Dubai Healthcare City station is one stop away. Lamcy Plaza and Wafi have large car parks.',
    costNote: 'Oud Metha medical centres usually work with the main insurers. Ask whether your plan has a dental benefit and whether pre-approval is needed for larger work.',
    kidsNote: 'Oud Metha has many schools nearby, so after-school slots go quickly. Ask whether the dentist sees young children regularly and book a few weeks ahead in term time.',
    emergencyNote: 'For a facial injury or swelling that is spreading, go to the trauma and emergency department at Rashid Hospital, right beside Oud Metha.',
    faqs: [
      { q: 'Is Oud Metha part of Dubai Healthcare City?', a: 'No. They are neighbouring areas. Oud Metha falls under the Dubai Health Authority (DHA); Healthcare City has its own regulator, so dentists there are checked on a different register.' },
    ],
    nearby: ['healthcare-city', 'karama', 'bur-dubai'],
  },
  {
    slug: 'healthcare-city', name: 'Dubai Healthcare City', shortName: 'DHCC', h1Name: 'Dubai Healthcare City (DHCC)', group: 'Old Dubai', tone: 'sand',
    summary: 'A healthcare free zone next to Oud Metha, with hospitals and specialist dental centres licensed by the Dubai Healthcare City Authority rather than the DHA.',
    notes: [
      'Dubai Healthcare City, usually shortened to DHCC, is a free zone set up for healthcare. Its first phase, next to Oud Metha, is a campus of hospitals and clinic buildings, including Mediclinic City Hospital and the Al Razi and Ibn Sina medical buildings. A second phase sits in Al Jaddaf by the Creek. Many of the dental practices are on upper floors of these buildings, so the building name and floor are part of the address.',
      'The key difference is regulation. Clinics and dentists inside DHCC are licensed by the Dubai Healthcare City Authority, not by the Dubai Health Authority (DHA). If you want to check a dentist\'s licence, search the DHCC register rather than the DHA one. Clinics just outside the free zone, in Oud Metha or Umm Hurair, are DHA-licensed.',
      'DHCC has a high share of specialist practices: orthodontists, oral surgeons, periodontists, prosthodontists and endodontists, as well as general dentists. That makes it a common choice for complex implant, orthodontic and cosmetic work, and for second opinions. Specialist time can cost more, so ask for the treatment plan and an itemised quote in writing.',
    ],
    gettingThere: 'Dubai Healthcare City station on the Green Line sits inside the campus, and Oud Metha station is close by. The clinic buildings have paid car parks.',
    costNote: 'Specialist consultations in DHCC can cost more than a general dentist\'s visit elsewhere. Ask for the fee when you book and whether it is credited against treatment.',
    kidsNote: 'Some DHCC practices are run by paediatric dentists, which can help with very young, anxious or medically complex children.',
    emergencyNote: 'Mediclinic City Hospital inside DHCC and Rashid Hospital in neighbouring Oud Metha both have emergency departments.',
    faqs: [
      { q: 'Are DHCC dental clinics licensed by the DHA?', a: 'No. Clinics inside Dubai Healthcare City are licensed by the Dubai Healthcare City Authority. You can check a dentist there on the DHCC register. Clinics just outside the free zone, for example in Oud Metha, are licensed by the DHA.' },
    ],
    nearby: ['oud-metha', 'karama', 'bur-dubai'],
  },
  {
    slug: 'deira', name: 'Deira', group: 'East & Deira', tone: 'blush',
    summary: 'The historic commercial district east of the Creek, from the souks to Al Rigga, Port Saeed and Deira City Centre, with a large number of long-established clinics and medical centres.',
    notes: [
      'Deira is Dubai\'s old trading district, and it has one of the largest numbers of dental clinics in the city. They are spread through Al Rigga, Al Muraqqabat and Naif, along Salah Al Din Road and around the Al Ghurair Centre, and towards Port Saeed and Deira City Centre. Many are on the first floor of busy commercial buildings, often in medical centres with doctors of several specialties.',
      'Prices vary a lot between Deira clinics, which makes it a practical area to compare the cost of routine treatment. People often search for an affordable dentist in Deira, and many clinics here compete on price. Ask for a written quote and check what is included. Dentists here speak many languages, including Arabic, Hindi, Urdu, Malayalam, Tagalog, Persian and Russian, so ask for one who speaks yours.',
      'The streets near the souks and the Creek are congested for much of the day, and parking near Al Rigga and Naif is hard to find. The metro is usually the easiest way in. Clinics near Deira City Centre are easier to reach by car and have mall parking.',
    ],
    gettingThere: 'Deira is one of the best-connected areas: the Red Line runs through Union, Al Rigga and Deira City Centre stations, and the Green Line through Union, Salah Al Din and the old souk area. Abras cross to Bur Dubai.',
    costNote: 'Deira has a wide spread of prices for routine treatment. Ask two clinics for written quotes for the same work, and compare what each includes.',
    kidsNote: 'Deira medical centres often see children with their parents; a paediatric specialist is worth asking for if your child is under five or nervous.',
    emergencyNote: 'Dubai Hospital in Al Baraha, Deira, has a hospital emergency department for facial injuries or swelling that spreads.',
    nearby: ['al-qusais', 'bur-dubai', 'mirdif'],
  },
  {
    slug: 'al-qusais', name: 'Al Qusais', group: 'East & Deira', tone: 'sand',
    summary: 'A residential and light-industrial area in north-east Dubai near the Sharjah border, with neighbourhood clinics and medical centres serving families and commuters.',
    notes: [
      'Al Qusais has a residential side, with apartment buildings and villas in Al Qusais 1 and 2, and the industrial areas further east. Its clinics are mostly in medical centres on the ground and first floors of residential blocks, along Damascus Street and the roads near Al Qusais metro station. A few are branches of clinic groups with practices elsewhere in Dubai.',
      'Many residents commute to Sharjah or live in Al Qusais because it is close to the border. Some compare clinics on both sides. Clinics in Al Qusais are licensed by the Dubai Health Authority; clinics across the border in Sharjah come under MOHAP, the federal health ministry. If your insurance is a Dubai plan, check that a Sharjah clinic is in its network before you go.',
      'For routine care, residents usually stay local or use Al Nahda and Al Twar next door. For specialist work, Deira and Healthcare City are a short metro ride away.',
    ],
    gettingThere: 'The Green Line runs through Al Qusais, with Al Qusais station and the line\'s last stops in the area. Damascus Street and Al Ittihad Road are the main roads.',
    costNote: 'Medical centres in Al Qusais often bill insurers directly; check your plan\'s dental limit before starting work that needs several visits.',
    kidsNote: 'Family clinics in Al Qusais see a lot of children; ask whether the clinic has a dentist who mainly treats children.',
    nearby: ['deira', 'mirdif', 'al-nahda-dubai'],
  },
  {
    slug: 'al-nahda-dubai', name: 'Al Nahda (Dubai)', shortName: 'Al Nahda', group: 'East & Deira', tone: 'lemon',
    summary: 'A residential area of apartment blocks on the Dubai side of the Sharjah border, next to Al Qusais, not to be confused with Al Nahda in Sharjah.',
    notes: [
      'There are two places called Al Nahda on either side of the Dubai and Sharjah border, and they run into each other. This page is about Al Nahda in Dubai: Al Nahda 1 and Al Nahda 2, the apartment blocks around Amman Street, next to Al Qusais. Sahara Centre and the busier streets around it are on the Sharjah side.',
      'The difference matters for a dental visit. Clinics in Al Nahda, Dubai hold DHA licences. Those in Al Nahda, Sharjah come under the federal Ministry of Health and Prevention (MOHAP). Insurance networks can differ too, so check the clinic\'s address, not just the area name, before you book.',
      'Al Nahda (Dubai) is mostly apartment buildings, home to families and people who work across the city. Clinics here tend to be in medical centres on the ground floor, some open late into the evening. Many residents also use clinics in Al Qusais and Muhaisnah nearby.',
    ],
    gettingThere: 'Most people drive or take a taxi. The Green Line runs through neighbouring Al Qusais, and the main roads include Amman Street and Al Ittihad Road towards Sharjah.',
    costNote: 'Dubai and Sharjah clinics a few streets apart can have different prices and insurance networks. Check both before deciding.',
    kidsNote: 'Ask an Al Nahda family clinic how often its dentist treats young children. If your child needs sedation, ask which clinic can provide it, as not all do.',
    faqs: [
      { q: 'Is Al Nahda Dubai the same as Al Nahda Sharjah?', a: 'No. They are neighbouring areas in different emirates: one side is regulated by the DHA, the other by MOHAP, and insurance networks can differ. Check the clinic\'s full address before you book.' },
    ],
    nearby: ['al-qusais', 'deira', 'mirdif'],
  },
  {
    slug: 'mirdif', name: 'Mirdif', group: 'East & Deira', tone: 'lime',
    summary: 'A family suburb of villas near Dubai International Airport, with dental clinics in villas, medical centres, City Centre Mirdif, Uptown Mirdif and Mirdif 35.',
    notes: [
      'Mirdif is one of Dubai\'s established family suburbs: rows of villas, schools and parks, including Mushrif Park on its edge, with Algeria Street and Tripoli Street as its main roads. Its clinics are in three kinds of place: converted villas with their own parking, medical centres in the community malls such as Uptown Mirdif and Mirdif 35, and practices in and around City Centre Mirdif.',
      'Families in Mirdif often ask about Invisalign, implants, root canals, whitening and children\'s dentistry. That reflects who lives here: parents with teenagers, and adults who want to straighten their own teeth. For aligners, the clinician matters as much as the brand. Ask who will plan your treatment, how many cases like yours they have done, and what happens if the aligners stop fitting. Get the total cost in writing, including refinements and retainers.',
      'Regular orthodontic check-ups are easier at a clinic you can reach without a long drive, which is why most Mirdif families stay local. Villa clinics here usually have parking at the door, and mall clinics are open in the evening.',
    ],
    gettingThere: 'Mirdif is mostly reached by car via Airport Road, Algeria Street and Sheikh Mohammed Bin Zayed Road. Centrepoint, the last stop on the Red Line, is in neighbouring Al Rashidiya, a short taxi ride away.',
    costNote: 'For Invisalign and implants, Mirdif clinics often quote packages. Ask for the line items: scans, aligners, refinements and retainers, or implant, abutment, crown and any bone graft.',
    kidsNote: 'Children\'s dentistry is a common need in Mirdif, with its many families. Find out whether a paediatric dentist works at the clinic, and on which days.',
    faqs: [
      { q: 'Are clinics in City Centre Mirdif and Uptown Mirdif on this page?', a: 'Yes, when they are listed on AppointPanda. City Centre Mirdif, Uptown Mirdif and Mirdif 35 are all in Mirdif, so clinics there appear in the list above with their address. Villa clinics on the residential streets are listed too.' },
    ],
    nearby: ['al-warqa', 'deira', 'al-qusais'],
  },
  {
    slug: 'al-warqa', name: 'Al Warqa', group: 'East & Deira', tone: 'sky',
    summary: 'A growing residential area south of Mirdif, in Al Warqa 1 to 4, with neighbourhood clinics serving families and searches focused on affordable care.',
    notes: [
      'Al Warqa is a mostly residential area of villas and newer apartment buildings, split into Al Warqa 1 to 4, between Mirdif and Nad Al Hamar to the north and International City and Dragon Mart to the south. Clinics are mainly in the small commercial strips and the ground floors of apartment blocks in Al Warqa 1, with a few villa clinics elsewhere.',
      'Cost is often the first question for patients in Al Warqa. People look for an "affordable dentist in Warqa" and an "affordable dental clinic" more than in most areas, alongside a wide range of treatments: veneers, root canals, fillings, implants, clear aligners, cleaning, wisdom tooth removal and gum treatment. A lower price is fine if the work is right. Ask what the price includes, how many visits it needs and who will do the treatment.',
      'For routine care, most residents stay in Al Warqa. For a second opinion or more complex work, Mirdif is a few minutes away and has more clinics. Silicon Oasis and International City are also close.',
    ],
    gettingThere: 'Al Warqa is car-dependent. Tripoli Street and Sheikh Mohammed Bin Zayed Road are the main routes, and clinic parking is usually on the street or in small lots. There is no metro station in the area.',
    costNote: 'Al Warqa searches are often about price. Ask for a written quote that lists each part of the treatment, including X-rays and follow-up visits.',
    kidsNote: 'Al Warqa is a family area. Ask whether a fluoride varnish or fissure sealants are part of the check-up.',
    nearby: ['mirdif', 'dubai-silicon-oasis', 'international-city'],
  },
  {
    slug: 'dubai-silicon-oasis', name: 'Dubai Silicon Oasis', shortName: 'DSO', h1Name: 'Dubai Silicon Oasis (DSO)', group: 'East & Deira', tone: 'blush',
    summary: 'A technology free zone and residential community on the Dubai–Al Ain Road, known as DSO, where clinics sit in Silicon Central Mall and the ground floors of its apartment buildings.',
    notes: [
      'Dubai Silicon Oasis, or DSO, combines a technology free zone with apartment towers, villa communities such as Cedre Villas, and education campuses including Rochester Institute of Technology Dubai. It is fairly self-contained, so residents tend to use clinics inside the community for routine care rather than driving into the city.',
      'Clinics are concentrated in Silicon Central Mall and the retail units at the base of the apartment buildings. Many residents are young professionals and families, so evening and weekend slots are in demand. If you work in the free zone, a lunchtime appointment close to your office can be the simplest option.',
      'For specialist treatment, residents often look at Mirdif, Al Warqa or Healthcare City. Fakeeh University Hospital inside DSO has an emergency department for injuries and spreading swelling. Silicon Central Mall has a large car park, which makes it the easiest place for a quick visit.',
    ],
    gettingThere: 'DSO is reached by car via the Dubai–Al Ain Road (E66) and Sheikh Mohammed Bin Zayed Road. There is no metro station; buses link the community with the Red and Green lines.',
    costNote: 'DSO clinics set their own prices; ask whether your employer\'s insurance has a direct-billing agreement with the clinic.',
    kidsNote: 'Ask whether the clinic has a children\'s dentist on weekends, when most parents are free.',
    nearby: ['international-city', 'al-warqa', 'mirdif'],
  },
  {
    slug: 'international-city', name: 'International City', group: 'East & Deira', tone: 'lemon',
    summary: 'A large, affordable residential area on the eastern edge of Dubai, next to Dragon Mart, with clinics in its country-themed clusters.',
    notes: [
      'International City is a big development of low-rise apartment buildings grouped into country-themed clusters, such as China, England, France, Greece, Morocco, Persia, Russia and Spain, with Dragon Mart next door. Rents are among the lower ones in Dubai, and many residents are single workers or young families.',
      'Clinics here often focus on routine, budget-conscious care: check-ups, cleaning, fillings and extractions. Ask for a written price and confirm what is included before treatment starts. For complex work, Al Warqa, Mirdif and Silicon Oasis are close.',
      'Clusters are large, so give the cluster and building number when you call.',
      'Phase 2 and the Warsan side have newer buildings and a few more shops and clinics. The community is very mixed, so if you would like a dentist who speaks your language, ask when you phone. Many people here pay for dental care themselves, so ask for the self-pay price first.',
    ],
    gettingThere: 'Most people come by car or bus; there is no metro station. Drivers come in on Al Awir Road or Sheikh Mohammed Bin Zayed Road.',
    costNote: 'Many International City residents pay for dental care themselves or have a basic plan that covers only emergencies. Ask for the self-pay price in writing, including the X-ray and any follow-up visit, before treatment starts.',
    kidsNote: 'Families in the clusters usually book children\'s check-ups close to home. Ask if a dentist there treats young children most days, and whether fluoride varnish is in the price.',
    faqs: [
      { q: 'Can I get braces or a root canal in International City?', a: 'Clinics in the clusters mainly do routine care, but some list orthodontics or root canal treatment; the treatment links on this page show which have confirmed it. For braces, ask whether an orthodontist plans and supervises the case. Al Warqa, Mirdif and Silicon Oasis are close if you want a second opinion.' },
      { q: 'How do I find a clinic in International City?', a: 'Give the cluster name, the building number and the nearest landmark, such as Dragon Mart, when you call or take a taxi. The clusters are large and many buildings look alike, so the clinic\'s own directions save time.' },
    ],
    nearby: ['dubai-silicon-oasis', 'al-warqa', 'mirdif'],
  },
  {
    slug: 'al-mamzar', name: 'Al Mamzar', group: 'East & Deira', tone: 'blush',
    summary: 'A coastal residential area at the northern tip of Deira, next to Al Mamzar Beach Park and the Sharjah border.',
    notes: [
      'Al Mamzar is a quiet area of villas and apartment buildings next to Al Mamzar Beach Park and the lagoon that separates it from Sharjah. Its few clinics are neighbourhood practices.',
      'Because the border is so close, some clinics that look nearby on a map are in Sharjah. Dubai clinics are licensed by the DHA and Sharjah clinics by MOHAP, so check which side a clinic is on. If you have a Dubai insurance plan, also check the clinic is in your network.',
      'Residents often use the larger choice of clinics in Deira and Al Qusais, a short drive away.',
      'The area is quiet on weekdays, but traffic for the beach park can back up the roads on Fridays and weekends, so allow extra time for a weekend appointment. For a child\'s first visit or a routine clean, a local practice is enough; for implants or orthodontics, compare quotes with clinics in Deira. Most households here have a car, so a ten-minute drive to a clinic with Friday or evening hours is often worth it.',
    ],
    gettingThere: 'Reached via Al Mamzar and Al Ittihad roads. The Green Line serves nearby parts of Deira, a short taxi ride away.',
    costNote: 'Al Mamzar has few clinics, so for larger work get a second written quote from Deira or Al Qusais, and check that each clinic is in your insurance network.',
    kidsNote: 'For a child\'s check-up, a local practice is usually enough. For a very young or anxious child, ask whether a paediatric dentist is available, or compare clinics in Deira and Al Qusais.',
    faqs: [
      { q: 'Are clinics near Al Mamzar in Dubai or Sharjah?', a: 'Both. Al Mamzar sits on the Dubai side of the lagoon, and Al Khan and Al Nahda across the border are in Sharjah. Dubai clinics are licensed by the DHA and Sharjah clinics by the federal Ministry of Health and Prevention, and insurance networks can differ, so check the clinic\'s full address.' },
    ],
    nearby: ['deira', 'al-qusais', 'al-nahda-dubai'],
  },
  {
    slug: 'al-rashidiya', name: 'Al Rashidiya', group: 'East & Deira', tone: 'sky',
    summary: 'A residential area next to Dubai International Airport, at the eastern end of the Red Line, with a few local clinics.',
    notes: [
      'Al Rashidiya is a residential area of villas and low-rise buildings between the airport and Mirdif. Few clinics are listed in Al Rashidiya itself, so most residents compare the local options with the wider choice in Mirdif, a few minutes away.',
      'Centrepoint station, the end of the Red Line, has a large park-and-ride car park, which makes Al Rashidiya a practical starting point if you plan to visit a clinic elsewhere on the Red Line.',
      'For families, the same advice applies as in Mirdif: a clinic close to home is easier to keep going back to.',
      'Many residents work at or near the airport on shifts, so early and late appointments matter. Ask the clinic about its first and last slots of the day, and whether it opens on Friday. Children\'s check-ups and cleaning are the usual reasons to book locally; for orthodontics or implants, most people compare Mirdif clinics as well.',
    ],
    gettingThere: 'Centrepoint station (formerly Rashidiya) at the end of the Red Line serves the area. The main roads are Airport Road and Sheikh Mohammed Bin Zayed Road.',
    costNote: 'With few clinics listed in Al Rashidiya, compare a local written quote with one from Mirdif for larger work, and check what the check-up price includes.',
    kidsNote: 'Families here often use the wider choice of children\'s dentists in Mirdif. Before a first visit, ask a local clinic whether its dentist often treats toddlers.',
    faqs: [
      { q: 'Is Centrepoint metro station in Al Rashidiya?', a: 'Yes. Centrepoint is the Red Line terminus formerly called Rashidiya station. Its park-and-ride car park makes it a practical start point for a clinic elsewhere on the Red Line, and Mirdif is a short taxi ride away.' },
    ],
    nearby: ['mirdif', 'al-warqa', 'deira'],
  },
  {
    slug: 'dubai-festival-city', name: 'Dubai Festival City', group: 'East & Deira', tone: 'lime', mixedAssignments: true,
    summary: 'A waterfront mixed-use district on the Creek next to Al Garhoud, with clinics around Dubai Festival City Mall.',
    notes: [
      'Dubai Festival City sits on the eastern bank of the Creek, with Dubai Festival City Mall, hotels, offices and apartment buildings, and the villas of Al Badia nearby. Its clinics are mostly in and around the mall, and mall clinics here usually open into the evening.',
      'Our listings for Festival City currently include clinics from other parts of Dubai, so check each clinic\'s address before you go. We are correcting their areas from their map positions.',
      'Residents also use clinics in Al Garhoud, Deira and Mirdif. Al Garhoud, across the road, has long-established medical centres and Mediclinic Welcare Hospital, which has an emergency department.',
      'Festival City Mall has large car parks, which makes clinics there practical for an appointment after work. While the listings are being corrected, we hide the area figures we show elsewhere, so treat the clinic list below as a starting point and confirm each address.',
    ],
    gettingThere: 'Reached by car via the Business Bay Crossing, Al Garhoud Bridge or Al Rebat Street. There is no metro stop inside the district; buses and taxis link it to the Red and Green lines.',
    emergencyNote: 'Mediclinic Welcare Hospital in neighbouring Al Garhoud has a hospital emergency department.',
    nearby: ['deira', 'mirdif', 'healthcare-city'],
  },
];

export const dubaiAreaBySlug = (slug: string) =>
  dubaiAreas.find((a) => a.slug === slug || a.aliases?.includes(slug));

/**
 * Neighbouring areas in both directions: the areas this one lists plus the
 * areas that list it, so every area receives links from its neighbours.
 */
export function neighboursOf(slug: string): DubaiArea[] {
  const area = dubaiAreaBySlug(slug);
  if (!area) return [];
  const listed = area.nearby;
  const reverse = dubaiAreas.filter((a) => a.slug !== area.slug && a.nearby.includes(area.slug)).map((a) => a.slug);
  return Array.from(new Set([...listed, ...reverse])).map(dubaiAreaBySlug).filter(Boolean) as DubaiArea[];
}

/**
 * Indexing rules shared by the pages and scripts/generate-sitemaps.js, so the
 * robots tag and the sitemap always agree.
 */
/** Area pages with fewer dental clinics than this are noindex and left out of the sitemap. */
export const MIN_AREA_CLINICS_TO_INDEX = 5;
export const AREA_SERVICE_RULE = { minAreaClinics: 10, minTreatmentClinics: 3, minUniqueBlocks: 2 };
/**
 * Area + treatment pages are indexable only when the area has enough dental
 * clinics, enough clinics have confirmed the treatment, and the page carries at
 * least two blocks of local data a treatment guide cannot have.
 */
export function isAreaServiceIndexable(x: { areaClinics: number; treatmentClinics: number; uniqueBlocks: number }): boolean {
  return x.areaClinics >= AREA_SERVICE_RULE.minAreaClinics
    && x.treatmentClinics >= AREA_SERVICE_RULE.minTreatmentClinics
    && x.uniqueBlocks >= AREA_SERVICE_RULE.minUniqueBlocks;
}

export const DUBAI_AREA_GROUPS = ['Marina & JBR', 'Downtown & central', 'Jumeirah coast', 'Old Dubai', 'Inland communities', 'East & Deira'] as const;

// ---------------------------------------------------------------- visit reasons
// The reason a patient is looking for a dentist, the way people actually phrase
// it. Each maps to the treatments a clinic would offer for it.

export type Urgency = 'emergency' | 'soon' | 'routine';

export interface VisitReason {
  slug: string;
  label: string;
  /** Treatment slugs (src/content/services.ts) the reason usually leads to */
  services: string[];
  urgency: Urgency;
  /** One-sentence guidance shown in search and on the reason page */
  advice: string;
  /** Practical things to do before and while booking */
  steps: string[];
  whatToSay: string;
  faqs: Faq[];
  /** Title tag in the phrasing people search, e.g. "Toothache in Dubai: What to Do and Where to Go" */
  title?: string;
  /** H1 in sentence case */
  h1?: string;
  /** Short explanatory paragraphs shown under the steps */
  detail?: string[];
}

export const visitReasons: VisitReason[] = [
  {
    slug: 'toothache', label: 'Toothache', services: ['emergency-dentist', 'root-canal'], urgency: 'soon',
    title: "Toothache in Dubai: What to Do and Where to Go", h1: "Toothache in Dubai: what to do and where to go",
    detail: [
      "Most toothache comes from decay that has reached the nerve, a cracked tooth or filling, or an infection in the gum around a tooth. None of these clears up for good on its own, even if the pain fades for a few days. A dentist will look, test the tooth with cold or by tapping it, and usually take an X-ray.",
      "In Dubai you can book a private clinic directly, without a referral, and many keep a few same-day slots for pain. Clinics in busy areas such as Deira, Jumeirah, Al Barsha and JLT often open into the evening. An emergency consultation with an X-ray typically costs AED 200 to 800, with any treatment charged on top.",
    ],
    advice: 'Toothache that lasts more than a day or two, keeps you awake or comes with swelling needs a dentist soon, because it often means infection or a deep cavity.',
    steps: [
      'Take an over-the-counter painkiller as directed on the pack, and avoid placing aspirin on the gum.',
      'Rinse with warm salt water and avoid very hot, cold or sugary food on that side.',
      'Book a dentist within a day or two, or the same day if the pain is severe or there is swelling.',
      'If swelling spreads to your eye or neck, or you have trouble breathing or swallowing, call 998.',
    ],
    whatToSay: 'Which tooth hurts, how long it has hurt, whether hot, cold or biting makes it worse, and whether there is any swelling.',
    faqs: [
      { q: 'When is toothache an emergency?', a: 'Go the same day if there is facial swelling, a fever, or pain you cannot control with painkillers. If swelling spreads to your eye or neck or affects breathing, call 998.' },
      { q: 'Will I need a root canal?', a: 'Not always. A dentist will check with an X-ray. Some toothaches are fixed with a filling; others need a root canal or, occasionally, an extraction.' },
      { q: "Where can I get toothache treated at night in Dubai?", a: "Some private clinics open until 10 pm or later, and a few list 24-hour opening. Each area page shows how many clinics there list late or Friday hours. Call before you go. If you have spreading swelling, a fever or trouble swallowing, go to a hospital emergency department." },
      { q: "How much does it cost to see a dentist for toothache in Dubai?", a: "At private clinics an emergency consultation with an X-ray usually costs about AED 200 to 800. A filling, root canal or extraction is charged on top. Basic mandatory insurance generally covers only emergency pain relief, so check your plan." },
    ],
  },
  {
    slug: 'broken-tooth', label: 'Chipped or broken tooth', services: ['emergency-dentist', 'dental-bonding', 'dental-crowns', 'veneers'], urgency: 'soon',
    title: "Broken or Chipped Tooth in Dubai: What to Do Now", h1: "Chipped or broken tooth in Dubai: what to do and how it is fixed",
    detail: [
      "How a broken tooth is fixed depends on how much is missing and whether the nerve is exposed. A small chip on a front tooth can often be smoothed or rebuilt with composite bonding in one visit. A larger break usually needs a crown, and a break that reaches the nerve may need a root canal first.",
      "Clinics across Dubai repair chipped teeth every day, so you rarely need a specialist for the first visit. If the dentist suggests a crown, ask what material it will be and whether a temporary crown is needed while the lab makes it.",
    ],
    advice: 'A chipped or broken tooth should be seen within a few days, sooner if it hurts or has a sharp edge, so the dentist can protect it before it cracks further.',
    steps: [
      'Rinse your mouth with warm water and keep any broken piece in milk or a clean container.',
      'Cover a sharp edge with sugar-free gum or dental wax so it does not cut your tongue.',
      'Avoid chewing on that side until the tooth has been checked.',
      'Book a visit within a few days, or the same day if it hurts or the break is large.',
    ],
    whatToSay: 'How it broke, whether it hurts, and whether any piece was lost or kept.',
    faqs: [
      { q: 'Can a broken tooth be fixed?', a: 'Usually. Small chips are repaired with bonding; larger breaks may need a crown, and a break into the nerve may need a root canal first.' },
      { q: "What if a whole tooth has been knocked out?", a: "See a dentist straight away, ideally within an hour. Hold the tooth by the crown, not the root, rinse it briefly in milk or water, and push it back into the socket if you can. Otherwise keep it in milk. Do not put a baby tooth back." },
      { q: "How much does it cost to fix a broken tooth in Dubai?", a: "It depends on the repair. A crown typically costs AED 1,200 to 4,500 at Dubai private clinics depending on the material, and a root canal, if the nerve is involved, AED 1,000 to 6,000 on top. Small chips repaired with bonding cost less. Ask for a quote after the X-ray." },
    ],
  },
  {
    slug: 'swelling', label: 'Swollen face or gum', services: ['emergency-dentist'], urgency: 'emergency',
    title: "Swollen Face or Gum From a Tooth: What to Do in Dubai", h1: "Swollen face or gum from a tooth: what to do today in Dubai",
    detail: [
      "Swelling from a tooth usually means an abscess: an infection at the root of a tooth or in the gum. The infection needs draining and its cause treating, usually with a root canal or by removing the tooth. Antibiotics alone do not fix it.",
      "Hospital emergency departments in Dubai, such as those at Rashid Hospital and Dubai Hospital, deal with swelling that threatens the airway or the eye. If the swelling is limited to the gum or cheek and you otherwise feel well, a dental clinic the same day is the right place.",
    ],
    advice: 'Swelling from a tooth is a sign of infection and should be seen the same day. Swelling that spreads towards the eye or neck, or affects breathing or swallowing, needs a hospital emergency department.',
    steps: [
      'Call a dental clinic straight away and describe the swelling; many keep same-day slots.',
      'Do not apply heat to the face; a cold compress outside the cheek can ease discomfort.',
      'Note when the swelling started and whether you have a fever.',
      'Go to a hospital emergency department or call 998 if swelling spreads to your eye or neck, or affects breathing or swallowing.',
    ],
    whatToSay: 'Where the swelling is, when it started, whether it is getting bigger, and whether you have a fever.',
    faqs: [
      { q: 'Should I take antibiotics for a dental abscess?', a: 'Antibiotics may help control spreading infection, but the source still needs treatment by a dentist. Do not use leftover antibiotics without advice.' },
      { q: "Should I go to a hospital or a dentist for a swollen face?", a: "A dentist, the same day, if the swelling is in the gum or cheek and you feel otherwise well. A hospital emergency department, or 998, if it is spreading towards your eye or down your neck, you have a high fever, or you find it hard to swallow, breathe or open your mouth." },
      { q: "Can I wait until after the weekend?", a: "Not with facial swelling. Dental infections can spread quickly. Many Dubai clinics open on Fridays and Saturdays, so call one the same day." },
    ],
  },
  {
    slug: 'checkup-and-cleaning', label: 'Check-up and cleaning', services: ['teeth-cleaning'], urgency: 'routine',
    title: "Dental Check-up in Dubai: What Happens at Your Visit", h1: "Your dental check-up in Dubai: what happens and how often",
    detail: [
      "A routine visit usually combines an examination by the dentist with a scale and polish by the dentist or a hygienist. X-rays are taken when needed, often every year or two for adults. Expect 30 to 60 minutes.",
      "A scale and polish typically costs AED 250 to 800 at Dubai private clinics, or AED 350 to 1,000 with a check-up and X-rays; the teeth cleaning guide has the full price table. Many employer plans with a dental benefit cover one or two check-ups a year; the basic mandatory plans usually do not.",
    ],
    advice: 'Most adults benefit from a check-up and professional cleaning every six months; it is the visit that catches problems while they are small.',
    steps: [
      'Check whether your insurance plan includes a dental benefit for check-ups.',
      'Book a time you can keep every six months; many clinics send reminders.',
      'Bring a list of any medicines you take.',
      'Mention any sensitivity, bleeding or pain so the dentist can look closely.',
    ],
    whatToSay: 'When you last had a check-up, any sensitivity or bleeding gums, and whether you need X-rays.',
    faqs: [
      { q: 'Is a check-up covered by insurance?', a: 'Plans that include dental often cover one or two check-ups and cleanings a year. Basic mandatory plans usually do not.' },
      { q: "Do I need X-rays at every check-up?", a: "No. Adults usually have small bitewing X-rays every one to two years, more often if you get a lot of decay. The dentist decides based on your mouth, and should tell you before taking any." },
      { q: "How often should I have a dental check-up?", a: "Most adults are seen every six months to a year. Your dentist may suggest more often if you have gum disease or many fillings, or less often if your mouth is very healthy." },
    ],
  },
  {
    slug: 'bleeding-gums', label: 'Bleeding gums', services: ['gum-treatment', 'teeth-cleaning'], urgency: 'routine',
    title: "Bleeding Gums Treatment in Dubai: Causes and What to Do", h1: "Bleeding gums: causes, treatment and where to go in Dubai",
    detail: [
      "Gums usually bleed because plaque along the gum line has made them inflamed, a stage called gingivitis. A professional cleaning and better brushing and flossing at home usually settle it within a few weeks.",
      "If the gum has pulled away from the teeth and pockets have formed, that is periodontitis. It needs deep cleaning below the gum line, sometimes by a periodontist (gum specialist), and regular maintenance afterwards. Bleeding can also be linked to pregnancy, some medicines and, rarely, blood conditions, so mention your health history.",
    ],
    advice: 'Gums that bleed when you brush are usually an early sign of gum disease, which a professional cleaning and better daily care can often reverse.',
    steps: [
      'Keep brushing gently twice a day with a soft brush; stopping makes gum inflammation worse.',
      'Clean between your teeth daily with floss or interdental brushes.',
      'Book a check-up and professional cleaning.',
      'See a dentist sooner if your gums are swollen, painful or your teeth feel loose.',
    ],
    whatToSay: 'How long the bleeding has happened, whether your gums are sore or receding, and whether you smoke.',
    faqs: [
      { q: 'Is bleeding gums serious?', a: 'Early gum disease is very common and treatable. Left alone, it can progress and loosen teeth, so it is worth a check-up.' },
      { q: "Who treats bleeding gums in Dubai?", a: "Start with a general dentist or hygienist for an examination and cleaning. If you have deep pockets or bone loss, they may refer you to a periodontist, a gum specialist." },
      { q: "How much does gum treatment cost in Dubai?", a: "A scale and polish typically costs AED 250 to 800. Deep cleaning for gum disease is usually charged at AED 200 to 750 per quarter of the mouth; ask for a written plan after the gum assessment." },
    ],
  },
  {
    slug: 'missing-tooth', label: 'Missing tooth', services: ['dental-implants', 'dental-bridges', 'dentures', 'dental-crowns'], urgency: 'routine',
    title: "Missing Tooth in Dubai: Implant, Bridge or Denture?", h1: "Missing tooth in Dubai: implant, bridge or denture?",
    detail: [
      "There are three main ways to replace a tooth. An implant is a post placed in the jawbone with a crown on top; it takes several months and does not involve the neighbouring teeth. A bridge fixes a false tooth to the teeth either side. A removable partial denture is the quickest and cheapest.",
      "In Dubai a single implant with its crown typically costs AED 5,000 to 12,000, with bone grafting and scans often extra. Each unit of a bridge typically costs AED 1,200 to 4,000. Insurance rarely covers implants in full, so if your plan has a dental benefit, ask the clinic to request pre-approval.",
    ],
    advice: 'Replacing a missing tooth stops neighbouring teeth drifting into the gap; implants, bridges and dentures are the main options.',
    steps: [
      'Book a consultation; the dentist will examine the gap and usually take X-rays or a 3D scan.',
      'Ask about all options: implant, bridge and denture, with costs for each.',
      'Check whether your insurance covers any part of the replacement.',
      'Ask how long each option takes, from first visit to final tooth.',
    ],
    whatToSay: 'Which tooth is missing, how long ago it was lost, and whether you have had implants or bridges before.',
    faqs: [
      { q: 'Implant or bridge?', a: 'An implant does not involve the neighbouring teeth but takes months and costs more. A bridge is quicker but needs the teeth either side to be reshaped. A dentist will advise after a scan.' },
      { q: "How much does a dental implant cost in Dubai?", a: "Typically AED 5,000 to 12,000 per tooth at private clinics, including the abutment and crown. Bone grafting, sinus lifts and CBCT scans are usually extra." },
      { q: "Does it matter if I leave the gap?", a: "Often, yes. Over time the teeth next to the gap can tilt and the opposite tooth can drop, which changes your bite and can make replacement harder later. Ask a dentist what is likely in your case." },
    ],
  },
  {
    slug: 'crooked-teeth', label: 'Crooked or gappy teeth', services: ['invisalign', 'braces'], urgency: 'routine',
    title: "Crooked or Gappy Teeth in Dubai: Your Treatment Options", h1: "Crooked or gappy teeth in Dubai: your treatment options",
    detail: [
      "Fixed braces and clear aligners such as Invisalign both move teeth. Braces suit complex bites and do not depend on you remembering to wear them. Aligners are removable and harder to see, but only work if worn about 22 hours a day.",
      "In Dubai a full course of braces typically costs AED 6,000 to 35,000 depending on the type, and clear aligners AED 6,000 to 25,000. Retainers afterwards are essential and sometimes charged separately. Orthodontic cover for adults is uncommon on Dubai insurance plans.",
    ],
    advice: 'Crowding, gaps and bite problems are treated with braces or clear aligners, after an orthodontic assessment with X-rays and a scan.',
    steps: [
      'Book an orthodontic assessment with X-rays and a scan.',
      'Ask whether braces or clear aligners suit your bite, and why.',
      'Get the total cost in writing, including retainers.',
      'Ask who will plan and monitor your treatment.',
    ],
    whatToSay: 'What bothers you about your teeth, whether you had braces before, and whether you prefer a removable option.',
    faqs: [
      { q: 'Am I too old for braces?', a: 'No. Adults of any age can straighten their teeth if their gums are healthy.' },
      { q: "How much do braces cost in Dubai?", a: "Typically AED 6,000 to 35,000 for a full course, with metal braces at the lower end and lingual braces at the upper end. Clear aligners usually cost AED 6,000 to 25,000. Ask whether retainers are included." },
      { q: "Should I see an orthodontist or a general dentist?", a: "For anything beyond minor straightening, an orthodontist, a specialist in moving teeth, is the safer choice. Ask who will plan and check your treatment." },
    ],
  },
  {
    slug: 'stained-teeth', label: 'Stained or yellow teeth', services: ['teeth-whitening', 'teeth-cleaning', 'veneers'], urgency: 'routine',
    title: "Yellow or Stained Teeth: Causes and What Fixes Them", h1: "Yellow or stained teeth: causes and what fixes them",
    detail: [
      "Coffee, tea, smoking and some foods leave stain on the surface of the teeth, which a scale and polish often removes. Yellowing from within the tooth, which comes with age, responds to whitening. Grey or patchy staining from an old injury, a root canal or certain antibiotics may not, and then bonding or veneers are the options.",
      "In Dubai a professional whitening course typically costs AED 700 to 4,000, with take-home trays at the lower end and in-clinic sessions at the higher end. Insurance treats whitening as cosmetic and does not cover it.",
    ],
    advice: 'Surface stains often lift with a professional cleaning; deeper yellowing responds to whitening, and stains that do not may need veneers.',
    steps: [
      'Start with a check-up and professional cleaning; surface stain often lifts.',
      'Ask whether whitening will work for your type of staining.',
      'Check how crowns, veneers or fillings on your front teeth will match afterwards.',
      "Avoid buying strong whitening products online without a dentist's advice.",
    ],
    whatToSay: 'Whether the stains are new or long-standing, and whether you have crowns or fillings on your front teeth.',
    faqs: [
      { q: 'Will whitening work on my crowns?', a: 'No. Crowns, veneers and fillings stay the same colour, so plan around them.' },
      { q: "How much is teeth whitening in Dubai?", a: "Typically AED 700 to 4,000 per course at private clinics. Take-home tray kits sit at the lower end; in-clinic sessions combined with trays cost more." },
      { q: "Is teeth whitening safe?", a: "Whitening supervised by a dentist is generally safe; temporary sensitivity is common. Products bought online may not be labelled reliably, so get advice before using them." },
    ],
  },
  {
    slug: 'smile-makeover', label: 'Smile makeover', services: ['veneers', 'hollywood-smile', 'teeth-whitening'], urgency: 'routine',
    title: "Planning a Smile Makeover in Dubai: Where to Start", h1: "Planning a smile makeover in Dubai: where to start",
    detail: [
      "A smile makeover is a plan, not a single treatment. It might combine whitening, bonding, aligners to straighten teeth first, gum reshaping, and veneers or crowns. The \"Hollywood smile\" people search for in Dubai usually means veneers or crowns on most of the teeth that show.",
      "Costs range widely. Veneers typically cost AED 800 to 5,000 per tooth, and a full Hollywood smile AED 12,000 to 100,000, depending on the number of teeth and the material. Veneers remove enamel, which cannot be put back, so take your time and compare plans.",
    ],
    advice: 'A smile makeover is planned around a consultation, photos and a mock-up; good clinics suggest the least invasive option that meets your goal.',
    steps: [
      'Collect photos of smiles you like and note what you want to change.',
      'Book a consultation that includes photos and, ideally, a digital design or mock-up.',
      'Ask for the least invasive option that meets your goal.',
      'Get an itemised quote listing each tooth and the material.',
    ],
    whatToSay: 'What you would like to change, any photos of smiles you like, and your budget range.',
    faqs: [
      { q: 'Do I need veneers on every tooth?', a: 'Usually not. Many people only need the teeth that show when they smile treated, and some need only whitening and bonding.' },
      { q: "Is a smile makeover the same as a Hollywood smile?", a: "Not quite. A Hollywood smile usually means veneers or crowns on most visible teeth, from about AED 12,000 in composite to AED 100,000 in porcelain. A smile makeover can be much smaller, such as whitening plus bonding on two teeth. The Hollywood smile guide for Dubai lists prices by material." },
      { q: "Is it cheaper to have veneers done abroad?", a: "The upfront price is sometimes lower. Before deciding, check who handles aftercare, what happens if a veneer chips or comes off, and how many times you would need to fly back." },
    ],
  },
  {
    slug: 'wisdom-tooth-pain', label: 'Wisdom tooth pain', services: ['wisdom-tooth-removal', 'tooth-extraction', 'emergency-dentist'], urgency: 'soon',
    title: "Wisdom Tooth Pain in Dubai: What to Do and When to Remove", h1: "Wisdom tooth pain in Dubai: what to do and when it needs removing",
    detail: [
      "Wisdom teeth usually come through between the late teens and mid-twenties. When there is not enough room, the gum over a partly erupted tooth traps food and becomes infected, a condition called pericoronitis. It is the most common cause of wisdom tooth pain.",
      "A dentist will clean the area and may take an X-ray, often a panoramic one, to see where the tooth sits and how close it is to the nerve. In Dubai, removing a wisdom tooth typically costs AED 500 to 4,500 per tooth, with surgical removal of impacted teeth at the upper end and sedation extra.",
    ],
    advice: 'Pain and swelling around a back tooth that is coming through is often an infected wisdom tooth; it usually settles with cleaning and treatment, and some teeth need removing.',
    steps: [
      'Rinse with warm salt water after meals and keep the area clean.',
      'Take an over-the-counter painkiller as directed if needed.',
      'Book a dentist within a few days, or sooner if it is hard to open your mouth or you have a fever.',
      'Ask whether the tooth needs removing or can be monitored.',
    ],
    whatToSay: 'Which side hurts, whether it is hard to open your mouth, and whether this has happened before.',
    faqs: [
      { q: 'Do all painful wisdom teeth need removing?', a: 'No. A first flare-up is often treated by cleaning around the tooth. Repeated infections or damage to the next tooth are the usual reasons to remove it.' },
      { q: "How much does wisdom tooth removal cost in Dubai?", a: "Typically AED 500 to 4,500 per tooth at private clinics. A simple extraction sits at the lower end and surgical removal of an impacted tooth at the upper end. Sedation is extra." },
      { q: "Who removes wisdom teeth in Dubai?", a: "General dentists remove many wisdom teeth. Deeply impacted teeth close to the nerve are usually referred to an oral surgeon." },
    ],
  },
  {
    slug: 'childs-first-visit', label: 'Child\'s first visit', services: ['pediatric-dentistry', 'dental-sealants'], urgency: 'routine',
    title: "Child's First Dental Visit in Dubai: When and What to Expect", h1: "Your child's first dental visit in Dubai: when to go and what happens",
    detail: [
      "A first visit is usually short. The dentist counts the teeth, checks the gums and bite, looks for early decay and talks to you about brushing, fluoride toothpaste, diet and habits such as thumb-sucking. Very young children often sit on a parent's lap.",
      "In Dubai a children's check-up typically costs AED 200 to 500 at a private clinic. Fluoride varnish and fissure sealants, which help protect the back teeth, are priced separately. Check whether your family plan includes dental cover for children.",
    ],
    advice: 'Children should see a dentist when their first tooth appears or by their first birthday; early visits are short and mostly about getting comfortable.',
    steps: [
      'Book a short morning visit when your child is rested.',
      'Talk about the visit positively and avoid words like hurt or needle.',
      'Bring any questions about teething, brushing, diet or thumb-sucking.',
      'Ask about fluoride varnish and when fissure sealants might help.',
    ],
    whatToSay: 'Your child\'s age, whether they have any pain or visible marks on their teeth, and whether they are nervous.',
    faqs: [
      { q: 'Should I see a pediatric dentist or a family dentist?', a: 'Either is fine for routine visits. A pediatric specialist helps with very young, anxious or medically complex children.' },
      { q: "How much is a children's dental check-up in Dubai?", a: "Typically AED 200 to 500 at private clinics. Fillings, sealants and sedation are priced separately." },
      { q: "When should my child first see a dentist?", a: "When the first tooth appears, or by the first birthday. Early visits are short and help your child get used to the dentist before any treatment is needed." },
    ],
  },
  {
    slug: 'dental-anxiety', label: 'Nervous about the dentist', services: ['sedation-dentistry', 'teeth-cleaning', 'pediatric-dentistry'], urgency: 'routine',
    title: "Nervous of the Dentist? Anxiety-Friendly Care in Dubai", h1: "Nervous about the dentist? How to get care in Dubai",
    detail: [
      "Dental anxiety is common, and dentists deal with it every day. Telling the clinic is the most useful thing you can do, because it changes how they book and run your appointment.",
      "Options range from simple things, such as a longer slot, a first visit with no treatment, music or a stop signal, to inhalation sedation (\"laughing gas\") or IV sedation for longer or more difficult procedures. Sedation must be given by trained, licensed staff; ask who gives it, how you will be monitored and what it costs.",
    ],
    advice: 'If you are anxious, tell the clinic when you book; many dentists offer longer appointments, breaks and, for some treatments, sedation.',
    steps: [
      'Tell the clinic you are nervous when you book.',
      'Ask for a first visit that is only a talk and a look, with no treatment.',
      'Agree a stop signal, such as raising a hand, before treatment starts.',
      'Ask whether longer appointments or sedation are options for the treatment you need.',
    ],
    whatToSay: 'What makes you anxious, whether you would like a first visit without treatment, and whether you want to discuss sedation.',
    faqs: [
      { q: 'Can I have sedation for dental treatment in Dubai?', a: 'Some clinics offer sedation for anxious patients or longer procedures. It must be provided by trained, licensed staff; ask the clinic how they do it.' },
      { q: "How much does dental sedation cost in Dubai?", a: "It is charged on top of the treatment: roughly AED 300 to 800 for laughing gas, AED 300 to 1,000 for a sedative tablet and AED 1,000 to 3,000 for IV sedation. Insurers rarely pay for sedation used only for anxiety, so ask for the fee in writing." },
      { q: "What if I have avoided the dentist for years?", a: "Say so when you book. A first visit is usually an examination and X-rays, with a plan for what needs doing first. Dentists see people after long gaps all the time, and the plan can be split into short visits." },
      { q: "Can I be put to sleep for dental treatment in Dubai?", a: "Some clinics offer IV sedation, which makes you very relaxed and drowsy, and some hospitals offer general anaesthesia for complex cases or children. Both need an assessment first. Ask the clinic what they provide and who gives it." },
    ],
  },
];

export const visitReasonBySlug = (slug: string) => visitReasons.find((r) => r.slug === slug);
export const reasonsForService = (service: string) => visitReasons.filter((r) => r.services.includes(service));

// ---------------------------------------------------------------- Dubai hub
// Hand-written copy for /dubai/. Live figures (clinic totals, area counts) are
// added by the page from the listings.

/** Areas with the most listed dental clinics; reason pages link to these. */
export const DUBAI_BIGGEST_AREAS = ['jumeirah', 'deira', 'umm-suqeim', 'al-barsha', 'jlt', 'healthcare-city'] as const;

export const dubaiHub = {
  intro: [
    'Most dentists in Dubai work in private clinics, so you can book directly without a referral. Clinics are licensed by the Dubai Health Authority (DHA), except those inside Dubai Healthcare City, which have their own regulator. Each clinic sets its own prices, so the same treatment can cost very different amounts a few kilometres apart.',
    'Clinics cluster where people live and work. Jumeirah, Umm Suqeim and Al Safa have villa clinics with parking at the door. Deira, Bur Dubai and Karama have long-established practices where many languages are spoken. Dubai Marina, JLT and Business Bay have tower clinics with early and late slots, and Healthcare City has a high share of specialists. For treatment that needs several visits, choose a clinic near where you will be for all of them, not just the first.',
    'The UAE weekend is Saturday and Sunday, and Friday is a shorter working day for many offices. Plenty of clinics open on Friday and Saturday, and some stay open until 10 pm or later. Each area page shows how many clinics there list Friday, late-night and 24-hour hours.',
  ],
  licenceSteps: [
    'Ask the clinic for the full name of the dentist who will treat you, not just the clinic name.',
    'For clinics outside Dubai Healthcare City, search that name in the DHA\'s professional search (the Sheryan system on the DHA website). It shows the licence category, such as general dentist or specialist orthodontist, and whether the licence is active.',
    'For clinics inside Dubai Healthcare City, use the Dubai Healthcare City Authority\'s register of licensed professionals instead.',
    'Match the title to the treatment. Orthodontists, endodontists, periodontists, prosthodontists, oral surgeons and paediatric dentists have specialist training in that area; a general dentist may also be qualified to do the work, so ask about their experience with it.',
  ],
  faqs: [
    { q: 'How much does a dentist cost in Dubai?', a: 'At private clinics a scale and polish typically costs AED 250 to 800, or AED 350 to 1,000 with a check-up and X-rays, and an emergency consultation with an X-ray AED 200 to 800. Larger treatment is priced separately, for example AED 1,000 to 6,000 for a root canal or AED 5,000 to 12,000 for an implant with its crown. These are typical ranges, not quotes.' },
    { q: 'Are dental clinics in Dubai open on Friday?', a: 'Many are. The UAE weekend is Saturday and Sunday, and plenty of clinics open on Friday and Saturday too. Each area page shows how many clinics in that area list Friday and Saturday hours. Confirm with the clinic before you go, because hours change.' },
    { q: 'Is there a 24-hour dentist in Dubai?', a: 'A few clinics list 24-hour opening, and area pages show them where listed. For severe swelling, a facial injury or trouble breathing or swallowing, go to a hospital emergency department or call 998; they are open around the clock.' },
    { q: 'How do I check if a dentist in Dubai is licensed?', a: 'Search the dentist\'s name in the DHA professional search on the DHA website. If the clinic is inside Dubai Healthcare City, check the Dubai Healthcare City Authority\'s register instead.' },
    { q: 'Which Dubai clinics accept my insurance?', a: 'Each clinic works with its own list of insurers and networks. Use the insurance filter when you search, or start from the insurance pages, which list the clinics that have confirmed each plan. Then ask the clinic to check your dental benefit before treatment.' },
    { q: 'Can I see a dentist in Dubai without insurance?', a: 'Yes. Almost all private clinics accept patients who pay for themselves. Ask for the price in writing before treatment starts.' },
    { q: 'Which area of Dubai is best for a dentist?', a: 'The one you can get to easily for every visit. Clinics in every area set their own prices, so compare two written quotes. Healthcare City has many specialists, and Jumeirah and Umm Suqeim have villa clinics with parking. Compare the dentist\'s licence and a written quote rather than the postcode.' },
  ],
};
