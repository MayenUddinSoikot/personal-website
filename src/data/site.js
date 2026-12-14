// ─────────────────────────────────────────────────────────────
// ALL SITE CONTENT LIVES HERE. Edit this file to update the site.
// Blog posts live in src/content/blog/*.md
// Photos go in public/photos/ ; your CV goes in public/cv.pdf
// ─────────────────────────────────────────────────────────────

// Site look: 'coastal' | 'soc' | 'clean'
export const style = 'coastal';

export const person = {
  name: 'Mayen Uddin',
  role: 'Cybersecurity Engineer · GRC · Networking & AI', // keep it to the 1–2 titles you apply for most
  location: 'Perth, Western Australia',
  summary:
    'I secure networks and help organisations meet frameworks like ISO 27001 and the Essential Eight. Replace this with two sentences and one result you are proud of.',
  availability: 'Open to full-time roles in Perth or remote', // set to '' to hide
  email: 'you@example.com',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-handle' },
    { label: 'GitHub', url: 'https://github.com/MayenUddinSoikot' },
  ],
  cv: '/cv.pdf',
  photo: '', // e.g. '/photos/me.jpg' — leave empty to show initials
};

export const about = [
  'Who you are in plain words: where you grew up, what you studied, what got you into your field.',
  'What you are working on right now, and what kind of team or problem you want to work on next.',
  'Outside work: photography, music, films — the rest of this page.',
];

export const projects = [
  {
    title: 'Home SOC lab: detecting attacks with a SIEM',
    tag: 'Lab · Blue team',
    problem: 'build a small network and prove I can detect common attacks end to end.',
    did: 'deployed a SIEM and EDR agents, simulated attacks, wrote detection rules mapped to MITRE ATT&CK.',
    result: '12 detection rules, each with a write-up of what it catches and its false-positive rate.',
    links: [{ label: 'Write-up', url: '#' }, { label: 'GitHub', url: '#' }],
  },
  {
    title: 'Essential Eight gap assessment',
    tag: 'GRC',
    problem: 'a small business needed to know where it stood against the ASD Essential Eight.',
    did: 'assessed maturity for each of the eight controls and wrote a prioritised remediation plan.',
    result: 'moved from Maturity Level 0 to 1 on six controls in three months.',
    links: [{ label: 'Redacted report', url: '#' }],
  },
  {
    title: 'Network segmentation redesign',
    tag: 'Networking',
    problem: 'a flat network meant one compromised laptop could reach every server.',
    did: 'designed VLANs and firewall rules, tested them, documented the change.',
    result: 'cut reachable hosts from a user device by 90%.',
    links: [{ label: 'Diagram & notes', url: '#' }],
  },
  {
    title: 'AI-assisted phishing triage',
    tag: 'AI · Security',
    problem: 'reported phishing emails piled up faster than analysts could review them.',
    did: 'built a classifier that scores reported emails and explains its reasons.',
    result: 'reached 94% precision on a held-out set; analysts review the top-scored first.',
    links: [{ label: 'Code', url: '#' }],
  },
  {
    title: 'CTF and lab profiles',
    tag: 'Hands-on',
    problem: 'Proof of practice: rankings and completed paths on hands-on platforms.',
    did: 'Link your TryHackMe, Hack The Box or similar profiles here.',
    result: 'Your rank or number of rooms/boxes completed.',
    links: [{ label: 'Profile', url: '#' }],
  },
];

export const experience = [
  { when: '2024 – now', what: 'Job title', where: 'Company, Perth', note: 'One line on scope and your biggest result.' },
  { when: '2022 – 2024', what: 'Job title', where: 'Company', note: 'One line on scope and your biggest result.' },
];

export const education = [
  { when: '2018 – 2021', what: 'Degree name', where: 'University' },
];

export const certifications = [
  { what: 'Certification name (link to verify)', where: 'Issuer', when: '2025', url: '#' },
  { what: 'Certification name', where: 'Issuer', when: '2024', url: '#' },
  { what: 'In progress: certification name', where: 'Issuer', when: 'Exam booked 2026', url: '#' },
];

export const frameworks = ['ISO/IEC 27001', 'NIST CSF 2.0', 'ASD Essential Eight', 'Australian ISM', 'MITRE ATT&CK'];

export const skills = ['SIEM', 'Firewalls & VLANs', 'Incident response', 'Risk assessment', 'Python', 'Cloud security'];

export const business = {
  name: 'Your business name',
  pitch: 'What the business does, for whom, in one sentence.',
  details: 'Since when, what you are responsible for, and one proof point (clients, revenue band, growth, a launch).',
  url: '#',
};

// Put real photos in public/photos/ and list them here (JPG/WebP, ~2000px wide is plenty).
export const photos = [
  { src: '/photos/p1.svg', alt: 'Photo 1', caption: 'Cottesloe at dusk' },
  { src: '/photos/p2.svg', alt: 'Photo 2', caption: 'Kings Park' },
  { src: '/photos/p3.svg', alt: 'Photo 3', caption: 'Wheatbelt road' },
  { src: '/photos/p4.svg', alt: 'Photo 4', caption: 'Rottnest morning' },
  { src: '/photos/p5.svg', alt: 'Photo 5', caption: 'City lights' },
  { src: '/photos/p6.svg', alt: 'Photo 6', caption: 'Pinnacles' },
];

// Paste your playlist link, e.g. https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M
export const spotifyPlaylist = '';

export const movies = [
  { title: 'Film title', year: '', why: 'One line on why you love it.' },
  { title: 'Film title', year: '', why: 'One line on why you love it.' },
  { title: 'Film title', year: '', why: 'One line on why you love it.' },
  { title: 'Film title', year: '', why: 'One line on why you love it.' },
  { title: 'Film title', year: '', why: 'One line on why you love it.' },
  { title: 'Film title', year: '', why: 'One line on why you love it.' },
];
