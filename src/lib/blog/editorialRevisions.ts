// The published legacy version recommended unverified home remedies and made
// specific claims about how quickly they work. Keep the URL while replacing
// that advice with sourced guidance.
const toothacheArticle = {
  type: 'html',
  body: `
    <p>Contact a dentist if tooth pain lasts more than two days or keeps coming back. If the pain is severe, getting worse or comes with fever, pain when you bite, a bad taste or a swollen cheek or jaw, call a dental clinic promptly and describe your symptoms.</p>
    <h2>When to get emergency help</h2>
    <p>Get emergency medical help if swelling around your mouth or neck makes it hard to breathe, swallow or speak, or if swelling reaches your eye or neck. In the UAE, call <a href="tel:998">998 for an ambulance</a>.</p>
    <h2>What you can do while waiting for your appointment</h2>
    <ul>
      <li>Choose soft foods and try chewing on the other side. Avoid food or drinks that make the pain worse, especially when they are very hot, cold or sweet.</li>
      <li>Brush gently with a soft toothbrush.</li>
      <li>Ask a pharmacist which over-the-counter pain relief is suitable for you. Follow the label and mention any medicines or health conditions.</li>
    </ul>
    <h2>How to find urgent dental care in Dubai</h2>
    <p>Call the clinic directly, explain when your pain started and mention any swelling, injury, fever or recent treatment. Ask whether an urgent appointment is available. Browse the <a href="/dubai/services/emergency-dentist/">Dubai emergency dentist guide</a> for information about finding urgent care.</p>
    <h2>Sources</h2>
    <ul>
      <li><a href="https://www.nhs.uk/symptoms/toothache/">NHS guide to toothache</a></li>
      <li><a href="https://u.ae/en/Media/Emergencies">UAE Government emergency contacts</a></li>
    </ul>
  `,
};

export function editorialBody(slug: string) {
  return slug === 'how-stop-toothache-immediately-home-remedies-work' ? toothacheArticle : null;
}
