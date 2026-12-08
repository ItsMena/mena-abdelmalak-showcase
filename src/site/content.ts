// Everything the site says lives in this file.
// Fields set to `null` render as a labeled placeholder so you can see what's missing.

export type Link = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  stack: string[];
  status: 'live' | 'case-study' | 'coming-soon';
  href?: string;
  highlights?: string[];
  links?: Link[];
};

export type Role = {
  title: string;
  note?: string;
  period: string;
  groups: { label: string; stack?: string; points: string[] }[];
};

export type Job = {
  company: string;
  location: string;
  period: string;
  blurb?: string;
  roles: Role[];
};

export const profile = {
  name: 'Mena Abdelmalak',
  initials: 'MA',
  title: 'Software Engineer',
  focus: ['Full Stack', 'Platform', 'AI Agents'],
  location: 'Bayonne, NJ · NYC area',
  // Put your headshot at public/headshot.jpg, then set this to 'headshot.jpg'.
  photo: 'headshot.jpg' as string | null,
  // Put a PDF at public/resume.pdf, then set this to 'resume.pdf'.
  resume: 'Mena_Abdelmalak_Resume.pdf' as string | null,
  email: 'm3na.abdelmalak@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/ItsMena' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mena-abdelmalak' },
  ] as Link[],
  headline:
    'I build the whole thing: the UI people touch, the APIs behind it, the pipeline that ships it, and lately, the AI agents that help run it.',
  openTo: 'Open to full-stack, platform, and AI-agent engineering roles.',
};

export const stats = [
  { value: '< 2 min', label: 'downtime per environment in a 4-environment blue-green cutover' },
  { value: '~12', label: 'production incidents taken from emailed report to reviewed fix PR by an agent I built' },
  { value: '40+', label: 'financial institutions on the legacy system my case platform replaces' },
  { value: '8,000+', label: 'attendees served by a QR transaction platform I volunteer-built' },
];

// DRAFT: written from your résumé. Rewrite it in your own voice.
export const bio = [
  "I'm a full-stack engineer at Fiserv, where I've worked across every layer: QA, frontend, platform, and now backend. I started by replacing our Tosca suite with Playwright BDD tests that gate every deploy, built cardholder-facing React features for a platform replacing a 40+ institution legacy system, and led our Apache-to-OpenShift migration so my team owns its own deploys.",
  'On the side, I was the founding engineer at Illysium, where I architected the frontend for XZO, an analytics and CRM platform for beverage alcohol suppliers, and built Illyse: a voice-enabled AI agent that joins client calls, queries production through MCP tools, and turns incident reports into reviewed fix PRs.',
  "I graduated summa cum laude from Rutgers with a double major in Computer Science and Biology. I like hard problems that sit between teams, and I like leaving systems simpler than I found them.",
];

export const now: string[] = [
  'Architecting Spring Boot experience APIs at Fiserv',
  'Building agent tooling with Claude and MCP',
  'Hosting on Airbnb (see below)',
];

export const experience: Job[] = [
  {
    company: 'Fiserv',
    location: 'Berkeley Heights, NJ',
    period: '2023 – Present',
    roles: [
      {
        title: 'Software Development Engineer II',
        period: '2024 – Present',
        groups: [
          {
            label: 'Backend',
            stack: 'Java, Spring Boot',
            points: [
              "Architecting Spring Boot experience APIs connecting client banks' case systems to mainframe transaction data",
            ],
          },
          {
            label: 'Platform & DevOps',
            stack: 'OpenShift, Docker, Jenkins',
            points: [
              'Led a 3-month Apache to OpenShift migration, aligning security, auth, and DevOps teams to own our deploys',
              'Executed a blue-green cutover across all 4 environments with under 2 minutes of downtime each',
              'Built a Jenkins → Nexus → Rundeck pipeline promoting one Docker image through Dev, QA, CAT, and PROD',
              "Removed a cross-team dependency so security fixes ship in our next release, not another team's queue",
            ],
          },
          {
            label: 'Frontend',
            stack: 'React, TypeScript',
            points: [
              'Delivered cardholder correspondence: letter editor, configurable templates, and automated mailing prep',
              'Built case actions (closure, address change, chargebacks) for a platform replacing a 40+ FI legacy system',
            ],
          },
        ],
      },
      {
        title: 'Quality Assurance Engineer I',
        note: 'Technology Analyst Program',
        period: '2023 – 2024',
        groups: [
          {
            label: 'Testing',
            stack: 'Playwright, Cucumber, Jenkins',
            points: [
              'Led the Tosca to Playwright BDD migration and built Jenkins regression pipelines gating every deploy',
            ],
          },
        ],
      },
    ],
  },
  {
    company: 'Illysium',
    location: 'Remote',
    period: '2023 – Jun 2026',
    blurb: 'Built XZO (formerly Apollo), an analytics, CRM, and AI platform for beverage alcohol suppliers.',
    roles: [
      {
        title: 'Founding Engineer',
        note: 'Part-time',
        period: '2023 – Jun 2026',
        groups: [
          {
            label: 'Platform',
            stack: 'React, Redux Toolkit, RTK Query',
            points: [
              'Architected the entire frontend for VIP and Hyperion analytics: market trends, actuals vs. projections',
              'Co-designed the data APIs and cut dashboard load times by prefetching and caching data at login',
              'Shipped budgeting, CRM, and route planning, using Google Maps data to recommend accounts to reps',
            ],
          },
          {
            label: 'Illyse AI Agent',
            stack: 'NestJS, Claude, MCP, PostgreSQL',
            points: [
              'Built a voice agent that joined client calls (Recall.ai, Deepgram), answered live, and drafted specs and PRs',
              'Gave it MCP tools to query the production database, read Render logs, and navigate the full codebase',
              'Automated incident response, taking ~12 production incidents from emailed report to reviewed fix PR',
              'Embedded it in XZO as a conversational analyst for store insights, depletion data, and target accounts',
            ],
          },
        ],
      },
    ],
  },
  {
    company: 'Rutgers University',
    location: 'New Brunswick, NJ',
    period: '2022 – 2023',
    roles: [
      {
        title: 'Frontend Engineer',
        period: '2022 – 2023',
        groups: [{ label: 'Angular', points: ['Digitized paper course approvals into a real-time Angular app'] }],
      },
    ],
  },
  {
    company: 'St. Abanoub & St. Anthony',
    location: 'Volunteer',
    period: '2020 – Present',
    roles: [
      {
        title: 'Volunteer Engineer',
        period: '2020 – Present',
        groups: [
          {
            label: 'BCF festival platform',
            points: [
              'Built a QR transaction platform for 8,000+ attendees: wristband wallets, refunds, and cash + Square reconciliation',
              'Built the admin dashboard organizers ran the festival from: live occupancy and sales vs. expenses by department',
              'Shipped QRBands, the companion mobile app used to scan wristbands at stations',
            ],
          },
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: 'depletions-grid',
    title: 'Depletions Grid',
    tagline: 'Async state management you can break on purpose',
    summary:
      'An editable accounts × months grid with optimistic edits, batched saves, and a mock API that fails 25% of the time. The right panel shows the live API traffic and the real source code driving it.',
    stack: ['React', 'Redux Toolkit', 'reselect', 'TypeScript'],
    status: 'live',
    href: '#/projects/depletions-grid',
    highlights: ['Optimistic updates', 'Failure + retry', 'Memoized derived state'],
  },
  {
    slug: 'illyse',
    title: 'Illyse: an AI teammate',
    tagline: 'A voice agent that joins calls and opens fix PRs',
    summary:
      'Joined client calls, answered questions live, and used MCP tools to read production data, logs, and the codebase. Took ~12 production incidents from an emailed report to a reviewed fix PR.',
    stack: ['NestJS', 'Claude', 'MCP', 'Deepgram', 'Recall.ai', 'PostgreSQL'],
    status: 'case-study',
    highlights: ['Agent architecture', 'Tool use over prod data', 'Incident → PR automation'],
  },
  {
    slug: 'openshift-cutover',
    title: 'Zero-drama OpenShift cutover',
    tagline: 'Apache → OpenShift across 4 environments',
    summary:
      'A 3-month migration that moved deploy ownership to my team: one Docker image promoted through Dev, QA, CAT, and PROD, with a blue-green cutover under 2 minutes of downtime per environment.',
    stack: ['OpenShift', 'Docker', 'Jenkins', 'Nexus', 'Rundeck'],
    status: 'case-study',
    highlights: ['Blue-green deploys', 'Cross-team alignment', 'Pipeline design'],
  },
  {
    slug: 'qr-platform',
    title: 'BCF: QR festival platform',
    tagline: 'Cashless payments for an 8,000-person church festival',
    summary:
      'The payments and operations platform behind the St. Abanoub & St. Anthony festival (BCF). Guests loaded a QR wristband wallet once and paid with it everywhere. Organizers ran the event from an admin dashboard with live occupancy, cash and Square tender reconciliation, and sales vs. expenses for every department.',
    stack: ['Add stack'],
    status: 'case-study',
    highlights: [
      'QR wristband wallets: refundable balances, processed refunds, fees',
      'Live occupancy: registered, on-campus, and off-campus guests',
      'Sales by department & attraction: gate, food, rides, market, kids zone',
      'QRBands companion mobile app for scanning at stations',
    ],
    links: [{ label: 'Website', href: 'https://bcf.saintabanoub.com/' }],
  },
  {
    slug: 'next',
    title: 'Next side project',
    tagline: 'Placeholder slot',
    summary: 'Duplicate a project entry in src/site/content.ts to add another one here.',
    stack: [],
    status: 'coming-soon',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'AI / Agents', items: ['Claude API', 'MCP', 'Tool use', 'Agent architecture', 'Prompt engineering', 'Deepgram', 'Recall.ai'] },
  { group: 'Backend', items: ['Java', 'Spring Boot', 'NestJS', 'Node.js', 'PostgreSQL', 'REST APIs'] },
  { group: 'Frontend', items: ['React', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Angular', 'React Native'] },
  { group: 'Platform / DevOps', items: ['Red Hat OpenShift', 'Docker', 'Jenkins', 'Nexus', 'Rundeck', 'Render', 'CI/CD'] },
  { group: 'Testing', items: ['Playwright', 'Cucumber (BDD)', 'Jest', 'MSW'] },
];

export const education = {
  school: 'Rutgers University',
  degree: 'B.S. Computer Science & Biology, Double Major',
  period: '2019 – 2023',
  honors: ['Summa Cum Laude', 'Vincent R. Kramer Merit Scholar', 'NACME Scholar'],
};

// Beyond the code: the Airbnb section. Every `null` shows as a placeholder.
export const hosting = {
  heading: 'I also run a small hospitality business',
  intro:
    "I host on Airbnb. It's the same job as shipping software: obsess over the user's experience, automate the boring parts, and treat every review as a bug report.",
  // Rename these to the listing titles (e.g. 'Cozy 2BR near NYC').
  listings: [
    { label: 'Listing 1', href: 'https://www.airbnb.com/rooms/1571969135893463370' },
    { label: 'Listing 2', href: 'https://www.airbnb.com/rooms/1820370093098740376' },
  ] as Link[],
  // Photos go in public/airbnb/, e.g. 'airbnb/living-room.jpg'
  photos: [null, null, null] as (string | null)[],
  stats: [
    { label: 'Guest rating', value: null as string | null },
    { label: 'Stays hosted', value: null as string | null },
    { label: 'Hosting since', value: null as string | null },
    { label: 'Superhost', value: null as string | null },
  ],
  // DRAFT: guesses at what you do as a host. Replace with what's actually true.
  lessons: [
    'Guests are users: every check-in is an onboarding flow',
    'Automated messaging, pricing, and cleaning schedules',
    'Reviews are production feedback. I read every one',
  ],
  // Optional: a short guest review you have permission to quote.
  quote: null as { text: string; author: string } | null,
};
