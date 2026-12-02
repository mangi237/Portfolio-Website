import {
  Article,
  OperationalStatus,
  PitchTelemetry,
  PressArticle,
  SkillItem,
  TrophyItem,
  WebLinkItem,
} from '../types';

export const IMAGES = {
  portrait: '/assets/aistudio/WhatsApp_Image_2026-08-15_at_02.49.47_64ed4e76.jpeg',
  midnightDesk: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_23.35.48__1__16e50166.jpeg',
  keynoteStage: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_23.35.48_0c09a56e.jpeg',
  panelistStage: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_23.35.49__1__97578daa.jpeg',
  crystalTrophies: '/assets/aistudio/WhatsApp_Image_2026-12-01_at_23.35.49_f0e84a65.jpeg',
  nanolabsLogo: '/assets/aistudio/logoNano_aa72eec6.png',
  pitchAction: '/assets/aistudio/1000382723_72bc17d3ca69b2f61729119f2e89091d-15_09_2025__13_56_32_b84cc74c.jpg',
  auntyBea: '/src/assets/images/aunty_bea_learning_1796174262728.jpg',
} as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/mangi237',
  x: 'https://x.com/mangilerine',
  instagram: 'https://www.instagram.com/mangilerinelasliejr/',
  tiktok: 'https://www.tiktok.com/@khidmangi',
  linkedin: 'https://www.linkedin.com/search/results/all/?keywords=Mangi%20Lerine%20Laslie%20Jr',
} as const;

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'smcon-2026-lead',
    title:
      'Pitching nanoLabs at SMCon 2026: Why Diagnostic Healthcare in Douala Needed a Re-imagining',
    excerpt:
      "From high school notebooks to winning the Startup Pitch Contest. How solving diagnostic delays in Cameroon became my obsession, what happened when our test engine processed 400 patient records in 8 seconds, and why teenage audacity is Africa's strongest currency.",
    content: `From high school notebooks in Douala to stepping onto the Silicon Mountain Conference stage in Buea, nanoLabs started with a simple frustration: why do patients still wait days for paper lab slips when clinics already run digital spreadsheets?

### Re-imagining Clinical Turnaround
When we started prototyping **nanoLabs Healthcare & LIMS Diagnostic Hub**, our goal wasn't flashy dashboards—it was reliable sample tracking on intermittent 3G connections.

> "Every millisecond saved in diagnostic verification means a family gets answers sooner and clinicians spend time treating, not searching."

During our live SMCon 2026 stress test, our Next.js + Supabase indexing pipeline processed **400 anonymized patient lab records in 8 seconds** with barcode verification and SMS status alerts.

### Key Architectural Takeaways
- Offline-first sample barcode queue for peripheral clinics
- Zero-trust lab test result verification with cryptographic hashes
- Instant WhatsApp & SMS notification webhooks for patients

Teenage audacity isn't naivety—it is the refusal to accept broken everyday workflows as permanent.`,
    category: 'healthtech',
    categoryLabel: 'Startup Pitch Win',
    date: 'February 18, 2026',
    readTime: '5 min read',
    badgeText: "🏆 1st Place SMCon '26 • Featured",
    cornerTag: 'Douala, CM',
    imageUrl: IMAGES.keynoteStage,
    imageAlt: 'Mangi Lerine Laslie Jr speaking on stage at SMCon 2026',
    featured: true,
    slug: 'pitching-nanolabs-smcon-2026',
  },
  {
    id: 'late-nights-eneza',
    title: 'Late Nights, Grace & 10,000 Users: Lessons from Developing Eneza',
    excerpt:
      'Behind the neon screen glows and late coffee runs. What broke when real clinics started querying real patient symptoms, database concurrency deadlocks, and the spiritual conviction keeping us calm.',
    content: `At 3:45 AM in Douala, the street outside goes quiet and the neon desk lamp becomes your whole world. That was when **Eneza AdTech Network** crossed 10,000 Android downloads.

### Scaling Past First-Week Chaos
Nothing tests your Firebase Realtime Database rules and MTN MoMo webhook handlers like thousands of students claiming status payouts simultaneously.

> "To be loved by grace means staying calm when production logs turn red—debug systematically, protect user trust, and ship the patch."

### What We Fixed at 3 AM
- Idempotent payout ledger tokens to eliminate duplicate mobile money requests
- Aggressive local caching in Flutter so low-end Android devices stay responsive
- Automated Cypress and Postman CLI smoke checks before every midnight release`,
    category: 'dev',
    categoryLabel: '💻 Dev & QA Notes',
    date: 'Jan 29, 2026',
    readTime: '7 min read',
    badgeText: '10k Users',
    cornerTag: '03:45 AM Session',
    imageUrl: IMAGES.midnightDesk,
    imageAlt: 'Late night software development workspace in Douala with laptop running code and To Be Loved By Grace display',
    slug: 'late-nights-grace-10000-users-eneza',
  },
  {
    id: 'right-back-architect',
    title: 'Why Being a Right Back Makes Me a Better Software Architect',
    excerpt:
      'Covering the entire touchline requires defensive anticipation and sudden counter-attacking speed. How overlapping runs mirror asynchronous microservices and team defensive recovery.',
    content: `People separate football from software engineering, yet playing **#2 Right Back** and **Winger** is the cleanest systems-design classroom I have ever stepped into.

### The Overlap Timing Problem
An overlapping fullback who sprints too early clogs the passing lane; sprint too late and the counter-attack dies. Asynchronous event queues work the exact same way.

> "You read the midfielder's shoulder check, time the run off the ball, and arrive in space at full speed."

### Defensive Recovery = Production QA
When possession flips in minute 82, you sprint 60 meters back into your defensive channel. That instinct—never leaving an unmonitored flank—is identical to writing regression tests before pushing to main.`,
    category: 'tactics',
    categoryLabel: '⚽ Football & Flank Tactics',
    date: 'Jan 14, 2026',
    readTime: '4 min read',
    badgeText: 'Strategy & System',
    cornerTag: '#2 Right Back Mentality',
    imageUrl: IMAGES.pitchAction,
    imageAlt: 'Mangi Lerine Laslie Jr on the pitch during matchday action near MTN Elite Football banner',
    slug: 'right-back-software-architect',
  },
  {
    id: 'aunty-bea-literacy',
    title: 'Aunty Bea Learning: Teaching 50+ Elders Digital Literacy',
    excerpt:
      'Co-founding an adult education movement in Douala with my grandmother. When grandma sent her first digital mobile transfer, it beat any enterprise software deployment milestone.',
    content: `Before building diagnostic software or mobile marketplaces, my grandmother and I co-founded **Aunty Bea Learning** right in our neighborhood.

### Designing for Zero Fear
Most tech tutorials assume you already know what a browser tab or PIN prompt means. We threw out jargon and built large-type visual guides for reading, smartphone safety, and Mobile Money verification.

> "Seeing 50+ elders confidently navigate digital tools reminded me who technology is actually supposed to serve."

### Impact Highlights
- Over 50 adult learners trained in Douala community workshops
- Bite-sized video lessons shared across local family WhatsApp groups
- Practical fraud-prevention drills for everyday mobile transactions`,
    category: 'community',
    categoryLabel: '🌱 Community & Aunty Bea',
    date: 'Dec 22, 2025',
    readTime: '6 min read',
    badgeText: 'Social Impact',
    cornerTag: '50+ Elders Reached',
    imageUrl: IMAGES.auntyBea,
    imageAlt: 'Elderly woman smiling warmly looking at a tablet screen guided by a young tech student in Douala',
    slug: 'aunty-bea-learning-elders-digital-literacy',
  },
];

export const INITIAL_SKILLS: SkillItem[] = [
  {
    id: 'ts',
    abbr: 'TS',
    name: 'TypeScript',
    subtitle: 'Strict Typed APIs',
    categories: ['languages'],
    colorClass: 'text-primary-container',
  },
  {
    id: 'py',
    abbr: 'Py',
    name: 'Python',
    subtitle: 'Automation & Data',
    categories: ['languages'],
    colorClass: 'text-tertiary',
  },
  {
    id: 'c',
    abbr: 'C',
    name: 'C Language',
    subtitle: 'Low-Level Memory',
    categories: ['languages'],
    colorClass: 'text-on-surface',
  },
  {
    id: 'dart',
    abbr: 'Dt',
    name: 'Dart / Flutter',
    subtitle: 'Cross-Platform UI',
    categories: ['languages', 'frontend'],
    colorClass: 'text-secondary',
  },
  {
    id: 'next',
    abbr: 'Next',
    name: 'Next.js 14',
    subtitle: 'App Router & SSR',
    categories: ['frontend'],
    colorClass: 'text-primary-container',
  },
  {
    id: 'rn',
    abbr: 'RN',
    name: 'React Native',
    subtitle: 'Expo Ecosystem',
    categories: ['frontend'],
    colorClass: 'text-primary',
  },
  {
    id: 'tw',
    abbr: 'TW',
    name: 'Tailwind CSS',
    subtitle: 'Design Systems',
    categories: ['frontend'],
    colorClass: 'text-secondary',
  },
  {
    id: 'node',
    abbr: 'Node',
    name: 'Node.js',
    subtitle: 'Microservices & REST',
    categories: ['backend'],
    colorClass: 'text-secondary',
  },
  {
    id: 'supa',
    abbr: 'Supa',
    name: 'Supabase',
    subtitle: 'Postgres & RLS',
    categories: ['backend'],
    colorClass: 'text-secondary-fixed-dim',
  },
  {
    id: 'fb',
    abbr: 'FB',
    name: 'Firebase',
    subtitle: 'Push & Auth',
    categories: ['backend'],
    colorClass: 'text-tertiary',
  },
  {
    id: 'rb',
    abbr: '#02',
    name: 'Overlapping RB',
    subtitle: 'Cross Accuracy 84%',
    categories: ['pitch'],
    colorClass: 'text-secondary',
  },
  {
    id: 'press',
    abbr: "90'",
    name: 'High Press',
    subtitle: 'Relentless Motor',
    categories: ['pitch'],
    colorClass: 'text-primary-container',
  },
];

export const INITIAL_WEB_LINKS: WebLinkItem[] = [
  {
    id: 'nanolabs',
    name: 'nanoLabs Portal',
    url: 'https://nano-labs.vercel.app',
    icon: 'biotech',
    accentColor: 'primary',
    active: true,
  },
  {
    id: 'eneza',
    name: 'Eneza EdTech',
    url: 'https://eneza.africa/lab/mangi',
    icon: 'school',
    accentColor: 'secondary',
    active: true,
  },
  {
    id: 'bookaam',
    name: 'Bookaam Reader',
    url: 'https://bookaam.cm',
    icon: 'menu_book',
    accentColor: 'tertiary',
    active: true,
  },
];

export const INITIAL_TROPHIES: TrophyItem[] = [
  {
    id: 'douala-health-hack',
    title: 'Douala Health Innovation Hackathon',
    subtitle: 'nanoLabs Prototype • 2024',
    year: '2024',
    category: 'HealthTech',
    badgeText: '1st',
    badgeVariant: 'tertiary',
    verified: true,
  },
  {
    id: 'aybf-fellowship',
    title: 'African Young Builders Fellowship',
    subtitle: 'Top 20 Youth Innovator cohort',
    year: '2025',
    category: 'Fellowship',
    badgeText: '⭐',
    badgeVariant: 'secondary',
    verified: true,
  },
];

export const INITIAL_PITCH_TELEMETRY: PitchTelemetry = {
  appearances: 14,
  assists: 6,
  cleanSheets: 8,
  topSprintKmh: 33.4,
  derbyLabel: 'Douala Derby',
};

export const INITIAL_OPERATIONAL_STATUS: OperationalStatus = {
  contractsActive: true,
  keynoteOpen: true,
  matchdayAvailable: true,
};

export const PRESS_FEATURES: PressArticle[] = [
  {
    id: 'techeconomy-nigeria',
    outlet: 'TechEconomy Nigeria • August 2026',
    headline: '"Profile: The Teenage Technologist Bridging African Health Diagnostics"',
    summary:
      "An in-depth exclusive profiling Mangi Lerine Laslie Jr.'s journey from building code prototypes on an entry-level laptop in Douala to presenting scalable healthcare micro-software before venture juries at SMCon.",
    fullText: `TechEconomy Nigeria caught up with 19-year-old Cameroonian builder Mangi Lerine Laslie Jr. shortly after nanoLabs swept the SMCon 2026 Startup Pitch Contest in Buea.

Starting from handwritten architecture notes in Douala, Mangi built diagnostic coordination workflows designed specifically for clinics facing erratic power and constrained bandwidth. Rather than waiting for capital, he shipped working prototypes across healthcare, mobility, and peer-to-peer AdTech, proving that Cameroon's next wave of technical founders is already shipping at production grade.`,
    metaLeft: 'Author: Senior Tech Editor',
    ctaLabel: 'Read Editorial',
    accent: 'primary',
    icon: 'newspaper',
  },
  {
    id: 'ndicho-publicist',
    outlet: 'Ndicho The Publicist Spotlight',
    headline: '"Cameroon\'s Next-Gen Builders: The Audacity of Mangi Jr."',
    summary:
      "Viral social spotlight examining Mangi's dual discipline as an attacking full-back on the football turf and a fast-moving full-stack engineer who refuses to wait until university graduation to change his society.",
    fullText: `Generating over 35,000 organic impressions across Central and West African tech feeds, Ndicho The Publicist highlighted how Mangi Lerine Laslie Jr. merges athletic discipline with startup execution.

Whether sprinting up the right touchline in Douala or leading late-night QA sprints at nanoLabs, Mangi's story resonated with thousands of young African students looking for proof that impact starts now.`,
    metaLeft: 'Digital Reach: 35,000+ Impressions',
    ctaLabel: 'View Feature Post',
    accent: 'secondary',
    icon: 'campaign',
  },
];

export const DEFAULT_COMPOSER_BODY = `Building decentralized diagnostic tools from Douala requires not just code, but physical presence and community trust.

### Expanding Beyond Littoral
Over the past three months, our deployment of **nanoLabs portable triage devices** across Yaoundé clinics has reached over 420 initial patient records.

> "True impact isn't verified in the staging environment. It's measured on the pitch and in the clinic."

Key architectural milestones for v1.4:
- Bluetooth Low Energy sync for offline rural clinics
- Sub-second edge inference on local hardware`;
