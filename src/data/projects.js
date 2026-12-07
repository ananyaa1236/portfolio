// Centralized project data — edit descriptions, technologies, statuses, and URLs here.
// Rules:
// - Never invent GitHub or live demo URLs; leave as null until verified.
// - Clearly distinguish live/completed builds, hackathon builds, prototypes, and concepts.

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'built', label: 'Built & Hackathon' },
  { id: 'prototype', label: 'Prototypes & Concepts' },
];

export const PROJECTS = [
  {
    id: 'safar-ai',
    name: 'Safar AI',
    category: 'AI / Travel Technology',
    filterGroup: 'built',
    status: 'Hackathon Project • Live Demo',
    statusTone: 'success',
    achievement: 'Second Position in First Hackathon',
    description:
      'An AI-powered multilingual travel assistant designed to simplify trip planning through personalized itineraries, budget optimization and intelligent travel recommendations.',
    problem:
      'Travelers often juggle scattered booking tools, rigid itineraries, language barriers, and opaque AI suggestions with little cost transparency.',
    usp: 'Governed AI Agents — combines specialized AI agents with transparent decision logs and human approval for booking-related actions.',
    featuresLabel: 'Highlighted Features',
    features: [
      'Multilingual travel assistance',
      'AI trip planning & personalized itineraries',
      'Budget optimization across trip segments',
      'Intelligent travel recommendations',
      'Human approval workflow for booking actions',
      'Governance dashboard with decision logs',
    ],
    technologiesLabel: 'Core Architecture & Focus',
    technologies: [
      'Multi-Agent Workflow',
      'AI Governance',
      'Budget Optimization',
      'Web Interface',
    ],
    githubUrl: null,
    liveUrl: 'https://ananyaa1236.github.io/SafarAI1/',
    previewType: 'safar',
  },
  {
    id: 'civic-resolved',
    name: 'Civic Resolved',
    category: 'Web Development / Social Impact',
    filterGroup: 'built',
    status: 'Completed • Live Demo',
    statusTone: 'success',
    achievement: null,
    description:
      'A web-based civic complaint management platform designed to simplify complaint submission and status tracking.',
    problem:
      'Reporting local civic issues often involves fragmented channels and unclear follow-up, making it hard for citizens to log and track complaints.',
    usp: 'Structured Complaint Tracking — brings complaint submission and management into one accessible interface.',
    featuresLabel: 'Core Capabilities',
    features: [
      'Structured civic complaint submission flow',
      'Issue categorization and status tracking',
      'Accessible browser-first user interface',
    ],
    technologiesLabel: 'Technologies',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/ananyaa1236/HTMLProject-complaint-/',
    liveUrl: 'https://ananyaa1236.github.io/HTMLProject-complaint/',
    previewType: 'civic',
  },
  {
    id: 'neednest',
    name: 'NeedNest',
    category: 'Hackathon / Web Development',
    filterGroup: 'built',
    status: 'Hackathon Build',
    statusTone: 'hackathon',
    achievement: '2nd Position (Theme-wise Evaluation) • Overall Top 5 Ranking',
    description:
      'A website developed during my second hackathon, showcasing my ability to transform a theme-based problem statement into a digital solution.',
    problem:
      'Transforming a time-boxed hackathon theme into a usable web platform with clear user flows (exact purpose and demo links remain editable in src/data/projects.js).',
    usp: 'Theme-focused Innovation — a solution developed around the hackathon theme.',
    featuresLabel: 'Hackathon Highlights (Editable)',
    features: [
      'Built end-to-end under hackathon time constraints',
      'Aligned directly with theme evaluation criteria',
      'Purpose, feature list, and demo URLs editable in src/data/projects.js',
    ],
    technologiesLabel: 'Verified Local Stack (Editable)',
    technologies: ['React', 'Express', 'Prisma', 'Tailwind CSS'],
    githubUrl: null,
    liveUrl: null,
    previewType: 'neednest',
  },
  {
    id: 'proofkeep',
    name: 'Proofkeep',
    category: 'Productivity / Digital Organization',
    filterGroup: 'prototype',
    status: 'Concept',
    statusTone: 'concept',
    achievement: null,
    description:
      'A smart receipt and warranty management platform concept designed to help users organize purchase records, monitor warranty deadlines and prepare claim information.',
    problem:
      'Paper receipts fade or get lost, causing consumers to miss active warranty coverage or struggle to assemble proof of purchase during claims.',
    usp: 'Warranty Claim Readiness — combines receipt organization, OCR-based information extraction and claim assistance.',
    featuresLabel: 'Planned Concept Features',
    features: [
      'Digital receipt vault (planned)',
      'OCR receipt scanning (planned)',
      'Warranty expiry reminders (planned)',
      'Guided claim assistance (planned)',
      'Structured purchase history (planned)',
    ],
    technologiesLabel: 'Concept Modules (Unbuilt)',
    technologies: ['Receipt Vault', 'OCR Workflow', 'Reminder Engine'],
    githubUrl: null,
    liveUrl: null,
    previewType: 'proofkeep',
  },
  {
    id: 'refind-ai',
    name: 'ReFind AI',
    category: 'Artificial Intelligence / Product Discovery',
    filterGroup: 'prototype',
    status: 'Concept',
    statusTone: 'concept',
    achievement: null,
    description:
      'An AI-powered product discovery concept designed to help users find visually similar products using image-based search.',
    problem:
      'Text keywords alone often fail when shoppers want to find an item whose shape, texture, or aesthetic is easy to photograph but hard to describe.',
    usp: 'Visual Similarity Search — focuses on discovering products through visual resemblance rather than relying only on text keywords.',
    featuresLabel: 'Planned Concept Workflow',
    features: [
      'Image upload and visual query intake (planned)',
      'Embedding-based visual similarity matching (planned)',
      'Ranked visually similar product discovery (planned)',
    ],
    technologiesLabel: 'Proposed Stack (Concept)',
    technologies: ['Python', 'FastAPI', 'CLIP Image Embeddings', 'React'],
    githubUrl: null,
    liveUrl: null,
    previewType: 'refind',
  },
  {
    id: 'cupidly',
    name: 'Cupidly',
    category: 'Web Development / Interactive Platform',
    filterGroup: 'prototype',
    status: 'Prototype / In Development',
    statusTone: 'prototype',
    achievement: null,
    description:
      'An interactive dating and couples platform designed to make digital relationships more engaging through shared experiences and playful activities.',
    problem:
      'Many relationship and dating apps rely solely on static chat threads, leaving couples—especially at a distance—with few shared interactive moments.',
    usp: 'Interactive Couple Experiences — brings couple games, virtual affection, shared activities and communication features together.',
    featuresLabel: 'Prototype & Planned Features',
    features: [
      'Two-player couple games',
      'Virtual hearts & virtual hugs',
      'Shared interactive activities & connection lab',
      'Relationship engagement & communication tools',
    ],
    technologiesLabel: 'Prototype Stack',
    technologies: ['React', 'Vite', 'Framer Motion', 'Express', 'WebSockets'],
    githubUrl: null,
    liveUrl: null,
    previewType: 'cupidly',
  },
];
