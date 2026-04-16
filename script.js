/* ============================================================
   Samvidhan — Shared JavaScript
   ============================================================ */

/* ── DARK MODE ── */
(function () {
  const saved = localStorage.getItem('cs-dark');
  if (saved === 'true') document.documentElement.classList.add('preload-dark');
})();

function initDarkMode() {
  const body = document.body;
  const saved = localStorage.getItem('cs-dark') === 'true';
  if (saved) body.classList.add('dark');

  document.querySelectorAll('.dark-toggle').forEach(btn => {
    btn.setAttribute('aria-label', 'Toggle dark mode');
    btn.setAttribute('role', 'switch');
    btn.setAttribute('aria-checked', saved ? 'true' : 'false');
    btn.addEventListener('click', () => {
      body.classList.toggle('dark');
      const isDark = body.classList.contains('dark');
      localStorage.setItem('cs-dark', isDark);
      document.querySelectorAll('.dark-toggle').forEach(b => b.setAttribute('aria-checked', isDark));
      document.querySelectorAll('.toggle-icon').forEach(i => i.textContent = isDark ? '☀️' : '🌙');
    });
  });
  document.querySelectorAll('.toggle-icon').forEach(i => i.textContent = saved ? '☀️' : '🌙');
}

/* ── NAVBAR ── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  // Scroll shadow
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Hamburger
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', mobileNav.classList.contains('open'));
    });
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
  }

  // Active link
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ── SCROLL ANIMATIONS ── */
function initScrollAnimations() {
  const els = document.querySelectorAll('.animate-on-scroll');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ── SMOOTH COUNTER ANIMATION ── */
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target + (el.dataset.suffix || ''); clearInterval(timer); }
    else el.textContent = Math.floor(start) + (el.dataset.suffix || '');
  }, 16);
}
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target, +e.target.dataset.counter); io.unobserve(e.target); } });
  }, { threshold: 0.5 });
  counters.forEach(el => io.observe(el));
}

/* ── BOOKMARKS (localStorage) ── */
const BOOKMARKS_KEY = 'cs-bookmarks';
function getBookmarks() {
  try { return JSON.parse(localStorage.getItem(BOOKMARKS_KEY)) || []; } catch { return []; }
}
function saveBookmarks(arr) { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(arr)); }
function isBookmarked(id) { return getBookmarks().includes(String(id)); }
function toggleBookmark(id) {
  let bm = getBookmarks();
  const s = String(id);
  if (bm.includes(s)) bm = bm.filter(x => x !== s);
  else bm.push(s);
  saveBookmarks(bm);
  return bm.includes(s);
}

/* ── ARTICLE DATA ── */
const ARTICLES = [
  { id: 1,  num: 'Article 1',  title: 'Name and Territory of the Union', part: 'I', tag: 'Union', snippet: 'India, that is Bharat, shall be a Union of States.', body: '<p>Article 1 declares India to be a Union of States and describes its territory as comprising the territories of the States, Union Territories, and any other territories that may be acquired.</p><h4>Key Points</h4><ul><li>India is called a "Union" not a "Federation" — reflecting that states cannot secede</li><li>The word "Bharat" is the official name in Hindi</li><li>Parliament can alter the areas, boundaries, or names of states</li></ul>', category: 'Union' },
  { id: 2,  num: 'Article 12', title: 'Definition of State', part: 'III', tag: 'Fundamental Rights', snippet: 'Defines "State" for the purposes of enforcing Fundamental Rights.', body: '<p>Article 12 defines the "State" for purposes of Part III. The State includes: (a) the Government and Parliament of India; (b) Government and Legislature of each State; (c) all local authorities; (d) other authorities under the control of the Government of India.</p><h4>Significance</h4><ul><li>Determines who can be held accountable for violating Fundamental Rights</li><li>Courts have expanded this definition over time to include public sector corporations and agencies with government characteristics</li></ul>', category: 'Fundamental Rights' },
  { id: 3,  num: 'Article 13', title: 'Laws Inconsistent with Fundamental Rights', part: 'III', tag: 'Fundamental Rights', snippet: 'Pre-constitutional laws inconsistent with Fundamental Rights are void to the extent of inconsistency.', body: '<p>Article 13 is the guardian of Fundamental Rights. Any law — pre-constitutional or post-constitutional — that takes away or abridges Fundamental Rights is void to the extent of the contravention.</p><h4>Doctrines under Article 13</h4><ul><li><strong>Eclipse Doctrine:</strong> Pre-constitutional laws are dormant (eclipsed), not dead</li><li><strong>Severability Doctrine:</strong> Only the offending part is void, not the whole law</li><li><strong>Waiver:</strong> Fundamental Rights cannot be waived</li></ul>', category: 'Fundamental Rights' },
  { id: 4,  num: 'Article 14', title: 'Right to Equality', part: 'III', tag: 'Fundamental Rights', snippet: 'Equality before law and equal protection of laws to every person.', body: '<p>Article 14 guarantees two rights: (1) Equality before law — borrowed from English common law (negative concept); (2) Equal protection of laws — borrowed from the US Constitution (positive concept).</p><h4>Reasonable Classification</h4><p>Article 14 permits classification if it is based on intelligible differentia and has a rational nexus with the object of the law. Arbitrary classification is prohibited.</p><h4>Landmark Cases</h4><ul><li>E.P. Royappa v. State of TN (1974) — arbitrariness violates equality</li><li>Maneka Gandhi Case (1978) — Article 14 is not water-tight</li></ul>', category: 'Fundamental Rights' },
  { id: 5,  num: 'Article 15', title: 'Prohibition of Discrimination', part: 'III', tag: 'Fundamental Rights', snippet: 'No discrimination on grounds of religion, race, caste, sex, or place of birth.', body: '<p>Article 15 prohibits the State from discriminating against any citizen on grounds only of religion, race, caste, sex, or place of birth. Exceptions include special provisions for women, children, and socially/educationally backward classes.</p><h4>Key Provisions</h4><ul><li>No denial of access to public places, hotels, or shops on these grounds</li><li>93rd Amendment (2005) allows reservation in private educational institutions for backward classes</li><li>103rd Amendment (2019) allows 10% EWS reservation</li></ul>', category: 'Fundamental Rights' },
  { id: 6,  num: 'Article 16', title: 'Equal Opportunity in Public Employment', part: 'III', tag: 'Fundamental Rights', snippet: 'Equality of opportunity for all citizens in matters of public employment.', body: '<p>Article 16 guarantees equality of opportunity in public employment. No citizen shall be discriminated against in government jobs on grounds of religion, race, caste, sex, descent, place of birth or residence.</p><h4>Reservations Permitted</h4><ul><li>SC/ST reservation (Article 16(4))</li><li>77th Amendment (1995) — reservation in promotions for SC/ST</li><li>103rd Amendment (2019) — 10% EWS quota</li></ul>', category: 'Fundamental Rights' },
  { id: 7,  num: 'Article 17', title: 'Abolition of Untouchability', part: 'III', tag: 'Fundamental Rights', snippet: 'Untouchability is abolished and its practice in any form is forbidden and punishable.', body: '<p>Article 17 completely abolishes untouchability in all forms. This right operates both against the State AND private individuals, making it unique among Fundamental Rights.</p><p>The Protection of Civil Rights Act, 1955 provides for punishment for enforcing social disabilities arising from untouchability. This right cannot be suspended even during a National Emergency.</p>', category: 'Fundamental Rights' },
  { id: 8,  num: 'Article 19', title: 'Six Fundamental Freedoms', part: 'III', tag: 'Fundamental Rights', snippet: 'Freedom of speech, assembly, association, movement, residence, and profession.', body: '<p>Article 19 guarantees 6 freedoms to citizens: (a) Speech and expression (b) Peaceful assembly without arms (c) Association (d) Free movement throughout India (e) Residence in any part of India (g) Practice any profession, occupation, trade or business.</p><h4>Reasonable Restrictions</h4><p>These freedoms can be restricted on grounds of sovereignty, integrity, security of the State, public order, decency, morality, contempt of court, defamation, and incitement to offence.</p>', category: 'Fundamental Rights' },
  { id: 9,  num: 'Article 20', title: 'Protection Against Arbitrary Conviction', part: 'III', tag: 'Fundamental Rights', snippet: 'Protection against ex post facto laws, double jeopardy, and self-incrimination.', body: '<p>Article 20 provides three protections: (1) No ex post facto criminal law — cannot be convicted for an act not a crime when committed; (2) Double Jeopardy — cannot be prosecuted and punished for the same offence twice; (3) Self-incrimination — cannot be compelled to be a witness against oneself.</p><p>This right CANNOT be suspended even during a National Emergency.</p>', category: 'Fundamental Rights' },
  { id: 10, num: 'Article 21', title: 'Right to Life and Personal Liberty', part: 'III', tag: 'Fundamental Rights', snippet: 'No person shall be deprived of life or liberty except by procedure established by law.', body: '<p>Article 21 is the most expansive Fundamental Right. The Supreme Court has interpreted it to include: right to live with dignity, right to livelihood, right to health, right to privacy (K.S. Puttaswamy, 2017), right to education, right to speedy trial, right to a clean environment, and much more.</p><h4>Maneka Gandhi (1978)</h4><p>The procedure depriving life/liberty must be fair, just, and reasonable — not merely any procedure prescribed by law. This brought Indian law closer to due process.</p>', category: 'Fundamental Rights' },
  { id: 11, num: 'Article 21A', title: 'Right to Education', part: 'III', tag: 'Fundamental Rights', snippet: 'The State shall provide free and compulsory education to all children aged 6-14 years.', body: '<p>Added by the 86th Amendment Act, 2002, Article 21A makes free and compulsory elementary education a Fundamental Right for children aged 6 to 14 years. It led to the Right of Children to Free and Compulsory Education (RTE) Act, 2009.</p>', category: 'Fundamental Rights' },
  { id: 12, num: 'Article 22', title: 'Protection Against Arbitrary Arrest', part: 'III', tag: 'Fundamental Rights', snippet: 'No person can be detained without being informed of grounds or denied right to legal counsel.', body: '<p>Article 22 provides safeguards against arbitrary arrest: (a) Must be informed of grounds of arrest; (b) Right to consult and be defended by a lawyer; (c) Must be produced before nearest magistrate within 24 hours; (d) Cannot be detained beyond 24 hours without magistrate\'s authority.</p><p>Clauses 4-7 deal with preventive detention laws — detention without trial for national security.</p>', category: 'Fundamental Rights' },
  { id: 13, num: 'Article 32', title: 'Right to Constitutional Remedies', part: 'III', tag: 'Fundamental Rights', snippet: 'The right to move the Supreme Court for enforcement of Fundamental Rights is itself a Fundamental Right.', body: '<p>Dr. Ambedkar called Article 32 the "heart and soul of the Constitution." It gives the right to move the Supreme Court for enforcement of Fundamental Rights through five writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.</p>', category: 'Fundamental Rights' },
  { id: 14, num: 'Article 36-51', title: 'Directive Principles of State Policy', part: 'IV', tag: 'DPSP', snippet: 'Non-justiciable guidelines for governance — the conscience of the Constitution.', body: '<p>Articles 36–51 contain the DPSP — guidelines to the State in making laws. They are non-justiciable (not enforceable in courts) but fundamental in governance. They cover socialistic (Art. 39, 41), Gandhian (Art. 40, 43, 46, 48), and liberal-intellectual (Art. 44, 50) principles.</p>', category: 'DPSP' },
  { id: 15, num: 'Article 51A', title: 'Fundamental Duties', part: 'IVA', tag: 'Duties', snippet: '11 fundamental duties of every Indian citizen — added by 42nd and 86th Amendments.', body: '<p>Article 51A lists 11 duties: abide by the Constitution; cherish national struggle ideals; uphold sovereignty and integrity; defend the country; promote harmony; preserve composite culture; protect natural environment; develop scientific temper; safeguard public property; strive for excellence; and provide education to children (added 2002).</p>', category: 'Duties' },
  { id: 16, num: 'Article 52-78', title: 'The Union Executive', part: 'V', tag: 'Union', snippet: 'Provisions for the President, Vice President, Council of Ministers, and Attorney General.', body: '<p>Part V covers the Union Executive: President (Art. 52-62) as Head of State elected by an Electoral College; Vice President (Art. 63-71) as ex-officio Chairman of Rajya Sabha; Council of Ministers (Art. 74-75) led by Prime Minister with collective responsibility to Lok Sabha; and Attorney General (Art. 76).</p>', category: 'Union' },
  { id: 17, num: 'Article 79-122', title: 'Parliament of India', part: 'V', tag: 'Union', snippet: 'Composition, powers, and procedures of the Parliament — Rajya Sabha and Lok Sabha.', body: '<p>Parliament consists of the President, Rajya Sabha (Council of States — max 250 members, permanent house) and Lok Sabha (House of the People — max 552 members, 5-year term). Article 108 provides for joint sitting in case of deadlock. Money Bills can originate only in Lok Sabha.</p>', category: 'Union' },
  { id: 18, num: 'Article 124-147', title: 'The Supreme Court', part: 'V', tag: 'Judiciary', snippet: 'Establishes the Supreme Court as India\'s apex court with original, appellate, and advisory jurisdiction.', body: '<p>Article 124 establishes the Supreme Court. Jurisdiction includes: Original (disputes between states or Centre-State); Appellate (appeals from High Courts); Advisory (President can refer questions under Art. 143); and Writ (for Fundamental Rights under Art. 32). The collegium system for judicial appointments evolved through case law.</p>', category: 'Judiciary' },
  { id: 19, num: 'Article 245-263', title: 'Distribution of Legislative Powers', part: 'XI', tag: 'Federal', snippet: 'Division of law-making powers using three Lists in the 7th Schedule.', body: '<p>Articles 245–263 divide legislative powers using Schedule 7: Union List (98 subjects — exclusively Parliament); State List (59 subjects — exclusively State Legislatures); Concurrent List (52 subjects — both can legislate). In case of conflict on Concurrent List, Parliament\'s law prevails (doctrine of repugnancy).</p>', category: 'Federal' },
  { id: 20, num: 'Article 352-360', title: 'Emergency Provisions', part: 'XVIII', tag: 'Emergency', snippet: 'National Emergency, President\'s Rule, and Financial Emergency provisions.', body: '<p>Three emergencies: (1) National Emergency (Art. 352) — war, external aggression, or armed rebellion — requires 2/3 special majority; (2) President\'s Rule (Art. 356) — constitutional breakdown in a state — must be approved every 6 months, cannot exceed 3 years; (3) Financial Emergency (Art. 360) — threat to financial stability — never declared in India\'s history.</p>', category: 'Emergency' },
  { id: 21, num: 'Article 368', title: 'Amendment of the Constitution', part: 'XX', tag: 'Amendment', snippet: 'Parliament can amend the Constitution subject to the Basic Structure Doctrine.', body: '<p>Article 368 provides three levels of amendment: Simple majority (for certain matters); Special majority — 2/3rd of members present and voting plus majority of total membership; Special majority plus ratification by at least half of State Legislatures (for federal provisions).</p><h4>Basic Structure Doctrine</h4><p>Established in Kesavananda Bharati (1973) — Parliament cannot amend the basic structure of the Constitution, which includes democracy, secularism, federalism, judicial review, and Fundamental Rights.</p>', category: 'Amendment' },
  { id: 22, num: 'Article 324-329', title: 'Elections', part: 'XV', tag: 'Elections', snippet: 'Provisions for the Election Commission and free and fair elections.', body: '<p>Article 324 vests superintendence, direction, and control of elections in the Election Commission. It oversees elections to Parliament, State Legislatures, and the President and Vice President. Article 326 guarantees universal adult franchise to every citizen above 18 years.</p>', category: 'Elections' },
  { id: 23, num: 'Article 280', title: 'Finance Commission', part: 'XII', tag: 'Finance', snippet: 'Constituted every 5 years to recommend distribution of tax revenues between Centre and States.', body: '<p>Article 280 requires the President to constitute a Finance Commission every five years to recommend: (1) Distribution of net proceeds of taxes between Centre and States; (2) Grants-in-aid to states; (3) Other matters relating to sound finance. The Finance Commission is a quasi-judicial body.</p>', category: 'Finance' },
  { id: 24, num: 'Article 300A', title: 'Right to Property', part: 'XII', tag: 'Rights', snippet: 'No person shall be deprived of their property save by authority of law (legal right, not Fundamental Right).', body: '<p>The Right to Property was originally a Fundamental Right under Articles 19(1)(f) and 31. The 44th Amendment (1978) removed it from Part III and made it a mere legal right under Article 300A. This means it can no longer be enforced directly in the Supreme Court under Article 32.</p>', category: 'Rights' },
  { id: 25, num: 'Article 343-351', title: 'Official Languages', part: 'XVII', tag: 'Language', snippet: 'Hindi in Devanagari script is the official language of the Union of India.', body: '<p>Article 343 designates Hindi in Devanagari script as the official language of the Union. English was to continue for official purposes for 15 years (until 1965), but continues today due to political necessity. The 8th Schedule recognizes 22 official languages. Article 351 directs the Union to spread Hindi.</p>', category: 'Language' },
];

/* ── QUIZ DATA ── */
const QUIZ_DATA = {
  easy: [
    { q: "On which date did the Indian Constitution come into force?", opts: ["15 August 1947","26 November 1949","26 January 1950","2 October 1952"], ans: 2, exp: "The Constitution came into force on 26 January 1950, chosen to commemorate Purna Swaraj Day (1930). This is why we celebrate Republic Day on January 26." },
    { q: "Who is known as the 'Father of the Indian Constitution'?", opts: ["Jawaharlal Nehru","Mahatma Gandhi","Dr. B.R. Ambedkar","Sardar Patel"], ans: 2, exp: "Dr. B.R. Ambedkar chaired the Drafting Committee and is regarded as the principal architect of the Constitution." },
    { q: "The Preamble declares India to be a:", opts: ["Sovereign Socialist Democratic Federation","Sovereign Socialist Secular Democratic Republic","Secular Democratic Monarchy","Federal Parliamentary Republic"], ans: 1, exp: "The Preamble declares India a 'Sovereign Socialist Secular Democratic Republic.' 'Socialist' and 'Secular' were added by the 42nd Amendment (1976)." },
    { q: "Article 21 of the Constitution guarantees:", opts: ["Right to Equality","Right to Freedom of Religion","Right to Life and Personal Liberty","Right to Constitutional Remedies"], ans: 2, exp: "Article 21 guarantees the Right to Life and Personal Liberty and has been interpreted broadly by the Supreme Court to include the right to privacy, dignity, and livelihood." },
    { q: "How many Fundamental Rights are guaranteed by the Indian Constitution?", opts: ["5","6","7","9"], ans: 1, exp: "There are 6 Fundamental Rights: Right to Equality (14-18), Right to Freedom (19-22), Right against Exploitation (23-24), Right to Religion (25-28), Cultural & Educational Rights (29-30), Right to Constitutional Remedies (32)." },
    { q: "Which article is called the 'Heart and Soul' of the Constitution?", opts: ["Article 14","Article 19","Article 21","Article 32"], ans: 3, exp: "Dr. Ambedkar described Article 32 — Right to Constitutional Remedies — as the 'heart and soul of the Constitution.' It allows citizens to directly approach the Supreme Court to enforce Fundamental Rights." },
    { q: "How many schedules does the Indian Constitution currently have?", opts: ["8","10","12","14"], ans: 2, exp: "The Constitution has 12 Schedules. Originally it had 8; schedules were added through various amendments. They contain supplementary details like the Three Lists (7th Schedule) and Anti-Defection Law (10th Schedule)." },
    { q: "What was the total time taken to draft the Indian Constitution?", opts: ["1 year","2 years 7 months","2 years 11 months 18 days","3 years 5 months"], ans: 2, exp: "The Constituent Assembly took 2 years, 11 months, and 18 days to draft the Constitution, holding 11 sessions over 165 working days." },
    { q: "Which Part of the Constitution contains the Directive Principles of State Policy?", opts: ["Part III","Part IV","Part IVA","Part V"], ans: 1, exp: "Part IV (Articles 36-51) contains the Directive Principles of State Policy — non-justiciable guidelines for governance that serve as the conscience of the Constitution." },
    { q: "The 8th Schedule of the Constitution lists:", opts: ["Union Territories","Scheduled Castes","Official Languages","Panchayat Powers"], ans: 2, exp: "The 8th Schedule lists 22 officially recognized languages of India, including Hindi, Bengali, Tamil, Telugu, Kannada, Malayalam, and others." },
  ],
  medium: [
    { q: "The Basic Structure Doctrine was established in which landmark case?", opts: ["Golaknath Case (1967)","Kesavananda Bharati Case (1973)","Minerva Mills Case (1980)","Maneka Gandhi Case (1978)"], ans: 1, exp: "The Basic Structure Doctrine was laid down by a 13-judge bench in Kesavananda Bharati v. State of Kerala (1973). It held that Parliament cannot amend the basic structure of the Constitution." },
    { q: "Which amendment added 'Socialist' and 'Secular' to the Preamble?", opts: ["36th Amendment","40th Amendment","42nd Amendment","44th Amendment"], ans: 2, exp: "The 42nd Constitutional Amendment Act, 1976 added 'Socialist', 'Secular', and 'Integrity' to the Preamble. It is also called the 'Mini Constitution' due to the sweeping changes it made." },
    { q: "Habeas Corpus as a writ means:", opts: ["We command","You shall have the body","By what authority","To be certified"], ans: 1, exp: "Habeas Corpus means 'You shall have the body.' It directs the person detaining someone to produce the detained person before the court. It is a powerful remedy against illegal detention." },
    { q: "Article 356 provides for:", opts: ["National Emergency","Financial Emergency","President's Rule in States","Suspension of Fundamental Rights"], ans: 2, exp: "Article 356 provides for President's Rule (State Emergency) when the constitutional machinery in a state fails. It must be approved by Parliament every 6 months and cannot exceed 3 years." },
    { q: "The Anti-Defection Law is contained in which Schedule?", opts: ["8th Schedule","9th Schedule","10th Schedule","11th Schedule"], ans: 2, exp: "The 10th Schedule (added by the 52nd Amendment, 1985) contains the Anti-Defection Law, which provides for disqualification of MPs and MLAs who defect from their political parties." },
    { q: "Universal Adult Franchise in India means the right to vote is available to every citizen above:", opts: ["18 years","21 years","25 years","No age limit specified"], ans: 0, exp: "The 61st Amendment Act (1988) reduced the voting age from 21 to 18 years. Article 326 now guarantees the right to vote to every citizen who is not less than 18 years of age." },
    { q: "Which article empowers the President to seek the Supreme Court's advisory opinion?", opts: ["Article 131","Article 136","Article 142","Article 143"], ans: 3, exp: "Article 143 grants advisory jurisdiction to the Supreme Court. The President may refer a question of law or fact of public importance to the Supreme Court for its opinion. This opinion is advisory and not binding." },
    { q: "The Right to Property was removed from the Fundamental Rights by which amendment?", opts: ["42nd Amendment","44th Amendment","52nd Amendment","86th Amendment"], ans: 1, exp: "The 44th Amendment Act, 1978 removed the Right to Property from Part III (Fundamental Rights) and made it a legal right under Article 300A. It deleted Articles 19(1)(f) and 31." },
    { q: "The Concurrent List in Schedule 7 deals with subjects on which:", opts: ["Only Parliament can legislate","Only States can legislate","Both Parliament and States can legislate","Only President can legislate"], ans: 2, exp: "The Concurrent List (52 subjects) contains subjects on which both Parliament and State Legislatures can legislate. In case of conflict, Parliament's law prevails (doctrine of repugnancy — Article 254)." },
    { q: "Article 17 of the Constitution abolishes:", opts: ["Forced Labour","Child Labour","Untouchability","Caste System"], ans: 2, exp: "Article 17 abolishes untouchability in all forms and makes its practice a punishable offence. This article applies against both the State AND private individuals, making it unique among Fundamental Rights." },
  ],
  hard: [
    { q: "In which year did Nehru move the Objectives Resolution that formed the basis of the Preamble?", opts: ["1945","1946","1947","1948"], ans: 1, exp: "Nehru moved the historic Objectives Resolution on December 13, 1946 in the first week of the Constituent Assembly's proceedings. It formed the philosophical and conceptual basis of the Preamble." },
    { q: "The concept of Judicial Review in India is primarily inspired by which country's constitution?", opts: ["United Kingdom","Ireland","USA","Canada"], ans: 2, exp: "India's concept of Judicial Review — courts striking down laws that violate the Constitution — is primarily inspired by the USA. However, India's review is narrower in scope than the American due process standard." },
    { q: "Which doctrine states that if a part of a law is unconstitutional, only that part is void?", opts: ["Doctrine of Eclipse","Doctrine of Waiver","Doctrine of Severability","Doctrine of Colourable Legislation"], ans: 2, exp: "The Doctrine of Severability (or Separability) states that if an unconstitutional part of a law can be separated from the valid part, only the offending part is void. The rest of the law remains valid." },
    { q: "In K.S. Puttaswamy v. Union of India (2017), the Supreme Court held that right to privacy is a fundamental right under:", opts: ["Article 19 alone","Article 21 alone","Articles 14, 19 and 21 together","Article 32"], ans: 2, exp: "The 9-judge bench in K.S. Puttaswamy (2017) unanimously held that the right to privacy is a fundamental right flowing from Articles 14, 19, and 21 read together — not just Article 21 alone." },
    { q: "Which article was described by Dr. Ambedkar himself as 'the most criticized article of the Constitution'?", opts: ["Article 32","Article 356","Article 19","Article 370"], ans: 1, exp: "Dr. Ambedkar described Article 356 (President's Rule) as 'a dead letter' that he hoped would never be used, calling it the most criticized article. It has been invoked over 100 times in India's history." },
    { q: "The 'Doctrine of Eclipse' under Article 13 means:", opts: ["Void pre-constitutional laws cannot be revived","Pre-constitutional laws are dormant but can be revived if the right is amended","Post-constitutional laws violating rights are eclipsed","Parliament can override Fundamental Rights during eclipse"], ans: 1, exp: "The Doctrine of Eclipse (Bhikaji v. State of MP, 1955) holds that a pre-constitutional law inconsistent with Fundamental Rights is not dead but merely dormant (eclipsed). If the Fundamental Right is later amended, the eclipsed law can spring back to life." },
    { q: "The concept of 'Procedure Established by Law' in Article 21 is borrowed from which country?", opts: ["USA","UK","Japan","Ireland"], ans: 2, exp: "The phrase 'Procedure Established by Law' in Article 21 is borrowed from the Japanese Constitution of 1946. In contrast, the US uses 'Due Process of Law.' However, Maneka Gandhi (1978) made the Indian standard closer to due process." },
    { q: "The 9th Schedule was introduced to primarily protect:", opts: ["Panchayat laws","Land reform and zamindari abolition laws","Anti-Defection provisions","Language policy laws"], ans: 1, exp: "The 9th Schedule (introduced by the 1st Amendment, 1951) was created to protect land reform and zamindari abolition laws from judicial review on grounds of violating Fundamental Rights. The Coelho Case (2007) held that post-April 24, 1973 additions can be reviewed if they violate basic structure." },
    { q: "Under Article 143, the Supreme Court's advisory opinion is:", opts: ["Binding on the President","Binding on Parliament","Binding on all courts","Advisory and not binding"], ans: 3, exp: "Under Article 143, the Supreme Court's advisory opinion is not binding on the President or any court. The President may or may not act on the opinion. The Supreme Court also has the discretion to refuse to give an opinion." },
    { q: "The 'Basic Structure' of the Constitution was first implicitly recognized in which pre-Kesavananda case?", opts: ["Shankari Prasad (1951)","Golaknath (1967)","Rustom Cavasjee Cooper (1970)","Sajjan Singh (1964)"], ans: 1, exp: "In Golaknath v. State of Punjab (1967), the Supreme Court held (by 6:5) that Parliament cannot amend Fundamental Rights at all — laying the groundwork for the Basic Structure doctrine that was formally articulated in Kesavananda Bharati (1973)." },
  ]
};

/* ── LANDMARK CASES ── */
const CASES = [
  { id: 1, name: "Kesavananda Bharati v. State of Kerala", year: 1973, article: "Article 368", category: "Amendment", desc: "A 13-judge bench held that Parliament cannot amend the 'basic structure' of the Constitution. This remains the most significant constitutional case in India, establishing the Basic Structure Doctrine that protects democracy, secularism, and judicial review from Parliamentary amendment." },
  { id: 2, name: "Maneka Gandhi v. Union of India", year: 1978, article: "Article 21", category: "Fundamental Rights", desc: "Expanded Article 21 by holding that any procedure depriving life or liberty must be fair, just, and reasonable — not merely any procedure prescribed by law. Brought Indian law close to the American Due Process standard and broke down compartmentalization of Fundamental Rights." },
  { id: 3, name: "Indra Sawhney v. Union of India", year: 1992, article: "Article 16", category: "Reservation", desc: "Upheld the 27% OBC reservation (Mandal Commission) but capped total reservation at 50% and excluded the 'creamy layer.' Established that reservation in promotions (Art. 16(4A)) needs quantifiable data showing backwardness and inadequate representation." },
  { id: 4, name: "S.R. Bommai v. Union of India", year: 1994, article: "Article 356", category: "Emergency", desc: "Landmark ruling that placed significant constraints on the use of President's Rule (Article 356). The Court held that the floor of the Vidhan Sabha, not the Governor's report, is the proper test of a government's majority, preventing misuse of Art. 356 by the Centre." },
  { id: 5, name: "Vishaka v. State of Rajasthan", year: 1997, article: "Article 19, 21", category: "Fundamental Rights", desc: "Laid down binding guidelines on prevention of sexual harassment at the workplace — the 'Vishaka Guidelines' — as an enforceable Fundamental Right under Articles 14, 19(1)(g), and 21. These were later codified into the POSH Act, 2013." },
  { id: 6, name: "K.S. Puttaswamy v. Union of India", year: 2017, article: "Article 21", category: "Privacy", desc: "A unanimous 9-judge bench held that the right to privacy is a fundamental right protected under Articles 14, 19, and 21. Overruled M.P. Sharma (1954) and Kharak Singh (1962). This case has wide implications for data protection legislation and digital rights." },
  { id: 7, name: "Navtej Singh Johar v. Union of India", year: 2018, article: "Articles 14, 15, 19, 21", category: "LGBTQ Rights", desc: "A 5-judge bench unanimously struck down Section 377 of the IPC to the extent it criminalized consensual same-sex relations between adults. Held that sexual orientation is an essential attribute of identity protected by Fundamental Rights." },
  { id: 8, name: "Shayara Bano v. Union of India", year: 2017, article: "Article 14, 25", category: "Personal Law", desc: "A 5-judge bench declared the practice of instant Triple Talaq (talaq-e-biddat) unconstitutional by a 3:2 majority. The Muslim Women (Protection of Rights on Marriage) Act, 2019 subsequently criminalized the practice." },
  { id: 9, name: "ADM Jabalpur v. Shivkant Shukla", year: 1976, article: "Article 21", category: "Emergency", desc: "During the Emergency (1975-77), the Supreme Court held (4:1) that the right to life under Article 21 can be suspended during a National Emergency. Justice H.R. Khanna dissented, later regarded as one of the most courageous dissents in Indian constitutional history. The 44th Amendment (1978) overturned this by making Articles 20 and 21 non-suspendable." },
  { id: 10, name: "Minerva Mills v. Union of India", year: 1980, article: "Articles 31C, 368", category: "Amendment", desc: "The Supreme Court struck down Clauses 4 and 5 of the 42nd Amendment that had given Parliament unlimited power to amend the Constitution. Held that 'limited amending power' is itself a basic feature of the Constitution, reaffirming Kesavananda Bharati." },
  { id: 11, name: "Olga Tellis v. Bombay Municipal Corporation", year: 1985, article: "Article 21", category: "Livelihood", desc: "Held that the right to livelihood is part of the right to life under Article 21. Pavement dwellers cannot be evicted without following due process since eviction would destroy their means of earning a livelihood. Established socio-economic dimensions of Article 21." },
  { id: 12, name: "I.R. Coelho v. State of Tamil Nadu", year: 2007, article: "Articles 13, 31B", category: "Judicial Review", desc: "A 9-judge bench held that laws placed in the 9th Schedule after April 24, 1973 (the date of Kesavananda Bharati) can be subject to judicial review if they violate the basic structure of the Constitution, limiting the immunity provided by the 9th Schedule." },
];

/* ── AMENDMENTS DATA ── */
const AMENDMENTS = [
  { num: "1st", year: 1951, title: "Land Reforms Protection", desc: "Added the 9th Schedule to protect land reform laws from judicial review. Added Art. 15(4) for backward class reservations in education. Restricted freedom of speech in public interest.", why: "Courts had struck down zamindari abolition laws as violating Fundamental Rights; this amendment protected agrarian reform." },
  { num: "7th", year: 1956, title: "Reorganization of States", desc: "Reorganized states on linguistic lines following the States Reorganisation Act. Introduced the concept of Union Territories. Removed the distinction between Part A, B, C, and D States.", why: "The Fazl Ali Commission recommended reorganization of states based on language, leading to creation of linguistic states." },
  { num: "24th", year: 1971, title: "Parliament's Power to Amend Rights", desc: "Overruled the Golaknath judgment by confirming Parliament's unlimited power to amend any provision of the Constitution including Fundamental Rights. Made assent by President mandatory on Constitutional Amendment Bills.", why: "To overcome the Supreme Court's ruling in Golaknath (1967) that Fundamental Rights cannot be amended." },
  { num: "25th", year: 1971, title: "Right to Property Amendment", desc: "Substituted 'amount' for 'compensation' in Article 31 for acquisition of property. Inserted Article 31C to give precedence to DPSP Art. 39(b) and (c) over Articles 14, 19, and 31.", why: "To allow the State to implement socialist economic policies on property distribution without judicial interference." },
  { num: "42nd", year: 1976, title: "Mini Constitution", desc: "Added 'Socialist', 'Secular', and 'Integrity' to Preamble. Added Part IVA (Fundamental Duties, Art. 51A). Extended Lok Sabha/Vidhan Sabha terms from 5 to 6 years. Gave precedence to DPSP over Fundamental Rights. Added administrative tribunals.", why: "Enacted during the Emergency (1975-77) to make sweeping changes to governance structures. Many provisions were later diluted by the 44th Amendment." },
  { num: "44th", year: 1978, title: "Restoration of Rights Post-Emergency", desc: "Deleted the Right to Property from Fundamental Rights (made legal right under Art. 300A). Restored Lok Sabha term to 5 years. Made Arts. 20 and 21 non-suspendable even during Emergency. Restored press freedom provisions.", why: "Post-Emergency correction to undo the excesses of the 42nd Amendment and protect rights from Emergency misuse." },
  { num: "52nd", year: 1985, title: "Anti-Defection Law", desc: "Added the 10th Schedule to the Constitution — the Anti-Defection Law. A member of Parliament or State Legislature can be disqualified if they voluntarily give up party membership or vote against party directions.", why: "Rampant 'aaya ram gaya ram' political defections were causing governmental instability, necessitating constitutional protection." },
  { num: "61st", year: 1988, title: "Voting Age Reduction", desc: "Reduced the minimum voting age from 21 to 18 years under Article 326. India thus extended the franchise to an additional crore of young citizens.", why: "To empower the youth who are affected by government policies but had no say in choosing their representatives until age 21." },
  { num: "73rd", year: 1992, title: "Panchayati Raj", desc: "Added Part IX (Panchayats) and the 11th Schedule. Made Panchayati Raj institutions constitutional. Provided for 3-tier structure, 5-year terms, reservation for women (1/3rd), SC/ST, and State Finance Commissions.", why: "To decentralize power and give constitutional status to local self-government in rural areas, fulfilling Gandhi's vision." },
  { num: "74th", year: 1992, title: "Urban Local Bodies", desc: "Added Part IXA (Municipalities) and the 12th Schedule. Constitutional status to urban local bodies (Municipalities, Town Committees, Nagar Panchayats). Reservation for women (1/3rd), Ward Committees, State Finance Commissions.", why: "To extend democratic decentralization to urban areas and give constitutional backing to city governance." },
  { num: "86th", year: 2002, title: "Right to Education", desc: "Added Article 21A making elementary education (6-14 years) a Fundamental Right. Added Art. 51A(k) — duty to provide education to children. Amended Art. 45 to provide early childhood care and education for children below 6.", why: "India's abysmally low literacy rates necessitated making education a constitutional right to compel the State to universalize elementary education." },
  { num: "103rd", year: 2019, title: "EWS Reservation", desc: "Added 10% reservation for Economically Weaker Sections (EWS) in government jobs (Art. 16(6)) and educational institutions (Art. 15(6)). EWS defined as those not covered under existing reservation with annual family income below ₹8 lakh.", why: "To provide reservation benefits to economically poor individuals from the general category who do not benefit from existing caste-based reservations." },
];

/* ── NEWS DATA ── */
const NEWS = [
  { id: 1, icon: '⚖️', theme: 's', title: 'Supreme Court Upholds EWS Reservation in Janhit Abhiyan Case', date: 'November 3, 2022', category: 'Judiciary', latest: true, desc: 'A 3:2 Constitution Bench upheld the 103rd Constitutional Amendment providing 10% reservation for Economically Weaker Sections (EWS) in government jobs and educational institutions, holding it does not violate the basic structure of the Constitution.' },
  { id: 2, icon: '🏛️', theme: 'n', title: 'Supreme Court Upholds Abrogation of Article 370 of J&K', date: 'December 11, 2023', category: 'Constitutional', latest: true, desc: 'A 5-judge Constitution Bench unanimously upheld the abrogation of Article 370, affirming the Centre\'s power to reorganize Jammu & Kashmir. The Court directed restoration of statehood and ordered elections by September 2024.' },
  { id: 3, icon: '📜', theme: 'g', title: 'Right to Privacy: India Enacts Digital Personal Data Protection Act', date: 'August 11, 2023', category: 'Legislation', latest: true, desc: 'Parliament passed the Digital Personal Data Protection Act, 2023, the first comprehensive data protection law in India, implementing the Supreme Court\'s landmark ruling in K.S. Puttaswamy (2017) that privacy is a fundamental right.' },
  { id: 4, icon: '🗳️', theme: 's', title: 'Election Commission Gets Strengthened Independence in New Appointment Law', date: 'March 2024', category: 'Elections', latest: false, desc: 'Following the Supreme Court\'s ruling in Anoop Baranwal (2023), Parliament enacted the Chief Election Commissioner and Other Election Commissioners Act, 2023, changing the appointment process to a three-member panel including the Prime Minister, Law Minister, and a Leader of Opposition.' },
  { id: 5, icon: '🌿', theme: 'g', title: 'Right to Clean Environment Reaffirmed by Supreme Court in Climate Case', date: 'April 2024', category: 'Environment', latest: false, desc: 'The Supreme Court held that citizens have a right against adverse effects of climate change under Articles 14 and 21, directing the Centre to frame national policies to protect vulnerable communities from climate displacement.' },
  { id: 6, icon: '👩‍⚖️', theme: 'n', title: 'Women\'s Reservation Act: 33% Seats Reserved in Parliament and State Assemblies', date: 'September 2023', category: 'Constitutional', latest: false, desc: 'The Constitution (106th Amendment) Act, 2023 reserves 33% seats for women in the Lok Sabha, State Assemblies, and the Delhi Legislative Assembly. The reservation will come into effect after the first delimitation following the next Census.' },
];

/* ── RENDER NAVBAR (shared) ── */
function renderNavbar(activePage) {
  const pages = [
    ['index.html','Home'],['about.html','About'],['preamble.html','Preamble'],
    ['articles.html','Articles'],['categories.html','Categories'],['quiz.html','Quiz'],
    ['cases.html','Cases'],['amendments.html','Amendments'],['news.html','News'],
    ['rights.html','Rights'],['contact.html','Contact']
  ];
  const links = pages.map(([href, label]) =>
    `<a href="${href}" class="${href === activePage ? 'active' : ''}">${label}</a>`
  ).join('');
  return `
  <div class="tricolor-bar"></div>
  <nav class="navbar" role="navigation" aria-label="Main navigation">
    <a href="index.html" class="nav-logo" aria-label="Samvidhan Home">
      <span>Sam</span>vidhan
    </a>
    <div class="nav-links" role="menubar">${links}</div>
    <div class="nav-actions">
      <button class="dark-toggle" aria-label="Toggle dark mode" role="switch"><span class="toggle-icon">🌙</span></button>
      <button class="hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
  <nav class="mobile-nav" id="mobile-nav" role="navigation" aria-label="Mobile navigation">
    ${pages.map(([href, label]) => `<a href="${href}" class="${href === activePage ? 'active' : ''}">${label}</a>`).join('')}
  </nav>`;
}

function renderFooter() {
  return `
  <footer role="contentinfo">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>Sam<span>vidhan</span></h3>
          <p>An educational platform dedicated to making the Indian Constitution accessible to every citizen. Know your rights, understand your duties, and participate in democracy.</p>
        </div>
        <div class="footer-col">
          <h4>Explore</h4>
          <a href="index.html">Home</a>
          <a href="about.html">About</a>
          <a href="preamble.html">Preamble</a>
          <a href="articles.html">Articles Explorer</a>
        </div>
        <div class="footer-col">
          <h4>Learn</h4>
          <a href="categories.html">Categories</a>
          <a href="quiz.html">Take the Quiz</a>
          <a href="cases.html">Landmark Cases</a>
          <a href="amendments.html">Amendments</a>
        </div>
        <div class="footer-col">
          <h4>More</h4>
          <a href="news.html">Constitutional News</a>
          <a href="rights.html">Know Your Rights</a>
          <a href="contact.html">Contact Us</a>
          <a href="https://legislative.gov.in" target="_blank" rel="noopener">Official Text</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 Samvidhan. For educational purposes only.</span>
        <span class="tricolor-text"><span>जय</span> <span>हिन्द</span> <span>🇮🇳</span></span>
      </div>
    </div>
  </footer>`;
}

/* ── INIT ALL ── */
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initNavbar();
  initScrollAnimations();
  initCounters();
  // Page-specific init
  if (typeof pageInit === 'function') pageInit();
});
