import type { BlogRewrite } from './types';

// Rewrites of nine older recovery, symptom and cost posts. Prices follow the
// treatment guides in src/content/services.ts and servicesExtra.ts.

const NHS_WISDOM = { title: 'NHS: Wisdom tooth removal', url: 'https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/' };
const NHS_ROOT_CANAL = { title: 'NHS: Root canal treatment', url: 'https://www.nhs.uk/tests-and-treatments/root-canal-treatment/' };
const NHS_ABSCESS = { title: 'NHS: Dental abscess', url: 'https://www.nhs.uk/conditions/dental-abscess/' };
const MH_ROOT_CANALS = { title: 'American Dental Association (MouthHealthy): Root canals', url: 'https://www.mouthhealthy.org/all-topics-a-z/root-canals' };
const MAYO_DRY_SOCKET = { title: 'Mayo Clinic: Dry socket', url: 'https://www.mayoclinic.org/diseases-conditions/dry-socket/symptoms-causes/syc-20354376' };

export const postsB: BlogRewrite[] = [
  // 1. Wisdom tooth recovery
  {
    slug: 'recovery-time-wisdom-tooth-extraction',
    title: 'Wisdom tooth extraction recovery time: a day-by-day guide',
    metaTitle: 'Wisdom Tooth Extraction Recovery Time: Day by Day',
    metaDescription:
      'How long wisdom tooth removal takes to heal, what each day feels like, time off work, what to eat, dry socket signs and when to call your dentist.',
    excerpt:
      'Most people feel close to normal within a week of wisdom tooth removal, but the socket keeps healing for weeks. Here is what each stage feels like and which signs need a call to the clinic.',
    dateModified: '2026-12-06',
    html: `<p>Most people feel close to normal 5 to 7 days after a wisdom tooth extraction. Swelling and soreness peak around day 2 or 3 and then ease, the gum closes over in roughly 2 to 3 weeks, and the bone underneath keeps filling in for a few months. A simple extraction of a tooth that is fully through the gum usually heals faster than surgical removal of an impacted tooth.</p>
<p>The timeline below is what a typical, uncomplicated recovery looks like. Your own dentist or oral surgeon knows how difficult your extraction was, so their instructions come first.</p>

<h2>Simple versus surgical removal: why recovery times differ</h2>
<p>A wisdom tooth that has come through straight can often be lifted out in one piece. There is no cut in the gum and often no stitches, and many people are back at work the next day.</p>
<p>An impacted tooth is different. The surgeon opens the gum, may remove a little bone and often cuts the tooth into sections. That extra handling is what causes the swelling, stiffness in the jaw and the longer recovery. Plan on 2 to 3 days off for surgical removal, more if both sides were done at once or you had sedation. Our <a href="/services/wisdom-tooth-removal/">wisdom tooth removal guide</a> explains how the dentist decides which approach you need.</p>

<h2>Recovery timeline, day by day</h2>
<h3>The first 24 hours</h3>
<p>The numbness wears off within a few hours. Some oozing of blood is normal and will tint your saliva pink for most of the day. Bite firmly on the gauze for 30 to 45 minutes and replace it if bleeding continues. A clot forms in the socket during this time, and protecting it is the main job for the first few days.</p>
<ul>
<li>Rest with your head raised on an extra pillow.</li>
<li>Use a cold pack on the cheek, 15 to 20 minutes on and then a break.</li>
<li>Do not rinse, spit forcefully, smoke, vape or use a straw.</li>
<li>Eat cool, soft food once the numbness has gone.</li>
</ul>

<h3>Days 2 and 3</h3>
<p>This is usually the worst stretch. The cheek may look puffy, the jaw can feel tight, and bruising sometimes appears on the face or neck. It looks alarming but is common after lower wisdom teeth. Take painkillers on the schedule your dentist gave you rather than waiting for pain to build. From the second day, gentle warm salt-water rinses after meals help keep the area clean: let the water fall out of your mouth rather than swishing hard.</p>

<h3>Days 4 to 7</h3>
<p>Swelling should be going down and you should need fewer painkillers each day. Jaw stiffness lasts longer for some people. You can widen your diet to soft pasta, rice, eggs, fish and well-cooked vegetables, still chewing on the other side.</p>
<p>If the pain does the opposite and gets sharply worse around day 3 or 4, think of dry socket. More on that below.</p>

<h3>Weeks 2 and 3</h3>
<p>Dissolving stitches usually loosen and fall out in 7 to 14 days. The socket will still be a visible hollow that can trap food; your clinic may give you a small syringe to rinse it once healing allows. Most people are eating normally by now, avoiding very hard or crunchy food on that side.</p>

<h3>The following months</h3>
<p>The bone gradually fills the space where the roots were. You will not feel this, but it is why the gum can look slightly dipped for a while.</p>

<h2>How many days off work do you need?</h2>
<table>
<thead><tr><th>Type of extraction</th><th>Typical time off</th><th>Back to the gym</th></tr></thead>
<tbody>
<tr><td>Simple extraction, local anaesthetic</td><td>0 to 1 day</td><td>After 2 to 3 days</td></tr>
<tr><td>Surgical removal, one side</td><td>1 to 3 days</td><td>After about a week</td></tr>
<tr><td>Surgical removal, both sides or with sedation</td><td>2 to 4 days</td><td>After about a week</td></tr>
</tbody>
</table>
<p>These are typical figures, not rules. A desk job is easier to go back to than one involving heavy lifting or a lot of talking. If you need a sick note for your employer, ask the clinic on the day of the extraction.</p>

<h2>What to eat after wisdom tooth removal</h2>
<p>For the first two days choose food that needs no chewing: yoghurt, laban, soup that has cooled down, smooth hummus, mashed potato, porridge and scrambled eggs. Avoid very hot drinks while you are numb, since you can scald yourself without feeling it. Skip spicy food, seeds, nuts and anything crunchy until the socket has closed, because small pieces lodge in the hole. Drink plenty of water, particularly in the hot months, but not through a straw.</p>

<h2>What slows healing</h2>
<ul>
<li><strong>Smoking, shisha and vaping.</strong> The suction and the chemicals both disturb the clot. Stopping for at least 72 hours helps; longer is better.</li>
<li><strong>A difficult extraction.</strong> Deeply impacted teeth, curved roots and longer surgery all mean more swelling.</li>
<li><strong>Poor cleaning.</strong> Food left in the socket can lead to infection. Keep brushing the rest of your mouth from the first night, carefully.</li>
<li><strong>Health conditions.</strong> Diabetes that is not well controlled and some medicines can slow healing. Tell the dentist about every medicine you take before the extraction.</li>
</ul>

<h2>When to call your dentist, and when it is urgent</h2>
<p>Call the clinic that did the extraction if you notice any of these:</p>
<ul>
<li>Pain that gets worse after day 3 instead of better, often spreading to the ear</li>
<li>Bleeding that soaks gauze after an hour of firm pressure</li>
<li>Swelling that keeps increasing after day 3</li>
<li>A bad taste, pus or a foul smell from the socket</li>
<li>Fever or feeling generally unwell</li>
<li>Numbness of the lip, chin or tongue that has not worn off by the next day</li>
</ul>
<p>Go to a hospital emergency department or call 998 if swelling spreads towards your eye or down your neck, or if you have any difficulty swallowing or breathing. Those signs can mean a spreading infection and need hospital care the same day.</p>
<p>If your own clinic is closed, an <a href="/dubai/services/emergency-dentist/">emergency dentist in Dubai</a> can check the socket. You can also <a href="/find-clinics/">search for clinics near you</a> and send a request; the clinic will contact you to confirm a time.</p>`,
    faqs: [
      { q: 'How long does it take to recover from wisdom tooth extraction?', a: 'Most people feel close to normal within 5 to 7 days. Swelling peaks on day 2 or 3, the gum closes over in about 2 to 3 weeks, and the bone keeps healing for a few months. Surgical removal of impacted teeth takes longer than a simple extraction.' },
      { q: 'Can I go to work the day after wisdom tooth removal?', a: 'After a simple extraction many people can. After surgical removal, 1 to 3 days off is typical, and more if both sides were done or you had sedation.' },
      { q: 'When can I eat normally after wisdom tooth removal?', a: 'Soft food for the first few days, then a gradual return. Most people eat normally within one to two weeks, avoiding hard, crunchy or seedy food near the socket until it has closed.' },
      { q: 'When is the risk of dry socket over?', a: 'Dry socket usually shows up 2 to 4 days after the extraction. The risk falls once the first week has passed and the socket has started to close, but keep avoiding smoking and straws until your dentist says otherwise.' },
      { q: 'Is it normal for swelling to get worse on day 2?', a: 'Yes. Swelling usually peaks around 48 to 72 hours and then goes down. Swelling that keeps growing after day 3, or spreads towards the eye or neck, needs to be checked urgently.' },
    ],
    sources: [NHS_WISDOM, MAYO_DRY_SOCKET],
    relatedGuides: ['wisdom-tooth-removal', 'tooth-extraction', 'emergency-dentist'],
  },

  // 2. Dry socket
  {
    slug: 'dry-socket-tooth-extraction',
    title: 'Dry socket after tooth extraction: symptoms, treatment and prevention',
    metaTitle: 'Dry Socket After Tooth Extraction: Signs and Treatment',
    metaDescription:
      'How to tell dry socket from normal healing, why it happens, how a dentist treats it, what helps at home and how to lower your risk after an extraction.',
    excerpt:
      'Dry socket is pain that gets worse, not better, a few days after an extraction. It is treatable in a short visit. Here is how to recognise it and what the dentist does.',
    dateModified: '2026-12-06',
    html: `<p>Dry socket is a painful complication where the blood clot in an extraction socket breaks down or comes out too early, leaving the bone exposed. The tell-tale sign is timing: pain that was settling suddenly gets worse 2 to 4 days after the tooth came out, often throbbing up to the ear. It is not dangerous in itself, and a dentist can usually ease the pain within a short visit by cleaning the socket and placing a medicated dressing.</p>

<h2>Is it dry socket or normal healing?</h2>
<p>Some pain after an extraction is expected. What matters is the direction it is going.</p>
<table>
<thead><tr><th></th><th>Normal healing</th><th>Possible dry socket</th></tr></thead>
<tbody>
<tr><td>Pain pattern</td><td>Worst in the first 1 to 2 days, then steadily easing</td><td>Eases at first, then gets much worse around day 2 to 4</td></tr>
<tr><td>Where it hurts</td><td>Around the socket</td><td>Deep in the socket, spreading to the ear, temple or neck on that side</td></tr>
<tr><td>What you can see</td><td>A dark red clot filling the hole</td><td>An empty-looking socket, sometimes with whitish bone visible</td></tr>
<tr><td>Taste and smell</td><td>Usually normal</td><td>Often a bad taste or bad breath</td></tr>
<tr><td>Painkillers</td><td>Control the pain</td><td>Barely touch it</td></tr>
</tbody>
</table>
<p>Fever, swelling that keeps growing and pus are more typical of an infection than of dry socket. Both need a dentist, but swelling is the more urgent of the two (see below).</p>

<h2>Why dry socket happens</h2>
<p>After an extraction, a blood clot fills the socket. It protects the bone and nerve endings and is the base on which new tissue grows. If the clot dissolves early or gets dislodged, the bone is left open to air, food and saliva.</p>
<p>It is more likely after:</p>
<ul>
<li>removal of lower wisdom teeth, especially surgical removal</li>
<li>smoking, vaping or shisha in the first days, from both the suction and the chemicals</li>
<li>sucking through a straw, spitting hard or rinsing vigorously too early</li>
<li>a previous dry socket</li>
<li>poor cleaning of the mouth around the extraction</li>
<li>the combined contraceptive pill, according to some studies; tell your dentist if you take it</li>
</ul>
<p>Plenty of people get dry socket without any of these, so it is not a sign that you did something wrong.</p>

<h2>How a dentist treats dry socket</h2>
<p>Call the clinic that did the extraction first. They know what was done and will usually want to see you within a day. The visit is short:</p>
<ol>
<li>The dentist checks the socket and may take an X-ray to rule out a retained root fragment or infection.</li>
<li>The socket is gently rinsed to wash out food and debris, often under local anaesthetic.</li>
<li>A medicated dressing is placed in the socket. Many people feel relief within an hour or so.</li>
<li>You may be asked to come back every day or two for the dressing to be changed until the pain settles. Some dressings dissolve on their own.</li>
</ol>
<p>Antibiotics are not usually needed for dry socket alone, because it is a healing problem rather than an infection. Your dentist will prescribe them if there are signs of infection.</p>
<p>With treatment, the pain usually settles over a few days, and the socket goes on to heal over the next week or two.</p>

<h2>What it costs in Dubai</h2>
<p>Many clinics review complications from their own extractions, sometimes at no charge; ask when you call. If you go to a different clinic, expect to pay for an emergency visit. At private clinics in Dubai, an emergency consultation with an X-ray typically costs around AED 200 to 800, with treatment such as a dressing charged on top. These are indicative ranges, not quotes. Our <a href="/services/emergency-dentist/">emergency dentist guide</a> lists the usual fees.</p>

<h2>What you can do at home while you wait</h2>
<ul>
<li>Take the painkillers your dentist advised, at the stated dose and times.</li>
<li>Rinse gently with warm salt water after meals, letting it fall out of your mouth.</li>
<li>Chew on the other side and stick to soft food.</li>
<li>Do not poke the socket with fingers, toothpicks or your tongue.</li>
<li>Do not smoke or vape.</li>
</ul>
<p>Clove oil and similar home remedies are sometimes suggested online. Do not pack anything into the socket yourself; leave that to the dentist.</p>

<h2>How to lower your risk of dry socket</h2>
<p>Before the extraction, tell your dentist if you smoke, take the contraceptive pill or have had dry socket before. If you smoke, stopping a day or two before helps, and the longer you stay off afterwards the better.</p>
<p>For the first 72 hours after:</p>
<ul>
<li>no smoking, vaping or shisha</li>
<li>no straws, and no forceful spitting or rinsing</li>
<li>avoid hot drinks and alcohol</li>
<li>start gentle salt-water rinses from the second day</li>
<li>keep brushing your other teeth, carefully around the socket</li>
</ul>
<p>The <a href="/services/tooth-extraction/">tooth extraction guide</a> and <a href="/services/wisdom-tooth-removal/">wisdom tooth guide</a> have the full aftercare steps.</p>

<h2>When to get urgent help</h2>
<p>Dry socket hurts but does not threaten your health. These signs are different and need same-day care: swelling that spreads across the face, towards the eye or down the neck; difficulty swallowing or breathing; a high temperature with feeling very unwell; or bleeding you cannot stop with firm pressure. For swelling with any difficulty breathing or swallowing, go to a hospital emergency department or call 998.</p>
<p>If your own clinic is closed, you can find an <a href="/dubai/services/emergency-dentist/">emergency dentist in Dubai</a> and send a request; the clinic will contact you to confirm a time.</p>`,
    faqs: [
      { q: 'How soon after an extraction does dry socket start?', a: 'Usually 2 to 4 days after the tooth is removed. It is less likely once the first week has passed.' },
      { q: 'How long does dry socket last?', a: 'Without treatment the pain can go on for a week or more. With a medicated dressing most people feel much better within a day or two, and the socket heals over the following one to two weeks.' },
      { q: 'Can dry socket heal on its own?', a: 'It eventually heals, but slowly and painfully. A dentist can clean the socket and place a dressing that eases the pain, so it is worth being seen.' },
      { q: 'Does dry socket smell?', a: 'It often causes bad breath or an unpleasant taste. Pus, fever or spreading swelling point more towards infection and need a dentist promptly.' },
      { q: 'Can I smoke after a tooth extraction?', a: 'Avoid smoking, vaping and shisha for at least 72 hours, and longer if you can. Smoking is one of the main factors linked to dry socket.' },
    ],
    sources: [MAYO_DRY_SOCKET, NHS_WISDOM],
    relatedGuides: ['tooth-extraction', 'wisdom-tooth-removal', 'emergency-dentist'],
  },

  // 3. Teething and fever
  {
    slug: 'truth-teething-fever',
    title: 'Does teething cause a fever? What parents should know',
    metaTitle: 'Does Teething Cause a Fever? When to See a Doctor',
    metaDescription:
      'Teething can make a baby a little warm, but not a true fever. What temperature counts as fever, real teething signs, safe relief and when to see a doctor.',
    excerpt:
      'Teething may make a baby slightly warm, but a temperature of 38°C or more is a fever with another cause. Here is how to tell the difference and when to get help.',
    dateModified: '2026-12-06',
    html: `<p>Teething does not cause a true fever. A teething baby may feel a little warm, but a temperature of 38°C or higher is a fever, and it is more likely to come from an infection such as a cold, an ear infection or a tummy bug that happens to arrive at the same time as a tooth. If your baby has a fever, treat it as a fever and look for the cause, rather than putting it down to teething.</p>
<p>This matters because babies spend a long time teething, roughly from 6 months until 2 or 3 years old. If every high temperature in that window is blamed on teeth, a genuine illness can be missed.</p>

<h2>What temperature counts as a fever in a baby?</h2>
<p>For babies and young children, a fever is a temperature of 38°C or above. Use a digital thermometer; under the arm is the usual method for babies under five. Forehead strips are not reliable enough to decide anything.</p>
<p>A reading just under 38°C, in a baby who is otherwise feeding, playing and sleeping in their usual way, is not something teething explains away or something to worry about on its own.</p>

<h2>What teething actually looks like</h2>
<p>The first tooth usually comes through at around 6 months, though anything from a few months to after the first birthday is normal. Common signs include:</p>
<ul>
<li>red, swollen gums where a tooth is coming through</li>
<li>a flushed cheek on one side</li>
<li>more dribbling than usual, sometimes with a rash on the chin</li>
<li>chewing and gnawing on fingers and toys</li>
<li>being more unsettled, and sleeping less well, for a few days</li>
</ul>
<p>Signs that point away from teething and towards illness include a temperature of 38°C or above, diarrhoea or vomiting, a runny nose with a cough, pulling at the ear with a fever, a rash on the body, and a baby who is unusually floppy or hard to settle. Research has not shown that teething causes any of these.</p>

<h2>Why so many parents believe in "teething fever"</h2>
<p>Babies lose the protection they got from their mother in the second half of the first year, which is also when teeth start to come through. They pick up their first colds and stomach bugs, often from nursery, older siblings or busy play areas. So a fever and a new tooth arrive together often enough that it looks like one causes the other. Grandparents and friends will often say so with real confidence. The timing is a coincidence, not a cause.</p>

<h2>When to see a doctor</h2>
<p>For a fever, your baby needs a doctor (a paediatrician or GP), not a dentist. Get urgent medical advice the same day if your baby:</p>
<ul>
<li>is under 3 months old with a temperature of 38°C or higher</li>
<li>is 3 to 6 months old with a temperature of 39°C or higher</li>
<li>has had a fever for 5 days or more</li>
<li>is feeding much less than usual, or has fewer wet nappies</li>
<li>seems unusually sleepy, irritable or floppy</li>
<li>is getting worse, or you are worried</li>
</ul>
<p>Call 998 or go straight to a hospital emergency department if your baby has a fit (seizure), is struggling to breathe, is very hard to wake, has a rash that does not fade when you press a glass against it, or has a stiff neck or a bulging soft spot on the head.</p>

<h2>Safe ways to ease teething discomfort</h2>
<ul>
<li>Let your baby chew on a teething ring that has been cooled in the fridge (not the freezer).</li>
<li>Gently rub the gum with a clean finger.</li>
<li>For babies on solids, offer cool, soft food or chilled fruit to chew, always while you are watching.</li>
<li>Wipe away dribble regularly to protect the skin on the chin.</li>
<li>If your baby seems in pain, sugar-free paracetamol or ibuprofen made for babies may help. Check the age and weight limits on the pack and ask a pharmacist or doctor if you are unsure.</li>
</ul>
<p>Some products are best avoided. Do not use amber or other teething necklaces and bracelets, which carry a risk of choking and strangulation. Avoid teething gels containing benzocaine for babies, and do not use adult mouth-ulcer gels, some of which contain salicylates, a relative of aspirin. Ask a pharmacist before buying any teething gel.</p>

<h2>Looking after the new teeth</h2>
<p>Once the first tooth appears, start brushing twice a day with a smear of fluoride toothpaste on a soft baby brush. Avoid putting your baby to bed with a bottle of milk or juice, which bathes the teeth in sugar overnight.</p>
<p>A first dental visit is advised when the first tooth comes through or by the first birthday. It is a short, gentle check, and a good chance to ask about teething, brushing and feeding. Our <a href="/services/pediatric-dentistry/">children's dentistry guide</a> explains what happens at that visit, and the <a href="/dubai/reasons/childs-first-visit/">first visit guide for Dubai</a> covers how to book. You can also browse <a href="/dubai/services/pediatric-dentistry/">paediatric dentists in Dubai</a>.</p>
<p>See a dentist sooner if a tooth looks dark or broken after a fall, you notice white or brown patches on the teeth, or a swelling appears on the gum.</p>`,
    faqs: [
      { q: 'Can teething cause a temperature of 39°C?', a: 'No. Teething has not been shown to cause a temperature of 38°C or above. A baby with 39°C has a fever from another cause, and babies aged 3 to 6 months with a temperature of 39°C or more should be seen by a doctor urgently.' },
      { q: 'Can teething cause diarrhoea?', a: 'There is no good evidence that it does. Extra dribble can loosen stools slightly for some babies, but diarrhoea, especially with fever or vomiting, is more likely to be a tummy bug. Watch for signs of dehydration.' },
      { q: 'How long does teething discomfort last for each tooth?', a: 'Usually a few days around the time the tooth breaks through the gum. Molars can be more uncomfortable than front teeth.' },
      { q: 'Should I give paracetamol for teething?', a: 'If your baby seems in pain, sugar-free baby paracetamol or ibuprofen can help, within the age and weight limits on the pack. Ask a pharmacist or doctor if your baby is very young or you are unsure of the dose.' },
      { q: 'When should my baby first see a dentist?', a: 'When the first tooth appears or by the first birthday, whichever comes first.' },
    ],
    sources: [
      { title: 'NHS: Baby teething symptoms', url: 'https://www.nhs.uk/baby/babys-development/teething/baby-teething-symptoms/' },
      { title: 'NHS: Fever in children', url: 'https://www.nhs.uk/conditions/fever-in-children/' },
      { title: 'American Academy of Pediatric Dentistry: Resources for parents', url: 'https://www.aapd.org/resources/parent/' },
    ],
    relatedGuides: ['pediatric-dentistry'],
  },

  // 4. Full mouth implants cost
  {
    slug: 'how-much-full-mouth-dental-implants',
    title: 'How much do full mouth dental implants cost in Dubai?',
    metaTitle: 'Full Mouth Dental Implants Cost in Dubai (AED)',
    metaDescription:
      'Indicative Dubai prices for full mouth dental implants: All-on-4 per arch and both arches, overdentures, what quotes include and what pushes the cost up.',
    excerpt:
      'Fixed full-arch implants such as All-on-4 typically cost AED 25,000 to 65,000 per arch in Dubai. Here is what drives the price, what a fair quote includes and the cheaper alternatives.',
    dateModified: '2026-12-06',
    html: `<p>At private clinics in Dubai, full mouth dental implants with a fixed bridge (All-on-4 or a similar full-arch approach) typically cost AED 25,000 to 65,000 per arch. Replacing both upper and lower teeth therefore comes to roughly AED 50,000 to 130,000. A removable implant-retained overdenture is cheaper, at around AED 15,000 to 35,000 per arch including the implants. These are indicative ranges, not quotes; your price depends on your bone, the number of implants and what the final teeth are made of.</p>

<h2>What "full mouth implants" usually means</h2>
<p>Very few people have an implant placed for every missing tooth. Replacing a full arch tooth by tooth would mean 12 to 14 implants and crowns per jaw, and at AED 5,000 to 12,000 per single implant that quickly runs far beyond the cost of a full-arch bridge. It also usually needs more bone grafting.</p>
<p>Instead, most full mouth treatment uses a small number of implants to hold a whole set of teeth:</p>
<ul>
<li><strong>All-on-4 or All-on-6:</strong> four to six implants per arch carrying a fixed bridge that only the dentist can remove. All-on-4 is a Nobel Biocare brand name; most implant systems offer the same idea.</li>
<li><strong>Implant-retained overdenture:</strong> two to four implants with a denture that clips on and comes out for cleaning.</li>
<li><strong>Implant bridges in sections:</strong> six to eight implants carrying several shorter bridges. This can suit people with good bone who want sections that can be repaired separately.</li>
</ul>
<p>Our <a href="/services/all-on-4-implants/">All-on-4 and full-arch implants guide</a> explains who each option suits.</p>

<h2>Indicative prices in Dubai</h2>
<table>
<thead><tr><th>Option</th><th>Typical range (AED)</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>Fixed full-arch bridge (All-on-4 style), one arch</td><td>25,000 to 65,000</td><td>Should include the temporary and final bridge; check</td></tr>
<tr><td>Fixed full-arch bridges, both arches</td><td>50,000 to 130,000</td><td>Some clinics price both arches as a package</td></tr>
<tr><td>Implant-retained overdenture, one arch</td><td>15,000 to 35,000</td><td>Removable; lower cost</td></tr>
<tr><td>Conventional full denture, one arch</td><td>1,500 to 8,000</td><td>No surgery; least stable, particularly on the lower jaw</td></tr>
<tr><td>Single implant with crown, per tooth</td><td>5,000 to 12,000</td><td>For one or a few missing teeth</td></tr>
<tr><td>Bone graft, per site</td><td>1,500 to 5,000</td><td>Only if needed</td></tr>
<tr><td>Sinus lift, per side</td><td>3,000 to 8,000</td><td>Upper back jaw only, if needed</td></tr>
</tbody>
</table>
<p>Indicative private-clinic ranges, not quotes. The <a href="/tools/dental-cost-calculator/">dental cost calculator</a> can help you build a rough budget before you see a dentist.</p>

<h2>Why one quote is AED 30,000 and another AED 60,000</h2>
<h3>The final bridge material</h3>
<p>This is the biggest single factor. A bridge made of acrylic or composite teeth on a metal frame costs less. Full zirconia costs more and is harder wearing, though it can chip. Some low quotes cover only the temporary acrylic bridge fitted on surgery day, with the final bridge charged later.</p>
<h3>Number of implants and the brand</h3>
<p>Six implants cost more than four. Upper jaws often get five or six because the bone is softer. Well-known implant brands generally cost more than value systems, and it helps to choose one that other clinics can service if you move.</p>
<h3>Extractions, sedation and grafting</h3>
<p>If you still have teeth to remove, or need IV sedation, grafting or a sinus lift, each can be quoted separately.</p>
<h3>What happens if something goes wrong</h3>
<p>Ask what the clinic charges if an implant does not fuse with the bone or the bridge cracks. A slightly higher quote that covers these situations can work out cheaper.</p>

<h2>What a complete quote should list</h2>
<ul>
<li>consultation, CBCT (3D) scan and planning</li>
<li>extractions, if any</li>
<li>the number of implants, the brand and the abutments</li>
<li>sedation, and who provides it</li>
<li>the temporary bridge or denture</li>
<li>the final bridge, with the material named</li>
<li>review visits and the first professional cleaning under the bridge</li>
</ul>
<p>Ask for it in writing. Comparing two quotes line by line is far easier than comparing two headline prices.</p>

<h2>Does insurance cover full mouth implants?</h2>
<p>Usually not. Basic plans exclude implants, and employer plans with dental cover tend to have annual limits far below the cost of a full arch. Some policies contribute towards extractions or the denture element. Ask the clinic to request pre-approval from your insurer so you know your share before anything starts. Many clinics in Dubai offer staged payments across the treatment; ask whether there is any extra charge for paying in instalments.</p>

<h2>How long the treatment takes</h2>
<p>On surgery day, remaining teeth are removed and the implants are placed, usually taking 2 to 4 hours per arch. If the implants are stable, a fixed temporary bridge is often fitted within 1 to 3 days. The final bridge follows 3 to 6 months later, once the implants have fused with the bone. Plan for 2 to 5 days off work after surgery and a soft diet for several weeks.</p>

<h2>Is it worth it?</h2>
<p>That is a personal decision. People who have struggled with a loose lower denture often describe fixed teeth as the biggest difference, since they can bite into food again. Against that are the cost, surgery, and a commitment to hygiene visits every 3 to 6 months for life. An overdenture is a reasonable middle ground for many people, and a good dentist will discuss it rather than steering everyone to the most expensive option.</p>
<p>To compare, see the <a href="/dubai/services/dental-implants/">dental implant clinics in Dubai</a> and send requests for consultations. Each clinic will contact you to arrange a time, and you can bring both written plans to compare.</p>`,
    faqs: [
      { q: 'How much is All-on-4 for both arches in Dubai?', a: 'At indicative private-clinic prices of AED 25,000 to 65,000 per arch, both arches typically come to about AED 50,000 to 130,000. Some clinics offer a package price for both. Check that the final bridges are included.' },
      { q: 'Why are some full mouth implant quotes much cheaper?', a: 'Often because they include only the temporary acrylic bridge, fewer implants, or leave out extractions, sedation and the scan. Ask for an itemised written quote that names the final bridge material.' },
      { q: 'Are full mouth implants cheaper than single implants for every tooth?', a: 'Yes, in almost all cases. Replacing 12 to 14 teeth per jaw with individual implants at AED 5,000 to 12,000 each costs far more than a full-arch bridge on four to six implants.' },
      { q: 'Does insurance in Dubai cover full mouth implants?', a: 'Rarely. Basic plans exclude implants and most dental benefits have annual limits much lower than the treatment cost. Ask the clinic to request pre-approval to find out what, if anything, is covered.' },
      { q: 'What is the cheapest way to replace all my teeth?', a: 'A conventional full denture, at around AED 1,500 to 8,000 per arch. An implant-retained overdenture, around AED 15,000 to 35,000 per arch, is the next step up and is much more stable.' },
    ],
    sources: [
      { title: 'American Dental Association (MouthHealthy): Dental implants', url: 'https://www.mouthhealthy.org/all-topics-a-z/implants' },
      { title: 'NHS: Dentures', url: 'https://www.nhs.uk/tests-and-treatments/dentures/' },
      { title: 'Dubai Health Authority (DHA)', url: 'https://www.dha.gov.ae/' },
    ],
    relatedGuides: ['all-on-4-implants', 'dental-implants', 'dentures'],
  },

  // 5. Signs of infection after root canal
  {
    slug: 'signs-infection-root-canal',
    title: 'Signs of infection after a root canal, and what to do',
    metaTitle: 'Signs of Infection After a Root Canal: What to Watch For',
    metaDescription:
      'Normal soreness versus infection after root canal treatment: swelling, a gum pimple, pain on biting, when it is urgent and how retreatment works.',
    excerpt:
      'Some tenderness after a root canal is normal for a few days. Swelling, a pimple on the gum or pain that returns weeks later are not. Here is how to tell the difference.',
    dateModified: '2026-12-06',
    html: `<p>The main signs of infection after a root canal are swelling of the gum or face, a small pimple or bump on the gum near the tooth that may leak pus, pain when biting that gets worse instead of better, and a bad taste in the mouth. Mild tenderness for a few days after treatment is normal. Pain that is building after the first week, or that comes back months later, needs to be checked by a dentist. Swelling that spreads towards the eye or neck is an emergency.</p>

<h2>Normal soreness or infection?</h2>
<p>After a root canal, the ligament around the root is often bruised from the treatment, so the tooth can feel tender when you bite for a few days. That soreness should ease day by day and be controlled by ordinary painkillers. The <a href="/blog/root-canal-recovery-time/">root canal recovery guide</a> describes the usual pattern.</p>
<table>
<thead><tr><th>Usually normal</th><th>Needs a dentist</th></tr></thead>
<tbody>
<tr><td>Tenderness when biting for 2 to 5 days</td><td>Pain on biting that gets worse after the first week</td></tr>
<tr><td>A dull ache that painkillers control</td><td>Throbbing pain that keeps you awake</td></tr>
<tr><td>Slight sensitivity of the gum where the clamp sat</td><td>Swelling of the gum, cheek or jaw</td></tr>
<tr><td>The temporary filling feeling a little rough</td><td>A pimple or bump on the gum, a salty or bad taste</td></tr>
<tr><td></td><td>Fever or feeling unwell with any of the above</td></tr>
</tbody>
</table>

<h2>Signs to watch for in more detail</h2>
<h3>Swelling</h3>
<p>Some puffiness of the gum can follow treatment of an already infected tooth. Swelling that grows after the first two or three days, or appears later, suggests infection that has not cleared.</p>
<h3>A pimple on the gum</h3>
<p>A small bump near the root, sometimes called a gum boil, is a drainage channel from an infection at the root tip. It may come and go and may not hurt. It still means the infection is active.</p>
<h3>Pain when biting or tapping the tooth</h3>
<p>Persistent pain on pressure can mean infection at the root tip, a missed canal, a filling that sits too high, or a crack in the tooth. Only an examination and an X-ray can tell these apart.</p>
<h3>Symptoms months or years later</h3>
<p>Infection can return long after treatment, for example if the filling or crown on top leaks and bacteria get back in, if new decay forms, or if the tooth cracks. A tooth that was quiet for years and then becomes tender or develops a gum bump should be seen.</p>

<h2>Why a root canal can become infected</h2>
<ul>
<li>bacteria left in a canal that was very curved, narrow or hard to find</li>
<li>a delay in placing the final filling or crown, letting saliva leak into the tooth</li>
<li>a crack in the root or crown</li>
<li>new decay around an old filling or crown</li>
</ul>
<p>Most root canal treatments heal well. A back tooth that has had a root canal is more brittle, which is why a crown is often advised soon afterwards.</p>

<h2>What the dentist will do</h2>
<p>Expect an examination, tapping and pressure tests, and an X-ray of the tooth. If the cause is not clear, a CBCT (3D) scan may be suggested to look for a missed canal or a crack. Depending on what is found, the options are:</p>
<ul>
<li><strong>Adjusting the bite</strong> if the filling sits high. Simple, and often the end of it.</li>
<li><strong>Root canal retreatment.</strong> The old filling material is removed, the canals are cleaned again and resealed. This is often done by an endodontist (a root canal specialist), sometimes over two visits.</li>
<li><strong>Apicoectomy.</strong> A small surgical procedure to remove the infected root tip through the gum, used when retreatment through the crown is not possible.</li>
<li><strong>Extraction.</strong> If the tooth is cracked through the root or cannot be restored, it is removed, and an implant or bridge can replace it later.</li>
</ul>
<p>Antibiotics may be prescribed if infection is spreading, but they do not cure the source on their own. The bacteria inside the tooth are out of reach of the bloodstream, so symptoms tend to return unless the tooth is treated.</p>

<h2>What retreatment costs in Dubai</h2>
<p>At private clinics in Dubai, retreatment of an old root canal typically costs AED 2,500 to 6,000 per tooth, and a new crown afterwards AED 1,500 to 4,500. An emergency visit with an X-ray is typically AED 200 to 800. These are indicative ranges, not quotes. The <a href="/services/root-canal/">root canal treatment guide</a> has the full table. Plans with dental cover often treat retreatment as restorative care, subject to a co-payment and annual limit; ask the clinic to request pre-approval.</p>

<h2>When it is an emergency</h2>
<p>Go to a hospital emergency department or call 998 if you have swelling spreading to your eye or down your neck, difficulty swallowing or breathing, or a high temperature with spreading facial swelling. These are signs that a dental infection is spreading and needs treatment the same day.</p>
<p>For swelling or pain that is not spreading, call the dentist who did the root canal, or an <a href="/dubai/services/emergency-dentist/">emergency dentist in Dubai</a> if they are closed. The <a href="/dubai/reasons/swelling/">swollen face or gum guide</a> explains what to do while you wait.</p>`,
    faqs: [
      { q: 'How long after a root canal can an infection develop?', a: 'It can show up within days if infection was not fully cleared, or months to years later if bacteria get back into the tooth through a leaking filling, new decay or a crack.' },
      { q: 'Is it normal to have pain two weeks after a root canal?', a: 'Mild tenderness can linger, but it should be clearly less each week. Pain that is the same or worse at two weeks should be checked by your dentist.' },
      { q: 'Can antibiotics fix an infected root canal?', a: 'They can calm a spreading infection, but they do not remove the bacteria inside the tooth. Retreatment, surgery at the root tip or extraction is usually needed to fix the cause.' },
      { q: 'Can a root canal be done twice?', a: 'Yes. Root canal retreatment cleans and reseals the canals again, and is often done by an endodontist. Indicative Dubai prices are AED 2,500 to 6,000 per tooth.' },
      { q: 'Is a pimple on the gum after a root canal serious?', a: 'It is not usually an emergency, but it means there is an infection draining from the root. Book an appointment with your dentist rather than waiting for it to go away.' },
    ],
    sources: [NHS_ROOT_CANAL, NHS_ABSCESS, MH_ROOT_CANALS],
    relatedGuides: ['root-canal', 'dental-crowns', 'emergency-dentist'],
  },

  // 6. Root canal recovery time
  {
    slug: 'root-canal-recovery-time',
    title: 'Root canal recovery time: what to expect after treatment',
    metaTitle: 'Root Canal Recovery Time: Pain, Eating and Work',
    metaDescription:
      'How long root canal recovery takes, how much it hurts, what to eat, when you can work or exercise, why the crown matters and which symptoms need a dentist.',
    excerpt:
      'Most people go back to work the same day or the next morning after a root canal. Tenderness usually settles within a few days. Here is what is normal and what is not.',
    dateModified: '2026-12-06',
    html: `<p>Recovery from root canal treatment is usually quick. Most people go back to work the same day or the next morning, and the tooth is tender to bite on for 2 to 5 days before settling. The tooth is not fully recovered, though, until the final filling or crown is in place, which is often a few weeks later. Until then, avoid chewing hard food on it.</p>

<h2>What the first week usually feels like</h2>
<h3>The day of treatment</h3>
<p>The numbness lasts 2 to 4 hours. Avoid eating until it wears off so you do not bite your cheek or tongue. As it fades you may notice a dull ache around the tooth and the jaw may feel tired from being held open.</p>
<h3>Days 1 to 3</h3>
<p>The tooth is often tender when you bite or tap on it. This comes from the tissues around the root tip, which were inflamed before treatment and are handled during cleaning. Over-the-counter painkillers usually control it. If the tooth was badly infected or swollen before treatment, this stage can be more noticeable.</p>
<h3>Days 4 to 7</h3>
<p>Tenderness should be clearly fading. Many people forget about the tooth by the end of the first week.</p>
<h3>Weeks 2 to 4</h3>
<p>If you have a temporary filling, this is the period when the permanent filling or crown is usually placed. Healing of any infection at the root tip continues quietly for months and is checked on a later X-ray.</p>

<h2>How painful is root canal recovery?</h2>
<p>For most people the pain afterwards is less than the toothache that led to the treatment. It is typically described as soreness or bruising rather than sharp pain. Ibuprofen or paracetamol, if suitable for you, is usually enough. Follow the advice your dentist gives on which to take and how often, and tell them about any medical conditions or other medicines.</p>
<p>Pain that gets worse after day 3, or that painkillers do not touch, is not part of normal recovery. See the section on warning signs below.</p>

<h2>Eating after a root canal</h2>
<ul>
<li>Wait until the numbness has gone.</li>
<li>Chew on the other side until the final filling or crown is fitted.</li>
<li>Avoid hard and sticky food on that side: nuts, ice, hard bread, toffee and chewing gum can crack the tooth or pull out a temporary filling.</li>
<li>Soft food is fine from the first evening.</li>
</ul>

<h2>Work, exercise and fasting</h2>
<p>Most people can work the same day, particularly in office jobs. If you had a long appointment on an infected molar, you may prefer to take the rest of the day off. Light exercise is fine the next day; leave heavy training until the tenderness has settled.</p>
<p>If you are fasting, plan the appointment and painkiller timing with your dentist. Many people book treatment after iftar or ask for an earlier appointment so painkillers can be taken at the right times.</p>

<h2>Why the crown or final filling matters for recovery</h2>
<p>A root-treated back tooth is drier and more brittle than a healthy one, and it has usually lost a lot of structure to decay. Without proper protection it can crack, sometimes in a way that cannot be repaired. A temporary filling also wears and leaks over time, letting bacteria back into the cleaned canals.</p>
<p>So the timeline that matters is getting the final restoration done, typically within a few weeks. For molars and premolars a crown is commonly advised; front teeth can often be restored with a filling. At private clinics in Dubai, a crown typically costs AED 1,200 to 4,500 depending on the material, on top of the root canal itself (around AED 1,000 to 2,500 for a front tooth and AED 1,800 to 4,500 for a molar). These are indicative ranges, not quotes. The <a href="/services/root-canal/">root canal treatment guide</a> and <a href="/services/dental-crowns/">crowns guide</a> explain the options.</p>

<h2>Things that can slow recovery</h2>
<ul>
<li>a large infection or abscess before treatment</li>
<li>treatment completed over two or more visits, with a medicated dressing between them</li>
<li>clenching or grinding, which keeps the ligament around the root bruised</li>
<li>a filling that sits slightly high, so you hit it first when you bite (an easy adjustment)</li>
</ul>

<h2>When to call your dentist</h2>
<ul>
<li>pain that gets worse after the first 3 days</li>
<li>swelling inside the mouth or on the face</li>
<li>a pimple on the gum near the tooth, or a bad taste</li>
<li>the temporary filling falling out or breaking</li>
<li>your bite feeling uneven</li>
<li>a rash or itching after taking a prescribed medicine</li>
</ul>
<p>These are covered in more detail in our guide to <a href="/blog/signs-infection-root-canal/">signs of infection after a root canal</a>.</p>
<p>Go to a hospital emergency department or call 998 if swelling spreads towards the eye or neck, or you have difficulty swallowing or breathing. If your dentist is closed and the problem cannot wait, an <a href="/dubai/services/emergency-dentist/">emergency dentist in Dubai</a> can help.</p>`,
    faqs: [
      { q: 'How many days off work do I need after a root canal?', a: 'Usually none. Most people go back to work the same day or the next morning. You might take the rest of the day off after a long appointment on an infected molar.' },
      { q: 'Is it normal to have pain 3 days after a root canal?', a: 'Some tenderness when biting is common for 2 to 5 days. It should be easing each day. Pain that is getting worse, or comes with swelling, needs a dentist.' },
      { q: 'What can I eat after a root canal?', a: 'Anything soft once the numbness wears off. Chew on the other side and avoid hard or sticky food on the treated tooth until the permanent filling or crown is fitted.' },
      { q: 'How soon do I need a crown after a root canal?', a: 'Usually within a few weeks. Waiting longer increases the chance of the tooth cracking or the temporary filling leaking. Your dentist will say whether your tooth needs a crown or a filling.' },
      { q: 'How long does a root canal take to heal fully?', a: 'Symptoms usually settle within a week. If there was an infection at the root tip, the bone around it heals over several months, which your dentist can check on a follow-up X-ray.' },
    ],
    sources: [NHS_ROOT_CANAL, MH_ROOT_CANALS],
    relatedGuides: ['root-canal', 'dental-crowns'],
  },

  // 7. Same-day crown timing
  {
    slug: 'how-long-same-day-crown-dental-procedure',
    title: 'How long does a same-day crown take?',
    metaTitle: 'How Long Does a Same-Day Crown Take? Step-by-Step',
    metaDescription:
      'A same-day crown usually takes about 2 to 3 hours in one visit. Each step timed, what can make it longer, who it suits and indicative Dubai prices.',
    excerpt:
      'A same-day crown is usually fitted in one appointment of about 2 to 3 hours. Here is where the time goes, what can stretch it and when a lab-made crown is the better choice.',
    dateModified: '2026-12-06',
    html: `<p>A same-day crown usually takes about 2 to 3 hours from the moment you sit in the chair to leaving with the permanent crown fitted. Roughly half of that is chairside work on your tooth; the rest is the crown being designed, milled and finished while you wait. A traditional lab-made crown needs two visits, usually 1 to 2 weeks apart, with a temporary crown in between.</p>

<h2>Where the time goes</h2>
<p>Same-day crowns are made with a digital scanner and an in-surgery milling machine (CAD/CAM; CEREC is one well-known system). Timings vary with the tooth, the material and the clinic, but a typical appointment looks like this:</p>
<table>
<thead><tr><th>Step</th><th>Typical time</th></tr></thead>
<tbody>
<tr><td>Check-up of the tooth, X-ray if not already taken, numbing</td><td>10 to 20 minutes</td></tr>
<tr><td>Removing old filling or decay, building up the core if needed, shaping the tooth</td><td>30 to 45 minutes</td></tr>
<tr><td>Digital scan of the prepared tooth and your bite</td><td>5 to 10 minutes</td></tr>
<tr><td>Designing the crown on screen</td><td>10 to 20 minutes</td></tr>
<tr><td>Milling the crown from a ceramic block</td><td>15 to 25 minutes</td></tr>
<tr><td>Staining, glazing and, for some materials, firing in a small oven</td><td>15 to 30 minutes</td></tr>
<tr><td>Try-in, bite adjustment and bonding the crown</td><td>15 to 20 minutes</td></tr>
</tbody>
</table>
<p>While the crown is being made you can usually sit up, read or check your phone. You are not in the chair with your mouth open for the whole visit.</p>

<h2>What can make it take longer</h2>
<ul>
<li><strong>A heavily broken tooth.</strong> If a lot of the tooth is missing, the core build-up takes longer, and some teeth need a post first.</li>
<li><strong>Decay or a crack under an old filling.</strong> The dentist only sees the full picture once the old filling is out.</li>
<li><strong>Edges below the gum.</strong> If the damage goes under the gum, the scanner struggles to capture it, and bleeding or swelling of the gum has to be controlled first.</li>
<li><strong>Material.</strong> Some ceramics, such as lithium disilicate (E.max), need a firing cycle after milling, which adds time.</li>
<li><strong>More than one crown.</strong> Two neighbouring crowns can sometimes be done in one longer visit; more than that may be split.</li>
</ul>
<p>If the tooth turns out to need a root canal first, the crown is usually delayed until that is done.</p>

<h2>Same-day versus lab-made crown</h2>
<table>
<thead><tr><th></th><th>Same-day crown</th><th>Lab-made crown</th></tr></thead>
<tbody>
<tr><td>Visits</td><td>One</td><td>Two, usually 1 to 2 weeks apart</td></tr>
<tr><td>Temporary crown</td><td>Not needed</td><td>Worn between visits</td></tr>
<tr><td>Numbing</td><td>Once</td><td>Usually twice</td></tr>
<tr><td>Materials</td><td>Milled ceramic or zirconia blocks</td><td>Wider choice, including layered ceramics and metal-based crowns</td></tr>
<tr><td>Best for</td><td>Single back teeth and many front teeth</td><td>Complex shade matching, bridges, several crowns, damage deep under the gum</td></tr>
</tbody>
</table>
<p>A well-made same-day ceramic crown is a permanent restoration, not a stop-gap. For a front tooth where the shade has to blend perfectly with neighbouring teeth, some dentists still prefer a lab technician to layer the colour by hand. Ask your dentist which they would choose for your tooth and why.</p>

<h2>What a same-day crown costs in Dubai</h2>
<p>At private clinics in Dubai, a same-day milled crown typically costs AED 1,800 to 4,000 per crown. For comparison, lab-made crowns typically cost AED 1,200 to 2,500 in porcelain fused to metal, AED 1,500 to 3,500 in zirconia and AED 1,800 to 4,500 in E.max. A core build-up or post, if needed, adds around AED 300 to 1,200. These are indicative ranges, not quotes. See the <a href="/services/dental-crowns/">dental crowns guide</a> for more on materials, or estimate a budget with the <a href="/tools/dental-cost-calculator/">dental cost calculator</a>.</p>
<p>If you are claiming on insurance, many plans need pre-approval for crowns. That can mean waiting a few days for approval even though the crown itself only takes one visit, so ask the clinic to submit the request before you book the long appointment.</p>

<h2>After the appointment</h2>
<p>The numbness wears off in 2 to 4 hours; wait until then to eat. Because the crown is bonded at the end of the visit, you can usually chew normally once the anaesthetic has gone, though the gum around the tooth may be a little sore for a day or two. If the bite feels high when you get home, call the clinic; a small adjustment fixes it.</p>

<h2>Is a broken tooth urgent?</h2>
<p>A chipped or broken tooth is usually not an emergency, but it is worth being seen within a few days so it does not break further. Sharp pain, a visible pink or red spot in the broken tooth, or swelling mean you should be seen sooner. Our <a href="/dubai/reasons/broken-tooth/">broken tooth guide</a> covers first aid, and you can look for <a href="/dubai/services/dental-crowns/">crown dentists in Dubai</a>; ask the clinic whether it has in-house milling if a single visit matters to you.</p>`,
    faqs: [
      { q: 'How long does a same-day crown appointment take?', a: 'Usually about 2 to 3 hours in total, including preparation, scanning, design, milling and fitting. A complicated tooth or a material that needs firing can make it longer.' },
      { q: 'Are same-day crowns as strong as lab-made crowns?', a: 'Modern milled ceramic and zirconia crowns are durable permanent restorations. For complex cases or demanding front-tooth shade matching, a lab-made crown can still be the better option.' },
      { q: 'Can I eat after a same-day crown?', a: 'Yes, once the numbness wears off after 2 to 4 hours. The crown is bonded during the visit, so there is no temporary to protect.' },
      { q: 'How much is a same-day crown in Dubai?', a: 'Indicative private-clinic prices are around AED 1,800 to 4,000 per crown, with any core build-up or post extra.' },
      { q: 'Does every clinic offer same-day crowns?', a: 'No. Only clinics with an in-house scanner and milling unit can make them. Others use an external lab and fit a temporary crown for 1 to 2 weeks.' },
    ],
    sources: [
      { title: 'American Dental Association (MouthHealthy): Crowns', url: 'https://www.mouthhealthy.org/all-topics-a-z/crowns' },
      { title: 'NHS: Chipped, broken or cracked tooth', url: 'https://www.nhs.uk/conditions/chipped-broken-or-cracked-tooth/' },
    ],
    relatedGuides: ['dental-crowns', 'root-canal'],
  },

  // 8. Tooth decay at the gum line
  {
    slug: 'how-treat-tooth-decay-gum-line',
    title: 'How to treat tooth decay at the gum line',
    metaTitle: 'Tooth Decay at the Gum Line: Treatment and Costs',
    metaDescription:
      'Decay where tooth meets gum: early signs, when fluoride can stop it, fillings, root canals and crowns, indicative Dubai costs and prevention.',
    excerpt:
      'Early gum-line decay can sometimes be stopped with fluoride; a cavity needs a filling. Here is how dentists treat it at each stage, what it costs and how to stop it coming back.',
    dateModified: '2026-12-06',
    html: `<p>Tooth decay at the gum line is treated according to how far it has gone. A chalky white or light brown patch that has not yet formed a hole can sometimes be stopped with high-fluoride toothpaste or fluoride varnish. Once there is a cavity, the dentist removes the decay and places a filling, often tooth-coloured composite or glass ionomer. If the decay has reached the nerve, the tooth needs a root canal and usually a crown. It cannot be brushed away at home once a hole has formed.</p>

<h2>Why decay starts at the gum line</h2>
<p>The gum line is where plaque collects most easily and is most often missed when brushing. Decay there is sometimes called cervical decay. When the gum has receded, it can also attack the exposed root, which is called root caries.</p>
<p>Root surfaces are covered with cementum rather than enamel. Cementum is softer, so decay can progress faster there than on the biting surface. Things that make gum-line decay more likely:</p>
<ul>
<li><strong>Gum recession</strong>, from gum disease, age or brushing too hard with a hard brush</li>
<li><strong>Dry mouth</strong>, a side effect of many medicines, including some for blood pressure, allergies and depression</li>
<li><strong>Frequent sugary or acidic drinks</strong>: sweetened tea and coffee, juices, soft drinks and energy drinks sipped through the day</li>
<li><strong>Braces or partial dentures</strong>, which trap plaque along the gum</li>
<li><strong>Old fillings or crowns</strong> whose edges have opened up near the gum</li>
</ul>

<h2>Signs to look for</h2>
<ul>
<li>a white, chalky line or patch along the gum</li>
<li>a brown or dark spot near the gum that does not polish off</li>
<li>a short, sharp twinge with cold drinks, sweets or brushing at that spot</li>
<li>a small notch you can feel with a fingernail or tongue</li>
<li>food catching in one place</li>
</ul>
<p>Staining from tea and coffee is common too, and it can look similar. Only a dentist can tell stain from decay, usually by looking, gently feeling the surface and sometimes taking an X-ray.</p>

<h2>Treatment, stage by stage</h2>
<h3>Early decay with no hole: fluoride</h3>
<p>If the surface is still intact, the mineral can sometimes be rebuilt. Your dentist may apply fluoride varnish and recommend a high-fluoride toothpaste, which in many countries is prescription-only. Brushing with it twice a day and spitting without rinsing gives it time to work. The area is then checked again at your next visit.</p>
<h3>A small or moderate cavity: a filling</h3>
<p>The dentist numbs the tooth if needed, removes the decay and fills the space. Two materials are common at the gum line:</p>
<ul>
<li><strong>Composite resin</strong>: tooth-coloured, strong and good-looking on visible teeth. It needs a dry field, which can be hard right at the gum.</li>
<li><strong>Glass ionomer</strong>: releases fluoride and bonds well to a damp surface. It is often preferred for root decay, people at high risk of new decay, or cavities partly under the gum, though it wears faster.</li>
</ul>
<p>A gum-line filling usually takes one visit of 20 to 45 minutes. See the <a href="/services/dental-fillings/">dental fillings guide</a> for more on materials.</p>
<h3>Deep decay reaching the nerve: root canal and crown</h3>
<p>If the decay has reached the pulp, you may have lingering pain with hot or cold, pain at night, or swelling. The tooth then needs <a href="/services/root-canal/">root canal treatment</a> and, for back teeth, usually a crown.</p>
<h3>Decay too deep to restore</h3>
<p>If the decay runs far down the root, below the bone, the tooth may not be restorable. A gum procedure called crown lengthening can sometimes expose enough tooth to repair. Otherwise the tooth is removed and the gap can be filled with an implant, bridge or denture.</p>

<h2>Indicative costs in Dubai</h2>
<table>
<thead><tr><th>Treatment</th><th>Typical range (AED)</th></tr></thead>
<tbody>
<tr><td>Filling (composite, glass ionomer)</td><td>250 to 900 per tooth</td></tr>
<tr><td>Root canal, front tooth</td><td>1,000 to 2,500</td></tr>
<tr><td>Root canal, molar</td><td>1,800 to 4,500</td></tr>
<tr><td>Crown</td><td>1,200 to 4,500 depending on material</td></tr>
</tbody>
</table>
<p>Indicative private-clinic ranges, not quotes. Fluoride varnish usually costs much less than a filling and is sometimes included in a check-up. Plans with dental cover generally treat fillings as basic care with a co-payment and annual limit. The difference between catching decay at the filling stage and the root canal stage is often several thousand dirhams, which is the practical case for regular check-ups. You can model your own costs with our dental cost calculator.</p>

<h2>Stopping it from coming back</h2>
<ul>
<li>Brush twice a day with fluoride toothpaste, angling a soft brush at 45 degrees towards the gum with small, gentle movements. Scrubbing hard across the gum line causes recession.</li>
<li>Spit after brushing; do not rinse the toothpaste away.</li>
<li>Clean between your teeth daily with floss or interdental brushes.</li>
<li>Keep sugary and acidic drinks to mealtimes rather than sipping them through the day.</li>
<li>If your mouth often feels dry, tell your dentist and doctor. Sipping water and sugar-free gum can help.</li>
<li>Have check-ups and professional cleaning at the interval your dentist recommends. Our teeth cleaning guide covers what happens at a scale and polish.</li>
</ul>
<p>If your gums bleed or have pulled back from your teeth, gum treatment may be part of the plan too; see the <a href="/services/gum-treatment/">gum disease treatment guide</a>.</p>

<h2>When to see a dentist</h2>
<p>Book a routine appointment if you notice a spot or sensitivity at the gum line. See a dentist within a day or two if you have pain that lingers after hot or cold, pain that wakes you at night, or a swelling on the gum. Go to a hospital emergency department or call 998 if swelling spreads to your eye or neck, or you have trouble swallowing or breathing. To find a clinic, <a href="/find-clinics/">search clinics in Dubai</a> and send a request; the clinic contacts you to confirm a time.</p>`,
    faqs: [
      { q: 'Can tooth decay at the gum line be reversed?', a: 'Only at the very early stage, before a hole forms. Fluoride varnish and high-fluoride toothpaste can help remineralise a white spot. Once there is a cavity, it needs a filling.' },
      { q: 'How much does a gum-line filling cost in Dubai?', a: 'Indicative private-clinic prices are around AED 250 to 900 per tooth, depending on the size and material.' },
      { q: 'Is filling a cavity at the gum line painful?', a: 'Usually not. Small cavities are sometimes filled without numbing; larger ones are done under local anaesthetic. The tooth may be slightly sensitive for a few days afterwards.' },
      { q: 'Why do I keep getting cavities at the gum line?', a: 'Common reasons are gum recession exposing the softer root, dry mouth from medicines, frequent sugary or acidic drinks, and plaque missed along the gum when brushing. Your dentist can look for the cause in your case.' },
      { q: 'Is it decay or just a stain?', a: 'Stains from tea and coffee usually polish off; decay does not and may feel soft or rough. A dentist can tell the difference with an examination and, if needed, an X-ray.' },
      { q: 'Does a gum-line filling last as long as other fillings?', a: 'Fillings at the gum line can wear or leak at the edges sooner than fillings on the biting surface, particularly glass ionomer. Your dentist will check them at each visit.' },
    ],
    sources: [
      { title: 'NHS: Tooth decay', url: 'https://www.nhs.uk/conditions/tooth-decay/' },
      { title: 'NHS: Gum disease', url: 'https://www.nhs.uk/conditions/gum-disease/' },
      NHS_ROOT_CANAL,
    ],
    relatedGuides: ['dental-fillings', 'root-canal', 'gum-treatment', 'teeth-cleaning'],
  },

  // 9. Loose permanent tooth
  {
    slug: 'what-should-i-do-permanent-tooth-loose',
    title: 'My permanent tooth is loose: what should I do?',
    metaTitle: 'Loose Permanent Tooth: What to Do and When It Is Urgent',
    metaDescription:
      'What to do if an adult tooth feels loose after a knock or for no clear reason: first steps, common causes, how dentists treat it and when it is urgent.',
    excerpt:
      'A loose adult tooth always needs a dentist. After a knock, go the same day. Without an injury, gum disease is the most common cause. Here is what to do now and what treatment involves.',
    dateModified: '2026-12-06',
    html: `<p>A loose permanent tooth always needs a dentist. If it loosened after a fall, a blow or a sports injury, see a dentist the same day, because a tooth that has been pushed out of position has the best chance if it is splinted quickly. If it loosened slowly with no injury, book within a few days: the most common cause is gum disease, which can often be treated if caught in time. Until you are seen, leave the tooth alone and chew on the other side.</p>

<h2>What to do right now</h2>
<ol>
<li><strong>Do not wiggle it.</strong> Every push with your tongue or finger stretches the fibres holding it in.</li>
<li><strong>Eat soft food on the other side.</strong> Avoid biting into anything with that tooth.</li>
<li><strong>Keep the area clean.</strong> Brush gently around it and rinse with warm salt water.</li>
<li><strong>Control pain</strong> with painkillers that are suitable for you.</li>
<li><strong>After an injury, if the tooth has moved</strong>, do not try to force it back. Bite gently on a clean cloth to keep it steady and get to a dentist.</li>
<li><strong>If the tooth has come out completely</strong>, hold it by the crown, not the root. Rinse it briefly in milk or cold water if dirty, and push it back into the socket if you can, then bite on a cloth. If you cannot, keep it in milk and see a dentist within 30 minutes if at all possible.</li>
</ol>

<h2>Is it an emergency?</h2>
<table>
<thead><tr><th>Situation</th><th>How soon</th></tr></thead>
<tbody>
<tr><td>Tooth loose or pushed out of place after a blow</td><td>Same day</td></tr>
<tr><td>Tooth knocked out</td><td>Immediately, ideally within 30 minutes</td></tr>
<tr><td>Loose tooth with gum swelling, pus or bad pain</td><td>Same day or next day</td></tr>
<tr><td>Slowly loosening tooth, bleeding gums, no pain</td><td>Within a few days</td></tr>
<tr><td>Head injury, loss of consciousness, broken jaw, or swelling affecting breathing or swallowing</td><td>Hospital emergency department or call 998</td></tr>
</tbody>
</table>
<p>An <a href="/dubai/services/emergency-dentist/">emergency dentist in Dubai</a> can see trauma cases at short notice. Phone first so the clinic can confirm a dentist is available.</p>

<h2>Common causes of a loose adult tooth</h2>
<h3>Gum disease (periodontitis)</h3>
<p>This is the most common cause in adults when there has been no injury. Plaque and tartar below the gum lead to inflammation that slowly destroys the bone holding the tooth. Earlier signs are gums that bleed when you brush, bad breath, gums that look like they are pulling away, and teeth that seem longer or have developed gaps. It is often painless until late, which is why many people only notice when a tooth moves.</p>
<h3>Injury</h3>
<p>A fall, a ball or an elbow to the mouth can loosen a tooth or push it out of line. The tooth may also be cracked, or its nerve may be damaged and need a root canal later, even if it firms up.</p>
<h3>Grinding and clenching</h3>
<p>Heavy, repeated forces, often at night, can make teeth slightly mobile and sore, especially if the gums are already weak.</p>
<h3>Infection at the root</h3>
<p>An abscess can loosen a tooth by damaging the bone around it. Swelling, a gum pimple or pain on biting usually come with it.</p>
<h3>Pregnancy</h3>
<p>Hormonal changes can make gums more inflamed and teeth feel slightly loose. It is worth a check-up, and dental treatment can usually be done safely during pregnancy.</p>
<h3>Less common causes</h3>
<p>Cysts, bone conditions and, rarely, growths in the jaw can loosen teeth. This is another reason not to wait and see.</p>

<h2>How the dentist will assess it</h2>
<p>Expect questions about any injury and your general health, a check of how far the tooth moves, measurement of the gum pockets around your teeth, a check of your bite, and X-rays to see the bone level and roots. After an injury, the dentist may also test whether the nerve is responding.</p>

<h2>Treatment options</h2>
<h3>After an injury: repositioning and splinting</h3>
<p>The tooth is eased back into position under local anaesthetic and bonded to the neighbouring teeth with a thin wire or fibre splint, usually for about two weeks. You will have follow-up checks, because a tooth that has been knocked can lose its nerve and need a root canal months later.</p>
<h3>Gum disease: deep cleaning and gum care</h3>
<p>Scaling and root planing (a deep clean below the gum) removes the deposits driving the disease. Many teeth that were slightly loose firm up somewhat as the gums heal. Advanced cases may need gum surgery from a periodontist. At private clinics in Dubai, a full-mouth deep clean typically costs AED 600 to 3,000; the <a href="/services/gum-treatment/">gum disease treatment guide</a> explains what is involved.</p>
<h3>Grinding: a night guard and bite adjustment</h3>
<p>A custom guard spreads the load at night, and the dentist may adjust high spots on your bite.</p>
<h3>When the tooth cannot be saved</h3>
<p>If too little bone is left, the tooth is removed. Replacement options include an implant (typically AED 5,000 to 12,000 per tooth at private clinics in Dubai), a bridge or a partial denture. See the <a href="/services/dental-implants/">dental implants guide</a>.</p>
<p>An emergency visit with an X-ray typically costs around AED 200 to 800 in Dubai, with treatment extra. All figures here are indicative ranges, not quotes.</p>

<h2>Can a loose permanent tooth tighten on its own?</h2>
<p>Sometimes, after a mild knock where the tooth was not displaced, it firms up over a couple of weeks as the ligament heals. A tooth loosened by gum disease will not tighten unless the disease is treated, and the bone that has already been lost does not grow back on its own. In both cases a dentist should check it, because a knocked tooth can still have a damaged nerve or a crack you cannot see.</p>
<p>If your gums have been bleeding for a while, our bleeding gums guide explains next steps, and you can <a href="/find-clinics/">search clinics in Dubai</a> and send a request; the clinic will contact you to confirm a time.</p>`,
    faqs: [
      { q: 'Is a loose permanent tooth an emergency?', a: 'After an injury, yes: see a dentist the same day. A tooth that loosened slowly without pain is not an emergency, but book within a few days. Swelling affecting breathing or swallowing, or a head injury, needs a hospital or 998.' },
      { q: 'Can a loose adult tooth be saved?', a: 'Often, if it is treated early. Teeth loosened by a knock are usually splinted, and teeth loosened by gum disease can firm up after deep cleaning. A tooth with very little bone left may need to be removed.' },
      { q: 'What causes a permanent tooth to become loose without injury?', a: 'Gum disease is the most common cause in adults. Others include grinding, an infection at the root and, less often, cysts or bone conditions.' },
      { q: 'How much does it cost to treat a loose tooth in Dubai?', a: 'It depends on the cause. An emergency visit with an X-ray is typically AED 200 to 800, and a full-mouth deep clean AED 600 to 3,000. These are indicative ranges; the dentist will quote after examining you.' },
      { q: 'Should I pull out a loose adult tooth myself?', a: 'No. Many loose permanent teeth can be saved, and pulling one yourself risks breaking the root and causing infection. Leave it in place and see a dentist.' },
    ],
    sources: [
      { title: 'NHS: Knocked-out tooth', url: 'https://www.nhs.uk/conditions/knocked-out-tooth/' },
      { title: 'NHS: Gum disease', url: 'https://www.nhs.uk/conditions/gum-disease/' },
      NHS_ABSCESS,
    ],
    relatedGuides: ['emergency-dentist', 'gum-treatment', 'dental-implants'],
  },
];
